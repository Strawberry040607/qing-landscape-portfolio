/**
 * ============================================================================
 * 网站 1 配置文件（湛钧皓 · 环艺作品集 · 生态与人文景观卷）
 * 版式：横向册页式 PDF 作品集风（双栏中轴个人简历 + 右侧彩色编号书脊）
 * ============================================================================
 */
window.PORTFOLIO_CONFIG = {
  siteTitle: "湛钧皓 · 环境艺术设计作品集（卷一）",
  readerTitle: "湛钧皓 · 环艺作品集（卷一）",
  resumeAccent: "#9f3d2e",
  resumeAccentSoft: "#fbf2f0",

  // Sheet 00 · 个人简历（真实履历信息）
  resume: {
    heading: "个人简历",
    photo: "./assets/avatar.webp",
    photoCaption: "湛钧皓 · 环境设计 / ATB 硕士",
    basicInfo: [
      { k: "姓　　名", v: "湛钧皓" },
      { k: "性 别/龄", v: "女 · 23 岁" },
      { k: "学　　历", v: "本科（香港岭南大学硕士在读）" },
      { k: "电　　话", v: "59516030" },
      { k: "邮　　箱", v: "2794322640@qq.com" }
    ],
    educationList: [
      {
        school: "香港岭南大学",
        major: "ATB 艺术、科技与商业硕士（在读）",
        meta: "跨学科设计思维 · 结合艺术表现、数字技术与商业逻辑"
      },
      {
        school: "重庆工程学院",
        major: "环境设计 · 本科",
        meta: "2022.09 – 2026.06 · GPA 3.04 / 5.0"
      }
    ],
    awardsList: [
      "第十三届全国高校数字艺术设计大赛 全国总决赛二等奖、重庆赛区一等奖（2025.08）",
      "2024–2025 学年校级优秀学生三等奖学金（2025.09）",
      "重庆工程学院优秀学生助理（2025.08）",
      "中国国际大学生创新大赛优秀奖（2024.09）"
    ],
    skills: ["AutoCAD", "SketchUp（草图大师）", "Photoshop", "VS Code", "办公软件套件", "景观实操与文本排版"],
    selfEvaluation: "在校系统学习环境设计专业知识，具备景观项目实操经验，可独立完成方案构思、图纸绘制、文本排版与汇报展示；现就读香港岭南大学 ATB 艺术、科技与商业硕士，具备跨学科思维，做事注重流程与细节，擅长团队协作与项目现场对接。",
    email: "2794322640@qq.com",
    workExperiences: [
      {
        period: "2025.09 – 2025.12",
        title: "重庆市武隆区白马中学校 · 美术教师（学校教育）",
        desc: "根据重庆市武隆区白马中学学段与课程标准完成教学设计方案，面向初中生开展美术教学，针对不同年级学生特点实施差异化授课；定期开展家长会等家校协同活动，及时向家长反馈学生学习进展。"
      },
      {
        period: "2025.06 – 2025.08",
        title: "成都梦象合成设计有限公司 · 内容运营（新媒体）",
        desc: "协助撰写、打磨短视频脚本与海报文案，按时交付符合要求的稿件；跟踪社会热点话题，在头脑风暴中主动输出创新策划方案，承担宣传文案校对、资料整理、竞品文案案例搜集等辅助工作。"
      }
    ],
    projectExperiences: [
      {
        period: "2024.12 – 2025.01",
        title: "城市交通能源消耗与碳排放治理研究 · 独立作者论文发表",
        desc: "调研城市交通能源消耗与碳排放现状，梳理私家车主导出行、高排放车辆运行等核心问题，结合政策目标设计涵盖交通网络优化与高排放车辆管控的改造框架；负责数据采集、预处理与核心建模分析，独立撰写整篇论文发表于《中国生态环境产业与科技》（国际标准刊号 ISSN 2633-772X）。"
      }
    ]
  },

  // 4 个项目（每个项目由 2–3 张带右侧编号书脊的横向册页组成）
  projects: [
    {
      id: "zheshui",
      navLabel: "01 辙水遗风",
      accent: "#9f3d2e",
      accentSoft: "#fbf2f0",
      accentBorder: "#e8cbc5",
      quoteTitle: "“辙水遗风”",
      mainTitle: "重庆花溪河彭氏民居周边地块红色遗址人文景观设计",
      enTitle: "Heritage & Ecological Waterscape Design around Peng Residence, Huaxi River, Chongqing",
      spineTitle: "辙水遗风 · 彭氏民居红色遗址人文景观设计",
      categoryTag: "历史遗址人文景观 · 生态净水",
      metrics: [
        { label: "总用地面积", value: "3,000 ㎡" },
        { label: "绿地面积 / 绿地率", value: "2,160 ㎡ · 72%" },
        { label: "建筑 / 水体 / 铺装", value: "582 / 206 / 52 ㎡" },
        { label: "规划比例 / 容积率", value: "1:500 · 19%" }
      ],
      summary: "设计以始建于清道光二年（1822年）、全国重点文物保护单位“彭氏民居”为文化核心，将巴渝传统水文化与现代生态净水设计手法相结合，通过连续水景串联历史遗存、生态净化与科普休闲功能，重塑花溪河畔富有记忆温度的公共滨水空间。",
      spread1: {
        leftBlocks: [
          {
            title: "历史文脉与场地现状",
            en: "SITE CONTEXT & HERITAGE",
            text: "彭氏民居历经家族私宅时期（1822–1939）、抗战国民政府军事委员会机构时期（1939–1950）、学校办学时期（1950–2002），于 2019 年公布为第七批全国重点文物保护单位。基地 25 公里内覆盖南泉老街、巴南区中医院、重庆工程学院与巴南万达广场，轨道 3 号线及多条公交可达。但现状花溪河水生态系统污染严重、生态格局面临破坏、水生植物匮乏且场地景观缺乏在地文化识别性。"
          },
          {
            title: "元素提取与三层设计策略",
            en: "CONCEPT & STRATEGY",
            text: "方案从传统马车车轮与溪流波纹中抽象出“时间、文化、历史”三大设计语汇，确立“自然生态（修复为主、保护开发）”“文化生态（文化融入、艺术感染）”“政策参与（政策福利、共商共建）”三维度策略。结合花溪河枯水、丰水、滞水三档水位变化，建立“沉淀池 → 生态池 → 高效脱氮除磷生态滤池 → 表流湿地”四级水质净化路径，将生态治水转化为直观可参与的滨水科普景观。"
          }
        ],
        rightVisuals: [
          { src: "./assets/gallery/p1-culture.webp", title: "“人、文、地、产、景”五维人文历史分析", caption: "系统梳理巴渝人文情怀、历史遗存、自然水系、在地产业与周边景观资源。", type: "diagram" },
          { src: "./assets/gallery/p1-zones.webp", title: "景观功能分区与节点意象", caption: "清晰划分休闲区、文化展示区、曲水流线、休息区与滨水区五大功能板块。", type: "diagram" }
        ]
      },
      spread2: {
        title: "总体平面布局、17 处空间节点与植物材质系统",
        en: "MASTER PLAN · SPATIAL NODES · PLANTING & MATERIALS",
        nodesTitle: "1:500 总平面 17 处空间节点清单",
        nodes: [
          "枕流亭", "观溪涧", "赏竹台", "制盐小品",
          "彭氏民居", "水韵广场", "听泉", "驿站",
          "文化廊", "曲水流觞", "花境", "马车小品",
          "滩涂", "亲水平台", "雨水花园", "污水处理器", "近水台"
        ],
        strategyBlocks: [
          {
            title: "流线组织与空间轴线",
            en: "CIRCULATION",
            text: "依托民居核心建筑与花溪河岸形成东西联动格局，设置环形主要道路、次要通路与滨水汀步小径三级动线；结合学生、老年人、上班族与儿童四类人群行为习惯，精准匹配休闲、娱乐、运动与观赏节点，实现历史建筑保护与公共活力开放的平衡。"
          },
          {
            title: "四季植物配置与在地材质",
            en: "PLANTING & MATERIAL",
            text: "植物群落精选银杏、慈竹、睡莲、竹子、楸树、紫荆、鸡爪槭与梧桐，兼顾水岸净化固土与四季季相观赏；硬质铺装严控面积占比（仅 52 ㎡），选用呼应川东传统民居质感的人字排青砖、户外防腐木、大理石、粉砂石、鹅卵石与浅灰色花岗岩。"
          }
        ],
        mainDiagram: {
          src: "./assets/gallery/p1-plan-500.webp",
          title: "1:500 彩色总平面图",
          caption: "完整呈现彭氏民居院落、林下溪涧、曲水流觞广场与花溪河生态净化湿地的空间串联。"
        },
        subDiagram: {
          src: "./assets/gallery/p1-roads.webp",
          title: "道路交通流线分析",
          caption: "统筹主出入口、主次道路与亲水小径，构建清晰流畅的游览与日常通行网络。"
        }
      },
      spread3: {
        title: "核心空间透视效果图与高清原始展板",
        en: "PERSPECTIVE RENDERINGS & EXHIBITION BOARDS",
        renders: [
          { src: "./assets/gallery/p1-hero-wheel.webp", title: "滨水木质水车动力净水装置", caption: "将传统木水车形态与水体曝气净水功能融合，打造花溪河畔标志性生态水景。" },
          { src: "./assets/gallery/p1-teahouse.webp", title: "彭氏民居半开放框景茶室", caption: "青砖砌体与暖木格栅围合出静谧光影，通过整幅横窗借景室外乔木与溪石。" },
          { src: "./assets/gallery/p1-rockery.webp", title: "叠水假山与荷花生态净水池", caption: "多级自然跌水配合浮叶睡莲与挺水植物，兼顾生态过滤、微气候降温与水声氛围。" },
          { src: "./assets/gallery/p1-inn.webp", title: "川东传统民居风格休憩驿站", caption: "青瓦坡顶结合通透玻璃空间与草坪汀步，服务周边居民休憩与红色文化研学。" }
        ],
        boards: [
          { src: "./assets/boards/p1-board-1.webp", title: "原始高清展板 01 · 彩平与前期全维分析", caption: "点击放大至 2.8× 可清晰阅读所有文字、水文剖面与水质净化流程。" },
          { src: "./assets/boards/p1-board-2.webp", title: "原始高清展板 02 · 透视渲染、爆炸图与立面", caption: "包含水车长廊主场景、轴测爆炸图、生态过滤分析、鸟瞰图及总立面图。" }
        ]
      }
    },
    {
      id: "qingkong",
      navLabel: "02 晴空小品",
      accent: "#4e7356",
      accentSoft: "#f1f6f2",
      accentBorder: "#c8dccb",
      quoteTitle: "“晴空”",
      mainTitle: "重庆巴南龙洲湾公园模块化互动景观小品设计",
      enTitle: "Modular Interactive Landscape Installation in Longzhouwan Park, Banan, Chongqing",
      spineTitle: "晴空 · 龙洲湾公园模块化互动景观小品",
      categoryTag: "城市公园互动景观小品",
      metrics: [
        { label: "公园 / 重点改造区", value: "15.8 / 5.5 公顷" },
        { label: "基础模块尺寸", value: "400 × 400 × 400 mm" },
        { label: "分层结构高度", value: "5 层（200–1600 mm）" },
        { label: "核心互动分区", value: "3 大功能区 · 2 张展板" }
      ],
      summary: "针对当代手机普及导致面对面口头交流减少的现象，方案在重庆巴南龙洲湾公园植入一座由经典“俄罗斯方块”与“数字华容道”衍生而来的模块化互动景观小品，引导不同年龄层的市民回归童真、敞开心扉、共同探索公共生活的趣味。",
      spread1: {
        leftBlocks: [
          {
            title: "龙洲湾公园基地分析与问题诊断",
            en: "SITE ANALYSIS & DIAGNOSIS",
            text: "基地位于重庆巴南区西部龙洲湾公园（面积 15.8 公顷，重点改造 5.5 公顷），西临长江、邻近轨道站点与万达广场等成熟商业及教育配套，全天覆盖居民、儿童、学生、老人与外来游客。现场调研发现局部座椅老旧、杂草丛生、水体观感欠佳，且缺少能吸引全龄群体主动停留并发生面对面交流的互动节点。"
          },
          {
            title: "俄罗斯方块与三大互动巧思推导",
            en: "CONCEPT DERIVATION",
            text: "以俄罗斯方块“7 种基础形状、19 种变换图案”的趣味拼搭记忆为原型，以 20×20×20 立方体阵列为基本体进行推拉、挖取塑形。空间中具体置入三项参与式设计：①数字华容道（在方块四面刻印数字与分色编码）；②磁吸俄罗斯方块平面拼图；③三维立体磁吸积木，使小品同时具备休憩座椅、棋盘桌面与益智交互三重属性。"
          }
        ],
        rightVisuals: [
          { src: "./assets/gallery/p2-iso-concept.webp", title: "等轴测全龄互动场景推演", caption: "直观展现周边居民、家长与儿童在像素模块间落座、穿行与拼搭互动的日常活力。", type: "photo" },
          { src: "./assets/gallery/p2-plan.webp", title: "小品彩色平面图与三大功能分区", caption: "清晰标注 ①沟通交流区、②头脑风暴区、③儿童游玩区及周边林荫植物围合。", type: "diagram" }
        ]
      },
      spread2: {
        title: "五层人体工学结构尺度、材质体系与活动分区",
        en: "ERGONOMICS · FIVE-LAYER STRUCTURE · MATERIALS",
        nodesTitle: "五层构造模数与功能分区解析",
        nodes: [
          "底层固定基座（4000×4000×200mm）",
          "一层坐位模块（400mm 方便休憩）",
          "二层适老扶靠（800mm 腿脚不便辅助）",
          "三层适老倚靠（1200mm 舒缓倚靠）",
          "四层置物挡风（1600mm 放置与围合）",
          "① 沟通交流区（亲子看护与闲谈）",
          "② 头脑风暴区（象棋围棋与华容道）",
          "③ 儿童游玩区（磁吸拼图益智体验）"
        ],
        strategyBlocks: [
          {
            title: "材质复合选型（软石 × 花岗岩）",
            en: "MATERIALITY",
            text: "面向全龄高频率接触场景，可移动拼搭及儿童界面选用柔软轻便、防水防潮、防滑防冲击且无毒害的“软石”材料；主体承重与常坐基座采用质地坚硬、抗压经久耐用、易清洁的芝麻白、芝麻灰、芝麻黑花岗岩与英安岩，兼顾亲和触感与户外耐久性。"
          },
          {
            title: "植物配置与微气候遮阴策略",
            en: "PLANTING STRATEGY",
            text: "遵循“合理保留、多样引入”原则，保留场地原有特色乔木与古树，清除杂草并沿路补植多层次灌木与花境；以常绿乔木为主形成夏季高效林荫遮阳微气候，搭配红继木、海桐等季相植物，实现四季皆有景可观。"
          }
        ],
        mainDiagram: {
          src: "./assets/gallery/p2-exploded.webp",
          title: "五层模块化结构爆炸图",
          caption: "逐层分解从 200mm 固定基座到 1600mm 置物倚靠层的立方体叠加与人体工学对应关系。"
        },
        subDiagram: {
          src: "./assets/gallery/p2-views.webp",
          title: "四向空间组合透视图",
          caption: "多角度展示沟通交流区、头脑风暴区与儿童游玩区在不同视角下的体块围合感。"
        }
      },
      spread3: {
        title: "多视角空间渲染图与高清原始展板",
        en: "RENDERINGS & EXHIBITION BOARDS",
        renders: [
          { src: "./assets/gallery/p2-main-render.webp", title: "小品主视角效果渲染", caption: "错落像素体块自然围合出坐席、桌台与观景界面，强化公园公共空间的参与感。" },
          { src: "./assets/gallery/p2-view-1.webp", title: "沟通交流区与阶梯坐席视角", caption: "柔和色系立方体软化场地边界，方便家长休憩的同时看护周边儿童玩耍。" },
          { src: "./assets/gallery/p2-view-2.webp", title: "头脑风暴对弈区视角", caption: "高低模数自然形成对坐棋台，鼓励中老年与年轻访客面对面切磋交流。" },
          { src: "./assets/gallery/p2-view-3.webp", title: "儿童拼图墙与互动游玩侧视角", caption: "磁吸拼图与立体阶梯激发孩子动手能力与空间想象力。" }
        ],
        boards: [
          { src: "./assets/boards/p2-board-1.webp", title: "原始高清展板 01 · 前期调研与设计构思", caption: "包含龙洲湾公园区位气候、问题漫画分析、人群活动时间矩阵、SWOT 及俄罗斯方块构思推导。" },
          { src: "./assets/boards/p2-board-2.webp", title: "原始高清展板 02 · 方案分析、渲染与尺寸", caption: "包含彩平图、多视角效果图、动线材质分析、五层结构爆炸图、植物配置及剖立面尺寸。" }
        ]
      }
    },
    {
      id: "xiangcun",
      navLabel: "03 乡村街头绿地",
      accent: "#3d6858",
      accentSoft: "#eff6f3",
      accentBorder: "#c4dcd2",
      quoteTitle: "“荷韵微生”",
      mainTitle: "乡村街头绿地微生态景观设计",
      enTitle: "Rural Street-Corner Green Space & Micro-Ecology Landscape Design",
      spineTitle: "荷韵微生 · 乡村街头绿地微生态景观设计",
      categoryTag: "乡村微更新 · 街头口袋公园",
      metrics: [
        { label: "场地所在片区", value: "云南保山腾冲片区" },
        { label: "主题设计内核", value: "荷花意象 · 城市微生态" },
        { label: "规划空间节点", value: "6 大主题功能节点" },
        { label: "道路与视线体系", value: "三级道路 · 多向通廊" }
      ],
      summary: "以“凝练自然意象，重塑城市微生态”为核心，提取荷花“出淤泥而不染”的精神内核及荷叶自然舒展的形态美学，通过现代曲线设计语言将乡村街头闲置边角绿地转化为集生态展示、乡土文化体验与邻里社交于一体的沉浸式街头公园。",
      spread1: {
        leftBlocks: [
          {
            title: "场地本底、气候与乡土物产调研",
            en: "SITE CONTEXT & RESOURCES",
            text: "场地位于保山腾冲周边乡村聚落街头，气候温和湿润、降水季节特征鲜明，周边农耕物产与植物资源丰沛（包含水稻、玉米、烤烟、香椿、火龙果、草莓以及松树、榕树、荷花、菊花等本土植物）。设计直面乡村街头绿地碎片化、公共设施薄弱、缺乏高辨识度生态窗口等现状挑战。"
          },
          {
            title: "荷叶形态转译与六大空间节点",
            en: "CONCEPT & SIX NODES",
            text: "从荷叶脉络与水波曲线提炼舒展流畅的平面几何语言，软化周边规整建筑围合边界。依托一级主路、二级次路与三级游园小径串联 6 大核心节点：①入口广场、②中心交流广场、③生态喷泉水景、④特色植物观赏区、⑤环形雕塑特色节点、⑥林下休闲交流区，精准响应儿童、青年、中年与老年四类人群的日常游憩需求。"
          }
        ],
        rightVisuals: [
          { src: "./assets/gallery/p3-plan.webp", title: "彩色总平面图与六大核心节点", caption: "以流畅的荷叶弧线统一入口广场、生态喷泉、特色植物区与中心社交场地。", type: "diagram" },
          { src: "./assets/gallery/p3-elevation.webp", title: "复层植物配置断面与立面衔接", caption: "构建低维护乔灌草多层次乡土植物群落，柔和衔接周边多层乡村建筑立面。", type: "diagram" }
        ]
      },
      spread2: null,
      spread3: {
        title: "节点空间透视、鸟瞰图与高清完整展板",
        en: "RENDERINGS · AERIAL VIEW & FULL EXHIBITION BOARD",
        renders: [
          { src: "./assets/gallery/p3-renders.webp", title: "六大关键节点空间渲染组图", caption: "涵盖入口花境、环形雕塑水景、亲水木台、秋色乔木广场与生态水池的多维视角。" },
          { src: "./assets/gallery/p3-aerial.webp", title: "乡村街头绿地鸟瞰全景", caption: "清晰呈现有机曲线绿地在规整村居建筑群中打开的通透公共生态客厅。" }
        ],
        boards: [
          { src: "./assets/boards/p3-board-1.webp", title: "《乡村街头绿地景观设计》高清全幅原始展板", caption: "完整汇集总平面图、荷叶设计构思推演、区位气候、植物分析、SWOT、平面交通视线分析及全套渲染。" }
        ]
      }
    },
    {
      id: "huikui",
      navLabel: "04 烩夔雅集",
      accent: "#a46a3f",
      accentSoft: "#faf4ee",
      accentBorder: "#e4d0be",
      quoteTitle: "“烩夔雅集”",
      mainTitle: "重庆奉节新中式江湖菜餐饮空间室内设计",
      enTitle: "Neo-Chinese Jianghu Cuisine Restaurant Interior Design in Fengjie, Chongqing",
      spineTitle: "烩夔雅集 · 重庆奉节餐饮空间室内设计",
      categoryTag: "新中式餐饮空间 · 全案与施工图",
      metrics: [
        { label: "空间类型", value: "新中式江湖菜餐厅" },
        { label: "四大目标客群", value: "家庭 / 游客 / 商务 / 聚会" },
        { label: "图纸技术深度", value: "平面 + 4 组 1:25 立面" },
        { label: "软装材质核心", value: "实木 / 竹编 / 陶罐 / 山水画" }
      ],
      summary: "“木桌竹灯陶罐为骨，山水画为魂，以松弛的新中式笔触，铺陈出江湖菜馆的雅致烟火气。”方案立足重庆奉节诗城文化底蕴，跳脱厚重刻板的传统中式语汇，用温润浅木、手工藤编与水墨山水营造兼具在地记忆与舒适松弛感的餐饮空间。",
      spread1: {
        leftBlocks: [
          {
            title: "客群定位与空间动线规划",
            en: "USERS & SPATIAL LAYOUT",
            text: "结合奉节本地生活与三峡旅游特征，服务“本地家庭聚餐、游客打卡尝鲜、商务宴请、年轻朋友小聚”四类核心客群。入口设置温润弧角藤编原木接待前台搭配圆形背光印章墙饰；内部顺畅衔接通透散座大厅、半围合卡座、多人圆桌区与私密包厢，兼顾前厅高效翻台、后厨传菜动线与宴请私密体验。"
          },
          {
            title: "1:25 精细立面施工图与软装材质体系",
            en: "CONSTRUCTION DRAWINGS & FF&E",
            text: "配套完成完整平面施工图及散座区下区 B / C / D 与综合 C 向 1:25 精细立面施工图，严谨控制 3000mm 空间净高、700mm 窗台高度、1250–2500mm 餐位开间模数与灯具吊高。软装精选浅色实木桌椅、粗陶罐、多层竹编吊灯、米色棉麻窗帘、深棕镂空木格栅隔断、青灰色仿石砖地面与奉节夔门山水壁画，并于转角置入枯山水石景端景。"
          }
        ],
        rightVisuals: [
          { src: "./assets/gallery/p4-reception.webp", title: "入口接待与藤编原木前厅", caption: "柔和弧面藤编吧台与“烩夔雅集”背光木雕印章建立温润雅致的第一眼印象。", type: "photo" },
          { src: "./assets/gallery/p4-hall.webp", title: "通透散座主廊道与自然采光", caption: "规整原木吊顶与通长动线引导客流，营造开敞明快、松弛自在的就餐氛围。", type: "photo" }
        ]
      },
      spread2: null,
      spread3: {
        title: "核心就餐空间渲染与高清施工/效果展板",
        en: "INTERIOR RENDERINGS & FULL EXHIBITION BOARD",
        renders: [
          { src: "./assets/gallery/p4-dining-main.webp", title: "散座区与奉节夔门山水壁画", caption: "手工竹编暖光吊灯、奉节诗句挂轴与山水画卷共同营造极具巴渝辨识度的烟火氛围。" },
          { src: "./assets/gallery/p4-dining-rooms.webp", title: "家庭聚餐与商务圆桌包厢", caption: "实木圆桌结合镂空格栅隔断与柔和吊灯，满足多人欢聚与商务宴请需求。" },
          { src: "./assets/gallery/p4-courtyard.webp", title: "室内转角枯山水微景观端景", caption: "将传统东方园林的置石、苔藓与竹影浓缩于厅堂转角，增强空间记忆点。" }
        ],
        boards: [
          { src: "./assets/boards/p4-board-1.webp", title: "《重庆奉节“烩夔雅集”》高清完整展板", caption: "包含前厅渲染、平面施工图、4 组 1:25 精细立面详图、客群分析、软装搭配与 9 组空间效果图。" }
        ]
      }
    }
  ],

  footerCopy: "© 2026 湛钧皓 · 环境艺术设计作品集（卷一 · 生态与人文景观） · 点击任意图纸可放大至 2.8× 细看"
};
