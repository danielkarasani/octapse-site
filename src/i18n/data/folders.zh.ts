// Chinese (Simplified) text of the "Folder ideas" cards (<FolderIdeas />), keyed by the slugs of src/data/folders.ts, which
// stays the English source and holds group, slug and order. Same rules as there: card text short (about 40 Chinese
// characters at most), file extensions unchanged, `tool` shown in the fold-out "Technical details". Terms: src/i18n/GLOSSARY.md.
import type { FolderGroup } from '../../data/folders';
import type { FolderText } from '../strings/folders';

export const groups: Record<FolderGroup, string> = {
  life: '居家与生活',
  study: '学习与教学',
  work: '工作与商务',
  creative: '创作',
  technical: '科学与技术',
};

export const cards: Record<string, FolderText> = {
  // 居家与生活
  'home-family': { name: '家庭', who: '一家人', desc: '共享购物清单、家务、学校日程，还有总也找不到的保修单。', files: ['购物清单.md', '家务.md', '学校日程.md', '壁挂炉保修卡.pdf'], tool: '带 @due 日期的任务' },
  'trip-to-lisbon': { name: '里斯本之旅', who: '旅行者', desc: '行李清单、电子票、每日行程和一张路线草图，在飞机上也能离线查看。', files: ['行李清单.md', '每日行程.md', '电子票.pdf', '路线.ink.svg'], tool: '离线附件' },
  recipes: { name: '菜谱', who: '在家做饭的人', desc: '常做的菜链接到每周菜单；没勾选的食材会出现在任务列表里。', files: ['千层面.md', '每周菜单.md', '食材库存.md'], tool: '链接与反向链接' },
  'health-fitness': { name: '健康与健身', who: '任何人', desc: '训练记录、要问医生的问题和服药提醒，都只留在你自己的设备上。', files: ['训练记录.md', '就诊问题.md', '提醒.md'], tool: '日记' },
  money: { name: '财务', who: '任何人', desc: '每月预算、要取消的订阅和报税材料，私密且离线。', files: ['2027 年预算.md', '订阅服务.md', '报税材料.md'], tool: '纯文本表格' },
  wedding: { name: '婚礼', who: '筹备活动的人', desc: '宾客名单、场地备选、座位草图，还有一直用到大喜之日的待办看板。', files: ['宾客.md', '场地.md', '座位安排.ink.svg', '看板.md'], tool: '看板' },
  // 学习与教学
  semester: { name: '学期', who: '学生', desc: '每节课一条笔记，考试日期集中在一个清单里，还有黑板内容的速写。', files: ['第 01 讲.md', '考试.md', '板书草图.ink.svg'], tool: '日历月视图' },
  thesis: { name: '论文', who: '学生和研究人员', desc: '各章节、链接到文献的阅读笔记，还有让截止日期始终在眼前的时间表。', files: ['第 1 章.md', '参考文献.md', '时间表.md'], tool: '导出为 PDF' },
  'learning-spanish': { name: '学西班牙语', who: '学语言的人', desc: '新单词、语法笔记和每日练习清单，转眼就能搜到。', files: ['词汇.md', '语法.md', '练习.md'], tool: '全文搜索' },
  'lesson-plans': { name: '教案', who: '老师', desc: '每个班的教案、PDF 讲义，以及周一前要准备的事项清单。', files: ['7B 班.md', '讲义.pdf', '周一备课.md'], tool: '每日日程' },
  // 工作与商务
  'job-search': { name: '求职', who: '想转行的人', desc: '求职申请做成卡片，从已投递移到面试，每次交流都有笔记。', files: ['求职申请.md', '面试笔记.md', '简历.pdf'], tool: '看板状态列' },
  'small-shop': { name: '小店', who: '店主', desc: '供应商、要下的订单、营业时间调整，还有橱窗陈列的创意。', files: ['供应商.md', '订货.md', '橱窗创意.ink.svg'], tool: '跨笔记的任务' },
  clients: { name: '客户', who: '自由职业者', desc: '每个客户一条笔记，加上会议纪要和待收发票，按今天的轻重缓急排序。', files: ['罗西面包店.md', '会议纪要.md', '发票.md'], tool: '四象限' },
  meetings: { name: '会议', who: '团队和管理者', desc: '议程和决议都是纯文本；行动项不用复制就成了任务。', files: ['2027-01-12.md', '决议.md', '行动项.md'], tool: 'Day Queue' },
  // 创作
  novel: { name: '小说', who: '写作者', desc: '章节、人物和可以调整顺序的情节大纲；专注模式隐藏其他一切。', files: ['第 03 章.md', '人物.md', '情节.md'], tool: '专注模式与大纲' },
  songwriting: { name: '写歌', who: '音乐人', desc: '歌词、和弦谱、演出曲目和语音小样附件，并排放在一起。', files: ['夜车歌词.md', '和弦.md', '演出曲目.md', '小样.m4a'], tool: '附件' },
  'design-portfolio': { name: '设计作品集', who: '设计师和艺术家', desc: '项目说明、用手写笔画的氛围草图，以及每一轮的反馈。', files: ['海报系列.md', '情绪板.ink.svg', '反馈.md'], tool: '手写笔草图' },
  'content-calendar': { name: '内容日历', who: '内容创作者', desc: '视频选题、脚本和每周发布计划都在一个看板上，从创意到发布。', files: ['选题.md', '第 12 期脚本.md', '发布计划.md'], tool: '看板与日历' },
  // 科学与技术
  'lab-notebook': { name: '实验记录本', who: '科研人员', desc: '带日期的实验记录、公式和结果表格，文件比任何应用都长久。', files: ['2027-02-03.md', '实验方案.md', '结果.md'], tool: '用 KaTeX 写数学公式' },
  'bridge-project': { name: '桥梁项目', who: '工程师', desc: '荷载计算、手绘草图、技术规格，以及设计评审用的任务看板。', files: ['荷载.md', '梁截面.ink.svg', '技术规格.md', '评审.md'], tool: '数学工具栏与 Typst' },
  'side-project': { name: '业余项目', who: '开发者', desc: '架构笔记、代码片段、Bug 清单和发布检查清单，都纳入版本控制。', files: ['架构.md', 'Bug 清单.md', '发布.md'], tool: 'git 里的纯文本文件' },
};
