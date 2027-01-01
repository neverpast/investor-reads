# InvestorReads & InvestorBooks

**[在线阅读 →](https://neverpast.github.io/investor-reads/)**

中文投资阅读室。直接打开 index.html，或在本目录运行 `python3 -m http.server 8000` 后访问 http://localhost:8000 。无需安装依赖，支持静态托管。

## 阅读时长与股东信专题

默认精选包含 152 篇文章和 110 本书。1977–2024 年的 48 封伯克希尔股东信按年代单列，在全站搜索和收藏中仍可找到。专题内可以切换年代、年份顺序、阅读状态和用时排序。

文章与股东信使用提取的英文词数（words）除以每分钟 200 词并向上取整，网页导航、表格和附录会造成误差。书籍按篇幅粗估整本阅读区间，hours 使用 2、4、6、9、14 分别对应 2–4、4–6、6–9、9–13、14 小时以上。用时排序按分档代表值排列。新增内容时请填写相应字段。

## V2 阅读指南

- 200 篇文章包括巴菲特 48 封股东信、霍华德·马克斯 71 篇备忘录、豪瑟尔 41 篇文章和保罗·格雷厄姆 40 篇文章。作者自选与普通署名分开标注。中文标题包含意译，题名下方是本站撰写的阅读理由，点击卡片可查看原文。
- 110 本书、21 位投资人。19 本有股东信、文章或编录荐书等直接资料，另 91 本只有二手书单。29 本出现在至少三人的书单里。人物仅代表已收录的公开记录，部分投资人只有少量书目。
- 点击「投资人索引」查看某人的署名文章和书单。横条表示与其他人重合的图书数，点击即可对比。也可以在「两人书单交集」选择任意两人。书单来自同一网站时，多个人名不能视为多个独立来源。
- 搜索支持中英文标题、人物和中文导读。详情页提供原文或图书检索。阅读记录与收藏只在同一浏览器和站点保存。清除站点数据会移除记录。
- 仅供阅读交流。原文与书籍版权归各自权利人。

## 证据等级

星级表示推荐依据的丰富程度。图书三星起，有直接资料加一星，有三人以上记录再加一星。只有二手书单时，两人及以上为四星。重复年份和来源不增加人数。文章有作者原文为三星，有作者自选记录为四星。没有把署名、出版年份或页面访问量算作他人推荐。

资料来自 [伯克希尔](https://www.berkshirehathaway.com/letters/letters.html)、[橡树资本](https://www.oaktreecapital.com/insights/memos)、[马克斯自选集](https://www.oaktreecapital.com/insights/memo/the-best-of)、[Morgan Housel](https://collabfund.com/blog/authors/morgan/)、[Paul Graham](https://www.paulgraham.com/articles.html)、[Naval 书单](https://www.navalmanack.com/navals-recommended-reading)、[Farnam Street](https://fs.blog/charlie-munger-recommended-books/) 和 [Good Books](https://www.goodbooks.io/)。二手书单只提供检索线索，建议对照原始材料进一步核实。

## 维护

页面的 catalog 节点内嵌数据。用 Python 3 和 Node.js 18+ 导出、人工审核、校验并重建页面。

```sh
python3 catalog.py export > catalog.json
# 编辑 catalog.json 并核实来源后执行
python3 catalog.py build catalog.json
node check.cjs
```

人物表按数字编号保存中文名、英文名和书单链接。items 使用唯一 id，title 为中文导读标题，en 为英文名，why 为阅读理由。文章填写 p、year、url。书籍填写 author 和 ps（Good Books 人物编号数组）。extra 每项依次为人物编号、来源名、网址和类型编号。0 为第三方汇编，1 为直接好评或荐书，2 为编录荐书，3 为作者自选。仅导入经过审核的可信数据。

为兼容旧版，英文标题仍用于浏览器存储，重名图书需要单独设置键。检查脚本测试结构和交互逻辑，不验证外部链接内容。更新 main 后把 index.html 同步至 gh-pages 根目录，保留 .nojekyll。
