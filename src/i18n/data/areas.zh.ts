// Chinese (Simplified) text of the 9 tabs of <AreasShowcase />, keyed by the ids of src/data/usecases.ts, which
// stays the English source and holds order and demo hrefs. Code, syntax and file extensions stay as in English;
// terms follow src/i18n/GLOSSARY.md and the app's Chinese term list.
import type { AreaId } from '../../data/usecases';
import type { AreaText } from '../strings/areas';

export const areas: Record<AreaId, AreaText> = {
  everyday: {
    tabLabel: '日常',
    eyebrow: '个人生活与从容规划',
    headline: '购物清单、旅行计划、菜谱和日记，都放在一个安静的文件夹里。',
    simpleDesc: '写普通的清单，做完一项勾一项，照片和菜谱离线存在你自己的手机和电脑上，不用账号，没有广告。',
    expertNote: '核心 Markdown 任务（- [ ] / @due）、追加到日记 ## Time log 下的行、可选的 Day Queue，以及自动去除照片中的 EXIF 位置信息。',
    examples: [
      { title: '每周采购与杂事', desc: '在手机上勾掉条目；完成的行以纯文本保持整齐。', file: '每周计划.md' },
      { title: '旅行与行李清单', desc: '火车时刻、地图和离线照片放在同一个旅行文件夹里。', file: '多洛米蒂徒步.md' },
      { title: '菜谱与家务笔记', desc: '把常做的菜谱、用量和装修提醒链接起来。', file: '菜谱.md' },
    ],
    demoLinks: ['在演示中试试日常笔记'],
  },
  education: {
    tabLabel: '教育',
    eyebrow: '中小学、大学与教学',
    headline: '课堂笔记、阅读摘要和平板上的手写内容，并排放在一起。',
    simpleDesc: '适合学生和老师：每门课一个文件夹，用手写笔画出讲解，离线准备整洁的讲义。',
    expertNote: '按需渲染的 KaTeX 数学公式、原生 Typst .typ 预览（Beta）、支持压感的 .ink.svg 笔记本，以及计划中的 FSRS-6 闪卡。',
    examples: [
      { title: '课堂与研讨课笔记', desc: '把打字写的提纲和平板上手绘的图示结合起来。', file: '课堂笔记.md' },
      { title: '教案与教学大纲', desc: '整理学期主题、作业日期和可打印的讲义。', file: '课程计划.md' },
      { title: '考前复习', desc: '收集重点公式、清单和安静的学习时段。', file: '备考.md' },
    ],
    demoLinks: ['在演示中试试学习笔记'],
  },
  literature: {
    tabLabel: '文学',
    eyebrow: '书籍、论文与人文学科',
    headline: '深入阅读，摘录引文，串联主题，专心写长稿。',
    simpleDesc: '为文学研究者、作者和读者而做：章节、带页码的引文和人物关系彼此链接，保存在经久耐用的纯文本里。',
    expertNote: '双向 [[wikilinks]]、把未链接的提及转为链接、脚注、GFM 表格、专注模式，以及基于标题的思维导图大纲。',
    examples: [
      { title: '书籍与论文笔记', desc: '把原文引用、页码和感想并排记下。', file: '阅读记录.md' },
      { title: '文章与书稿', desc: '在专注模式下隐藏侧边栏，专心写一个章节。', file: '书稿大纲.md' },
      { title: '主题与参考书目', desc: '把作者、母题和来源链接起来，思路随时可以追溯。', file: '文学地图.canvas' },
    ],
    demoLinks: ['打开写作大纲', '试试思维导图视图'],
  },
  design: {
    tabLabel: '设计与艺术',
    eyebrow: '视觉思考者、工作室与创作者',
    headline: '钉住参考图，用笔勾画版式，项目简报就放在作品旁边。',
    simpleDesc: '在开放的视觉画板上摆放图片、色彩笔记和草图，客户反馈和印刷规格则整齐地写下来。',
    expertNote: '无限的 .ink.svg 手写笔画布（防误触、套索、橡皮擦）、.canvas 1.0 画板、离线的白板独立区域，以及本地照片去重。',
    examples: [
      { title: '视觉情绪板', desc: '把草图、笔记和参考图放在同一块画板上。', file: '情绪板.canvas' },
      { title: '快速钢笔小稿', desc: '在开放的 SVG 文件中起草构图或标志，任何地方都能查看。', file: '小稿.ink.svg' },
      { title: '展览与工作室记录', desc: '记下材料成本、装裱尺寸和画廊截止日期。', file: '工作室简报.md' },
    ],
    demoLinks: ['看看视觉画板', '试试白板和手写'],
  },
  music: {
    tabLabel: '音乐',
    eyebrow: '练习记录、歌词与词曲创作',
    headline: '歌词、和弦谱、演出曲目单和平静的练习记录，全部离线保存。',
    simpleDesc: '干净地写下歌词段落，在页边标注速度或调性，勾勒歌曲结构，排练笔记随时在手机或平板上待用。',
    expertNote: '用于对齐和弦谱的等宽块、平静的秒表与番茄钟专注计时器、## Time log 行，以及离线 PDF 导出（Beta）。',
    examples: [
      { title: '词曲与和弦', desc: '歌词、段落顺序和和弦变化在台上依然清晰可读。', file: '歌曲草稿.md' },
      { title: '练习安排', desc: '记录练过的曲目和速度目标，没有吵闹的连续打卡计数。', file: '练习记录.md' },
      { title: '曲目单与演出', desc: '歌曲顺序、器材清单和场地笔记放在同一个文件夹里。', file: '曲目单.md' },
    ],
    demoLinks: ['打开写作与日程'],
  },
  creative: {
    tabLabel: '创作与媒体',
    eyebrow: '内容规划、脚本与讲故事',
    headline: '从容地规划脚本、拍摄、编辑日历和社交媒体帖子。',
    simpleDesc: '借助简单的状态看板、镜头清单和配文，把想法从最初的灵感推进到发布，内容不会消失在某个社交平台里。',
    expertNote: '由 #status/ 标签驱动的看板、平静的 WIP 指示、2x2 四象限优先级矩阵，以及 .canvas 故事板。',
    examples: [
      { title: '编辑日历', desc: '用每周清单跟踪想法从草稿到排期。', file: '内容计划.md' },
      { title: '视频与播客脚本', desc: '把调研笔记、时间戳和嘉宾问题整齐地链接起来。', file: '第 012 期.md' },
      { title: '拍摄清单', desc: '灯光图、场地笔记和配文草稿放在一起。', file: '镜头清单.md' },
    ],
    demoLinks: ['打开内容与看板'],
  },
  business: {
    tabLabel: '商务与职业',
    eyebrow: '工作笔记、财务与求职规划',
    headline: '会议、客户备忘、预算和职业笔记，整理在你自己保存的文件里。',
    simpleDesc: '会议待办、季度假设、作品集草稿和面试准备都存为纯文本，可以备份，也能分享给任何人。',
    expertNote: '相互链接的单位经济模型、Market-BreakEven.ink.svg、今天总览、看板/四象限任务视图，以及可选的 WebDAV 同步（计划中的 Beta）。',
    examples: [
      { title: '会议与跟进', desc: '在任意会议笔记里写下待办，再在同一个队列里统一查看。', file: '客户笔记.md' },
      { title: '经济分析与备忘', desc: '预算、假设和清晰的决策摘要彼此链接。', file: '单位经济.md' },
      { title: '职业与作品集', desc: '长期维护简历草稿、求职信和面试故事。', file: '职业笔记.md' },
    ],
    demoLinks: ['试试经济与商务'],
  },
  software: {
    tabLabel: '软件与计算机',
    eyebrow: '开发者、架构师与研究者',
    headline: 'RFC、运维手册、架构画板和纯文本规格说明，就放在你的工作旁边。',
    simpleDesc: '快速的键盘搜索、整洁的代码块和图示画板，都存在普通文件里，与 Git 和任何编辑器顺畅配合。',
    expertNote: '原生 Rust SQLite FTS5，覆盖 100,000 条笔记；Ctrl+J 键盘提示；temp+rename 原子保存；保留字节的 diff；本地链接图谱。',
    examples: [
      { title: '架构与 RFC', desc: '把技术决策写成可读的 Markdown，与图示放在一起做版本管理。', file: 'API-架构.md' },
      { title: '运维手册', desc: '排障清单快速、可搜索，完全离线。', file: '运维手册.md' },
      { title: '研究论文', desc: '在一张图谱里链接基准测试、算法和系统图。', file: 'System-Board.excalidraw' },
    ],
    demoLinks: ['打开软件与白板'],
  },
  engineering: {
    tabLabel: '工程',
    eyebrow: '能源、机械、工业与控制',
    headline: '选型计算表、方程、结构校核和开放的矢量原理图，汇集在一起。',
    simpleDesc: '为工程师和工科学生做足了深度：计算、元件表、改善（Kaizen）笔记和清晰的图示放在一起，几十年后依然可读。',
    expertNote: '完整的 Tier 1–3 工程深度：KaTeX + Typst（Beta）、.ink.svg 矢量图、GFM 载荷表、看板/四象限、本地图谱，以及零改写的 diff。',
    examples: [
      { title: '能源与微电网', desc: '一起计算光伏阵列、电池调度和日负荷曲线。', file: '微电网调度.ink.svg' },
      { title: '机械与结构', desc: '把梁的剪力图/弯矩图和材料校核记录在一起。', file: '梁-SFD-BMD.ink.svg' },
      { title: '工业与控制', desc: '跟踪装配线节拍平衡、VSM 价值流图和 PID 回路整定。', file: 'PID-回路.ink.svg' },
    ],
    demoLinks: ['能源调度', '梁的 SFD 与 BMD', '产线平衡 VSM', 'PID 控制回路'],
  },
};
