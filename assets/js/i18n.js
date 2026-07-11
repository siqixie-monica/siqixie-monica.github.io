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
      "nav.publications": "主要成果",
      "nav.projects": "科研项目",
      "nav.education": "教育背景",
      "nav.contact": "联系",
      "lang.aria": "语言切换",
      "hero.lead":
        "文学博士（语言学及应用语言学方向），毕业于华中师范大学语言与语言教育研究中心，师从李宇明教授，博士论文围绕儿童语料库数字生态系统展开研究。博士就读期间赴比利时鲁汶大学联合培养，师从Geert Brône教授，研究方向为人机交互、多模态话语分析。目前重点关注儿童语料库建设、儿童与语言智能产品交互、儿童语言发展与教育与多模态话语分析。硕士毕业于北京师范大学汉语国际教育专业，师从杨泉教授，研究方向为计算语言学、语料库语言学、计算机辅助语言教学，主要关注如何对结构歧义进行自动消歧。在此之前，于南京师范大学汉语国际教育专业获得了文学学士学位。",
      "hero.focus.nlp": "自然语言处理",
      "hero.focus.hci": "人机交互",
      "hero.focus.child": "儿童语言教育",
      "hero.focus.multimodal": "多模态话语分析",
      "hero.focus.aria": "主要研究方向",
      "hero.viewPubs": "查看学术成果",
      "hero.downloadCV": "下载简历",
      "profile.alt": "谢思琦头像",
      "contact.aria": "联系方式",
      "overview.aria": "研究概览",
      "overview.stat1": "10+论文成果",
      "overview.p1":
        "学术论文、报告与会议论文，覆盖 SSCI/SCI、CSCD、CSSCI、EI 等来源，包含 IJHCI、《中文信息学报》等领域顶刊。",
      "overview.stat2": "2+学术研究平台",
      "overview.p2": "CorpusFlow 多模态语料标注与分析平台，儿童语言发展智能检索问答系统",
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
      "publications.title": "主要学术成果",
      "pub.1.desc":
        "基于家庭访谈和学前儿童家庭实证调查，构建智能机器人儿童语言交互能力评价体系，提出面向未来儿童机器人的设计原则。",
      "pub.2.title": "ExploraTutor: 融合多元教育理论的儿童启发式对话数据集",
      "pub.2.venue": "中文信息学报 · CSCD / CCF-T1",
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
      "nav.publications": "Publications",
      "nav.projects": "Projects",
      "nav.education": "Education",
      "nav.contact": "Contact",
      "lang.aria": "Language switcher",
      "hero.lead":
        "Ph.D. in Chinese Language and Literature (Linguistics and Applied Linguistics) from the Research Center of Language and Language Education at Central China Normal University, advised by Prof. Li Yuming. Her dissertation focuses on the digital ecosystem of child corpora. During her doctoral studies, she completed a joint Ph.D. placement at KU Leuven under Prof. Geert Brône, with research interests in human-computer interaction and multimodal discourse analysis. She currently works on child corpus construction, child–language-AI product interaction, child language development and education, and multimodal discourse analysis. She holds an M.A. in Teaching Chinese to Speakers of Other Languages from Beijing Normal University, advised by Prof. Yang Quan, with research in computational linguistics, corpus linguistics, and computer-assisted language learning, particularly automatic disambiguation of structurally ambiguous constructions. She previously received her B.A. in the same field from Nanjing Normal University.",
      "hero.focus.nlp": "Natural Language Processing",
      "hero.focus.hci": "Human-Computer Interaction",
      "hero.focus.child": "Child Language Education",
      "hero.focus.multimodal": "Multimodal Discourse Analysis",
      "hero.focus.aria": "Main research areas",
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
        "CorpusFlow multimodal corpus annotation and analysis platform; intelligent retrieval and Q&A system for child language development.",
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
