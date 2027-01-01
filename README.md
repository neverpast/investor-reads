# InvestorReads & InvestorBooks

**[在线阅读 →](https://neverpast.github.io/investor-reads/)**

中文投资阅读室。直接打开 index.html，或在本目录运行 `python3 -m http.server 8000` 后访问 http://localhost:8000 。无需安装依赖，支持静态托管。

- InvestorReads 收录 11 篇投资人署名文章、备忘录及股东信。文章为编辑选编，没有社区投票或推荐次数。
- InvestorBooks 收录 9 本巴菲特在伯克希尔股东信中推荐或正面评价的书。详情提供原始 PDF 页码和 Google Books 检索链接。
- 每项附本站编辑的推荐理由，支持按推荐等级升降序排列。五星优先读，四星值得读，三星适合专题阅读。
- 在卡片或详情中点击「未读」或「已读」切换状态，可按阅读状态筛选。记录与收藏独立保存在本机浏览器。
- 支持按投资人、主题和关键词交叉筛选，从当前结果随机抽取，或在当前浏览器保存收藏。更换浏览器或清除网站数据会影响收藏。
- 中文标题包含意译，导读由本站编写。原文与图书版权归原作者及出版方所有。仅供阅读交流。

## 维护

GitHub Pages 从 `gh-pages` 分支根目录发布。更新 `main` 后，将需要上线的变更合并到 `gh-pages`，保留 `.nojekyll`。

在 index.html 的 rows 中追加条目，英文标题是唯一收藏键。文章的第六列为 urls 中从零开始的索引，股东信使用年份。第七列为书籍出处 PDF 页码，文章填 `null`。末两列为推荐等级（3、4、5）和推荐理由。当前图书推荐人默认为巴菲特。仅编辑可信静态数据，导入外部内容前需改用安全文本渲染。

原始来源包括 [Berkshire Hathaway](https://www.berkshirehathaway.com/letters/letters.html)、[Oaktree](https://www.oaktreecapital.com/insights)、[Collaborative Fund](https://collabfund.com/blog/) 和 [Paul Graham](https://www.paulgraham.com/articles.html)。
