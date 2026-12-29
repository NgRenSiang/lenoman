/* =========================================================
   1. 完整的 36 张雷诺曼标准牌库（编号 1–36，零省略）
   ========================================================= */
const LENORMAND_CARDS = [
  {
    id: 1, zh: "骑士", en: "Rider", suit: "♥9", polarity: "pos",
    keywords: ["消息", "访客", "加速", "新动态", "行动"],
    person: "年轻敏捷、充满行动力的人，或送信者、业务员、快递员、外来访客。",
    career: "好消息即将抵达，新项目启动、面试通知、出差或业务推进明显提速。",
    love: "新桃花主动靠近，暧昧关系升温，对方很快会发来消息或主动邀约。",
    timing: "非常快：1天内、1周内，或本月1日、9日。",
    svg: `<path d="M14 44h36M18 44c2-9 7-15 14-18l4-8 6 2-2 6c4 2 8 6 9 12l-5 6M28 26l-6 5-5 13M34 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" stroke="#2c241b" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 20l6-3" stroke="#a8803c" stroke-width="2" stroke-linecap="round"/>`
  },
  {
    id: 2, zh: "四叶草", en: "Clover", suit: "♦6", polarity: "pos",
    keywords: ["小幸运", "机遇", "轻松", "转机", "短暂喜悦"],
    person: "乐观随和、爱冒险或自带好运气息的人，心态轻盈不钻牛角尖。",
    career: "意外的小机会、临时红利或贵人顺手相助，适合果断把握当下时机。",
    love: "轻松愉快的约会，短暂却甜蜜的心动，矛盾容易在笑声中化解。",
    timing: "2天至2周内，或带有“2”“6”的日期，属于短期窗口。",
    svg: `<path d="M32 32c-4-12-16-12-12 0-12-4-12 12 0 12-4 12 12 12 12 0 4 12 16 12 12 0 12 4 12-12 0-12 4-12-12-12-12 0z" fill="rgba(168,128,60,0.22)" stroke="#2c241b" stroke-width="2" stroke-linejoin="round"/><path d="M32 34c0 9-2 15-7 19" stroke="#2c241b" stroke-width="2.2" fill="none" stroke-linecap="round"/>`
  },
  {
    id: 3, zh: "船", en: "Ship", suit: "♠10", polarity: "neu",
    keywords: ["远行", "贸易", "过渡", "渴望", "距离"],
    person: "异地人士、外国人、常出差者、自由职业或从事贸易航运的人。",
    career: "跨地域业务、外贸电商、跳槽或长期转型，收益需要时间航行积累。",
    love: "异地恋、网恋，或关系正处于向下一阶段过渡的旅途中，心怀向往。",
    timing: "较慢：3周至3个月，或涉及3日、10日及出行计划之时。",
    svg: `<path d="M12 40h40l-5 8H17l-5-8z" fill="rgba(168,128,60,0.22)" stroke="#2c241b" stroke-width="2.1" stroke-linejoin="round"/><path d="M31 12v28M31 14l15 20H31M29 18L17 34h12" stroke="#2c241b" stroke-width="2" fill="rgba(44,36,27,0.08)" stroke-linejoin="round"/><path d="M10 52c4-2 8 2 12 0s8 2 12 0 8 2 12 0 8 2 8 0" stroke="#a8803c" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
  },
  {
    id: 4, zh: "房子", en: "House", suit: "♥K", polarity: "pos",
    keywords: ["家庭", "稳定", "安全感", "房产", "根基"],
    person: "顾家稳重之人、家长、房东、室友，或给人踏实依靠感的熟人。",
    career: "家族企业、居家办公、房地产/装修行业，或一份根基稳固的长期岗位。",
    love: "温馨稳定的关系，有同居、见家长或步入家庭生活的务实倾向。",
    timing: "4天、4周或4个月，也常应验于4日或居家团聚之时。",
    svg: `<path d="M12 31L32 14l20 17" stroke="#2c241b" stroke-width="2.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 28v22h28V28" fill="rgba(168,128,60,0.18)" stroke="#2c241b" stroke-width="2.1" stroke-linejoin="round"/><rect x="28" y="37" width="8" height="13" fill="rgba(44,36,27,0.15)" stroke="#2c241b" stroke-width="1.8"/><path d="M41 18v7" stroke="#a8803c" stroke-width="3" stroke-linecap="round"/>`
  },
  {
    id: 5, zh: "树", en: "Tree", suit: "♥7", polarity: "neu",
    keywords: ["健康", "成长", "慢节奏", "根源", "宿命感"],
    person: "沉稳温和、注重养生的人，或医护人员、家族长辈、相识已久的故人。",
    career: "需要耐心培育的长期事业，宜深耕积累，切忌急功近利；亦关联医疗健康业。",
    love: "深厚绵长、扎根已久的感情，或带有宿命感与精神共鸣的关系，进展缓慢但持久。",
    timing: "缓慢长远：5个月至1年，或与5日、7日及四季更迭相关。",
    svg: `<path d="M32 52V33M25 52h14" stroke="#2c241b" stroke-width="2.4" stroke-linecap="round"/><circle cx="32" cy="23" r="11" fill="rgba(168,128,60,0.22)" stroke="#2c241b" stroke-width="2"/><circle cx="22" cy="29" r="7" fill="rgba(168,128,60,0.16)" stroke="#2c241b" stroke-width="1.8"/><circle cx="42" cy="29" r="7" fill="rgba(168,128,60,0.16)" stroke="#2c241b" stroke-width="1.8"/>`
  },
  {
    id: 6, zh: "云", en: "Clouds", suit: "♣K", polarity: "neg",
    keywords: ["迷茫", "不确定", "疑虑", "暂时的阻碍", "情绪波动"],
    person: "心思复杂、态度摇摆或难以捉摸的人，亦可能代表前任或情绪阴晴不定者。",
    career: "方向不明、信息不透明或计划临时生变，暂不宜在迷雾中做重大签约。",
    love: "误解、猜忌或双方态度含糊不清；乌云虽重但终会散去，需耐心沟通。",
    timing: "6天至6周，常对应阴雨天或疑云消散后的转折期。",
    svg: `<path d="M18 42h28a9 9 0 0 0 1-18 12 12 0 0 0-23-3 8 8 0 0 0-6 21z" fill="rgba(44,36,27,0.14)" stroke="#2c241b" stroke-width="2.2" stroke-linejoin="round"/><path d="M22 48l-3 5M32 48l-3 5M42 48l-3 5" stroke="#a8803c" stroke-width="1.9" stroke-linecap="round"/>`
  },
  {
    id: 7, zh: "蛇", en: "Snake", suit: "♣Q", polarity: "neg",
    keywords: ["曲折", "诱惑", "嫉妒", "精明", "隐秘竞争"],
    person: "聪慧精明但城府较深的女性或竞争者，擅长周旋，需防口蜜腹剑。",
    career: "职场暗流、流程绕弯或条款陷阱，做事需多留心眼，善用策略而非硬碰。",
    love: "三角隐患、嫉妒心或强烈却带着试探的吸引力，需分辨真心与套路。",
    timing: "7天至7周，进程容易迂回延迟，并非直线达成。",
    svg: `<path d="M19 49c0-7 26-5 26-13s-24-6-24-14c0-6 8-9 17-9 5 0 9 2 10 5" fill="none" stroke="#2c241b" stroke-width="3" stroke-linecap="round"/><circle cx="46" cy="18" r="2.2" fill="#2c241b"/><path d="M49 19l5-1m-3 1l3 3" stroke="#a62c2b" stroke-width="1.6" stroke-linecap="round"/>`
  },
  {
    id: 8, zh: "棺材", en: "Coffin", suit: "♦9", polarity: "neg",
    keywords: ["结束", "停滞", "蜕变", "低谷", "休整"],
    person: "疲惫倦怠、经历低潮的人，或处于人生休止符、亟待重启者。",
    career: "旧项目收尾、离职、流程暂停或资金受阻，须先止损清零方能迎来新生。",
    love: "关系陷入僵局或走向终结，旧模式必须彻底放下，强求只会徒增消耗。",
    timing: "8日、8周，或某段周期的彻底落幕节点。",
    svg: `<path d="M24 12h16l6 13-8 27H26l-8-27 6-13z" fill="rgba(44,36,27,0.14)" stroke="#2c241b" stroke-width="2.2" stroke-linejoin="round"/><path d="M32 21v18M26 27h12" stroke="#a8803c" stroke-width="2.1" stroke-linecap="round"/>`
  },
  {
    id: 9, zh: "花束", en: "Bouquet", suit: "♠Q", polarity: "pos",
    keywords: ["礼物", "赞美", "喜悦", "美感", "盛情邀约"],
    person: "优雅迷人、慷慨友善且具审美品位的人，相处令人如沐春风。",
    career: "获得表扬、奖金、理想Offer，或从事美学、设计、公关与礼仪领域顺风顺水。",
    love: "浪漫告白、收到礼物、约会甜蜜，双方彼此欣赏，氛围愉悦和睦。",
    timing: "春季、9日或9天内，往往伴随节庆或喜庆时刻。",
    svg: `<path d="M24 36l8 16 8-16z" fill="rgba(168,128,60,0.22)" stroke="#2c241b" stroke-width="2" stroke-linejoin="round"/><circle cx="32" cy="22" r="6" fill="rgba(168,128,60,0.28)" stroke="#2c241b" stroke-width="1.9"/><circle cx="22" cy="28" r="5" fill="rgba(168,128,60,0.2)" stroke="#2c241b" stroke-width="1.8"/><circle cx="42" cy="28" r="5" fill="rgba(168,128,60,0.2)" stroke="#2c241b" stroke-width="1.8"/><path d="M27 42h10" stroke="#a62c2b" stroke-width="2" stroke-linecap="round"/>`
  },
  {
    id: 10, zh: "镰刀", en: "Scythe", suit: "♦J", polarity: "neg",
    keywords: ["突变", "果断切割", "收获", "警示", "一刀两断"],
    person: "行事雷厉风行、言辞犀利的人，或外科医生、审计及决断型角色。",
    career: "突发变动、裁员风险或迅速收割成果；需果断斩断低效业务，注意防意外。",
    love: "突如其来的争执或干脆利落的分手，也可能象征快刀斩乱麻厘清关系。",
    timing: "非常突然且迅速：当下、10日或秋季收割节点。",
    svg: `<path d="M18 50L40 16" stroke="#2c241b" stroke-width="2.6" stroke-linecap="round"/><path d="M39 17C26 14 15 19 11 29c9-4 18-3 24 0" fill="rgba(168,128,60,0.26)" stroke="#2c241b" stroke-width="2.1" stroke-linejoin="round"/>`
  },
  {
    id: 11, zh: "鞭子", en: "Whip", suit: "♣J", polarity: "neg",
    keywords: ["争执", "反复", "自律", "激烈碰撞", "激情"],
    person: "脾气急躁、好胜心强的人，或健身教练、律师、辩论型人物。",
    career: "反复返工、激烈讨论或高强度竞争，需控制情绪，将冲劲转化为高效执行。",
    love: "口角不断、冷热拉扯，或伴随极强的肉体吸引力与占有欲，忌翻旧账。",
    timing: "11日、重复发生的周期内，常暗示“不止一次”。",
    svg: `<path d="M17 48l16-24" stroke="#2c241b" stroke-width="2.6" stroke-linecap="round"/><path d="M33 24c8-10 18-6 15 4-3 9-16 10-12 19 2 4 8 5 13 2" fill="none" stroke="#a8803c" stroke-width="2.2" stroke-linecap="round"/>`
  },
  {
    id: 12, zh: "鸟", en: "Birds", suit: "♦7", polarity: "neu",
    keywords: ["交谈", "电话", "八卦", "轻微焦虑", "成双"],
    person: "健谈风趣的伙伴、年长伴侣，或媒体人、客服、传话者。",
    career: "频繁开会、电话面试、商务洽谈与信息交换，注意过滤流言噪音。",
    love: "聊得火热的暧昧期、日常碎碎念或伴侣间需要面对面坦诚交流。",
    timing: "12日、2天内，多应验于一通电话或一次会面。",
    svg: `<path d="M13 38c3-9 10-14 17-12 4 1 6 4 9 3 4-1 7-6 11-5-1 5-4 8-7 10 2 5-3 10-10 10H18l-5 4 2-6z" fill="rgba(168,128,60,0.22)" stroke="#2c241b" stroke-width="2" stroke-linejoin="round"/><circle cx="24" cy="31" r="1.5" fill="#2c241b"/>`
  },
  {
    id: 13, zh: "小孩", en: "Child", suit: "♠J", polarity: "pos",
    keywords: ["新开始", "纯真", "小型", "好奇心", "稚嫩"],
    person: "儿童、年纪较轻者，或性格单纯直率、充满好奇心的新手。",
    career: "全新起步的小项目、入门新领域或创意孵化，规模虽小但潜力纯净。",
    love: "青涩单纯的萌芽恋情、重新开始的契机，或关于子女与生育的议题。",
    timing: "13日、很快开启的新周期，处于最初阶段。",
    svg: `<circle cx="32" cy="21" r="7" fill="rgba(168,128,60,0.24)" stroke="#2c241b" stroke-width="2"/><path d="M21 48c1-10 5-16 11-16s10 6 11 16" fill="rgba(168,128,60,0.14)" stroke="#2c241b" stroke-width="2" stroke-linecap="round"/><path d="M23 36l-6-4M41 36l6-4" stroke="#2c241b" stroke-width="2" stroke-linecap="round"/>`
  },
  {
    id: 14, zh: "狐狸", en: "Fox", suit: "♣9", polarity: "neg",
    keywords: ["职场谋生", "机警", "自利", "伪装", "策略"],
    person: "精明老练的职场人、销售高手，或懂得权衡利弊、保护自身利益者。",
    career: "核心工作牌：代表日常谋生与专业技能，但也警示职场暗算与虚假承诺。",
    love: "关系中存在防备、算计或不够坦诚，需观察对方言行是否一致。",
    timing: "14日、工作日内，或真相被精明察觉之时。",
    svg: `<path d="M16 20l10 10h12l10-10-3 22-13 9-13-9-3-22z" fill="rgba(168,128,60,0.24)" stroke="#2c241b" stroke-width="2.1" stroke-linejoin="round"/><circle cx="26" cy="35" r="1.8" fill="#2c241b"/><circle cx="38" cy="35" r="1.8" fill="#2c241b"/><circle cx="32" cy="44" r="2.2" fill="#2c241b"/>`
  },
  {
    id: 15, zh: "熊", en: "Bear", suit: "♣10", polarity: "pos",
    keywords: ["权力", "财务", "保护", "权威", "掌控欲"],
    person: "上司、老板、强势的母亲或财务掌权者，气场厚重且具保护力。",
    career: "大笔资金流、资产配置、掌权晋升，或获得重量级靠山与预算支持。",
    love: "充满保护欲与安全感的伴侣，但也要留意占有欲过强或控制倾向。",
    timing: "15日、季度财报期，或力量逐渐稳固的中长期。",
    svg: `<circle cx="20" cy="21" r="5" fill="rgba(168,128,60,0.22)" stroke="#2c241b" stroke-width="2"/><circle cx="44" cy="21" r="5" fill="rgba(168,128,60,0.22)" stroke="#2c241b" stroke-width="2"/><circle cx="32" cy="34" r="15" fill="rgba(168,128,60,0.2)" stroke="#2c241b" stroke-width="2.2"/><ellipse cx="32" cy="39" rx="6" ry="4.5" fill="rgba(255,255,255,0.45)" stroke="#2c241b" stroke-width="1.6"/><circle cx="26" cy="31" r="1.7" fill="#2c241b"/><circle cx="38" cy="31" r="1.7" fill="#2c241b"/>`
  },
  {
    id: 16, zh: "星星", en: "Stars", suit: "♥6", polarity: "pos",
    keywords: ["希望", "指引", "清晰", "灵感", "网络传播"],
    person: "理想主义者、占星/创意从业者、网红，或为你点亮方向的人。",
    career: "思路豁然开朗，互联网/科技/自媒体运势极佳，长期愿景正步入正轨。",
    love: "灵魂契合、充满憧憬与温柔浪漫的关系，彼此信任且看好未来。",
    timing: "夜晚、16日或6周左右，按计划稳步显现。",
    svg: `<path d="M32 10l4.8 14.2L51 29l-14.2 4.8L32 48l-4.8-14.2L13 29l14.2-4.8L32 10z" fill="rgba(168,128,60,0.28)" stroke="#2c241b" stroke-width="2" stroke-linejoin="round"/><circle cx="17" cy="17" r="2" fill="#a8803c"/><circle cx="48" cy="46" r="2.2" fill="#a8803c"/><circle cx="48" cy="16" r="1.5" fill="#a8803c"/>`
  },
  {
    id: 17, zh: "鹳", en: "Stork", suit: "♥Q", polarity: "pos",
    keywords: ["升级", "搬迁", "良性变动", "回归", "孕育"],
    person: "优雅高挑的女性、即将乔迁或转型的人，带来积极变革的气象。",
    career: "升职加薪、岗位调动、办公搬迁或业务升级，变化整体朝向更好的方向。",
    love: "关系迈入新台阶、复合回暖、同居搬家，或象征备孕与新生命好消息。",
    timing: "17日、换季之时，或接下来的1至2个月内。",
    svg: `<path d="M16 44c6-8 14-12 22-12 5 0 9-4 9-10 0-4-3-6-6-6s-5 2-5 5l-12 8-8 15z" fill="rgba(168,128,60,0.2)" stroke="#2c241b" stroke-width="2" stroke-linejoin="round"/><path d="M46 19l9-1M31 32v18M37 32l4 18" stroke="#2c241b" stroke-width="2" stroke-linecap="round"/>`
  },
  {
    id: 18, zh: "狗", en: "Dog", suit: "♥10", polarity: "pos",
    keywords: ["忠诚", "挚友", "信赖", "陪伴", "助手"],
    person: "值得托付的好友、忠实下属、伴侣、顾问，或身边的宠物伙伴。",
    career: "团队协作顺畅，老客户复购、可靠搭档鼎力相助，宜守信经营。",
    love: "真诚专一的陪伴，由友达以上发展而来的恋情，稳定可靠且互相支持。",
    timing: "18日、长期持续，常应验于朋友聚会或熟人牵线之际。",
    svg: `<path d="M21 24l-5-7c-2 5-3 10-1 14M43 24l5-7c2 5 3 10 1 14" stroke="#2c241b" stroke-width="2" fill="rgba(168,128,60,0.18)" stroke-linejoin="round"/><path d="M20 26c0-6 5-10 12-10s12 4 12 10v10c0 7-5 12-12 12s-12-5-12-12V26z" fill="rgba(168,128,60,0.2)" stroke="#2c241b" stroke-width="2.1"/><circle cx="27" cy="30" r="1.8" fill="#2c241b"/><circle cx="37" cy="30" r="1.8" fill="#2c241b"/><path d="M29 38h6l-3 3z" fill="#2c241b"/>`
  },
  {
    id: 19, zh: "高塔", en: "Tower", suit: "♠6", polarity: "neu",
    keywords: ["权威机构", "独立", "边界", "高瞻远瞩", "孤立"],
    person: "公务员、大企业高管、独立自主或气质清冷、有距离感的人。",
    career: "大型公司、政府/高校/医院/法律机构，适合独立运作与长远宏观规划。",
    love: "彼此保留个人空间、单身自适，或关系中存在高墙隔阂需要主动破冰。",
    timing: "19日、较长周期（如1年），或办理官方审批之时。",
    svg: `<path d="M22 52V20h20v32M18 52h28M20 20v-7h5v4h5v-4h4v4h5v-4h5v7" fill="rgba(168,128,60,0.2)" stroke="#2c241b" stroke-width="2.1" stroke-linejoin="round"/><path d="M29 52V40a3 3 0 0 1 6 0v12M30 28h4" stroke="#2c241b" stroke-width="1.9"/>`
  },
  {
    id: 20, zh: "花园", en: "Garden", suit: "♠8", polarity: "pos",
    keywords: ["社交", "公开场合", "人脉", "聚会", "知名度"],
    person: "八面玲珑的社交达人、公关活动家、社群成员或公众受众。",
    career: "展会、发布会、社群营销与客户拓展的大好时机，越公开亮相越有利。",
    love: "在聚会、社交圈或共同活动中结识缘分，适合公开关系与结伴出游。",
    timing: "20日、周末聚会或公开活动举办期间。",
    svg: `<path d="M12 46h40M20 46V30c0-8 24-8 24 0v16" fill="none" stroke="#2c241b" stroke-width="2.1"/><path d="M32 46V26M25 36c3-3 11-3 14 0" stroke="#a8803c" stroke-width="2" fill="none"/><circle cx="32" cy="18" r="4" fill="rgba(168,128,60,0.28)" stroke="#2c241b" stroke-width="1.8"/><circle cx="18" cy="36" r="3" fill="rgba(168,128,60,0.25)"/><circle cx="46" cy="36" r="3" fill="rgba(168,128,60,0.25)"/>`
  },
  {
    id: 21, zh: "山", en: "Mountain", suit: "♣8", polarity: "neg",
    keywords: ["阻碍", "延迟", "考验", "冷淡", "难以逾越"],
    person: "固执强硬、原则性极强的人，或眼下难以说服的对手与障碍。",
    career: "项目卡壳、审批拖延或硬性门槛高，宜迂回借力、耐心攀登而非硬撞。",
    love: "沟通受阻、冷战或现实条件横亘其间，需要极大耐心才能跨越隔阂。",
    timing: "明显延迟：21日、数月之后，或阻力消除方能落地。",
    svg: `<path d="M10 48L27 18l11 19 6-9 10 20H10z" fill="rgba(44,36,27,0.16)" stroke="#2c241b" stroke-width="2.2" stroke-linejoin="round"/><path d="M22 27l5 4 5-4" fill="none" stroke="#f6efe2" stroke-width="1.8" stroke-linecap="round"/>`
  },
  {
    id: 22, zh: "十字路口", en: "Crossroads", suit: "♦Q", polarity: "neu",
    keywords: ["抉择", "分岔", "多重选项", "自由意志", "权衡"],
    person: "正在做决定的人、拥有多重身份者，或善交际却犹豫不决的对象。",
    career: "面临跳槽/留任、双线并行或方案二选一，主动权在自己手中，忌久拖不决。",
    love: "感情站在十字路口：深入还是离开，或面临不止一个选择，须听从内心。",
    timing: "22日、2周内，常在做出明确决定后迅速展开。",
    svg: `<path d="M32 52V32M32 32L14 16M32 32l18-16" stroke="#2c241b" stroke-width="2.5" stroke-linecap="round"/><path d="M14 23v-7h7M43 16h7v7" stroke="#a8803c" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
  },
  {
    id: 23, zh: "老鼠", en: "Mice", suit: "♣7", polarity: "neg",
    keywords: ["损耗", "焦虑", "细节漏洞", "缩水", "渐进流失"],
    person: "过度焦虑内耗者，或斤斤计较、占小便宜、暗中消耗你精力的人。",
    career: "隐性成本、预算缩水、琐碎杂务让人精疲力竭，须立刻堵住细节漏洞。",
    love: "小事不断蚕食信任，安全感流失或陷入精神内耗，切忌忽视小裂痕。",
    timing: "23日、正在悄悄发生，越早干预止损越好。",
    svg: `<ellipse cx="33" cy="37" rx="14" ry="9" fill="rgba(44,36,27,0.16)" stroke="#2c241b" stroke-width="2.1"/><circle cx="22" cy="28" r="4.5" fill="rgba(168,128,60,0.22)" stroke="#2c241b" stroke-width="1.9"/><circle cx="21" cy="36" r="1.4" fill="#2c241b"/><path d="M47 38c6 0 8 6 3 9-4 2-9 1-13 1" fill="none" stroke="#2c241b" stroke-width="1.9" stroke-linecap="round"/>`
  },
  {
    id: 24, zh: "爱心", en: "Heart", suit: "♥J", polarity: "pos",
    keywords: ["爱意", "热情", "真诚", "喜悦", "倾心投入"],
    person: "温柔深情、重情重义之人，或你心仪的对象、热爱的核心事物。",
    career: "从事热爱的事业，人际氛围融洽，凭借热情与诚意赢得客户青睐。",
    love: "最纯粹的爱情吉牌：双向奔赴、浓情蜜意、心意相通，幸福感充盈。",
    timing: "24日、4周内，或充满温情的纪念日与相聚时刻。",
    svg: `<path d="M32 50C18 40 12 31 12 23a10 10 0 0 1 20-3 10 10 0 0 1 20 3c0 8-6 17-20 27z" fill="rgba(166,44,43,0.22)" stroke="#2c241b" stroke-width="2.2" stroke-linejoin="round"/>`
  },
  {
    id: 25, zh: "戒指", en: "Ring", suit: "♣A", polarity: "pos",
    keywords: ["契约", "承诺", "合作", "循环", "婚姻"],
    person: "配偶、商业合伙人、签约方，或愿意给你正式承诺与绑定的人。",
    career: "正式签约、达成长期合作、续约或确立稳定岗位，注重契约精神。",
    love: "确立关系、订婚结婚或许下郑重承诺；若配负牌则需防旧循环重演。",
    timing: "25日、按月循环的固定节点，或正式签署协议之日。",
    svg: `<circle cx="32" cy="36" r="14" fill="none" stroke="#2c241b" stroke-width="3"/><circle cx="32" cy="36" r="10.5" fill="none" stroke="#a8803c" stroke-width="1.2"/><path d="M26 20l6-7 6 7-6 4-6-4z" fill="rgba(168,128,60,0.34)" stroke="#2c241b" stroke-width="1.9" stroke-linejoin="round"/>`
  },
  {
    id: 26, zh: "书", en: "Book", suit: "♦10", polarity: "neu",
    keywords: ["秘密", "未知", "学习", "专业知识", "尚未揭晓"],
    person: "学者、内敛寡言者、幕后人物，或尚未完全显露身份的暗恋者。",
    career: "进修考证、技术研发、保密项目或查阅资料，时机未到前宜低调潜修。",
    love: "暗恋、心事藏在心底，或对方仍有未对你完全敞开的过去与想法。",
    timing: "26日、尚未明朗，待关键信息公开或考试/学习阶段结束时。",
    svg: `<path d="M16 15h26a4 4 0 0 1 4 4v30H20a4 4 0 0 0-4 4V15z" fill="rgba(168,128,60,0.22)" stroke="#2c241b" stroke-width="2.1" stroke-linejoin="round"/><path d="M16 49a4 4 0 0 1 4-4h26M24 24h14M24 31h10" stroke="#2c241b" stroke-width="1.9" stroke-linecap="round"/>`
  },
  {
    id: 27, zh: "信", en: "Letter", suit: "♠7", polarity: "neu",
    keywords: ["书面消息", "文件", "通知", "证书", "浅层联系"],
    person: "文书、编辑、客服，或近期与你通过文字、邮件高频联系的对象。",
    career: "合同、发票、简历回复、公文批复与邮件往来，务必仔细核对文字细节。",
    love: "微信/短信往来、情书表白，或偏向线上与表面客气的联系状态。",
    timing: "很快：几天内、27日，或收到正式通知文件之时。",
    svg: `<rect x="12" y="18" width="40" height="28" rx="3" fill="rgba(168,128,60,0.18)" stroke="#2c241b" stroke-width="2.1"/><path d="M13 20l19 15 19-15" fill="none" stroke="#2c241b" stroke-width="2" stroke-linejoin="round"/><circle cx="32" cy="34" r="3.5" fill="#a62c2b"/>`
  },
  {
    id: 28, zh: "绅士", en: "Man", suit: "♥A", polarity: "neu",
    keywords: ["男性主角", "阳性能量", "理性主导", "问卜者本人/对象"],
    person: "男性问卜者本人、女性问卜者的伴侣/心仪男性，或此事的核心男性角色。",
    career: "男性领导、客户或合作伙伴主导局面，需以理性逻辑与果断策略应对。",
    love: "代表男方的真实想法与当前处境，结合其周边牌可直读其内心动向。",
    timing: "28日，或当这位核心男性采取行动之时。",
    svg: `<circle cx="32" cy="21" r="8" fill="rgba(168,128,60,0.22)" stroke="#2c241b" stroke-width="2.1"/><path d="M16 50c1-11 7-17 16-17s15 6 16 17" fill="rgba(44,36,27,0.1)" stroke="#2c241b" stroke-width="2.1" stroke-linecap="round"/><path d="M32 33l-3 9 3 4 3-4-3-9z" fill="#a8803c"/>`
  },
  {
    id: 29, zh: "淑女", en: "Woman", suit: "♠A", polarity: "neu",
    keywords: ["女性主角", "阴性能量", "直觉感受", "问卜者本人/对象"],
    person: "女性问卜者本人、男性问卜者的伴侣/心仪女性，或此事的核心女性角色。",
    career: "女性决策者、核心客户或团队关键人物影响走向，宜兼顾直觉与共情。",
    love: "代表女方的情感立场与内在期待，周边牌直接揭示她所重视与担忧之事。",
    timing: "29日，或当这位核心女性做出表态之时。",
    svg: `<circle cx="32" cy="21" r="8" fill="rgba(168,128,60,0.22)" stroke="#2c241b" stroke-width="2.1"/><path d="M23 19c-2 6-3 10-5 13M41 19c2 6 3 10 5 13" stroke="#2c241b" stroke-width="1.8" stroke-linecap="round"/><path d="M18 50l6-17h16l6 17" fill="rgba(168,128,60,0.16)" stroke="#2c241b" stroke-width="2.1" stroke-linejoin="round"/>`
  },
  {
    id: 30, zh: "百合花", en: "Lily", suit: "♠K", polarity: "pos",
    keywords: ["成熟", "平和", "德望", "长久", "冬季/资历"],
    person: "德高望重的长者、导师、资深专家，或气质沉静、修养极佳的成熟对象。",
    career: "靠资历与专业口碑取胜，适合长期深耕、顾问咨询或退休/长线规划。",
    love: "细水长流的成熟伴侣、精神平和与深层亲密感，远离浮躁的喧嚣。",
    timing: "冬季、30日或漫长沉淀期（数月至数年）。",
    svg: `<path d="M32 13c5 7 5 16 0 23-5-7-5-16 0-23z" fill="rgba(168,128,60,0.24)" stroke="#2c241b" stroke-width="2"/><path d="M32 36c-8-2-15-8-17-15 8 1 14 6 17 15zm0 0c8-2 15-8 17-15-8 1-14 6-17 15z" fill="rgba(168,128,60,0.16)" stroke="#2c241b" stroke-width="2" stroke-linejoin="round"/><path d="M32 36v15" stroke="#2c241b" stroke-width="2.2" stroke-linecap="round"/>`
  },
  {
    id: 31, zh: "太阳", en: "Sun", suit: "♦A", polarity: "pos",
    keywords: ["成功", "光明", "活力", "胜利", "大吉"],
    person: "自信耀眼、温暖慷慨的领导者或贵人，自带极强的正向感染力。",
    career: "大获全胜、业绩突破、名利双收与目标圆满，足以照散周边阴霾。",
    love: "热情洋溢、坦荡明亮的幸福关系，彼此毫无保留地给予温暖与肯定。",
    timing: "夏季、白天、31日或非常明朗的近期成功节点。",
    svg: `<circle cx="32" cy="32" r="10" fill="rgba(214,158,58,0.34)" stroke="#2c241b" stroke-width="2.2"/><path d="M32 10v7M32 47v7M10 32h7M47 32h7M16.5 16.5l5 5M42.5 42.5l5 5M47.5 16.5l-5 5M21.5 42.5l-5 5" stroke="#a8803c" stroke-width="2.2" stroke-linecap="round"/>`
  },
  {
    id: 32, zh: "月亮", en: "Moon", suit: "♥8", polarity: "pos",
    keywords: ["声誉", "情感深处", "直觉", "创意", "被认可"],
    person: "敏感浪漫、富有艺术天赋的人，或深受公众关注、注重口碑者。",
    career: "口碑提升、荣获嘉奖、创意灵感迸发，特别利于艺术、心理与品牌行业。",
    love: "深沉浪漫的思念、强烈的情感羁绊与心动氛围，直觉在此刻极其敏锐。",
    timing: "一个月（阴历盈亏周期）、夜晚，或每月初一/十五前后。",
    svg: `<path d="M39 14a18 18 0 1 0 9 32A14 14 0 0 1 39 14z" fill="rgba(168,128,60,0.28)" stroke="#2c241b" stroke-width="2.2" stroke-linejoin="round"/><circle cx="44" cy="22" r="1.8" fill="#a8803c"/><circle cx="49" cy="30" r="1.3" fill="#a8803c"/>`
  },
  {
    id: 33, zh: "钥匙", en: "Key", suit: "♦8", polarity: "pos",
    keywords: ["必然", "解法", "关键突破", "核心答案", "开启"],
    person: "掌握核心资源的关键人物，或能一语点醒梦中人的破局贵人。",
    career: "找到核心解法、重要项目顺利解锁，这件事对你未来具有决定性意义。",
    love: "敞开心扉、解开心结，确认彼此是“对的人”，关系迎来关键突破。",
    timing: "必定发生：3日、8日或关键契机成熟之时。",
    svg: `<circle cx="24" cy="24" r="9" fill="rgba(168,128,60,0.26)" stroke="#2c241b" stroke-width="2.3"/><circle cx="24" cy="24" r="3" fill="#f6efe2" stroke="#2c241b" stroke-width="1.5"/><path d="M31 31l19 19M43 43l5-5M47 47l4-4" stroke="#2c241b" stroke-width="2.5" stroke-linecap="round"/>`
  },
  {
    id: 34, zh: "鱼", en: "Fish", suit: "♦K", polarity: "pos",
    keywords: ["财富", "流动", "丰盛", "商业", "自由独立"],
    person: "商人、投资人、自由职业者或财力丰厚、思维灵动不受拘束之人。",
    career: "财源滚滚、现金流充沛，极利于经商、副业变现、投资与金融贸易。",
    love: "丰富多彩的情感流动与灵魂深处的自由感，亦需留意莫因太重自由而飘忽。",
    timing: "4日、资金结算周期，或持续不断的渐进丰盛期。",
    svg: `<path d="M13 32c6-10 18-13 29-6l9-7v26l-9-7c-11 7-23 4-29-6z" fill="rgba(168,128,60,0.24)" stroke="#2c241b" stroke-width="2.1" stroke-linejoin="round"/><circle cx="22" cy="30" r="1.8" fill="#2c241b"/><path d="M29 26c-2 4-2 8 0 12" stroke="#a8803c" stroke-width="1.8" fill="none"/>`
  },
  {
    id: 35, zh: "锚", en: "Anchor", suit: "♠9", polarity: "pos",
    keywords: ["稳固", "长期", "坚持", "落地", "港湾"],
    person: "踏实可靠、极有毅力的实干家，或能为你提供长久安稳感的人。",
    career: "工作稳定扎根、目标成功落地、长期坚守终见回报，切忌陷入僵化停滞。",
    love: "细水长流的安全感与坚定承诺，彼此视对方为心灵归宿与靠岸港湾。",
    timing: "长期持久：9周至数月，或尘埃落定、彻底安定之时。",
    svg: `<circle cx="32" cy="16" r="4" fill="none" stroke="#2c241b" stroke-width="2.2"/><path d="M32 20v29M22 26h20M16 37c2 8 8 12 16 12s14-4 16-12" fill="none" stroke="#2c241b" stroke-width="2.4" stroke-linecap="round"/><path d="M14 40l2-4 4 2M50 40l-2-4-4 2" stroke="#a8803c" stroke-width="2" fill="none" stroke-linecap="round"/>`
  },
  {
    id: 36, zh: "十字架", en: "Cross", suit: "♣6", polarity: "neg",
    keywords: ["责任", "宿命课题", "沉重", "考验", "信念"],
    person: "肩负重担、历经沧桑的人，或具有强烈使命感与精神信仰之人。",
    career: "压力沉重、躲不开的核心责任与硬仗，扛过这段课题便能浴火成长。",
    love: "带有宿命感却也伴随痛点与考验的关系，需审视是真爱还是执念负担。",
    timing: "6天至6周，或注定要直面的重要人生转折期。",
    svg: `<path d="M28 11h8v14h14v8H36v20h-8V33H14v-8h14V11z" fill="rgba(44,36,27,0.16)" stroke="#2c241b" stroke-width="2.2" stroke-linejoin="round"/><path d="M32 16v31M19 29h26" stroke="#a8803c" stroke-width="1.3" stroke-linecap="round"/>`
  }
];

const CARD_MAP = Object.fromEntries(LENORMAND_CARDS.map(c => [c.id, c]));

const SPREADS = {
  single: {
    id: "single", name: "单张日运", count: 1,
    desc: "单张聚焦今日核心能量与直接提示",
    slots: ["今日核心能量"]
  },
  three: {
    id: "three", name: "三牌线性", count: 3,
    desc: "经典线性流向，展示「前主后饰」两两连读",
    slots: ["1 · 起点 / 主体", "2 · 发展 / 桥梁", "3 · 走向 / 修饰"]
  },
  five: {
    id: "five", name: "五牌十字", count: 5,
    desc: "十字结构：核心、过去、未来、隐因与结果",
    slots: ["1 · 核心现状", "2 · 过去成因", "3 · 未来趋势", "4 · 底层隐因", "5 · 最终结果"]
  },
  nine: {
    id: "nine", name: "九宫格 (3×3)", count: 9,
    desc: "全景阵列：支持点击联动高亮与 1–9 宫位透视",
    slots: [
      "1宫 · 左上", "2宫 · 中上", "3宫 · 右上",
      "4宫 · 左中", "5宫 · 核心", "6宫 · 右中",
      "7宫 · 左下", "8宫 · 中下", "9宫 · 右下"
    ]
  }
};

/* =========================================================
   2. 原生 IndexedDB 数据库（LenormandAssetsDB）
   ========================================================= */
const AssetsDB = {
  DB_NAME: "LenormandAssetsDB",
  STORE_NAME: "assets",
  VERSION: 1,
  db: null,

  open() {
    if (this.db) return Promise.resolve(this.db);
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error("当前环境不支持 IndexedDB"));
        return;
      }
      const req = indexedDB.open(this.DB_NAME, this.VERSION);
      req.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(this.STORE_NAME)) {
          db.createObjectStore(this.STORE_NAME, { keyPath: "key" });
        }
      };
      req.onsuccess = e => {
        this.db = e.target.result;
        resolve(this.db);
      };
      req.onerror = e => reject(e.target.error || new Error("打开 IndexedDB 失败"));
    });
  },

  async put(key, blob, meta = {}) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(this.STORE_NAME, "readwrite");
      tx.objectStore(this.STORE_NAME).put({
        key,
        blob,
        name: meta.name || "",
        updatedAt: Date.now()
      });
      tx.oncomplete = () => resolve();
      tx.onerror = e => reject(e.target.error);
    });
  },

  async remove(key) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(this.STORE_NAME, "readwrite");
      tx.objectStore(this.STORE_NAME).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = e => reject(e.target.error);
    });
  },

  async removeByPrefix(keys) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(this.STORE_NAME, "readwrite");
      const store = tx.objectStore(this.STORE_NAME);
      keys.forEach(k => store.delete(k));
      tx.oncomplete = () => resolve();
      tx.onerror = e => reject(e.target.error);
    });
  },

  async getAll() {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(this.STORE_NAME, "readonly");
      const req = tx.objectStore(this.STORE_NAME).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = e => reject(e.target.error);
    });
  }
};

// Runtime ObjectURL cache for fast zero-latency UI rendering
const assetCache = {
  cards: {},          // { [1..36]: objectURL }
  back: null,         // objectURL
  audioShuffle: null, // { url, name }
  audioFlip: null     // { url, name }
};

function setCacheEntry(key, blob, name) {
  const url = URL.createObjectURL(blob);
  if (key.startsWith("card_") && key !== "card_back") {
    const id = Number(key.replace("card_", ""));
    if (assetCache.cards[id]) URL.revokeObjectURL(assetCache.cards[id]);
    assetCache.cards[id] = url;
  } else if (key === "card_back") {
    if (assetCache.back) URL.revokeObjectURL(assetCache.back);
    assetCache.back = url;
    syncCustomBackCSS();
  } else if (key === "audio_shuffle") {
    if (assetCache.audioShuffle) URL.revokeObjectURL(assetCache.audioShuffle.url);
    assetCache.audioShuffle = { url, name: name || "自定义洗牌音效" };
  } else if (key === "audio_flip") {
    if (assetCache.audioFlip) URL.revokeObjectURL(assetCache.audioFlip.url);
    assetCache.audioFlip = { url, name: name || "自定义翻牌音效" };
  }
}

function clearCacheEntry(key) {
  if (key.startsWith("card_") && key !== "card_back") {
    const id = Number(key.replace("card_", ""));
    if (assetCache.cards[id]) {
      URL.revokeObjectURL(assetCache.cards[id]);
      delete assetCache.cards[id];
    }
  } else if (key === "card_back") {
    if (assetCache.back) URL.revokeObjectURL(assetCache.back);
    assetCache.back = null;
    syncCustomBackCSS();
  } else if (key === "audio_shuffle") {
    if (assetCache.audioShuffle) URL.revokeObjectURL(assetCache.audioShuffle.url);
    assetCache.audioShuffle = null;
  } else if (key === "audio_flip") {
    if (assetCache.audioFlip) URL.revokeObjectURL(assetCache.audioFlip.url);
    assetCache.audioFlip = null;
  }
}

function syncCustomBackCSS() {
  const root = document.documentElement;
  if (assetCache.back) {
    root.style.setProperty("--custom-back-url", `url("${assetCache.back}")`);
    document.body.classList.add("has-custom-back");
  } else {
    root.style.setProperty("--custom-back-url", "none");
    document.body.classList.remove("has-custom-back");
  }
}

async function loadAllAssetsFromDB() {
  try {
    const records = await AssetsDB.getAll();
    records.forEach(rec => {
      if (rec && rec.key && rec.blob) {
        setCacheEntry(rec.key, rec.blob, rec.name);
      }
    });
  } catch (err) {
    console.warn("IndexedDB 加载资源失败，将使用默认素材:", err);
  }
}

/* =========================================================
   3. 音效合成引擎（Web Audio API）与触感震动反馈
   ========================================================= */
const SoundEngine = {
  ctx: null,

  getContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) this.ctx = new AudioCtx();
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  },

  vibrate(pattern = 15) {
    if (!state.prefs.hapticEnabled) return;
    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      try { navigator.vibrate(pattern); } catch (e) {}
    }
  },

  playCustomURL(url, volume = 0.78) {
    try {
      const audio = new Audio(url);
      audio.volume = volume;
      audio.play().catch(() => {});
    } catch (e) {}
  },

  playFlip(forcePlay = false) {
    if (!forcePlay && !state.prefs.soundEnabled) return;
    if (assetCache.audioFlip && assetCache.audioFlip.url) {
      this.playCustomURL(assetCache.audioFlip.url, 0.8);
      return;
    }
    // Default synthesized paper flick + delicate crystal chime
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // 1) Crisp parchment flick (filtered short noise)
    const dur = 0.065;
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (data.length * 0.35));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1850, now);
    filter.frequency.exponentialRampToValueAtTime(780, now + dur);
    filter.Q.value = 1.6;

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.18, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    noise.connect(filter).connect(nGain).connect(ctx.destination);
    noise.start(now);

    // 2) Soft gilded bell shimmer
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const bGain = ctx.createGain();
    osc1.type = "sine";
    osc2.type = "triangle";
    osc1.frequency.setValueAtTime(987.77, now + 0.015);  // B5
    osc2.frequency.setValueAtTime(1479.98, now + 0.015); // F#6

    bGain.gain.setValueAtTime(0.0001, now);
    bGain.gain.linearRampToValueAtTime(0.055, now + 0.028);
    bGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);

    osc1.connect(bGain);
    osc2.connect(bGain);
    bGain.connect(ctx.destination);
    osc1.start(now + 0.015);
    osc2.start(now + 0.015);
    osc1.stop(now + 0.36);
    osc2.stop(now + 0.36);
  },

  playShuffle(forcePlay = false) {
    if (!forcePlay && !state.prefs.soundEnabled) return;
    if (assetCache.audioShuffle && assetCache.audioShuffle.url) {
      this.playCustomURL(assetCache.audioShuffle.url, 0.8);
      return;
    }
    // Default synthesized riffle shuffle (10 soft rapid card snaps)
    const ctx = this.getContext();
    if (!ctx) return;
    const baseNow = ctx.currentTime;
    const ticks = 10;

    for (let t = 0; t < ticks; t++) {
      const start = baseNow + t * 0.062 + (Math.random() * 0.012);
      const dur = 0.038;
      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < ch.length; i++) {
        ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ch.length * 0.28));
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 1100 + t * 90 + Math.random() * 180;
      filter.Q.value = 1.8;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.14, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

      src.connect(filter).connect(gain).connect(ctx.destination);
      src.start(start);
    }
  }
};

/* =========================================================
   4. 图片客户端压缩与文件名牌号匹配工具
   ========================================================= */
function compressImageToBlob(file, maxW = 540, maxH = 810, quality = 0.84) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const tmpUrl = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(tmpUrl);
      let { width, height } = img;
      const ratio = Math.min(maxW / width, maxH / height, 1);
      const targetW = Math.max(1, Math.round(width * ratio));
      const targetH = Math.max(1, Math.round(height * ratio));

      const canvas = document.createElement("canvas");
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, targetW, targetH);

      canvas.toBlob(blob => {
        if (blob) {
          resolve(blob);
        } else {
          canvas.toBlob(fb => fb ? resolve(fb) : reject(new Error("图片压缩失败")), "image/jpeg", quality);
        }
      }, "image/webp", quality);
    };
    img.onerror = () => {
      URL.revokeObjectURL(tmpUrl);
      reject(new Error("无法解析图片文件"));
    };
    img.src = tmpUrl;
  });
}

function matchCardIdFromFilename(filename) {
  const base = filename.replace(/\.[^.]+$/, "");
  // Priority 1: leading number (e.g., "01_骑士", "12-birds", "36")
  const lead = base.match(/^0*([1-9]|[12]\d|3[0-6])(?:\D|$)/);
  if (lead) return Number(lead[1]);
  // Priority 2: any bounded number 1-36 inside filename (e.g., "lenormand_09_bouquet")
  const matches = [...base.matchAll(/(?:^|\D)0*([1-9]|[12]\d|3[0-6])(?:\D|$)/g)];
  if (matches.length) return Number(matches[0][1]);
  return null;
}

/* =========================================================
   5. 本地存储（结构化文本）与全局状态
   ========================================================= */
const STORAGE_KEYS = {
  NOTES: "lenormand_studio_notes_v1",
  JOURNAL: "lenormand_studio_journal_v1",
  PREFS: "lenormand_studio_prefs_v1"
};

function safeGetStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function safeSetStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    showToast("本地存储空间受限，未能保存");
    return false;
  }
}

const storedPrefs = safeGetStorage(STORAGE_KEYS.PREFS, {});
const state = {
  activeTab: "draw",
  drawMode: "random",
  spreadId: "single",
  shuffledDeck: [],
  manualPickedIds: [],
  tableCards: [],
  flippedIndices: new Set(),
  justFlippedIdx: null,
  activeNineIdx: null,
  houseOverlay: false,
  encycFilter: "all",
  journalFilter: "all",
  physDraft: [],
  physCursor: 0,
  uploadingCardId: null,
  notes: safeGetStorage(STORAGE_KEYS.NOTES, {}),
  journal: safeGetStorage(STORAGE_KEYS.JOURNAL, []),
  prefs: {
    defaultHouse: false,
    soundEnabled: true,
    hapticEnabled: true,
    ...storedPrefs
  }
};

/* =========================================================
   6. 工具函数与卡片渲染（优先显示自定义图片，无缝回退 SVG）
   ========================================================= */
function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function showToast(msg) {
  const el = document.getElementById("toastEl");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.remove("show"), 2400);
}

function polarityLabel(pol) {
  if (pol === "pos") return { text: "正面吉牌", cls: "tag-pos", dot: "pol-pos" };
  if (pol === "neg") return { text: "警示负牌", cls: "tag-neg", dot: "pol-neg" };
  return { text: "中性牌", cls: "tag-neu", dot: "pol-neu" };
}

function isRedSuit(suit) {
  return suit.includes("♥") || suit.includes("♦");
}

function formatTime(ts) {
  const d = new Date(ts);
  const pad = n => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function buildCardFrontHTML(card) {
  const customUrl = assetCache.cards[card.id];
  const red = isRedSuit(card.suit);
  const pol = polarityLabel(card.polarity);

  if (customUrl) {
    return `
      <div class="card-face card-front has-custom-img">
        <img class="cf-custom-img" src="${customUrl}" alt="${escapeHtml(card.zh)}" loading="lazy" />
        <div class="cf-custom-top">
          <span class="cf-custom-pill">${String(card.id).padStart(2, "0")}</span>
          <span class="cf-custom-pill ${red ? "suit-red" : ""}">${card.suit}</span>
        </div>
        <div class="cf-custom-bottom">
          <div class="cf-zh"><span class="polarity-dot ${pol.dot}"></span>${card.zh}</div>
          <div class="cf-en">${card.en}</div>
        </div>
      </div>
    `;
  }

  return `
    <div class="card-face card-front">
      <div class="cf-top">
        <span class="cf-num">${String(card.id).padStart(2, "0")}</span>
        <span class="cf-suit ${red ? "red" : "black"}">${card.suit}</span>
      </div>
      <div class="cf-art">
        <svg viewBox="0 0 64 64" aria-hidden="true">${card.svg}</svg>
      </div>
      <div class="cf-bottom">
        <div class="cf-zh"><span class="polarity-dot ${pol.dot}"></span>${card.zh}</div>
        <div class="cf-en">${card.en}</div>
      </div>
    </div>
  `;
}

function buildCardBackHTML() {
  if (assetCache.back) {
    return `
      <div class="card-face card-back has-custom-back-face">
        <img class="cb-custom-img" src="${assetCache.back}" alt="自定义卡背" />
        <span class="card-back-tap">点击翻牌</span>
      </div>
    `;
  }

  return `
    <div class="card-face card-back">
      <svg width="46" height="62" viewBox="0 0 46 62" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="40" height="56" rx="4" stroke="#c9a66b" stroke-opacity="0.45" stroke-width="1"/>
        <circle cx="23" cy="31" r="13" stroke="#e8cc93" stroke-opacity="0.7" stroke-width="1.2"/>
        <path d="M23 14 L25.6 28.4 L37 31 L25.6 33.6 L23 48 L20.4 33.6 L9 31 L20.4 28.4 Z" fill="rgba(232,204,147,0.22)" stroke="#e8cc93" stroke-width="1"/>
        <circle cx="23" cy="10" r="1.5" fill="#c9a66b"/>
        <circle cx="23" cy="52" r="1.5" fill="#c9a66b"/>
      </svg>
      <span class="card-back-tap">点击翻牌</span>
    </div>
  `;
}

function fisherYatesDeck() {
  const arr = LENORMAND_CARDS.map(c => c.id);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function refreshAllVisibleViews() {
  if (state.tableCards.length) renderTable();
  renderEncyclopedia();
  renderSettings();
  if (document.getElementById("customDeckModal").classList.contains("open")) {
    renderCustomDeckGrid();
  }
}

/* =========================================================
   7. 标签页切换
   ========================================================= */
function switchTab(tabId) {
  state.activeTab = tabId;
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
  document.getElementById(`tab-${tabId}`).classList.add("active");
  document.querySelectorAll(".nav-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.tab === tabId);
  });
  document.getElementById("appMain").scrollTop = 0;

  if (tabId === "encyclopedia") renderEncyclopedia();
  if (tabId === "journal") renderJournal();
  if (tabId === "settings") renderSettings();
}

function setDrawMode(mode) {
  state.drawMode = mode;
  document.getElementById("modeRandomBtn").classList.toggle("active", mode === "random");
  document.getElementById("modePhysicalBtn").classList.toggle("active", mode === "physical");
  document.getElementById("randomControlPanel").style.display = mode === "random" ? "block" : "none";
  document.getElementById("physicalControlPanel").style.display = mode === "physical" ? "block" : "none";
}

function selectSpread(spreadId) {
  state.spreadId = spreadId;
  document.querySelectorAll(".spread-pill").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.spread === spreadId);
  });
  const sp = SPREADS[spreadId];
  document.getElementById("spreadDescLabel").textContent = sp.desc;

  if (spreadId === "nine") {
    state.houseOverlay = !!state.prefs.defaultHouse;
    document.getElementById("houseOverlayToggle").checked = state.houseOverlay;
  }

  state.manualPickedIds = [];
  document.getElementById("manualPickContainer").style.display = "none";
  if (state.tableCards.length && state.tableCards.length !== sp.count) {
    resetTable(true);
  }
}

/* =========================================================
   8. 随机洗牌、手动点选与一键抽牌（集成音效与微震动）
   ========================================================= */
function runShuffle() {
  const stack = document.getElementById("shuffleStack");
  const btn = document.getElementById("shuffleBtn");
  btn.disabled = true;
  stack.classList.add("shuffling");
  document.getElementById("drawStatusHint").textContent = "正在静心洗牌，凝聚牌意...";

  SoundEngine.playShuffle();
  SoundEngine.vibrate([12, 40, 12, 40, 12]);

  setTimeout(() => {
    stack.classList.remove("shuffling");
    btn.disabled = false;
    state.shuffledDeck = fisherYatesDeck();
    state.manualPickedIds = [];
    renderManualPickDeck();
    document.getElementById("manualPickContainer").style.display = "block";
    document.getElementById("drawStatusHint").textContent =
      `洗牌完成！请从下方牌带手动点选 ${SPREADS[state.spreadId].count} 张，或直接点击「一键抽牌」`;
  }, 820);
}

function renderManualPickDeck() {
  const container = document.getElementById("pickDeckScroll");
  const totalNeeded = SPREADS[state.spreadId].count;
  document.getElementById("pickProgressBadge").textContent = `已选 ${state.manualPickedIds.length} / ${totalNeeded}`;

  container.innerHTML = state.shuffledDeck.map((cardId, idx) => {
    const isPicked = state.manualPickedIds.includes(cardId);
    return `
      <div class="pick-card-back ${isPicked ? "picked" : ""}" onclick="pickManualCard(${cardId})" title="第 ${idx + 1} 张暗牌">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c9a66b" stroke-opacity="0.65" stroke-width="1.3">
          <path d="M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/>
        </svg>
      </div>
    `;
  }).join("");
}

function pickManualCard(cardId) {
  const totalNeeded = SPREADS[state.spreadId].count;
  if (state.manualPickedIds.includes(cardId) || state.manualPickedIds.length >= totalNeeded) return;
  state.manualPickedIds.push(cardId);
  SoundEngine.vibrate(12);
  renderManualPickDeck();

  if (state.manualPickedIds.length === totalNeeded) {
    mountTableCards([...state.manualPickedIds], false);
    document.getElementById("manualPickContainer").style.display = "none";
    showToast("抽牌完成，请点击牌面逐张翻开");
  }
}

function autoDrawCards() {
  const sp = SPREADS[state.spreadId];
  const deck = fisherYatesDeck();
  const drawn = deck.slice(0, sp.count);
  state.shuffledDeck = deck;
  state.manualPickedIds = [];
  document.getElementById("manualPickContainer").style.display = "none";
  SoundEngine.playShuffle();
  SoundEngine.vibrate(15);
  mountTableCards(drawn, false);
  showToast(`已抽取 ${sp.name}，点击卡牌逐张揭晓`);
}

/* =========================================================
   9. 实体牌录入弹窗
   ========================================================= */
function openPhysicalModal() {
  const sp = SPREADS[state.spreadId];
  state.physDraft = new Array(sp.count).fill(null);
  if (state.tableCards.length === sp.count) {
    state.physDraft = [...state.tableCards];
  }
  state.physCursor = state.physDraft.indexOf(null);
  if (state.physCursor === -1) state.physCursor = 0;

  document.getElementById("physModalTitle").textContent = `实体牌录入 · ${sp.name} (${sp.count}张)`;
  document.getElementById("physSearchInput").value = "";
  renderPhysicalSlots();
  renderPhysicalGrid();
  openModal("physicalModal");
}

function renderPhysicalSlots() {
  const sp = SPREADS[state.spreadId];
  const row = document.getElementById("physSlotsRow");
  row.innerHTML = state.physDraft.map((cid, idx) => {
    const active = idx === state.physCursor ? "active" : "";
    const filled = cid ? "filled" : "";
    const text = cid ? `${idx + 1}. [${cid}] ${CARD_MAP[cid].zh}` : `${idx + 1}. ${sp.slots[idx].split("·").pop().trim()}`;
    return `<button type="button" class="phys-slot-chip ${active} ${filled}" onclick="selectPhysicalSlot(${idx})">${escapeHtml(text)}</button>`;
  }).join("");
  document.getElementById("physConfirmBtn").disabled = !state.physDraft.every(Boolean);
}

function selectPhysicalSlot(idx) {
  if (state.physCursor === idx && state.physDraft[idx]) {
    state.physDraft[idx] = null;
  } else {
    state.physCursor = idx;
  }
  renderPhysicalSlots();
  renderPhysicalGrid();
}

function renderPhysicalGrid() {
  const q = document.getElementById("physSearchInput").value.trim().toLowerCase();
  const grid = document.getElementById("physCardGrid");
  const used = new Set(state.physDraft.filter(Boolean));

  const list = LENORMAND_CARDS.filter(c => {
    if (!q) return true;
    return String(c.id) === q || String(c.id).padStart(2, "0").includes(q) ||
      c.zh.includes(q) || c.en.toLowerCase().includes(q);
  });

  grid.innerHTML = list.map(c => {
    const disabled = used.has(c.id) ? "disabled" : "";
    const pol = polarityLabel(c.polarity);
    return `
      <button type="button" class="phys-card-btn" ${disabled} onclick="choosePhysicalCard(${c.id})">
        <span class="pnum">${String(c.id).padStart(2, "0")} ${c.suit}</span>
        <span><span class="polarity-dot ${pol.dot}"></span>${c.zh}</span>
      </button>
    `;
  }).join("");
}

function choosePhysicalCard(cardId) {
  state.physDraft[state.physCursor] = cardId;
  SoundEngine.vibrate(10);
  const nextEmpty = state.physDraft.indexOf(null);
  if (nextEmpty !== -1) state.physCursor = nextEmpty;
  renderPhysicalSlots();
  renderPhysicalGrid();
}

function clearPhysicalSelection() {
  state.physDraft = state.physDraft.map(() => null);
  state.physCursor = 0;
  renderPhysicalSlots();
  renderPhysicalGrid();
}

function confirmPhysicalSpread() {
  if (!state.physDraft.every(Boolean)) return;
  closeModal("physicalModal");
  SoundEngine.playFlip();
  SoundEngine.vibrate(15);
  mountTableCards([...state.physDraft], true);
  showToast("实体牌已复刻上桌，可立即解读分析");
}

/* =========================================================
   10. 牌桌渲染、3D 翻牌、九宫格联动与宫位透视
   ========================================================= */
function mountTableCards(cardIds, openImmediately) {
  state.tableCards = cardIds;
  state.flippedIndices = new Set(openImmediately ? cardIds.map((_, i) => i) : []);
  state.justFlippedIdx = null;
  state.activeNineIdx = null;

  const isNine = state.spreadId === "nine";
  document.getElementById("houseToggleWrap").style.display = isNine ? "inline-flex" : "none";
  document.getElementById("nineHintBanner").style.display = isNine ? "block" : "none";
  if (isNine) {
    state.houseOverlay = !!state.prefs.defaultHouse;
    document.getElementById("houseOverlayToggle").checked = state.houseOverlay;
  }

  document.getElementById("readingTableSection").style.display = "block";
  document.getElementById("tableTitleLabel").textContent = `${SPREADS[state.spreadId].name} · 牌桌`;
  renderTable();

  setTimeout(() => {
    document.getElementById("readingTableSection").scrollIntoView({ behavior: "smooth", block: "start" });
  }, 80);
}

function resetTable(silent) {
  state.tableCards = [];
  state.flippedIndices = new Set();
  state.activeNineIdx = null;
  document.getElementById("readingTableSection").style.display = "none";
  document.getElementById("readingMemoInput").value = "";
  if (!silent) showToast("牌桌已清空");
}

function toggleHouseOverlay(checked) {
  state.houseOverlay = checked;
  renderTable();
}

function flipAllCards() {
  const unflipped = state.tableCards.some((_, idx) => !state.flippedIndices.has(idx));
  state.tableCards.forEach((_, idx) => state.flippedIndices.add(idx));
  state.justFlippedIdx = null;
  if (unflipped) {
    SoundEngine.playFlip();
    SoundEngine.vibrate([15, 30, 15]);
  }
  renderTable();
}

function getNineGridRelations(focusIdx) {
  if (focusIdx === null) return null;
  const r0 = Math.floor(focusIdx / 3);
  const c0 = focusIdx % 3;
  const isCornerFocus = (r0 === 0 || r0 === 2) && (c0 === 0 || c0 === 2);
  const onMainDiag = r0 === c0;
  const onAntiDiag = r0 + c0 === 2;
  const map = {};

  for (let i = 0; i < 9; i++) {
    if (i === focusIdx) {
      map[i] = { type: "self", label: "焦点" };
      continue;
    }
    const r = Math.floor(i / 3);
    const c = i % 3;
    const tags = [];

    if (r === r0) tags.push("同排");
    if (c === c0) tags.push("同列");
    if ((onMainDiag && r === c) || (onAntiDiag && r + c === 2)) tags.push("对角");

    const isCornerI = (r === 0 || r === 2) && (c === 0 || c === 2);
    const isMirrorOpp = r === 2 - r0 && c === 2 - c0;
    if ((isCornerFocus && isCornerI) || (!isCornerFocus && focusIdx !== 4 && isMirrorOpp)) {
      tags.push(isCornerFocus ? "四角镜像" : "镜像");
    }

    if (tags.length) {
      map[i] = { type: "related", label: tags.slice(0, 2).join("·") };
    }
  }
  return map;
}

function onTableCardClick(idx) {
  if (!state.flippedIndices.has(idx)) {
    state.flippedIndices.add(idx);
    state.justFlippedIdx = idx;
    SoundEngine.playFlip();
    SoundEngine.vibrate(15);
    renderTable();
    return;
  }

  state.justFlippedIdx = null;
  if (state.spreadId === "nine") {
    state.activeNineIdx = state.activeNineIdx === idx ? null : idx;
    SoundEngine.vibrate(10);
    renderTable();
  } else {
    openCardDetailModal(state.tableCards[idx], SPREADS[state.spreadId].slots[idx]);
  }
}

function renderTable() {
  const sp = SPREADS[state.spreadId];
  const grid = document.getElementById("spreadGrid");
  grid.className = `spread-grid layout-${state.spreadId}`;

  const allFlipped = state.flippedIndices.size === state.tableCards.length;
  document.getElementById("flipAllBtn").style.display = allFlipped ? "none" : "inline-flex";

  const nineRel = state.spreadId === "nine" ? getNineGridRelations(state.activeNineIdx) : null;
  const fivePosStyles = [
    "grid-column:2;grid-row:2;",
    "grid-column:1;grid-row:2;",
    "grid-column:3;grid-row:2;",
    "grid-column:2;grid-row:3;",
    "grid-column:2;grid-row:1;"
  ];

  grid.innerHTML = state.tableCards.map((cid, idx) => {
    const card = CARD_MAP[cid];
    const isFlipped = state.flippedIndices.has(idx);
    const justFlipped = state.justFlippedIdx === idx ? "just-flipped" : "";
    const styleAttr = state.spreadId === "five" ? `style="${fivePosStyles[idx]}"` : "";

    let slotCls = "card-slot";
    let relBadgeHTML = "";
    if (nineRel) {
      const rel = nineRel[idx];
      if (!rel) {
        slotCls += " dimmed";
      } else if (rel.type === "self") {
        slotCls += " selected-focus";
        relBadgeHTML = `<span class="rel-badge">${rel.label}</span>`;
      } else {
        slotCls += " related";
        relBadgeHTML = `<span class="rel-badge">${rel.label}</span>`;
      }
    }

    let houseBadgeHTML = "";
    if (state.spreadId === "nine" && state.houseOverlay) {
      const houseCard = CARD_MAP[idx + 1];
      houseBadgeHTML = `<span class="house-badge">${idx + 1}宫·${houseCard.zh}</span>`;
    }

    return `
      <div class="${slotCls}" ${styleAttr}>
        <div class="slot-label">${escapeHtml(sp.slots[idx])}</div>
        <div class="card-3d-wrap ${isFlipped ? "flipped" : ""} ${justFlipped}" onclick="onTableCardClick(${idx})">
          ${houseBadgeHTML}
          ${relBadgeHTML}
          <div class="card-3d-inner">
            ${buildCardBackHTML()}
            ${buildCardFrontHTML(card)}
          </div>
        </div>
      </div>
    `;
  }).join("");

  renderReadingAnalysis();
}

function renderReadingAnalysis() {
  const box = document.getElementById("readingAnalysisBox");
  const flippedList = state.tableCards
    .map((cid, idx) => ({ idx, card: CARD_MAP[cid], flipped: state.flippedIndices.has(idx) }))
    .filter(x => x.flipped);

  if (!flippedList.length) {
    box.innerHTML = `<div class="reading-card muted-hint" style="text-align:center;">点击上方牌背逐张翻开，解锁牌面连读与能量洞察</div>`;
    return;
  }

  let posCount = 0, neuCount = 0, negCount = 0;
  flippedList.forEach(({ card }) => {
    if (card.polarity === "pos") posCount++;
    else if (card.polarity === "neg") negCount++;
    else neuCount++;
  });

  let html = `
    <div class="reading-card">
      <div class="section-title" style="margin-bottom:8px;">
        <span>能量概览（已翻 ${flippedList.length}/${state.tableCards.length} 张）</span>
        <div class="row-flex" style="gap:5px;">
          <span class="tag-chip tag-pos">正 ${posCount}</span>
          <span class="tag-chip tag-neu">中 ${neuCount}</span>
          <span class="tag-chip tag-neg">负 ${negCount}</span>
        </div>
      </div>
  `;

  if (state.spreadId === "single") {
    const c = flippedList[0].card;
    html += `
      <div class="pair-item">
        <div class="pair-head">${String(c.id).padStart(2,"0")} ${c.zh}（${c.suit}）· ${c.keywords.join(" / ")}</div>
        <div class="pair-desc">
          <strong>事业：</strong>${c.career}<br/>
          <strong>感情：</strong>${c.love}<br/>
          <strong>应期：</strong>${c.timing}
        </div>
      </div>
      <div style="margin-top:8px;">
        <button class="btn btn-sm" onclick="openCardDetailModal(${c.id}, '单张日运')">查看完整牌义与直觉笔记</button>
      </div>
    `;
  } else if (state.spreadId === "three") {
    const c0 = state.flippedIndices.has(0) ? CARD_MAP[state.tableCards[0]] : null;
    const c1 = state.flippedIndices.has(1) ? CARD_MAP[state.tableCards[1]] : null;
    const c2 = state.flippedIndices.has(2) ? CARD_MAP[state.tableCards[2]] : null;

    html += `<div class="muted-hint" style="margin-bottom:8px;">雷诺曼线性连读法则：<strong>前牌为主体（名词），后牌为修饰（形容/动向）</strong></div>`;
    if (c0 && c1) {
      html += `
        <div class="pair-item">
          <div class="pair-head">前主后饰 ①：${c0.zh}（主） + ${c1.zh}（饰）</div>
          <div class="pair-desc">以「${c0.keywords[0]}、${c0.keywords[1]}」为核心主体，受到「${c1.keywords[0]}、${c1.keywords[1]}」的修饰与推进。</div>
        </div>`;
    }
    if (c1 && c2) {
      html += `
        <div class="pair-item">
          <div class="pair-head">前主后饰 ②：${c1.zh}（主） + ${c2.zh}（饰）</div>
          <div class="pair-desc">发展中段的「${c1.keywords[0]}」态势，进一步朝向「${c2.keywords[0]}、${c2.keywords[1]}」演化落地。</div>
        </div>`;
    }
    if (c0 && c2) {
      html += `
        <div class="pair-item">
          <div class="pair-head">首尾镜像：${c0.zh} ↔ ${c2.zh}</div>
          <div class="pair-desc">事件由「${c0.keywords[0]}」起势，最终收束于「${c2.keywords[0]}」的格局（点击任意牌面可查看详析）。</div>
        </div>`;
    }
  } else if (state.spreadId === "five") {
    const sp = SPREADS.five;
    flippedList.forEach(({ idx, card }) => {
      html += `
        <div class="pair-item" style="cursor:pointer;" onclick="openCardDetailModal(${card.id}, '${sp.slots[idx]}')">
          <div class="pair-head">${sp.slots[idx]} · ${card.zh}（${card.suit}）</div>
          <div class="pair-desc">关键词：${card.keywords.join("、")}。应期提示：${card.timing}</div>
        </div>`;
    });
  } else if (state.spreadId === "nine") {
    if (state.activeNineIdx !== null && state.flippedIndices.has(state.activeNineIdx)) {
      const focusCard = CARD_MAP[state.tableCards[state.activeNineIdx]];
      const houseCard = CARD_MAP[state.activeNineIdx + 1];
      const rel = getNineGridRelations(state.activeNineIdx);
      const relatedNames = Object.entries(rel)
        .filter(([i, r]) => r.type === "related" && state.flippedIndices.has(Number(i)))
        .map(([i, r]) => `${CARD_MAP[state.tableCards[Number(i)]].zh}(${r.label})`);

      html += `
        <div class="pair-item">
          <div class="pair-head">当前焦点：${focusCard.zh}（落入 ${state.activeNineIdx + 1}宫·${houseCard.zh}宫）</div>
          <div class="pair-desc">
            <strong>落宫合成：</strong>将「${focusCard.keywords[0]}、${focusCard.keywords[1]}」投射到「${houseCard.zh}宫（${houseCard.keywords[0]}、${houseCard.keywords[1]}）」的议题之中。<br/>
            <strong>联动牌面：</strong>${relatedNames.length ? relatedNames.join(" / ") : "请翻开周边联动牌查看"}
          </div>
        </div>
        <div class="row-flex" style="margin-top:8px;">
          <button class="btn btn-sm" onclick="openCardDetailModal(${focusCard.id}, '${state.activeNineIdx + 1}宫·${houseCard.zh}宫')">查看「${focusCard.zh}」完整牌义</button>
          <button class="btn btn-ghost btn-sm" onclick="state.activeNineIdx=null;renderTable();">取消高亮</button>
        </div>
      `;
    } else {
      const centerFlipped = state.flippedIndices.has(4);
      const centerCard = centerFlipped ? CARD_MAP[state.tableCards[4]] : null;
      html += `
        <div class="pair-item">
          <div class="pair-head">九宫格解读指引${centerCard ? ` · 核心牌：${centerCard.zh}` : ""}</div>
          <div class="pair-desc">
            ${centerCard ? `中心第5宫核心为「${centerCard.zh}（${centerCard.keywords.slice(0,3).join("、")}）」，统领全局。` : "建议先翻开中心第 5 宫把握全局主题。"}
            点击任意已翻开的牌可高亮同排、同列、对角线与四角镜像，右上角可开启「宫位透视」。
          </div>
        </div>
      `;
    }
  }

  html += `</div>`;
  box.innerHTML = html;
}

/* =========================================================
   11. 36 牌图鉴与私房直觉笔记
   ========================================================= */
function setEncycFilter(pol, btnEl) {
  state.encycFilter = pol;
  document.querySelectorAll("#encycFilterChips .chip-btn").forEach(b => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  renderEncyclopedia();
}

function renderEncyclopedia() {
  const q = (document.getElementById("encycSearch").value || "").trim().toLowerCase();
  const grid = document.getElementById("encycGrid");

  const filtered = LENORMAND_CARDS.filter(c => {
    if (state.encycFilter === "pos" && c.polarity !== "pos") return false;
    if (state.encycFilter === "neu" && c.polarity !== "neu") return false;
    if (state.encycFilter === "neg" && c.polarity !== "neg") return false;
    if (state.encycFilter === "noted" && !(state.notes[c.id] && state.notes[c.id].trim())) return false;

    if (!q) return true;
    const noteText = (state.notes[c.id] || "").toLowerCase();
    return String(c.id) === q ||
      String(c.id).padStart(2, "0").includes(q) ||
      c.zh.includes(q) ||
      c.en.toLowerCase().includes(q) ||
      c.suit.toLowerCase().includes(q) ||
      c.keywords.some(k => k.toLowerCase().includes(q)) ||
      c.career.toLowerCase().includes(q) ||
      c.love.toLowerCase().includes(q) ||
      noteText.includes(q);
  });

  document.getElementById("encycCountHint").textContent =
    `当前匹配 ${filtered.length} 张牌 · 橙点表示已记录「我的直觉笔记」`;

  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">没有找到符合条件的牌，试试其他关键词</div>`;
    return;
  }

  grid.innerHTML = filtered.map(c => {
    const hasNote = state.notes[c.id] && state.notes[c.id].trim().length > 0;
    return `
      <div class="encyc-card" onclick="openCardDetailModal(${c.id})">
        ${hasNote ? `<span class="note-indicator" title="已有私房直觉笔记"></span>` : ""}
        ${buildCardFrontHTML(c)}
      </div>
    `;
  }).join("");
}

function openCardDetailModal(cardId, contextLabel) {
  const c = CARD_MAP[cardId];
  if (!c) return;
  const pol = polarityLabel(c.polarity);
  const existingNote = state.notes[c.id] || "";

  document.getElementById("detailModalTitle").textContent =
    `${String(c.id).padStart(2, "0")} · ${c.zh} ${c.en}${contextLabel ? `（${contextLabel}）` : ""}`;

  document.getElementById("detailModalBody").innerHTML = `
    <div class="detail-hero">
      <div class="detail-mini-card">${buildCardFrontHTML(c)}</div>
      <div style="flex:1;min-width:0;">
        <div class="row-flex" style="margin-bottom:6px;">
          <span class="tag-chip ${pol.cls}">${pol.text}</span>
          <span class="tag-chip">扑克：${c.suit}</span>
        </div>
        <div style="font-size:13px;color:var(--gold-bright);margin-bottom:4px;">核心关键词</div>
        <div class="row-flex" style="gap:5px;">
          ${c.keywords.map(k => `<span class="tag-chip" style="color:var(--text-main);">${escapeHtml(k)}</span>`).join("")}
        </div>
      </div>
    </div>

    <div class="detail-aspect-grid">
      <div class="aspect-box">
        <div class="aspect-title">✦ 人物意象</div>
        <div class="aspect-text">${escapeHtml(c.person)}</div>
      </div>
      <div class="aspect-box">
        <div class="aspect-title">✦ 事业财帛</div>
        <div class="aspect-text">${escapeHtml(c.career)}</div>
      </div>
      <div class="aspect-box">
        <div class="aspect-title">✦ 感情人际</div>
        <div class="aspect-text">${escapeHtml(c.love)}</div>
      </div>
      <div class="aspect-box">
        <div class="aspect-title">✦ 应期提示</div>
        <div class="aspect-text">${escapeHtml(c.timing)}</div>
      </div>
    </div>

    <div style="margin-top:12px;">
      <div class="section-title" style="margin-bottom:6px;">
        <span>我的直觉笔记</span>
        <span class="muted-hint" id="noteSaveStatus">自动保存至本机</span>
      </div>
      <textarea
        id="personalCardNoteInput"
        class="textarea-field"
        placeholder="记录你对「${c.zh}」的独家直觉、验卦心得或特殊连读经验..."
        oninput="autoSaveCardNote(${c.id}, this.value)"
      >${escapeHtml(existingNote)}</textarea>
    </div>
  `;

  openModal("cardDetailModal");
}

function autoSaveCardNote(cardId, val) {
  if (val.trim()) {
    state.notes[cardId] = val;
  } else {
    delete state.notes[cardId];
  }
  safeSetStorage(STORAGE_KEYS.NOTES, state.notes);
  const statusEl = document.getElementById("noteSaveStatus");
  if (statusEl) statusEl.textContent = "已自动保存 ✓";
  if (state.activeTab === "encyclopedia") renderEncyclopedia();
}

/* =========================================================
   12. 占卜日记（保存、筛选、验卦标签、回放与编辑）
   ========================================================= */
function saveCurrentReading() {
  if (!state.tableCards.length) {
    showToast("请先抽牌或录入实体牌");
    return;
  }
  const question = document.getElementById("questionInput").value.trim() || "未填写问卜事项（自由排盘）";
  const memo = document.getElementById("readingMemoInput").value.trim();
  const status = document.getElementById("readingStatusSelect").value;

  const entry = {
    id: "j_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
    timestamp: Date.now(),
    question,
    spreadId: state.spreadId,
    cards: [...state.tableCards],
    notes: memo,
    status
  };

  state.journal.unshift(entry);
  if (!safeSetStorage(STORAGE_KEYS.JOURNAL, state.journal)) {
    state.journal.shift();
    return;
  }
  document.getElementById("readingMemoInput").value = "";
  showToast("已保存至占卜日记 ✦");
}

function setJournalFilter(status, btnEl) {
  state.journalFilter = status;
  document.querySelectorAll("#journalFilterChips .chip-btn").forEach(b => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  renderJournal();
}

function statusMeta(st) {
  if (st === "accurate") return { text: "已应验", cls: "status-accurate" };
  if (st === "partial") return { text: "部分偏差", cls: "status-partial" };
  return { text: "待验证", cls: "status-pending" };
}

function renderJournal() {
  const q = (document.getElementById("journalSearch").value || "").trim().toLowerCase();
  const listEl = document.getElementById("journalList");

  const filtered = state.journal.filter(item => {
    if (state.journalFilter !== "all" && item.status !== state.journalFilter) return false;
    if (!q) return true;
    const cardNames = item.cards.map(id => CARD_MAP[id] ? CARD_MAP[id].zh : "").join(" ");
    return item.question.toLowerCase().includes(q) ||
      (item.notes || "").toLowerCase().includes(q) ||
      cardNames.includes(q);
  });

  if (!filtered.length) {
    listEl.innerHTML = `<div class="empty-state">暂无匹配的占卜记录<br/>在「抽牌排盘」完成解牌后可一键归档至此</div>`;
    return;
  }

  listEl.innerHTML = filtered.map(item => {
    const sp = SPREADS[item.spreadId] || { name: item.spreadId };
    const st = statusMeta(item.status);
    const pills = item.cards.map((cid, i) => {
      const c = CARD_MAP[cid];
      if (!c) return "";
      return `<span class="j-card-pill" onclick="openCardDetailModal(${cid}, '${escapeHtml(sp.name)} 第${i + 1}张')">${String(cid).padStart(2,"0")} ${c.zh}</span>`;
    }).join("");

    return `
      <article class="journal-item">
        <div class="j-header">
          <div>
            <h3 class="j-question">${escapeHtml(item.question)}</h3>
            <div class="j-meta">${formatTime(item.timestamp)} · ${escapeHtml(sp.name)}</div>
          </div>
          <span class="status-pill ${st.cls}">${st.text}</span>
        </div>
        <div class="j-cards-row">${pills}</div>
        ${item.notes ? `<div class="j-notes">${escapeHtml(item.notes)}</div>` : ""}
        <div class="j-footer">
          <div class="row-flex" style="gap:5px;">
            <button class="btn btn-sm btn-ghost" onclick="quickCycleStatus('${item.id}')">切换验卦</button>
            <button class="btn btn-sm btn-ghost" onclick="openEditJournal('${item.id}')">编辑断语</button>
            <button class="btn btn-sm" onclick="replayJournalToTable('${item.id}')">回放牌桌</button>
          </div>
          <button class="btn btn-sm btn-danger" onclick="deleteJournal('${item.id}')">删除</button>
        </div>
      </article>
    `;
  }).join("");
}

function quickCycleStatus(id) {
  const item = state.journal.find(j => j.id === id);
  if (!item) return;
  const order = ["pending", "accurate", "partial"];
  item.status = order[(order.indexOf(item.status) + 1) % order.length];
  safeSetStorage(STORAGE_KEYS.JOURNAL, state.journal);
  renderJournal();
  showToast(`已标记为：${statusMeta(item.status).text}`);
}

function openEditJournal(id) {
  const item = state.journal.find(j => j.id === id);
  if (!item) return;
  document.getElementById("editJournalId").value = item.id;
  document.getElementById("editJournalStatus").value = item.status || "pending";
  document.getElementById("editJournalNotes").value = item.notes || "";
  openModal("editJournalModal");
}

function saveEditedJournal() {
  const id = document.getElementById("editJournalId").value;
  const item = state.journal.find(j => j.id === id);
  if (!item) return;
  item.status = document.getElementById("editJournalStatus").value;
  item.notes = document.getElementById("editJournalNotes").value.trim();
  safeSetStorage(STORAGE_KEYS.JOURNAL, state.journal);
  closeModal("editJournalModal");
  renderJournal();
  showToast("日记已更新");
}

function replayJournalToTable(id) {
  const item = state.journal.find(j => j.id === id);
  if (!item) return;
  switchTab("draw");
  selectSpread(item.spreadId);
  document.getElementById("questionInput").value = item.question;
  mountTableCards([...item.cards], true);
  showToast("已将历史牌局回放到牌桌");
}

async function deleteJournal(id) {
  if (!await uiConfirm("确定要删除这条占卜日记吗？")) return;
  state.journal = state.journal.filter(j => j.id !== id);
  safeSetStorage(STORAGE_KEYS.JOURNAL, state.journal);
  renderJournal();
  showToast("日记已删除");
}

/* =========================================================
   13. 自定义卡面、卡背与音效管理逻辑（IndexedDB）
   ========================================================= */
function openCustomDeckModal() {
  renderCustomDeckGrid();
  openModal("customDeckModal");
}

function renderCustomDeckGrid() {
  const grid = document.getElementById("customDeckGrid");
  grid.innerHTML = LENORMAND_CARDS.map(c => {
    const isCustom = !!assetCache.cards[c.id];
    return `
      <div class="custom-slot-item ${isCustom ? "is-custom" : ""}">
        <div class="custom-slot-thumb" onclick="triggerSingleCardUpload(${c.id})" title="点击替换 ${c.id} 号「${c.zh}」卡面">
          ${buildCardFrontHTML(c)}
        </div>
        <div class="custom-slot-actions">
          <button type="button" class="btn" onclick="triggerSingleCardUpload(${c.id})">${isCustom ? "更换" : "上传"}</button>
          ${isCustom ? `<button type="button" class="btn btn-danger" onclick="resetSingleAsset('card_${c.id}', '${c.id}号「${c.zh}」已恢复默认')">还原</button>` : ""}
        </div>
      </div>
    `;
  }).join("");
}

function triggerSingleCardUpload(cardId) {
  state.uploadingCardId = cardId;
  const input = document.getElementById("singleCardUploadInput");
  input.value = "";
  input.click();
}

async function handleSingleCardUpload(event) {
  const file = event.target.files && event.target.files[0];
  const cardId = state.uploadingCardId;
  event.target.value = "";
  if (!file || !cardId) return;

  try {
    showToast(`正在压缩并保存 ${cardId} 号牌面...`);
    const blob = await compressImageToBlob(file);
    const key = `card_${cardId}`;
    await AssetsDB.put(key, blob, { name: file.name });
    setCacheEntry(key, blob, file.name);
    refreshAllVisibleViews();
    showToast(`已绑定 ${cardId} 号「${CARD_MAP[cardId].zh}」自定义卡面 ✦`);
  } catch (err) {
    showToast("保存失败：" + err.message);
  }
}

async function handleBatchCardUpload(event) {
  const files = Array.from(event.target.files || []);
  event.target.value = "";
  if (!files.length) return;

  let matched = 0;
  const skipped = [];
  showToast(`正在批量处理 ${files.length} 张图片...`);

  for (const file of files) {
    const id = matchCardIdFromFilename(file.name);
    if (!id || !CARD_MAP[id]) {
      skipped.push(file.name);
      continue;
    }
    try {
      const blob = await compressImageToBlob(file);
      const key = `card_${id}`;
      await AssetsDB.put(key, blob, { name: file.name });
      setCacheEntry(key, blob, file.name);
      matched++;
    } catch (e) {
      skipped.push(file.name);
    }
  }

  refreshAllVisibleViews();
  if (matched > 0 && skipped.length === 0) {
    showToast(`批量绑定成功：共导入 ${matched} 张自定义卡面 ✦`);
  } else if (matched > 0) {
    showToast(`已匹配 ${matched} 张，${skipped.length} 张未识别出 1–36 牌号`);
  } else {
    showToast("未从文件名中识别出 1–36 牌号，请检查命名（如 01_骑士.png）");
  }
}

async function handleBackImageUpload(event) {
  const file = event.target.files && event.target.files[0];
  event.target.value = "";
  if (!file) return;

  try {
    showToast("正在压缩并保存自定义卡背...");
    const blob = await compressImageToBlob(file);
    await AssetsDB.put("card_back", blob, { name: file.name });
    setCacheEntry("card_back", blob, file.name);
    refreshAllVisibleViews();
    showToast("自定义卡背已生效 ✦");
  } catch (err) {
    showToast("卡背上传失败：" + err.message);
  }
}

async function handleAudioUpload(event, key) {
  const file = event.target.files && event.target.files[0];
  event.target.value = "";
  if (!file) return;

  if (file.size > 10 * 1024 * 1024) {
    showToast("建议上传 10MB 以内的短音频素材");
    return;
  }

  try {
    await AssetsDB.put(key, file, { name: file.name });
    setCacheEntry(key, file, file.name);
    renderSettings();
    const label = key === "audio_shuffle" ? "洗牌音效" : "翻牌音效";
    showToast(`自定义${label}已保存至 IndexedDB ✦`);
  } catch (err) {
    showToast("音频保存失败：" + err.message);
  }
}

async function resetSingleAsset(key, toastMsg) {
  try {
    await AssetsDB.remove(key);
    clearCacheEntry(key);
    refreshAllVisibleViews();
    showToast(toastMsg || "已恢复默认素材");
  } catch (err) {
    showToast("恢复失败：" + err.message);
  }
}

async function restoreAllDefaultCards() {
  const customCount = Object.keys(assetCache.cards).length + (assetCache.back ? 1 : 0);
  if (customCount === 0) {
    showToast("当前已全部为默认 SVG 卡面与卡背");
    return;
  }
  if (!await uiConfirm("确定清空所有自定义卡面与卡背，一键恢复默认 SVG 卡面吗？\n（不会影响占卜日记、私房笔记与自定义音效）")) {
    return;
  }
  try {
    const keysToDelete = ["card_back", ...LENORMAND_CARDS.map(c => `card_${c.id}`)];
    await AssetsDB.removeByPrefix(keysToDelete);
    keysToDelete.forEach(k => clearCacheEntry(k));
    refreshAllVisibleViews();
    showToast("已一键恢复全部默认卡面与卡背");
  } catch (err) {
    showToast("恢复失败：" + err.message);
  }
}

/* =========================================================
   14. 设置、统计与 JSON 导入/导出备份
   ========================================================= */
function renderSettings() {
  document.getElementById("statJournalCount").textContent = state.journal.length;
  const noteKeys = Object.keys(state.notes).filter(k => state.notes[k] && state.notes[k].trim());
  document.getElementById("statNotesCount").textContent = noteKeys.length;

  const verified = state.journal.filter(j => j.status === "accurate" || j.status === "partial");
  const accurate = state.journal.filter(j => j.status === "accurate");
  document.getElementById("statAccuracyRate").textContent =
    verified.length ? Math.round((accurate.length / verified.length) * 100) + "%" : "-";

  document.getElementById("prefDefaultHouse").checked = !!state.prefs.defaultHouse;
  document.getElementById("prefSoundEnabled").checked = !!state.prefs.soundEnabled;
  document.getElementById("prefHapticEnabled").checked = !!state.prefs.hapticEnabled;

  // Custom deck status
  const customFrontCount = Object.keys(assetCache.cards).length;
  document.getElementById("customDeckStatusChip").textContent = `已定制 ${customFrontCount} / 36`;
  document.getElementById("headerCountBadge").textContent =
    customFrontCount > 0 ? `自定义 ${customFrontCount}/36` : "36 牌完备";

  const hasBack = !!assetCache.back;
  document.getElementById("customBackStatusText").textContent = hasBack ? "已启用自定义卡背" : "默认鎏金星芒";
  document.getElementById("resetBackBtn").style.display = hasBack ? "inline-flex" : "none";

  // Custom audio status
  if (assetCache.audioShuffle) {
    document.getElementById("audioShuffleStatus").textContent = `当前自定义：${assetCache.audioShuffle.name}`;
    document.getElementById("resetShuffleAudioBtn").style.display = "inline-flex";
  } else {
    document.getElementById("audioShuffleStatus").textContent = "当前：默认 Web Audio 模拟刷牌声";
    document.getElementById("resetShuffleAudioBtn").style.display = "none";
  }

  if (assetCache.audioFlip) {
    document.getElementById("audioFlipStatus").textContent = `当前自定义：${assetCache.audioFlip.name}`;
    document.getElementById("resetFlipAudioBtn").style.display = "inline-flex";
  } else {
    document.getElementById("audioFlipStatus").textContent = "当前：默认 Web Audio 翻纸清脆铃音";
    document.getElementById("resetFlipAudioBtn").style.display = "none";
  }
}

function updatePref(key, value) {
  state.prefs[key] = value;
  safeSetStorage(STORAGE_KEYS.PREFS, state.prefs);
  if (key === "hapticEnabled" && value) SoundEngine.vibrate(15);
  if (key === "soundEnabled" && value) SoundEngine.playFlip(true);
  showToast("偏好设置已保存");
}

function buildBackupPayload() {
  return {
    app: "LenormandStudio",
    version: 2,
    exportedAt: new Date().toISOString(),
    notes: state.notes,
    journal: state.journal,
    prefs: state.prefs
  };
}

function exportBackupJSON() {
  const payload = JSON.stringify(buildBackupPayload(), null, 2);
  const blob = new Blob([payload], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const dateStr = formatTime(Date.now()).slice(0, 10);
  a.href = url;
  a.download = `lenormand-backup-${dateStr}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("JSON 备份文件已开始下载");
}

function fillBackupTextarea() {
  const ta = document.getElementById("jsonManualArea");
  ta.value = JSON.stringify(buildBackupPayload(), null, 2);
  ta.select();
  try {
    document.execCommand("copy");
    showToast("备份文本已生成并尝试复制到剪贴板");
  } catch (e) {
    showToast("备份文本已生成，请手动全选复制");
  }
}

function cleanNotes(notes) {
  return Object.fromEntries(Object.entries(notes || {}).filter(([id, v]) => CARD_MAP[id] && typeof v === "string"));
}

function cleanJournal(list) {
  return list
    .filter(j => j && SPREADS[j.spreadId] && Array.isArray(j.cards) &&
      j.cards.length === SPREADS[j.spreadId].count && j.cards.every(id => CARD_MAP[id]))
    .map((j, i) => ({
      id: /^[\w-]+$/.test(j.id) ? j.id : `j_import_${Date.now()}_${i}`,
      timestamp: Number(j.timestamp) || Date.now(),
      question: String(j.question ?? ""),
      spreadId: j.spreadId,
      cards: j.cards.map(Number),
      notes: String(j.notes ?? ""),
      status: ["pending", "accurate", "partial"].includes(j.status) ? j.status : "pending"
    }));
}

function applyImportedPayload(rawText) {
  try {
    const data = JSON.parse(rawText);
    if (!data || typeof data !== "object") throw new Error("格式无效");
    if (!Array.isArray(data.journal) && !(data.notes && typeof data.notes === "object")) {
      throw new Error("缺少有效日记或笔记数据");
    }

    if (data.notes && typeof data.notes === "object") {
      state.notes = cleanNotes(data.notes);
      safeSetStorage(STORAGE_KEYS.NOTES, state.notes);
    }
    if (Array.isArray(data.journal)) {
      state.journal = cleanJournal(data.journal);
      safeSetStorage(STORAGE_KEYS.JOURNAL, state.journal);
    }
    if (data.prefs && typeof data.prefs === "object") {
      state.prefs = { ...state.prefs, ...data.prefs };
      safeSetStorage(STORAGE_KEYS.PREFS, state.prefs);
    }

    renderSettings();
    showToast(`恢复成功：${state.journal.length} 条日记，${Object.keys(state.notes).length} 条笔记`);
  } catch (err) {
    uiAlert("导入失败：请确认为本应用导出的有效 JSON 文件。\n详情：" + err.message);
  }
}

function handleImportFile(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    applyImportedPayload(e.target.result);
    event.target.value = "";
  };
  reader.readAsText(file, "utf-8");
}

function importFromTextarea() {
  const raw = document.getElementById("jsonManualArea").value.trim();
  if (!raw) {
    showToast("请先粘贴备份 JSON 文本");
    return;
  }
  applyImportedPayload(raw);
}

async function clearAllData() {
  if (!await uiConfirm("此操作将清空全部占卜日记与 36 牌私房笔记，且不可撤销。建议先导出备份，确定继续？")) return;
  state.notes = {};
  state.journal = [];
  safeSetStorage(STORAGE_KEYS.NOTES, {});
  safeSetStorage(STORAGE_KEYS.JOURNAL, []);
  renderSettings();
  showToast("全部日记与笔记已清空");
}

/* =========================================================
   15. 弹窗通用控制与异步启动
   ========================================================= */
function openModal(id) {
  document.getElementById(id).classList.add("open");
  if (!history.state?.modal) history.pushState({ modal: true }, "");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("open");
  if (!document.querySelector(".modal-backdrop.open") && history.state?.modal) history.back();
}

window.addEventListener("popstate", () => {
  document.querySelectorAll(".modal-backdrop.open").forEach(m => m.classList.remove("open"));
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    document.querySelectorAll(".modal-backdrop.open").forEach(m => closeModal(m.id));
  }
});

(async function init() {
  await loadAllAssetsFromDB();
  selectSpread("single");
  renderEncyclopedia();
  renderJournal();
  renderSettings();
})();
