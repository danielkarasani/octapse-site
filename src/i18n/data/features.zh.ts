// Chinese (Simplified) text of the four tabs of <FeatureTabs /> and their previews, keyed by the ids of
// src/data/features.ts, which stays the English source and holds order, gates and Beta marks. Every list has the
// length and order of the English one; `named` replaces `html` when gates.appNames is on. Code, syntax and file
// extensions stay as in English; terms follow src/i18n/GLOSSARY.md and the app's Chinese term list (Ink = 手写,
// Planner = 日程, Link = 链接); quotation marks “…”.
import type { Feature } from '../../data/features';
import type { FeatureText, Previews } from '../strings/features';

export const tabs: Record<Feature['id'], FeatureText> = {
  notes: {
    label: '笔记与链接',
    simple: {
      headline: '按你思考的方式写笔记。',
      intro: '随意输入，加上标题和清单，再把一条笔记链接到另一条。每条笔记都存为普通的文本文件，放在你选择的文件夹里。',
      bullets: [
        { html: '打开你已有的笔记文件夹；Octapse 不会改动任何文件。' },
        { html: '边输入边找到任意笔记；给笔记重命名，指向它的链接也不会断。' },
        { html: '写作时，表格、数学公式和代码都保持整齐。' },
        { html: '安静的专注视图会隐藏一切，只留下眼前这条笔记。' },
      ],
    },
    headline: '尊重你文件的快速 Markdown 编辑器。',
    intro: '在实时预览或 Markdown 源码中写作，内置 <code>[[wikilinks]]</code>、<code>![[embeds]]</code> 和反向链接。可以分屏、用键盘跳转，或切换到只读的阅读视图。',
    bullets: [
      {
        html: '打开现有的 Markdown 文件夹，不改动任何文件；支持标注块、<code>==highlights==</code>、<code>%%comments%%</code> 和 <code>📅</code> 日期。',
        named: '打开现有的 Markdown 文件夹，不改动任何文件，包括 Obsidian 笔记库，<code>.obsidian/</code> 保持原样；支持标注块、<code>==highlights==</code>、<code>%%comments%%</code> 和 <code>📅</code> 日期。',
      },
      { html: '在整个文件夹中边输入边搜索，可把未链接的提及转为链接，重命名时只做最少的链接更新，并可在整个文件夹中带预览地搜索和替换。' },
      { html: '表格网格、脚注、代码块上的复制栏、从网页智能粘贴，以及带专用工具栏的 KaTeX 数学公式。' },
      { html: '<kbd>Ctrl</kbd> <kbd>J</kbd> 提示模式、专注模式，以及桌面上的独立窗口。' },
    ],
    more: [
      { html: 'YAML Front Matter 按原样保留。' },
      { html: '搜索时忽略重音符号，并把 ß 当作 ss。' },
      { html: '重命名一条笔记，所有指向它的链接都会更新，整个更改只需一次撤销。' },
      { html: '可从文件管理器直接打开单个 <code>.md</code> 文件。' },
    ],
  },
  tasks: {
    label: '任务与日程',
    simple: {
      headline: '你的待办清单就在笔记里。',
      intro: '在任意笔记里勾一个框，Octapse 就会把它收进同一个清单。不用另装待办应用，没有红色计数，没有催促。',
      bullets: [
        { html: '给任务设一个截止日期，它就会在那天出现。' },
        { html: '按你想要的顺序排好今天的任务，需要专注时还有计时器。', tag: '可选' },
        { html: '如果你喜欢看到工作向前推进，可以用带“待办”“进行中”“已完成”等列的看板。', tag: '可选' },
        { html: '每周简短回顾一下你完成了什么。', tag: '可选' },
      ],
    },
    headline: '简单的规划，没有连续打卡、徽章或死板的时间块。',
    intro: 'Octapse 直接从你的笔记中读取任务，并在你工作的地方显示。没有红色的逾期计数，没有催促提示，也没有单独的任务数据库。',
    bullets: [
      { html: '任务 <code>[ ]</code> <code>[/]</code> <code>[x]</code> <code>[-]</code>，支持 <code>@due(…)</code>、<code>📅</code>、<code>@pri(…)</code>、<code>@est(…)</code> 以及日期和时间选择器。' },
      { html: '手动排序的 Day Queue，以及带秒表或可选番茄钟计时器的专注视图。', tag: '日程模块' },
      { html: '日记中简单的 <code>## Time log</code> 行、每周目标（quest）、每周回顾笔记，以及 84 天的活动热力图。', tag: '日程模块' },
      { html: '看板、四象限和今天：三个独立模块，各自从索引分页加载。', tag: '可选模块' },
    ],
    more: [
      { html: '重复任务，可按固定周期，也可从完成之日起计算。' },
      { html: '番茄钟时长可选 25/5、50/10 或 90/20，显示为细条或圆环。', tag: '日程模块' },
      { html: '看板的列来自 <code>#status/</code> 标签，并简单统计进行中的工作数量。', tag: '看板模块' },
    ],
  },
  visual: {
    label: '可视化思考',
    simple: {
      headline: '在笔记旁边勾画、绘图、梳理想法。',
      intro: '只在项目需要时才打开绘图工具。绘图存为普通文件，其他程序也能打开。',
      bullets: [
        { html: '在平板上用笔手写和绘图；搭在屏幕上的手不会留下痕迹。', tag: '可选' },
        { html: '用白板快速画图示，用画布像在桌上摆卡片一样整理想法。', tag: '可选' },
        { html: '把一条笔记的标题看成思维导图，也能看到笔记之间如何相互链接。', tag: '可选' },
      ],
    },
    headline: '草图、导图和图示，就存在笔记旁边。',
    intro: '只打开你在学习、研究或架构设计中需要的那个视觉工具。每块画布或每幅绘图都存为纯文本、JSON 或标准 SVG。',
    bullets: [
      { html: '支持压感的 <code>.ink.svg</code> 手写页，带防误触、橡皮擦、套索和笔记嵌入，任何浏览器都能查看。', tag: '手写模块' },
      {
        html: '白板运行在离线的独立区域中，自带字体，并可链接到你的笔记。',
        named: '与 Excalidraw 兼容的白板，运行在离线的独立区域中，自带字体，并可链接到你的笔记。',
        tag: '白板模块',
      },
      {
        html: '带 Markdown 卡片的 <code>.canvas</code> 画布，以及从笔记实时绘制的思维导图，支持 OPML 导入和导出。',
        named: '带 Markdown 卡片的 <code>.canvas</code> 画布（JSON Canvas），以及从笔记实时绘制的思维导图，支持 OPML 和 FreeMind 导入和导出。',
        tag: '画布和思维导图模块',
      },
      { html: '一到两层链接深度的局部关系图谱，以及整个文件夹的关系图谱，在后台线程中完成布局。', tag: '关系图谱模块' },
    ],
    more: [
      { html: '每个视觉模块默认关闭，打开之前不加载任何内容。' },
    ],
  },
  local: {
    label: '离线与隐私',
    simple: {
      headline: '你的笔记留在你的设备上。',
      intro: '不用账号，不用注册，没有跟踪。Octapse 从第一次启动起就无需联网。',
      bullets: [
        { html: '如果应用在保存途中关闭，你的笔记也不会损坏。' },
        { html: '删除的笔记会先进入回收站文件夹，大的改动也可以撤销。' },
        { html: '你添加的照片会去掉位置信息。' },
        { html: '把一条笔记变成整洁的 PDF。' },
        { html: '如果你愿意，可以通过自己的服务器让各台设备保持同步。' },
      ],
    },
    headline: '无需账号，保存不怕崩溃，同步可选。',
    intro: '从第一次启动起，一切都能离线使用。在你把某个可选模块指向自己的服务器之前，网络功能一直关闭。',
    bullets: [
      { html: '每次保存都先写入临时文件再重命名，并在保存中途强行结束进程的情况下测试过。删除的笔记进入 <code>.trash/</code>；批量改动前会创建快照，可以撤销。' },
      { html: '恢复时可预览每一处改动；你添加的照片会去掉位置数据。' },
      {
        html: '通过 WebDAV 和 HTTPS 同步到你自己的服务器：发生冲突时保留冲突副本，而不是悄悄覆盖；密码存放在系统钥匙串中。',
        named: '通过 WebDAV 和 HTTPS 同步到你自己的服务器，例如 Nextcloud：发生冲突时保留冲突副本，而不是悄悄覆盖；密码存放在系统钥匙串中。',
        tag: '同步模块',
      },
      { html: 'Typst 预览，并可导出为 Markdown 或用 Typst 生成的 PDF。', tag: 'Typst 与导出' },
    ],
    more: [
      { html: '定时 <code>.zip</code> 备份。', tag: '备份模块' },
      { html: '在 Android 上一步完成速记。' },
    ],
  },
};

export const previews: Previews = {
  cap: '交互式预览。正式发布前会换成真实截图。',
  notes: {
    treeSimple: '里斯本周末',
    treeExpert: '项目与现场概要',
    modes: '编辑或阅读模式',
    edit: { label: '编辑', say: '编辑视图已启用：在纯文件中实时编辑 Markdown。' },
    read: { label: '只读', say: '阅读视图已启用：链接仍可点击。' },
    callout: '备注',
    calloutSimple: '火车票已订好；酒店还需确认。',
    tableSimple: [['项目', '费用', '状态'], ['火车', '64 €', '已预订'], ['酒店', '2 晚', '待确认']],
    calloutExpert: '能源数据和季度盈亏平衡数字已离线核实。',
    tableExpert: [['指标', '数值', '领域'], ['光伏峰值', '108 kW', '能源'], ['盈亏平衡', '800 件', '经济']],
    hints: '键盘提示演示',
    keys: [
      { label: '打开', say: '从列表中打开了一条笔记。' },
      { label: '分屏', say: '在旁边打开了第二条笔记。' },
      { label: '链接', say: '插入了一个指向其他笔记的链接。' },
      { label: '搜索', say: '边输入边搜索所有笔记' },
    ],
    statusSimple: '点击一个字母，直接跳到对应操作，或切换到“只读”。',
    statusExpert: '点击按键提示体验 Ctrl+J 导航，或切换到“只读”模式。',
  },
  tasks: {
    views: '任务视图切换',
    boardSimple: '看板',
    prioSimple: '优先级',
    add: '+ 添加卡片',
    addCards: ['核实 OEE 目标', '发送发票草稿', '检查转子平衡'],
    cols: { next: '待办', doing: '进行中', done: '已完成' },
    cards: { next: ['检查预算', '微电网曲线'], doing: ['梁计算校核'], done: ['第一季度里程碑'] },
    eisen: [
      { q: '马上做', x: '检查每周预算' },
      { q: '安排时间', x: 'BESS 峰值模拟' },
      { q: '交给别人', x: 'S3 工位秒表记录' },
      { q: '以后再说', x: '归档旧报价' },
    ],
    statusSimple: '点击一张卡片让它往前推进，或切换到“优先级”。',
    statusExpert: '点击任意卡片把它移到下一列，或切换到四象限。',
    added: '已添加“{x}”。',
    moved: '已把“{x}”移到“{col}”。',
    done: '已完成',
    open: '未完成',
  },
  graph: {
    treeSimple: '相互链接的笔记',
    treeExpert: '局部链接图谱',
    depth: '图谱深度切换',
    one: { label: '1 层', say: '深度 1：只显示直接链接。' },
    two: { label: '2 层', say: '深度 2：包括相邻的笔记。' },
    aria: '跨领域的交互式链接图谱',
    nodes: {
      weekly: { label: '每周计划', say: '每周计划.md · 连接 4 个领域的中心节点' },
      energy: { label: '微电网-光伏', say: '微电网-光伏.md · 2 个链接 · 120 kWp 调度' },
      beam: { label: '梁计算', say: '梁计算.md · 2 个链接 · 剪力图与弯矩图荷载工况' },
      econ: { label: '单位经济', say: '单位经济.md · 2 个链接 · 盈亏平衡模型' },
      ind: { label: '产线平衡', say: '装配-VSM.md · 1 个链接 · 45 s 节拍产线' },
      daily: { label: '日记', say: '2026-12-17.md · 1 个链接 · 深度 2 的日记' },
    },
    statusSimple: '点击一条笔记，看看它链接到哪些笔记。',
    statusExpert: '每周计划.md · 点击节点，或在 1 层 / 2 层深度之间切换。',
  },
  modules: {
    settings: '设置',
    extras: '附加功能',
    modules: '模块',
    simulate: '模拟保存',
    steps: ['1/4：写入 .tmp（原文件不变）', '2/4：刷新缓冲区并 fsync()', '3/4：原子重命名 .tmp -> .md', '4/4：文件完好（0 次不完整写入）。'],
    names: { planner: '日程', ink: '手写', whiteboard: '白板', graph: '关系图谱', typst: 'Typst PDF', sync: '同步' },
    statusSimple: '已打开：日程和手写。点按开关即可打开或关闭附加功能。',
    statusExpert: '已启用：日程、手写 · 关闭的模块不创建任何索引表。',
    active: '已启用：{x}（{n} 个已关闭）。',
    none: '已启用：仅笔记与任务（可选模块已关闭）。',
    atomic: '原子写入就绪：临时文件 → fsync → 重命名。',
  },
};
