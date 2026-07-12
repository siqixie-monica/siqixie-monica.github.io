(function () {
  const STORAGE_KEY = "site-lang";
  const DEFAULT_LANG = "zh-CN";

  const translations = {
    "zh-CN": {
      "meta.description":
        "谢思琦的学术主页：自然语言处理、教育技术、儿童语言教育、人机交互和多模态话语分析研究。",
      "top":"谢思琦 | 个人主页",
      "nav.aria": "主导航",
      "nav.research": "研究方向",
      "nav.platforms": "平台开发",
      "nav.publications": "主要成果",
      "nav.projects": "科研项目",
      "nav.education": "教育背景",
      "nav.contact": "联系",
      "lang.aria": "语言切换",
      "hero.lead":
        "文学博士（语言学及应用语言学方向），毕业于华中师范大学语言与语言教育研究中心，师从李宇明教授，博士论文围绕儿童语料库数字生态系统展开研究。期间赴比利时鲁汶大学联合培养，合作导师为Geert Brône教授，研究方向为人机交互、多模态话语分析。目前重点关注儿童语料库建设、多模态视角下的儿童与语言智能产品交互、儿童语言发展与教育。硕士毕业于北京师范大学汉语国际教育专业，师从杨泉教授，研究方向为计算语言学、语料库语言学、计算机辅助语言教学。本科毕业于南京师范大学汉语国际教育专业，获文学学士学位。",
      "hero.focus.nlp": "自然语言处理",
      "hero.focus.hci": "人机交互",
      "hero.focus.child": "儿童语言教育",
      "hero.focus.multimodal": "多模态话语分析",
      "hero.focus.aria": "主要研究方向",
      "hero.skills.aria": "技能标签",
      "hero.skill.python": "Python",
      "hero.skill.llm": "LLM 微调",
      "hero.skill.rag": "RAG",
      "hero.skill.agent": "Agent 应用开发",
      "hero.skill.annotation": "标注体系构建",
      "hero.skill.synthetic": "数据合成",
      "hero.skill.quality": "数据质量评估",
      "hero.viewPubs": "查看学术成果",
      "hero.downloadCV": "下载简历",
      "profile.alt": "谢思琦头像",
      "contact.aria": "联系方式",
      "overview.aria": "研究概览",
      "overview.stat1": "10+论文成果",
      "overview.p1":
        "学术论文、报告与会议论文，覆盖 SSCI/SCI、CSCD、CSSCI、EI 等来源，包含 IJHCI、《中文信息学报》等领域顶刊。",
      "overview.stat2": "2+学术研究平台",
      "overview.p2": "独立开发 CorpusFlow 多模态语料标注与分析平台，儿童语言发展智能检索问答系统等学术研究平台",
      "overview.stat3": "4+ 项目",
      "overview.p3": "主持中央高校项目，参与国家社科基金重大、重点、一般项目及省部级课题。",
      "research.title": "研究方向",
      "research.1.title": "儿童语料库数字生态系统",
      "research.1.desc":
        "博士论文围绕儿童语料库数字生态系统，构建“三环一核”理论模型，探索儿童语言发展数据的检索、问答与评估体系。",
      "research.2.title": "自然语言处理与教育技术",
      "research.2.desc":
        "结合 SFT 微调、知识图谱、RAG 与 Agent 技术，开发面向儿童语言研究与教育场景的智能检索问答和应用平台。",
      "research.3.title": "儿童语言智能产品与启发式对话",
      "research.3.desc":
        "围绕儿童语言智能产品交互，构建儿童中心的教育对话系统评估框架，并开发 ExploraTutor 儿童探索式对话数据集。",
      "research.4.title": "人机交互与多模态话语分析",
      "research.4.desc":
        "分析儿童、成人与社交机器人三方互动中的立场建构、情境适应与主体间协同，并延伸至国际中文教育数字化研究。",
      "platforms.title": "平台开发",
      "platforms.intro":
        "围绕儿童语料库数字生态系统建设，开发面向多模态语料管理、智能标注、知识图谱构建与自然语言问答的研究平台。",
      "platform.1.tag": "多模态语料平台",
      "platform.1.title": "CorpusFlow 多模态语料标注与管理平台",
      "platform.1.meta": "ELAN兼容 · AI辅助 · 可视化检索分析 · 团队协作",
      "platform.1.desc":
        "平台定位为多模态研究的智能基础设施，整合项目管理、资源管理、标注工具、检索统计、团队协作和社区论坛，支持研究者在同一工作流中完成多模态数据管理、AI辅助标注与分析、原位分析与协同讨论。",
      "platform.1.features.aria": "CorpusFlow 核心功能",
      "platform.1.feature.1": "视频/音频/图像/文档资源管理",
      "platform.1.feature.2": "多层级时间轴与图谱标注",
      "platform.1.feature.3": "AI 辅助标注与人工修正回流",
      "platform.1.feature.4": "共现分析、统计检验与 20+ 图表",
      "platform.1.feature.5": "ELAN / CSV / JSON / HTML 导入导出",
      "platform.1.detail": "查看详情",
      "platform.2.tag": "图数据库与问答系统",
      "platform.2.title": "全景式儿童语言发展图数据库与检索问答系统",
      "platform.2.meta": "知识图谱 · LLM · GraphRAG · Neo4j",
      "platform.2.desc":
        "系统将儿童语言日记从静态文本转化为可计算的图数据库，通过多智能体架构完成信息抽取、序列索引、原子化分析、格式转换、图谱构建和人物消歧，支持研究者以自然语言提出复杂发展问题并获得结构化答案。",
      "platform.2.features.aria": "儿童语言发展系统核心功能",
      "platform.2.feature.1": "言语、行为、情绪、发展四维原子化分析",
      "platform.2.feature.2": "日记、参与者、场景、序列等实体建模",
      "platform.2.feature.3": "结构、参与、时序、因果和互动关系抽取",
      "platform.2.feature.4": "自然语言问题到 Cypher 查询生成",
      "platform.2.feature.5": "面向语言发展轨迹的智能检索与推理",
      "platform.2.detail": "查看详情",
      "detail.back": "返回平台开发",
      "corpus.meta.description": "CorpusFlow 多模态语料标注与管理平台详情：项目管理、资源管理、AI 辅助标注、检索统计、协作与导出。",
      "corpus.page.title": "CorpusFlow 多模态语料标注与管理平台 | 谢思琦",
      "corpus.hero.title": "CorpusFlow 多模态语料标注与管理平台",
      "corpus.hero.lead": "CorpusFlow 面向人文社科领域的多模态语料研究，提供从项目组织、资源入库、标注协作、AI 辅助分析到检索统计和成果导出的完整工作流。平台目标不是单一标注工具，而是连接研究者、数据、模型和协作过程的智能研究基础设施。",
      "corpus.focus.aria": "平台关键词",
      "corpus.focus.1": "多模态语料管理",
      "corpus.focus.2": "AI 辅助标注",
      "corpus.focus.3": "图谱标注",
      "corpus.focus.4": "协同研究",
      "corpus.hero.image.alt": "CorpusFlow 多层级视频标注界面",
      "corpus.hero.caption": "多层级视频标注界面：视频、时间轴、说话人层级和标注列表在同一工作区联动。",
      "corpus.info.1.title": "平台定位",
      "corpus.info.1.desc": "围绕多模态语料的采集、标注、管理和分析，构建本地优先、可协作、可扩展的研究工作台。",
      "corpus.info.2.title": "核心能力",
      "corpus.info.2.desc": "支持视频、音频、图像、文档等资源管理，提供毫秒级时间轴标注、多层级标签体系、图谱关系标注和 AI 辅助标注。",
      "corpus.info.3.title": "研究价值",
      "corpus.info.3.desc": "把分散的文件、标注、统计和讨论整合到统一平台中，减少语料处理中的重复劳动，并保留可追溯的人工校对记录。",
      "corpus.workflow.title": "从数据入库到学术呈现的完整流程",
      "corpus.workflow.desc": "平台按真实研究流程组织模块：先建立项目和团队权限，再导入多模态资源，随后完成多层级标注、AI 辅助分析、人工修正回流，最终通过统计分析和多格式导出支撑论文写作与成果展示。",
      "corpus.flow.1.title": "项目管理",
      "corpus.flow.1.desc": "创建语料项目、组织团队成员、分配权限并同步研究进度。",
      "corpus.flow.2.title": "资源管理",
      "corpus.flow.2.desc": "批量上传视频、音频、图像与文档，自动提取元数据并进行哈希校验。",
      "corpus.flow.3.title": "标注分析",
      "corpus.flow.3.desc": "使用时间轴、图谱标注和 AI 辅助标注生成结构化多模态数据。",
      "corpus.flow.4.title": "检索导出",
      "corpus.flow.4.desc": "进行内容检索、共现分析、统计检验，并导出 ELAN、CSV、JSON 或 HTML。",
      "corpus.modules.title": "主要功能模块",
      "corpus.module.1.title": "项目与团队协作",
      "corpus.module.1.desc": "支持项目创建、语料库组织、团队权限控制、进度追踪和跨地域协作，适合多人共同维护同一批研究语料。",
      "corpus.module.2.title": "资源管理与预览",
      "corpus.module.2.desc": "提供多格式资源入库、智能扫描、批量上传、筛选搜索、资源预览和元数据编辑，解决语料文件分散的问题。",
      "corpus.module.3.title": "AI 辅助标注与校对回流",
      "corpus.module.3.desc": "支持有样本和无样本提示配置，自动生成标注建议，并记录人工修正，进一步总结常见错误类型和修正提示。",
      "corpus.module.4.title": "检索统计与可视化",
      "corpus.module.4.desc": "支持频次、时长、分布、互信息、卡方检验、时间重叠、序列模式和层级构成分析，并提供热力图、桑基图、网络图等图表。",
      "corpus.screens.title": "界面与功能展示",
      "corpus.screen.1.alt": "CorpusFlow 资源预览界面",
      "corpus.screen.1.caption": "资源管理模块支持文件列表、元数据查看和视频资源预览。",
      "corpus.screen.2.alt": "CorpusFlow 内容检索与片段预览界面",
      "corpus.screen.2.caption": "检索统计模块可按关键词定位语料片段，并直接预览对应视频和标注。",
      "corpus.screen.3.alt": "CorpusFlow 多格式导出设置界面",
      "corpus.screen.3.caption": "导出模块支持按时间片段和标注层级生成图文材料，服务论文中的对话摘录展示。",
      "corpus.screen.4.alt": "CorpusFlow 共现分析界面",
      "corpus.screen.4.caption": "共现分析用于观察不同标注层级在时间维度和序列维度上的关联。",
      "graph.meta.description": "全景式儿童语言发展图数据库与检索问答系统详情：多智能体架构、知识图谱、GraphRAG、Cypher 查询和语言发展推理。",
      "graph.page.title": "全景式儿童语言发展图数据库与检索问答系统 | 谢思琦",
      "graph.hero.title": "全景式儿童语言发展图数据库与检索问答系统",
      "graph.hero.lead": "系统面向儿童语言发展长期追踪数据，将日记文本转化为结构化知识图谱，并结合大语言模型完成自然语言问题理解、Cypher 查询生成、图谱检索和推理式回答。它试图解决传统关键词检索无法处理语义关系、发展轨迹和多维关联的问题。",
      "graph.focus.aria": "系统关键词",
      "graph.focus.1": "儿童语言发展",
      "graph.focus.2": "知识图谱",
      "graph.focus.3": "多智能体",
      "graph.focus.4": "智能问答",
      "graph.hero.image.alt": "儿童语言发展图数据库检索结果图谱界面",
      "graph.hero.caption": "检索结果图谱：将日记、参与者、场景、序列与原子信息组织为可交互的关系网络。",
      "graph.info.1.title": "研究问题",
      "graph.info.1.desc": "传统语料库检索通常依赖关键词或正则表达式，难以回答“某种能力何时出现”“情绪与行为如何关联”等发展性问题。",
      "graph.info.2.title": "系统思路",
      "graph.info.2.desc": "先把原始日记进行结构化分解和原子化分析，再重组为知识图谱，最后通过 LLM 与 GraphRAG 支持自然语言问答。",
      "graph.info.3.title": "应用方向",
      "graph.info.3.desc": "服务儿童语言发展研究、个体发展轨迹追踪、语言能力测评、临床筛查和早期干预工具设计。",
      "graph.arch.title": "从静态日记到可计算图谱",
      "graph.arch.desc": "系统把儿童语言发展记录拆解为细粒度信息单元，并保留时间、人物、场景和原文位置等上下文。通过图数据库，研究者不仅能找句子，还能追踪人物关系、互动对象、言语行为、情绪状态和发展里程碑之间的连接。",
      "graph.flow.1.title": "信息抽取",
      "graph.flow.1.desc": "从原始日记文本抽取元信息、场景、序列、言语、行为和情绪。",
      "graph.flow.2.title": "序列索引",
      "graph.flow.2.desc": "建立场景和序列层级，记录参与者、对象、行号范围和原文锚点。",
      "graph.flow.3.title": "原子分析",
      "graph.flow.3.desc": "完成语言、行为、情绪、发展四个维度的细粒度标注。",
      "graph.flow.4.title": "图谱问答",
      "graph.flow.4.desc": "导入 Neo4j 后，将自然语言问题转为 Cypher 查询并组织答案。",
      "graph.agents.title": "多智能体处理链",
      "graph.agent.1.title": "信息抽取智能体",
      "graph.agent.1.desc": "将日记文本拆分为结构化 JSON，抽取场景、参与者、序列、言语内容、行为描述和情绪状态。",
      "graph.agent.2.title": "序列索引智能体",
      "graph.agent.2.desc": "构建层级索引和关系网络，支持从日记到场景、从场景到序列、从序列到原子节点的追踪。",
      "graph.agent.3.title": "原子化分析智能体",
      "graph.agent.3.desc": "围绕语言分析、行为识别、情绪状态和发展评估四个维度生成可检索、可统计的结构化信息。",
      "graph.agent.4.title": "图谱构建与问答智能体",
      "graph.agent.4.desc": "完成 JSON 到 Neo4j 的图谱构建，并根据自然语言问题生成查询意图、Cypher 语句和自然语言答案。",
      "graph.model.title": "实体与关系设计",
      "graph.model.desc": "系统建模的实体包括日记、参与者、场景、序列、言语、行为、情感和发展阶段。关系类型覆盖包含关系、参与关系、说话对象、行为对象、情绪表达、时序关系、因果关系、互动关系和文本锚点，从而让儿童语言发展数据具备跨维度检索和推理能力。",
      "graph.model.image.alt": "Neo4J图谱界面",
      "graph.model.caption": "系统支持将日记中的场景、序列和原子信息转化为结构化数据，从而构建图数据库",
      "graph.screens.title": "检索与问答展示",
      "graph.screen.1.alt": "精准检索引擎界面",
      "graph.screen.1.caption": "精准检索模式支持用自然语言辅助生成查询参数，再执行结构化检索。",
      "graph.screen.2.alt": "检索结果图谱界面",
      "graph.screen.2.caption": "结果图谱把匹配节点、上下文序列和相关日记记录组织为可视化网络。",
      "graph.screen.3.alt": "认知推理问答界面",
      "graph.screen.3.caption": "认知推理模式支持回答“什么时候会翻身”等发展时间点问题，并引用日记证据。",
      "graph.screen.4.alt": "儿童语言发展系统结构化数据展示",
      "graph.screen.4.caption": "认知推理模式可以在图谱检索结果基础上生成面向研究问题的结构化分析报告。",
      "publications.title": "主要学术成果",
      "pub.1.desc":
        "基于家庭访谈和学前儿童家庭实证调查，构建智能机器人儿童语言交互能力评价体系，提出面向未来儿童机器人的设计原则。",
      "pub.2.title": "ExploraTutor: 融合多元教育理论的儿童启发式对话数据集",
      "pub.2.venue": "中文信息学报 · 北大核心 / CSCD / CCF-T1",
      "pub.2.desc":
        "提出“理论-实践-数据-模型”的儿童启发式对话赋能路径，构建融合支架理论、探究式学习与图式理论的数据集。",
      "pub.3.title": "儿童智能产品“使用说明”调查",
      "pub.3.venue": "中国语言生活状况报告 2025",
      "pub.3.desc":
        "调查 45 种儿童智能产品使用说明，评估适龄提示、安全警告、无障碍设计和交互拓展等语言服务问题。",
      "pub.4.title": "儿童语言智能产品的交互语言研究",
      "pub.4.venue": "天津师范大学学报（社会科学版）· CSSCI 扩展版",
      "pub.4.desc":
        "从互动性、针对性、社会性、安全性和发展性考察儿童语言智能产品的交互语言质量。",
      "pub.5.venue": "Lecture Notes in Computer Science · Springer Nature · EI 检索",
      "pub.5.desc":
        "以学前儿童赞赏表达为个案，基于图式理论分析语言行为、图式类型与情感强度之间的关系。",
      "pub.6.venue": "Lecture Notes in Computer Science · Springer Nature · EI 检索",
      "pub.6.desc":
        "结合句法规则和 SBERT 模型处理汉语歧义结构，实验正确率和召回率均达到 90% 以上。",
      "pub.download": "下载完整成果介绍",
      "projects.title": "科研项目",
      "project.1.tag": "主持",
      "project.1.title": "儿童语言智能产品的语言交互研究",
      "project.1.meta": "中央高校基本科研业务费资助（优创项目） · 2023.06-2024.06",
      "project.1.desc":
        "负责项目统筹、问卷访谈设计、数据分析、模型训练与平台设计；采集儿童与教育机器人交互视频，构建规范化多模态数据标注体系并完成 ELAN 标注。",
      "project.2.tag": "小组负责人",
      "project.2.title": "国际中文教育低龄化研究",
      "project.2.meta": "国家社科基金重大项目子课题 · 2024.01-",
      "project.2.desc":
        "参与“对标国际中文教育的二语习得理论创新研究”，负责数字化小组进展规划、研究方案设计、问卷访谈数据收集与分析。",
      "project.3.tag": "项目成员",
      "project.3.title": "中国学前儿童语料库建设及运作研究",
      "project.3.meta": "国家社科基金重点项目 · 2019.12-2024.09",
      "project.3.desc":
        "参与儿童语言语料标注、结构化处理和建库工作，基于 GraphRAG 技术开发儿童语言研究检索问答系统。",
      "project.4.tag": "主要参与",
      "project.4.title": "基于人工智能的短语结构句法关系判定方法研究",
      "project.4.meta": "国家社科基金一般项目 · 2021.12-2024.09",
      "project.4.desc":
        "负责语料搜集、清洗、词性标注、结构提取和短语结构关系标注分析，相关论文收录于 Springer 论文集。",
      "education.title": "教育经历",
      "edu.1.title": "华中师范大学语言与语言教育研究中心 · 博士",
      "edu.1.desc":
        "中国语言文学；导师：李宇明教授；研究方向：自然语言处理、教育技术、儿童语言教育。博士论文：儿童语料库数字生态系统研究。",
      "edu.2.title": "KU Leuven 荷语鲁汶大学语言学系 · 联合培养",
      "edu.2.desc":
        "国家建设高水平大学公派研究生项目；导师：Geert Brône 教授；研究方向：人机交互、多模态话语分析。",
      "edu.3.title": "北京师范大学国际中文教育学院 · 硕士",
      "edu.3.desc":
        "汉语国际教育；导师：杨泉教授；研究方向：国际中文教育、计算语言学、语料库语言学。",
      "edu.4.title": "南京师范大学国际文化教育学院 · 本科",
      "edu.4.desc": "汉语国际教育；获“校三好学生”称号。",
      "contact.title": "欢迎合作",
      "contact.intro":
        "欢迎围绕自然语言处理、教育技术、儿童语言教育、儿童-机器人互动和多模态语料分析等方向交流合作。"
    },
    en: {
      "meta.description":
        "Academic homepage of Siqi Xie: research on NLP, educational technology, child language education, human-computer interaction, and multimodal discourse analysis.",
      "top":"Siqi Xie | Homepage",
      "nav.aria": "Main navigation",
      "nav.research": "Interests",
      "nav.platforms": "Platforms",
      "nav.publications": "Publications",
      "nav.projects": "Projects",
      "nav.education": "Education",
      "nav.contact": "Contact",
      "lang.aria": "Language switcher",
      "hero.lead":
        "PhD in Literature (Linguistics and Applied Linguistics), graduated from the Research Center for Language and Language Education at Central China Normal University, under the supervision of Professor Li Yuming. The doctoral dissertation focused on research concerning digital ecosystems for child language corpora. During this period, I pursued joint training at KU Leuven, Belgium, with Professor Geert Brône as the collaborating supervisor, researching human-computer interaction and multimodal discourse analysis. Current research interests include the construction of child language corpora, child interaction with intelligent language products from a multimodal perspective, and child language development and education. I obtained a Master's degree in Teaching Chinese as a Second Language from Beijing Normal University, under the supervision of Professor Yang Quan, with research interests in computational linguistics, corpus linguistics, and computer-assisted language teaching. Before this, I earned a Bachelor of Arts degree in Teaching Chinese to Speakers of Other Languages from Nanjing Normal University.",
      "hero.focus.nlp": "Natural Language Processing",
      "hero.focus.hci": "Human-Computer Interaction",
      "hero.focus.child": "Child Language Education",
      "hero.focus.multimodal": "Multimodal Discourse Analysis",
      "hero.focus.aria": "Main research areas",
      "hero.skills.aria": "Skill tags",
      "hero.skill.python": "Python",
      "hero.skill.llm": "LLM Fine-Tuning",
      "hero.skill.rag": "RAG",
      "hero.skill.agent": "Agent Application Development",
      "hero.skill.annotation": "Annotation Schema Design",
      "hero.skill.synthetic": "Data Synthesis",
      "hero.skill.quality": "Data Quality Evaluation",
      "hero.viewPubs": "View Publications",
      "hero.downloadCV": "Download CV",
      "profile.alt": "Portrait of Siqi Xie",
      "contact.aria": "Contact",
      "overview.aria": "Research overview",
      "overview.stat1": "10+ Publications",
      "overview.p1":
        "Journal articles, reports, and conference papers indexed in SSCI/SCI, CSCD, CSSCI, EI, and other sources, including top venues such as IJHCI and Journal of Chinese Information Processing.",
      "overview.stat2": "2+ Research Platforms",
      "overview.p2":
        "Develop CorpusFlow multimodal corpus annotation and analysis platform, and intelligent retrieval and Q&A system for child language development.",
      "overview.stat3": "4+ Projects",
      "overview.p3":
        "Principal investigator on a university-funded project; contributor to major, key, and general National Social Science Fund projects and provincial-level grants.",
      "research.title": "Research Interests",
      "research.1.title": "Digital Ecosystem for Child Corpora",
      "research.1.desc":
        "Doctoral dissertation on a digital ecosystem for child corpora, proposing a \"three rings, one core\" theoretical model and exploring retrieval, Q&A, and evaluation systems for child language development data.",
      "research.2.title": "NLP and Educational Technology",
      "research.2.desc":
        "Integrates SFT fine-tuning, knowledge graphs, RAG, and agent technologies to build intelligent retrieval, Q&A, and application platforms for child language research and education.",
      "research.3.title": "Child Language AI Products and Exploratory Dialogue",
      "research.3.desc":
        "Studies interaction with child language AI products, develops a child-centered evaluation framework for educational dialogue systems, and builds the ExploraTutor exploratory dialogue dataset for children.",
      "research.4.title": "HCI and Multimodal Discourse Analysis",
      "research.4.desc":
        "Analyzes stance construction, situational adaptation, and intersubjectivity in triadic interactions among children, adults, and social robots, extending to digital research in international Chinese language education.",
      "platforms.title": "Platform Development",
      "platforms.intro":
        "Develops research platforms for multimodal corpus management, intelligent annotation, knowledge graph construction, and natural-language Q&A as part of a digital ecosystem for child corpora.",
      "platform.1.tag": "Multimodal Corpus Platform",
      "platform.1.title": "CorpusFlow: Multimodal Corpus Annotation and Management Platform",
      "platform.1.meta": "ELAN Compatibility · AI-Assisted · Visual Search and Analysis",
      "platform.1.desc":
        "Positioned as intelligent research infrastructure for the humanities and social sciences, CorpusFlow integrates project management, resource management, annotation tools, retrieval and statistics, team collaboration, and community discussion so researchers can manage multimodal data, use AI-assisted annotation, analyze data in context, and collaborate within one workflow.",
      "platform.1.features.aria": "Core CorpusFlow features",
      "platform.1.feature.1": "Video, audio, image, and document resource management",
      "platform.1.feature.2": "Multi-level timeline and graph annotation",
      "platform.1.feature.3": "AI-assisted annotation with human correction feedback",
      "platform.1.feature.4": "Co-occurrence analysis, statistical tests, and 20+ charts",
      "platform.1.feature.5": "ELAN / CSV / JSON / HTML import and export",
      "platform.1.detail": "View Details",
      "platform.2.tag": "Graph Database and Q&A System",
      "platform.2.title": "Panoramic Child Language Development Graph Database and Retrieval Q&A System",
      "platform.2.meta": "Knowledge Graph · LLM · GraphRAG · Neo4j",
      "platform.2.desc":
        "The system transforms child language diaries from static text into a computable graph database. Its multi-agent architecture handles information extraction, sequence indexing, atomic analysis, format conversion, graph construction, and participant disambiguation, enabling researchers to ask complex developmental questions in natural language and receive structured answers.",
      "platform.2.features.aria": "Core child language development system features",
      "platform.2.feature.1": "Four-dimensional atomic analysis of speech, behavior, emotion, and development",
      "platform.2.feature.2": "Entity modeling for diaries, participants, scenes, and sequences",
      "platform.2.feature.3": "Extraction of structural, participation, temporal, causal, and interaction relations",
      "platform.2.feature.4": "Natural-language questions converted into Cypher queries",
      "platform.2.feature.5": "Intelligent retrieval and reasoning over language development trajectories",
      "platform.2.detail": "View Details",
      "detail.back": "Back to Platform Development",
      "corpus.meta.description": "Details of CorpusFlow, a multimodal corpus annotation and management platform covering project management, resource management, AI-assisted annotation, retrieval, statistics, collaboration, and export.",
      "corpus.page.title": "CorpusFlow: Multimodal Corpus Annotation and Management Platform | Siqi Xie",
      "corpus.hero.title": "CorpusFlow: Multimodal Corpus Annotation and Management Platform",
      "corpus.hero.lead": "CorpusFlow is designed for multimodal corpus research in the humanities and social sciences. It provides an end-to-end workflow from project organization, resource ingestion, annotation collaboration, and AI-assisted analysis to retrieval, statistics, and research output export. The platform is not intended as a single-purpose annotation tool, but as intelligent research infrastructure connecting researchers, data, models, and collaboration processes.",
      "corpus.focus.aria": "Platform keywords",
      "corpus.focus.1": "Multimodal Corpus Management",
      "corpus.focus.2": "AI-Assisted Annotation",
      "corpus.focus.3": "Graph Annotation",
      "corpus.focus.4": "Collaborative Research",
      "corpus.hero.image.alt": "CorpusFlow multi-level video annotation interface",
      "corpus.hero.caption": "Multi-level video annotation interface: video, timeline, speaker tiers, and annotation lists are linked in one workspace.",
      "corpus.info.1.title": "Platform Positioning",
      "corpus.info.1.desc": "A local-first, collaborative, and extensible research workspace for collecting, annotating, managing, and analyzing multimodal corpora.",
      "corpus.info.2.title": "Core Capabilities",
      "corpus.info.2.desc": "Supports video, audio, image, and document resources, with millisecond-level timeline annotation, multi-level label systems, graph relation annotation, and AI-assisted annotation.",
      "corpus.info.3.title": "Research Value",
      "corpus.info.3.desc": "Integrates dispersed files, annotations, statistics, and discussion into one platform, reducing repetitive corpus processing work while preserving traceable human correction records.",
      "corpus.workflow.title": "A Complete Workflow from Data Ingestion to Academic Presentation",
      "corpus.workflow.desc": "The platform follows real research workflows: create projects and team permissions, import multimodal resources, conduct multi-level annotation and AI-assisted analysis, feed human corrections back into the workflow, and finally support paper writing and research presentation through statistics and multi-format export.",
      "corpus.flow.1.title": "Project Management",
      "corpus.flow.1.desc": "Create corpus projects, organize team members, assign permissions, and synchronize research progress.",
      "corpus.flow.2.title": "Resource Management",
      "corpus.flow.2.desc": "Batch upload video, audio, images, and documents, automatically extract metadata, and perform hash verification.",
      "corpus.flow.3.title": "Annotation and Analysis",
      "corpus.flow.3.desc": "Use timelines, graph annotation, and AI-assisted annotation to produce structured multimodal data.",
      "corpus.flow.4.title": "Retrieval and Export",
      "corpus.flow.4.desc": "Run content retrieval, co-occurrence analysis, and statistical tests, then export to ELAN, CSV, JSON, or HTML.",
      "corpus.modules.title": "Main Functional Modules",
      "corpus.module.1.title": "Project and Team Collaboration",
      "corpus.module.1.desc": "Supports project creation, corpus organization, team permission control, progress tracking, and cross-location collaboration for teams maintaining the same research corpus.",
      "corpus.module.2.title": "Resource Management and Preview",
      "corpus.module.2.desc": "Provides multi-format resource ingestion, intelligent scanning, batch upload, filtering and search, resource preview, and metadata editing to solve fragmented corpus file management.",
      "corpus.module.3.title": "AI-Assisted Annotation and Correction Feedback",
      "corpus.module.3.desc": "Supports few-shot and zero-shot prompt configuration, automatically generates annotation suggestions, records human corrections, and summarizes common error types and correction prompts.",
      "corpus.module.4.title": "Retrieval, Statistics, and Visualization",
      "corpus.module.4.desc": "Supports frequency, duration, distribution, mutual information, chi-square testing, temporal overlap, sequence patterns, and hierarchical composition analysis, with charts such as heatmaps, Sankey diagrams, and network graphs.",
      "corpus.screens.title": "Interface and Feature Showcase",
      "corpus.screen.1.alt": "CorpusFlow resource preview interface",
      "corpus.screen.1.caption": "The resource management module supports file lists, metadata inspection, and video resource preview.",
      "corpus.screen.2.alt": "CorpusFlow content retrieval and segment preview interface",
      "corpus.screen.2.caption": "The retrieval and statistics module locates corpus segments by keyword and previews the corresponding video and annotation directly.",
      "corpus.screen.3.alt": "CorpusFlow multi-format export settings interface",
      "corpus.screen.3.caption": "The export module generates illustrated materials by time segment and annotation tier, supporting dialogue excerpts in academic papers.",
      "corpus.screen.4.alt": "CorpusFlow co-occurrence analysis interface",
      "corpus.screen.4.caption": "Co-occurrence analysis helps examine relationships between annotation tiers across temporal and sequential dimensions.",
      "graph.meta.description": "Details of a panoramic child language development graph database and retrieval Q&A system using multi-agent architecture, knowledge graphs, GraphRAG, Cypher queries, and developmental reasoning.",
      "graph.page.title": "Panoramic Child Language Development Graph Database and Retrieval Q&A System | Siqi Xie",
      "graph.hero.title": "Panoramic Child Language Development Graph Database and Retrieval Q&A System",
      "graph.hero.lead": "The system targets longitudinal child language development data by transforming diary texts into a structured knowledge graph. It combines large language models with natural-language question understanding, Cypher query generation, graph retrieval, and reasoning-based answers. It addresses limitations of traditional keyword retrieval in semantic relations, developmental trajectories, and multidimensional association queries.",
      "graph.focus.aria": "System keywords",
      "graph.focus.1": "Child Language Development",
      "graph.focus.2": "Knowledge Graph",
      "graph.focus.3": "Multi-Agent Pipeline",
      "graph.focus.4": "Intelligent Q&A",
      "graph.hero.image.alt": "Child language development graph database retrieval result graph interface",
      "graph.hero.caption": "Retrieval result graph: diaries, participants, scenes, sequences, and atomic information are organized into an interactive relation network.",
      "graph.info.1.title": "Research Problem",
      "graph.info.1.desc": "Traditional corpus retrieval usually depends on keywords or regular expressions, making it difficult to answer developmental questions such as when a capability emerges or how emotions and behaviors are related.",
      "graph.info.2.title": "System Approach",
      "graph.info.2.desc": "The system first performs structural decomposition and atomic analysis on raw diaries, then reorganizes them into a knowledge graph, and finally supports natural-language Q&A through LLMs and GraphRAG.",
      "graph.info.3.title": "Application Directions",
      "graph.info.3.desc": "Supports child language development research, individual trajectory tracking, language ability assessment, clinical screening, and early intervention tool design.",
      "graph.arch.title": "From Static Diaries to Computable Graphs",
      "graph.arch.desc": "The system decomposes child language development records into fine-grained information units while preserving time, participants, scenes, and source-text anchors. With a graph database, researchers can go beyond finding sentences to tracing participant relations, interaction targets, speech acts, emotional states, and developmental milestones.",
      "graph.flow.1.title": "Information Extraction",
      "graph.flow.1.desc": "Extract metadata, scenes, sequences, speech, behavior, and emotion from raw diary texts.",
      "graph.flow.2.title": "Sequence Indexing",
      "graph.flow.2.desc": "Build scene and sequence hierarchies, recording participants, objects, line ranges, and source-text anchors.",
      "graph.flow.3.title": "Atomic Analysis",
      "graph.flow.3.desc": "Produce fine-grained annotations across language, behavior, emotion, and development.",
      "graph.flow.4.title": "Graph Q&A",
      "graph.flow.4.desc": "After importing data into Neo4j, convert natural-language questions into Cypher queries and organize answers.",
      "graph.agents.title": "Multi-Agent Processing Pipeline",
      "graph.agent.1.title": "Information Extraction Agent",
      "graph.agent.1.desc": "Splits diary text into structured JSON and extracts scenes, participants, sequences, speech content, behavior descriptions, and emotional states.",
      "graph.agent.2.title": "Sequence Indexing Agent",
      "graph.agent.2.desc": "Builds hierarchical indexes and relation networks, enabling tracing from diaries to scenes, scenes to sequences, and sequences to atomic nodes.",
      "graph.agent.3.title": "Atomic Analysis Agent",
      "graph.agent.3.desc": "Generates searchable and statistically analyzable structured information across language analysis, behavior recognition, emotional state, and developmental assessment.",
      "graph.agent.4.title": "Graph Construction and Q&A Agent",
      "graph.agent.4.desc": "Constructs the Neo4j graph from JSON and generates query intent, Cypher statements, and natural-language answers from user questions.",
      "graph.model.title": "Entity and Relation Design",
      "graph.model.desc": "The modeled entities include diaries, participants, scenes, sequences, speech, behavior, emotion, and developmental stages. Relation types cover containment, participation, addressee, action target, emotional expression, temporal order, causality, interaction, and text anchors, enabling cross-dimensional retrieval and reasoning over child language development data.",
      "graph.model.image.alt": "Neo4J Graph Database Interface",
      "graph.model.caption": "The result graph organizes matched nodes, contextual sequences, and related diary records into a graph database.",
      "graph.screens.title": "Retrieval and Q&A Showcase",
      "graph.screen.1.alt": "Precision retrieval engine interface",
      "graph.screen.1.caption": "Precision retrieval mode supports natural-language-assisted parameter generation before executing structured retrieval.",
      "graph.screen.2.alt": "Retrieval result graph interface",
      "graph.screen.2.caption": "The cognitive reasoning mode can generate structured analytical reports for research questions based on graph retrieval results.",
      "graph.screen.3.alt": "Cognitive reasoning Q&A interface",
      "graph.screen.3.caption": "Cognitive reasoning mode answers developmental time-point questions such as when a child learned to roll over, with diary evidence.",
      "graph.screen.4.alt": "Structured data display in the child language development system",
      "graph.screen.4.caption": "The system transforms scenes, sequences, and atomic information from diaries into structured data for graph construction.",
      "publications.title": "Main Publications",
      "pub.1.desc":
        "Based on family interviews and empirical surveys of preschool families, develops an evaluation framework for child–robot language interaction and proposes design principles for future child-oriented robots.",
      "pub.2.title":
        "ExploraTutor: A Dataset for Children's Exploratory Dialogue Integrating Multiple Educational Theories",
      "pub.2.venue": "Journal of Chinese Information Processing · CSCD / CCF-T1",
      "pub.2.desc":
        "Proposes a \"theory–practice–data–model\" pathway for child exploratory dialogue and builds a dataset integrating scaffolding theory, inquiry-based learning, and schema theory.",
      "pub.3.title": 'Survey of "User Manuals" for Children\'s Smart Products',
      "pub.3.venue": "Language Situation in China: 2025",
      "pub.3.desc":
        "Surveys user manuals of 45 children's smart products, evaluating age-appropriate guidance, safety warnings, accessibility design, and interaction-related language services.",
      "pub.4.title": "Interaction Language in Children's Language Smart Products",
      "pub.4.venue":
        "Journal of Tianjin Normal University (Social Sciences Edition) · CSSCI Extended",
      "pub.4.desc":
        "Examines interaction language quality in child language smart products across interactivity, specificity, sociality, safety, and developmental support.",
      "pub.5.venue": "Lecture Notes in Computer Science · Springer Nature · EI indexed",
      "pub.5.desc":
        "Case study of a preschool child's compliment expressions using schema theory to analyze language behavior, schema types, and emotional intensity.",
      "pub.6.venue": "Lecture Notes in Computer Science · Springer Nature · EI indexed",
      "pub.6.desc":
        "Combines syntactic rules and the SBERT model to disambiguate Chinese structures, achieving over 90% precision and recall in experiments.",
      "pub.download": "Download Full Publication List",
      "projects.title": "Research Projects",
      "project.1.tag": "PI",
      "project.1.title": "Language Interaction in Child Language Smart Products",
      "project.1.meta":
        "Fundamental Research Funds for the Central Universities (Innovation Grant) · 2023.06–2024.06",
      "project.1.desc":
        "Led project coordination, survey and interview design, data analysis, model training, and platform design; collected child–robot interaction videos and built a standardized multimodal annotation workflow in ELAN.",
      "project.2.tag": "Group Lead",
      "project.2.title": "Research on the Young Learner Turn in International Chinese Education",
      "project.2.meta": "Sub-project, Major NSFC Grant · 2024.01–",
      "project.2.desc":
        "Contributed to theory innovation in SLA for international Chinese education; led digital subgroup planning, research design, and survey/interview data collection and analysis.",
      "project.3.tag": "Member",
      "project.3.title": "Construction and Operation of a Chinese Preschool Child Corpus",
      "project.3.meta": "Key NSFC Project · 2019.12–2024.09",
      "project.3.desc":
        "Participated in child language corpus annotation, structuring, and database construction; developed a GraphRAG-based retrieval and Q&A system for child language research.",
      "project.4.tag": "Key Contributor",
      "project.4.title": "AI-Based Methods for Phrasal Syntactic Relation Identification",
      "project.4.meta": "General NSFC Project · 2021.12–2024.09",
      "project.4.desc":
        "Responsible for corpus collection, cleaning, POS tagging, structure extraction, and phrasal relation annotation; related papers published in Springer proceedings.",
      "education.title": "Education",
      "edu.1.title":
        "Research Center of Language and Language Education, CCNU · Ph.D.",
      "edu.1.desc":
        "Chinese Language and Literature; advisor: Prof. Li Yuming; research: NLP, educational technology, child language education. Dissertation: Digital ecosystem for child corpora.",
      "edu.2.title": "Department of Linguistics, KU Leuven · Joint Ph.D.",
      "edu.2.desc":
        "China Scholarship Council joint Ph.D. program; advisor: Prof. Geert Brône; research: HCI and multimodal discourse analysis.",
      "edu.3.title": "College of International Chinese Language Education, BNU · M.A.",
      "edu.3.desc":
        "Teaching Chinese to Speakers of Other Languages; advisor: Prof. Yang Quan; research: international Chinese education, computational linguistics, corpus linguistics.",
      "edu.4.title": "College of International Cultural Education, NJNU · B.A.",
      "edu.4.desc":
        "Teaching Chinese to Speakers of Other Languages; awarded \"University Merit Student.\"",
      "contact.title": "Open to Collaboration",
      "contact.intro":
        "Open to collaboration on NLP, educational technology, child language education, child–robot interaction, and multimodal corpus analysis."
    }
  };

  function getStoredLang() {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === "en" || stored === "zh-CN" ? stored : DEFAULT_LANG;
  }

  function applyLanguage(lang) {
    const locale = translations[lang] ? lang : DEFAULT_LANG;
    const strings = translations[locale];

    document.documentElement.lang = locale === "en" ? "en" : "zh-CN";

    const meta = document.querySelector('meta[name="description"]');
    if (meta && strings["meta.description"]) {
      meta.setAttribute("content", strings["meta.description"]);
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      const value = strings[key];
      if (value === undefined) {
        return;
      }

      const attr = el.getAttribute("data-i18n-attr");
      if (attr) {
        el.setAttribute(attr, value);
      } else {
        el.textContent = value;
      }
    });

    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      const isActive = btn.getAttribute("data-lang") === locale;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    localStorage.setItem(STORAGE_KEY, locale);
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLanguage(getStoredLang());

    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.getAttribute("data-lang"));
      });
    });
  });
})();
