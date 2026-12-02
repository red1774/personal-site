export type Locale = "zh" | "en";
export type PageKey = "about" | "resume" | "projects";

export interface ProjectItem {
  title: string;
  period?: string;
  paragraphs: string[];
  linkLabel?: string;
  href?: string;
  note?: string;
}

export interface SiteContent {
  locale: Locale;
  nav: {
    about: string;
    resume: string;
    projects: string;
  };
  aboutPage: {
    metaTitle: string;
    metaDescription: string;
    name: string;
    roleLine: string;
    introParagraphs: string[];
    location: string;
    email: string;
    phone: string;
  };
  resumePage: {
    metaTitle: string;
    metaDescription: string;
    heading: string;
    downloadZhPdf: string;
    downloadEnPdf: string;
    contactLine: string;
    summarySection: {
      title: string;
      text: string;
    };
    featuredProjectSection: {
      title: string;
      name: string;
      role: string;
      tech: string;
      bullets: string[];
    };
    experienceSection: {
      title: string;
      company: string;
      role: string;
      period: string;
      location: string;
      bullets: string[];
    };
    skillsSection: {
      title: string;
      rows: { label: string; value: string }[];
    };
    engineeringSection: {
      title: string;
      items: {
        name: string;
        meta: string;
        period: string;
        bullet: string;
      }[];
    };
    educationSection: {
      title: string;
      school: string;
      degree: string;
      period: string;
      coursework: string;
      certifications: string;
    };
  };
  projectsPage: {
    metaTitle: string;
    metaDescription: string;
    heading: string;
    subtitle: string;
    items: ProjectItem[];
  };
}

export const SITE_CONTENT: Record<Locale, SiteContent> = {
  zh: {
    locale: "zh",
    nav: {
      about: "个人介绍",
      resume: "个人简历",
      projects: "个人项目",
    },
    aboutPage: {
      metaTitle: "个人介绍",
      metaDescription:
        "Reid Feng — 常驻上海，在代码、机器与山海之间构建温和而趁手的智能工具。",
      name: "Reid Feng",
      roleLine: "AI 应用工程师 · RAG 工程师 · AI 解决方案工程师",
      introParagraphs: [
        "我住在上海，日常与代码、硬件和前沿技术打交道，也迷恋山海、远方与老胶片里的安静时光。",
        "我想用最前沿的智能技术，去造一些真正温和、趁手而有生命力的东西——把繁琐复杂的计算留给机器，把自由、好奇心与探索世界的时间还给人。我也希望自己始终保持诚实与敏锐，成为一个既能扎进硬核逻辑里解决真问题，又永远对世界怀有浪漫想象的人。",
      ],
      location: "中国 · 上海",
      email: "18482012409@163.com",
      phone: "+86 18482012409",
    },
    resumePage: {
      metaTitle: "个人简历",
      metaDescription:
        "Reid Feng 的个人简历 — AI 应用工程师 / RAG 工程师 / AI 解决方案工程师。",
      heading: "个人简历",
      downloadZhPdf: "下载中文简历 PDF",
      downloadEnPdf: "下载英文简历 PDF",
      contactLine: "上海  |  +86 18482012409  |  18482012409@163.com",
      summarySection: {
        title: "个人总结",
        text: "拥有两年以上智能汽车硬件、企业级 AI 应用交付及跨部门项目管理经验的工程技术人员。曾独立主导集成约 200 份业务与技术文档的部门级 AI 知识库部署落地；具备 Python、FastAPI、大模型 API 与 RAG 实战开发经验，同时拥有嵌入式系统、传感采集与硬件调试功底，以及协同头部半导体供应商解决复杂工程技术问题的丰富经验。",
      },
      featuredProjectSection: {
        title: "重点项目",
        name: "企业级 AI 知识库与智能助手",
        role: "唯一项目负责人（Sole Project Owner）",
        tech: "技术栈：Python, FastAPI, LLM APIs, RAG, SQL, HTTP/JSON",
        bullets: [
          "独立负责项目端到端交付，涵盖需求分析、方案架构、编码实现、部署上线与持续迭代优化。",
          "结合企业平台能力与自主研发实践，完成 LLM API 集成、流式响应（Streaming）、多轮会话管理与数据持久化。",
          "系统接入约 200 份内部技术与业务文档，构建面向部门实际场景的 AI 知识库。",
          "构建评测数据集，围绕检索质量、回答准确率、响应时延及来源归因开展量化评估。",
          "推动知识库在部门内正式上线使用，显著提升技术资料与历史质量管理经验的获取效率。",
        ],
      },
      experienceSection: {
        title: "工作经历",
        company: "蔚来汽车（NIO）",
        role: "智能硬件质量工程师",
        period: "2024.07 — 至今",
        location: "上海",
        bullets: [
          "统筹推进 4 个并行整车项目的硬件质量管理工作，累计跟进闭环约 300 起元器件替换案例。",
          "与高通（Qualcomm）、德州仪器（Texas Instruments）等头部半导体供应商定期开展技术评审与失效分析（FA）研讨。",
          "审核供应商 8D 报告，全流程跟踪根因调查、纠正与预防措施（CAPA）及验证结果直至问题关闭。",
          "负责 Cetus 与 NT2.5 整车项目中 CCC 及 DOM 区域硬件的量产质量管理。",
          "快速协同处理产线与售后关键质量问题，任职期间实现零重大质量损失。",
        ],
      },
      skillsSection: {
        title: "专业技能",
        rows: [
          {
            label: "AI 与大模型",
            value:
              "RAG、LLM APIs、Embeddings、Prompt Engineering、知识库量化评测",
          },
          {
            label: "后端开发",
            value: "Python、FastAPI、REST APIs、HTTP/JSON、SQL 基础",
          },
          {
            label: "工程实现",
            value:
              "流式响应（Streaming）、会话管理、数据库持久化、接口调试",
          },
          {
            label: "嵌入式与硬件",
            value:
              "C 语言、STM32、PLC、传感器信号采集、原理图与 PCB 设计",
          },
          {
            label: "项目与协作",
            value:
              "方案设计、需求分析、跨团队与供应商协同、复杂问题闭环解决",
          },
        ],
      },
      engineeringSection: {
        title: "工程项目经历",
        items: [
          {
            name: "第十四届蓝桥杯嵌入式设计与开发",
            meta: "省级三等奖",
            period: "2022.10 — 2023.04",
            bullet:
              "基于 STM32G431（STM32CubeMX + Keil5）开发，结合原理图与数据手册实现定时器中断、ADC/DAC、PWM、输入捕获以及 I²C / UART 通信。",
          },
          {
            name: "“西门子杯”中国智能制造挑战赛",
            meta: "校级十强",
            period: "2021.10 — 2022.04",
            bullet:
              "在 TIA Portal V15.1 中编写六层电梯模块化 PLC 控制程序，包含系统初始化、上下行呼梯、随机故障检测、多楼层信号逻辑与以太网仿真。",
          },
          {
            name: "光电式心率监测仪",
            meta: "项目负责人",
            period: "2022.03 — 2023.09",
            bullet:
              "基于 ST188 传感器、滤波电路与 ST89C52 构建，主导方案调研、器件选型、原理图/PCB 设计、焊接调试及 Multisim/Proteus 仿真，交付完整功能样机。",
          },
        ],
      },
      educationSection: {
        title: "教育背景",
        school: "成都理工大学（国家“双一流”建设高校）",
        degree: "测控技术与仪器 · 工学学士  |  专业前 30%",
        period: "2020.09 — 2024.06",
        coursework:
          "核心课程：数字信号处理 (90)、数据结构与程序设计 (90)、传感器系统实验 (89)、自动控制原理 (86)、嵌入式系统设计 (85)",
        certifications:
          "证书认证：英语六级（CET-6）；英语四级口语（B）；全国计算机等级考试二级 C 语言（优秀）",
      },
    },
    projectsPage: {
      metaTitle: "个人项目",
      metaDescription: "Reid Feng 的个人项目集。",
      heading: "个人项目",
      subtitle: "围绕真实生活与工程痛点独立设计、构建并落地的作品。",
      items: [
        {
          title: "NORTH · 诺斯旅行 — 全球高性价比旅行寻优引擎",
          period: "2026",
          paragraphs: [
            "每次筹划出行时，人们往往要在当季气候风景、机票酒店比价、签证办理周期以及法定节假日拼假方案之间反复权衡。NORTH 试图把这件繁琐的事变得直觉而优雅：只需输入出发城市，系统便会综合全球 300+ 个精选自然与人文坐标（优先收录世界遗产、国家地理与孤独星球推荐地）的当季风景指数、航班高铁折算耗时、往年同期与实时机酒成本及签证预留期，直接算出一份兼顾“在对的季节去对的地方”与“高性价比”的目的地榜单。",
            "在底层设计上，系统采用“本地淡旺季潮汐模型零成本秒级筛选 + 单目的地按需实时抓价与海内外比价直连”的双轨架构，既保证了价格决策的准确性，又避免了后台无效的接口消耗；同时内置了一张可交互点亮的世界足迹地图，用来安静记录每一次出发与抵达。",
          ],
          linkLabel: "访问项目 ↗",
          href: "https://travel.reidbean.im",
        },
        {
          title: "企业级 AI 知识库与智能问答助手",
          period: "2025 — 2026",
          paragraphs: [
            "在智能硬件研发与质量管理的日常工作中，大量关键的技术规范、业务流程与历史 8D 失效分析经验往往散落在上百份异构文档里，检索门槛高且隐性工程经验难以沉淀复用。作为该项目的唯一负责人，我从零独立完成了需求调研、技术架构设计、核心后端与大模型服务研发直至部门内正式投产。",
            "系统基于 Python 与 FastAPI 构建，将企业平台能力与自研服务深度结合，完整打通了约 200 份内部文档的清洗入库与向量检索（RAG）、SSE 流式生成响应、多轮会话上下文管理与 SQL 持久化；并针对真实业务场景专门构建了评测数据集，围绕检索召回质量、回答准确率、响应时延与原文溯源归因四个维度持续量化调优，让一线工程师能够快速拿到有据可查的专业解答。",
          ],
          note: "企业内部投产系统",
        },
      ],
    },
  },

  en: {
    locale: "en",
    nav: {
      about: "About",
      resume: "Resume",
      projects: "Projects",
    },
    aboutPage: {
      metaTitle: "About",
      metaDescription:
        "Reid Feng — Living in Shanghai, building warm and enduring intelligent tools between rigorous logic and a sense of wonder.",
      name: "Reid Feng",
      roleLine:
        "AI Application Engineer · RAG Engineer · AI Solutions Engineer",
      introParagraphs: [
        "I live in Shanghai, spending my days with code, hardware, and emerging intelligence—while staying drawn to open seas, distant horizons, and the quiet grain of analog film.",
        "I want to use frontier technology to build things that feel warm, intuitive, and genuinely alive: letting machines shoulder the complexity so people have more room for curiosity, freedom, and the wider world. Above all, I hope to become a builder who stays grounded in honest, rigorous craft without ever losing a romantic imagination for what could be.",
      ],
      location: "Shanghai, China",
      email: "18482012409@163.com",
      phone: "+86 18482012409",
    },
    resumePage: {
      metaTitle: "Resume",
      metaDescription:
        "Resume of Reid Feng — AI Application Engineer, RAG Engineer & AI Solutions Engineer.",
      heading: "Resume",
      downloadZhPdf: "Chinese PDF",
      downloadEnPdf: "English PDF",
      contactLine: "Shanghai, China  |  +86 18482012409  |  18482012409@163.com",
      summarySection: {
        title: "Professional Summary",
        text: "Engineering professional with over two years of experience in intelligent automotive hardware, enterprise AI application delivery, and cross-functional project management. Independently led the deployment of an internal AI knowledge base integrating approximately 200 business and technical documents. Hands-on experience with Python, FastAPI, LLM APIs, and RAG concepts, supported by an engineering foundation in embedded systems, sensing, and hardware debugging, as well as experience coordinating semiconductor suppliers and resolving complex technical issues.",
      },
      featuredProjectSection: {
        title: "Featured Project",
        name: "Enterprise AI Knowledge Base & Assistant",
        role: "Sole Project Owner",
        tech: "Technologies: Python, FastAPI, LLM APIs, RAG, SQL, HTTP/JSON",
        bullets: [
          "Owned end-to-end project delivery, including requirements analysis, solution architecture, implementation, deployment, and iterative optimization.",
          "Combined enterprise platform capabilities with independent development practice covering LLM API integration, streaming responses, session management, and data persistence.",
          "Integrated approximately 200 internal technical and business documents into a departmental AI-powered knowledge base.",
          "Developed evaluation datasets and assessed retrieval quality, answer accuracy, response latency, and source attribution.",
          "Successfully launched the knowledge base for internal departmental use, improving access to technical information and historical quality management knowledge.",
        ],
      },
      experienceSection: {
        title: "Professional Experience",
        company: "NIO",
        role: "Smart Hardware Quality Engineer",
        period: "Jul 2024 — Present",
        location: "Shanghai, China",
        bullets: [
          "Coordinated quality management activities across four concurrent automotive programs, overseeing approximately 300 component replacement cases.",
          "Collaborated with leading semiconductor suppliers, including Qualcomm and Texas Instruments, through regular technical reviews and failure-analysis discussions.",
          "Reviewed supplier 8D reports, tracked root-cause investigations, corrective and preventive actions, and validation results through issue closure.",
          "Supported production quality management for CCC and DOM Zone hardware across Cetus and NT2.5 vehicle programs.",
          "Coordinated timely responses to critical production and field quality issues, with no major quality-related losses during the tenure.",
        ],
      },
      skillsSection: {
        title: "Technical Skills",
        rows: [
          {
            label: "AI & LLM",
            value:
              "RAG, LLM APIs, Embeddings, Prompt Engineering, Knowledge Base Evaluation",
          },
          {
            label: "Backend",
            value: "Python, FastAPI, REST APIs, HTTP/JSON, Basic SQL",
          },
          {
            label: "Development",
            value:
              "Streaming Responses, Session Management, Database Persistence, API Debugging",
          },
          {
            label: "Embedded & Hardware",
            value:
              "C, STM32, PLC, Sensor Signal Acquisition, Schematic and PCB Design",
          },
          {
            label: "Professional",
            value:
              "Solution Design, Requirements Analysis, Cross-functional Collaboration, Issue Resolution",
          },
        ],
      },
      engineeringSection: {
        title: "Selected Engineering Projects",
        items: [
          {
            name: "14th Lanqiao Cup, Embedded Systems Development",
            meta: "Provincial Third Prize",
            period: "Oct 2022 — Apr 2023",
            bullet:
              "Developed on STM32G431 using STM32CubeMX and Keil5; implemented timer interrupts, ADC/DAC, PWM, input capture, I²C, and UART while interpreting schematics and device manuals.",
          },
          {
            name: "CIMC Siemens Cup China Intelligent Manufacturing Challenge",
            meta: "University Top 10",
            period: "Oct 2021 — Apr 2022",
            bullet:
              "Programmed modular PLC control for a six-floor elevator in TIA Portal V15.1, including initialization, up/down calls, random fault detection, multi-floor signal logic, and Ethernet-based simulation.",
          },
          {
            name: "Photoelectric Heart Rate Monitor",
            meta: "Project Lead",
            period: "Mar 2022 — Sep 2023",
            bullet:
              "Built around an ST188 sensor, filter circuit, and ST89C52; led solution research, component selection, schematic/PCB design, soldering, debugging, and Multisim/Proteus simulation to deliver a functional prototype.",
          },
        ],
      },
      educationSection: {
        title: "Education",
        school: "Chengdu University of Technology (Double First-Class University)",
        degree:
          "Bachelor of Engineering, Measurement and Control Technology and Instruments  |  Top 30% of Major",
        period: "Sep 2020 — Jun 2024",
        coursework:
          "Relevant Coursework: Digital Signal Processing (90), Data Structures & Programming (90), Sensor Systems Lab (89), Automatic Control Principles (86), Embedded Systems Design (85)",
        certifications:
          "Certifications: CET-6; CET-4 Spoken English (B); National Computer Rank Examination Level 2, C Language (Excellent)",
      },
    },
    projectsPage: {
      metaTitle: "Personal Projects",
      metaDescription: "Personal projects by Reid Feng.",
      heading: "Personal Projects",
      subtitle:
        "Thoughtfully engineered tools and AI systems built around real-world problems.",
      items: [
        {
          title: "NORTH — Global Algorithmic Travel Engine",
          period: "2026",
          paragraphs: [
            "Planning a trip usually means juggling seasonal weather, flight and hotel fluctuations, visa lead times, and public-holiday bridge schedules across dozens of tabs. NORTH turns that into a single calm query: enter your departure city, and the engine evaluates 300+ curated natural and cultural destinations worldwide—weighing peak seasonal scenery, transit time, historical and live airfare/hotel pricing, passport visa requirements, and holiday calendars to surface where in the world is both at its most beautiful and best value right now.",
            "Under the hood, it pairs a zero-cost local seasonal pricing model for instant filtering with an on-demand live fare/hotel lookup and pre-filled regional booking deep links, complemented by an interactive world footprint map to chronicle every journey.",
          ],
          linkLabel: "Visit Project ↗",
          href: "https://travel.reidbean.im",
        },
        {
          title: "Enterprise AI Knowledge Base & Assistant",
          period: "2025 — 2026",
          paragraphs: [
            "In complex hardware engineering and automotive quality workflows, critical technical specifications, process standards, and historical 8D failure-analysis records often live scattered across hundreds of heterogeneous files. As Sole Project Owner, I led the end-to-end architecture, engineering, and departmental rollout of an internal RAG-powered AI assistant designed to make institutional engineering knowledge instantaneously accessible.",
            "Built with Python, FastAPI, and LLM APIs, the system indexes ~200 internal technical and business documents with token-streaming responses, multi-turn session state, and SQL persistence. To guarantee engineering-grade trust, I also designed a domain evaluation benchmark tracking retrieval recall, factual accuracy, response latency, and document-level source attribution.",
          ],
          note: "Internal Production System",
        },
      ],
    },
  },
};
