# InvestorReads & InvestorBooks

**[在线阅读 →](https://neverpast.github.io/investor-reads/)**

中文投资阅读室。直接打开 index.html，或在本目录运行 `python3 -m http.server 8000` 后访问 http://localhost:8000 。无需安装依赖，支持静态托管。

## 阅读时长与股东信专题

默认精选包含 864 篇文章和 110 本书。1977–2024 年的 48 封伯克希尔股东信按年代单列，在全站搜索和收藏中仍可找到。专题内可以切换年代、年份顺序、阅读状态和用时排序。

文章与股东信使用提取的英文词数（words）除以每分钟 200 词并向上取整，网页导航、表格和附录会造成误差。书籍按篇幅粗估整本阅读区间，hours 使用 2、4、6、9、14 分别对应 2–4、4–6、6–9、9–13、14 小时以上。用时排序按分档代表值排列。新增内容时请填写相应字段。

## V5 阅读指南

- [入门 30](https://neverpast.github.io/investor-reads/#picks/start)、[Top 100](https://neverpast.github.io/investor-reads/#picks/top)、[经典书架 50](https://neverpast.github.io/investor-reads/#picks/books) 按编辑建议顺序排列，可交叉收录。另有[十分钟内](https://neverpast.github.io/investor-reads/#picks/short)和[最近新增](https://neverpast.github.io/investor-reads/#picks/fresh)。
- 2027 年 1 月 2 日收录 22 项，合计 1,022 项。新增 6 篇中文资料来自澎湃新闻、中证网等媒体及演讲转载，按每分钟 400 字粗估，列为 B 级。16 篇英文资料包括博格的 3 篇演讲、GMO 研究 1 篇、亚马逊 6 封及星座软件 6 封股东信。后两类归入文章，独立股东信专题仍只统计伯克希尔。
- 新增 8 位人物。没有核实到书单的人物只展示文章和人物资料。媒体报道中的人物不等同于作者。日期字段仅为有记录的新增项显示，来源检查表示页面可读及出处核对，不代表认可其中的观点。
- 搜索支持标题和人名拼音、人物别名及多个关键词。Aa 可在 16、18、20 像素正文字号间切换。书籍详情可发起豆瓣和微信读书搜索，平台未必收录对应版本。可通过 GitHub Issues 投稿或提交纠错。
- 在读物详情的「我的书单」中建单及增删条目。在「我的阅读」中查看书单、导出 JSON、Markdown 和 CSV。JSON 支持备份和合并恢复，已有非空笔记和评分优先，同名书单合并。备份包含隐私内容，请自行妥善保管。书单、专题及精选可保存 PNG 海报，超过 12 项时仅展示前 12 项。
- links.py 按主机限速检查来源地址，每月 3 日由 GitHub Actions 调度，也可手动运行。404、410 触发失败，其余无法读取的链接在摘要列出。自动检查不改动目录。页面标题、描述会随详情链接动态变化，搜索收录取决于搜索引擎对 JavaScript 和锚点的支持。

## 之前的收录范围

- [投资思想地图](https://neverpast.github.io/investor-reads/#ideas/value) 按 8 个问题连接主题、文章、书籍、股东信与人物。点击相邻主题即可沿问题继续探索。
- [29 位投资人](https://neverpast.github.io/investor-reads/#investor) 各有独立链接、本站导读、编辑选读、书单来源、重合书目和已读进度。没有署名文章的人物仅显示书单。页面导读是编辑撰写的阅读视角。
- [示例书目](https://neverpast.github.io/investor-reads/#read/b14) 在详情内逐人列出出处，每人以最高一档计数，其他记录仍然保留。书封为本站设计的文字插图，头像使用姓名缩写。
- 每条读物给出 4 条关联阅读，优先未读内容，再结合专题、共同关键词、主题、作者、机构和重合书单进行匹配。推荐在本地计算，附有理由。按 / 聚焦搜索，可切换为列表、夜间模式或复制链接，刷新时尝试恢复浏览位置。
- V4 共 1,000 项，含 842 篇文章、110 本图书、48 封信。V4 新增 690 篇英文资料，其中 139 篇来自豪瑟尔、95 篇来自格雷厄姆、342 篇来自 [Dimensional](https://www.dimensional.com/us-en/insights)、114 篇来自 [Investor.gov](https://www.investor.gov/)。新增材料按来源页检索并筛查标题、链接和正文相似性，中文标题为导读意译。美国制度和历史案例请结合原文日期与适用地区阅读。43 条未提取到可靠年份的记录标为未标年。机构归类按发布平台，不计入投资人推荐。

- 作者原文包括巴菲特 48 封股东信、霍华德·马克斯 71 篇备忘录、豪瑟尔 180 篇文章和保罗·格雷厄姆 135 篇文章。作者自选与普通署名分开标注。中文标题包含意译，题名下方是本站撰写的阅读理由，点击卡片可查看原文。
- 110 本书、21 位有书单的投资人。19 本有股东信、文章或编录荐书等直接资料，另 91 本只有二手书单。29 本出现在至少三人的书单里。人物仅代表已收录的公开记录，部分投资人只有少量书目。
- 点击「投资人索引」查看某人的文章和书单。点击共同书目中的人物即可对比。也可以在「两人书单交集」选择任意两人。书单来自同一网站时，多个人名不能视为多个独立来源。
- 搜索支持中英文标题、人物和中文导读。详情页提供原文或图书检索。阅读记录与收藏只在同一浏览器和站点保存。清除站点数据会移除记录。
- 仅供阅读交流。原文与书籍版权归各自权利人。

## 筛选、共识榜与阅读路径

文章和股东信可按 5、15、30、60 分钟以内或超过一小时筛选，整本书单独列出。共识榜收录 68 本有至少两位投资人记录的书，按去重人数降序，再按有直接或编录资料的人数降序，最后按原名排序。10 条专题路径各有 5 步，按已读标记计算进度。

「我的阅读」可查收藏、待读、已读、笔记和个人评分。笔记与评分按条目 id 保存在当前浏览器的 investor.journal.v1 中，不跨设备同步。累计阅读时间是已读内容的估算值。

## 编辑推荐与证据等级

编辑星级按本站阅读优先级分为五星优先读、四星延伸读和三星按需读。编辑精选由 priority 指定，延伸阅读由 extended 与专题路径指定。个人评分与书单重合人数都不改变编辑星级。

A级指作者或发布机构原文或直接好评、荐书，B 级指编录荐书、演讲转载或媒体资料，C 级指仅有第三方书单。条目展示最高等级，具体人物的依据以详情为准。作者署名不代表其他人推荐。

资料来自 [伯克希尔](https://www.berkshirehathaway.com/letters/letters.html)、[橡树资本](https://www.oaktreecapital.com/insights/memos)、[马克斯自选集](https://www.oaktreecapital.com/insights/memo/the-best-of)、[Morgan Housel](https://collabfund.com/blog/authors/morgan/)、[Paul Graham](https://www.paulgraham.com/articles.html)、[Naval 书单](https://www.navalmanack.com/navals-recommended-reading)、[Farnam Street](https://fs.blog/charlie-munger-recommended-books/) 和 [Good Books](https://www.goodbooks.io/)。二手书单只提供检索线索，建议对照原始材料进一步核实。

## 维护

页面的 catalog 节点内嵌数据。用 Python 3 和 Node.js 18+ 导出、人工审核、校验并重建页面。

```sh
python3 catalog.py export > catalog.json
# 编辑 catalog.json 并核实来源后执行
python3 catalog.py build catalog.json
node check.cjs
```

人物表按数字编号保存中文名、英文名、书单或资料链接以及拼音。py 存放标题拼音，added 与 checked 分别记录收录和来源检查日期。via 标明二手资料出处，chars 为中文字符数。items 使用唯一 id，title 为中文导读标题，en 为英文名，why 为阅读理由。文章填写 p、year、words、url。31 和 32 分别保留给 Dimensional 和 Investor.gov，后者未标年时 year 为 0。书籍填写 author 和 ps（Good Books 人物编号数组）。extra 每项依次为人物编号、来源名、网址和类型编号。0 为第三方汇编，1 为直接好评或荐书，2 为编录荐书，3 为作者自选。仅导入经过审核的可信数据。

V4 及以后新增条目使用稳定 id 存储。为兼容旧版，早期条目的英文标题仍用于浏览器存储，重名图书需要单独设置键。检查脚本测试结构和交互逻辑，不验证外部链接内容。更新 main 后把 index.html 同步至 gh-pages 根目录，保留 .nojekyll。

