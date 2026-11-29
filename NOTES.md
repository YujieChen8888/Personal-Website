# 主页模板更换记录

- 原仓库：`https://github.com/YujieChen8888/YujieChen8888.github.io.git`
- 新模板：`https://github.com/Anleeno/anleeno-academic`
- 方式：使用开源 React + Vite 模板替换原静态页面，并迁移原站内容（L2，内容替换）。
- 许可：模板代码采用 MIT License；原作者个人文字、图片、站点域名和 favicon 均未复用。头像、学校图标与论文配图来自原主页仓库。

## 内容迁移

- 保留个人简介、研究方向、联系方式、教育与工作经历、学术与社会服务、奖项及 7 篇论文。
- 保留论文的 Paper、Project 和 arXiv 链接。
- 身份描述统一为 `First-year Ph.D. Student`。
- 奖项使用正式英文名称，并补充已核实的获奖比例与国家奖学金说明。
- 原站没有 News、Projects 和 Daily Papers 内容，因此这些板块已隐藏。
- 新增 `config/services.json` 和对应 Services 组件，用于保留原站服务经历。

## 本地运行

```bash
npm install
npm run dev
```

## 验证

- `npm run validate:config`：通过。
- `npm run lint`：通过。
- `npm test`：61 项测试全部通过。
- `npm run build`：通过。
- 已在生产构建预览中检查桌面与手机布局、导航跳转、个人文字、全部论文及额外链接。
