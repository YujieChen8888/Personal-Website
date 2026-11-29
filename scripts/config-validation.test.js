import test from "node:test";
import assert from "node:assert/strict";
import { loadConfigs, validateConfigs } from "./config-validation.js";
import { parseConfig } from "../src/utils/parseConfig.js";

function previewFixture(config, template = "narrative") {
  const paper = config["publications.json"][0];
  return {
    [paper.id]: {
      template,
      takeaway: "Takeaway",
      intro: "Introduction",
      headline: "Headline",
      method: "Method",
      figure: paper.image,
      figureCaption: "Figure caption",
      steps: [{ title: "Step", text: "Description" }],
      highlight: "1st",
      highlightLabel: "Result",
      highlightContext: "Context",
      resultTitle: "Results",
      resultNote: "Result note",
      rows: [{ label: "Dataset", value: "0.8", reference: "0.7", referenceLabel: "Baseline", secondary: "0.7" }],
      source: "https://example.com",
      sourceLabel: "Source",
      footnote: "Footnote",
      ablationRows: [{ label: "Variant", value: "0.7", secondary: "0.6" }],
    },
  };
}

test("current configuration and asset references are valid", () => {
  assert.deepEqual(validateConfigs(loadConfigs()), []);
});
test("JSONC supports comments without corrupting strings", () => {
  const source = '{ // heading\n "url": "https://example.com/*keep*/", /* note */ "value": 1 }';
  assert.equal(parseConfig(source, "theme.jsonc", true).url, "https://example.com/*keep*/");
  assert.throws(() => parseConfig(source, "content.json"), /content.json:1:/);
  assert.throws(() => parseConfig('{"value":}', "broken.json"), /broken.json:1:/);
});
test("missing required fields report their file and location", () => {
  const config = loadConfigs();
  delete config["hero.json"].primaryLinks;
  assert.match(validateConfigs(config).join("\n"), /hero.json.*primaryLinks/);
});
test("duplicate publication IDs and unknown preview IDs are rejected", () => {
  const config = loadConfigs();
  config["publications.json"][1].id = config["publications.json"][0].id;
  config["publication-previews.json"] = { missing: { template: "basic" } };
  const errors = validateConfigs(config).join("\n");
  assert.match(errors, /duplicate ID/);
  assert.match(errors, /missing: no publication/);
});
test("publications without custom previews are valid", () => {
  const config = loadConfigs();
  config["publication-previews.json"] = {};
  assert.deepEqual(validateConfigs(config), []);
});
test("missing assets and invalid chart values are rejected", () => {
  const config = loadConfigs();
  config["publication-previews.json"] = previewFixture(config, "basic");
  const id = config["publications.json"][0].id;
  config["publication-previews.json"][id].rows[0].value = "2";
  const errors = validateConfigs(config, () => false).join("\n");
  assert.match(errors, /asset not found/);
  assert.match(errors, /rows\/0\/value/);
});
test("layout-specific fields and unknown keys are checked", () => {
  const config = loadConfigs();
  config["publication-previews.json"] = previewFixture(config, "budget");
  const id = config["publications.json"][0].id;
  delete config["publication-previews.json"][id].ablationRows;
  assert.match(validateConfigs(config).join("\n"), /ablationRows: required/);
  config["education.json"].enable = true;
  assert.match(validateConfigs(config).join("\n"), /additionalProperty.*enable/);
});

test("fixed templates support minimal basic, narrative and legacy layout configs", () => {
  const config = loadConfigs();
  const id = config["publications.json"][0].id;
  const original = previewFixture(config)[id];
  config["publication-previews.json"] = { [id]: { template: "basic", abstractExpanded: true } };
  assert.deepEqual(validateConfigs(config), []);
  config["publication-previews.json"][id] = {
    ...original,
    blendFigureBackground: false,
    labels: { idea: "Research question" },
  };
  assert.deepEqual(validateConfigs(config), []);
  delete config["publication-previews.json"][id].figure;
  assert.match(validateConfigs(config).join("\n"), /figure: required for narrative/);
  config["publication-previews.json"][id] = { ...original, layout: original.template };
  delete config["publication-previews.json"][id].template;
  assert.deepEqual(validateConfigs(config), []);
});
