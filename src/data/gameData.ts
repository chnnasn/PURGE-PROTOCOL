export interface OperatorSpec {
  id: number
  code: string
  name: string
  enName: string
  role: string
  faction: string
  hp: number
  move: number
  speed: number
  carry: number
  cost: number
  portrait: string
  avatar: string
  /** [防御, 近战, 远程, 骇客, 支援] */
  permissions: [number, number, number, number, number]
  tag: string
  summary: string
  tacticalNote: string
}

export interface StreetContractor {
  id: number
  name: string
  hp: number
  move: number
  speed: number
  carry: number
  cost: number
  license: string
}

export interface EnemySpec {
  id: number
  name: string
  codeName: string
  hp: number
  atk: number
  move: number
  detectRange: number
  avatar: string
  threat: 'HIGH' | 'MED' | 'CRIT'
  behavior: string
}

export interface WeaponSpec {
  id: number
  name: string
  category: '火铳' | '近战' | '骇具' | '盾牌' | '爆破' | '通用'
  size: string
  gridCols: number
  gridRows: number
  rarity: number
  value: number
  range: number
  damage: number
  cooldown: number
  slots: number
  pattern: string
  knockback: boolean
  image: string
  lore: string
  manufacturer: string
}

export interface AccessorySpec {
  id: number
  name: string
  size: string
  rarity: number
  value: number
  image: string
  dmgDelta: number
  rangeDelta: number
  cdDelta: number
  effectText: string
  lore: string
}

export interface FieldItemSpec {
  id: number
  name: string
  category: '药品' | '食品' | '材料' | '杂物'
  size: string
  rarity: number
  value: number
  image: string
  inCombat: boolean
  effect: string
  lore: string
}

export interface MapNodeSpec {
  index: number
  row: number
  col: number
  label: string
  sectorCode: string
  coreZone: 0 | 1 | 2
  spawnColor: 0 | 1 | 2
  evacType: 0 | 1 | 2
  streetImage: string
  streetName: string
  heatLevel: number
  desc: string
}

export interface OutpostModuleSpec {
  kind: string
  code: string
  name: string
  buildCost: string
  capacities: string
  summary: string
  levels: string[]
}

export const PERMISSION_LABELS = ['防御', '近战', '远程', '骇客', '支援'] as const

export const STREET_SCENES = [
  {
    id: 'crossroad',
    code: 'SEC-05 // CROSSROAD',
    name: '双井十字街口',
    subtitle: 'CORE ZONE LV.2 — 高危交火枢纽',
    image: './assets/streets/crossroad.png',
    coords: '31.24°N // 121.48°E',
    risk: '40% 情报暴露'
  },
  {
    id: 'electronics',
    code: 'SEC-06 // ELEC-REPAIR',
    name: '电子维修街口',
    subtitle: 'CORE ZONE LV.1 — 电子元件与骇具高频刷新点',
    image: './assets/streets/electronics.png',
    coords: '31.24°N // 121.49°E',
    risk: '高热产区'
  },
  {
    id: 'cybercafe',
    code: 'SEC-10 // NET-ARCADE',
    name: '旧网吧街口',
    subtitle: 'CORE ZONE LV.2 — 封锁区信号死角',
    image: './assets/streets/cybercafe.png',
    coords: '31.23°N // 121.48°E',
    risk: '清道夫出没'
  },
  {
    id: 'checkpoint',
    code: 'SEC-00 // CHECKPOINT',
    name: '封锁区哨卡',
    subtitle: 'EVAC NODE — 入境限制与装备管制边界',
    image: './assets/streets/checkpoint.png',
    coords: '31.25°N // 121.47°E',
    risk: '第7回合公共撤离'
  }
]

export const OPERATORS: OperatorSpec[] = [
  {
    id: 1,
    code: 'OP-01 // L.C.',
    name: '露茜',
    enName: 'LUCY',
    role: '远程突击 / 战术骇入',
    faction: '独立协议干员',
    hp: 5,
    move: 3,
    speed: 2,
    carry: 7,
    cost: 450,
    portrait: './assets/portraits/lucy.png',
    avatar: './assets/portraits/lucy-avatar.png',
    permissions: [0, 0, 1, 1, 0],
    tag: 'RANGED + HACKER',
    summary: '兼具远程火力与电子渗透权限的双栖干员，能在中距离压制的同时利用传送仪与神经骇入锥改写战场格局。',
    tacticalNote: '推荐配置：M4 / AK + 传送仪，利用 7 格携带力兼顾高价值战利品撤离。'
  },
  {
    id: 2,
    code: 'OP-02 // M.G.',
    name: '明',
    enName: 'MING',
    role: '精确火力 / 爆破支援',
    faction: '东州退役序列',
    hp: 5,
    move: 3,
    speed: 2,
    carry: 7,
    cost: 450,
    portrait: './assets/portraits/ming.png',
    avatar: './assets/portraits/ming-avatar.png',
    permissions: [0, 0, 1, 0, 1],
    tag: 'RANGED + SUPPORT',
    summary: '拥有远程与重火力支援双许可的战术核心。擅长通过抛物线榴弹与高倍镜架点撕裂敌方掩体与小队阵型。',
    tacticalNote: '推荐配置：AMP 反恐型狙击 / 月神榴弹枪 + wudu高倍镜。'
  },
  {
    id: 3,
    code: 'OP-03 // W.H.',
    name: '水锤',
    enName: 'WATER HAMMER',
    role: '重装防线 / 骇客协同',
    faction: '玄武重工外派',
    hp: 7,
    move: 3,
    speed: 3,
    carry: 12,
    cost: 450,
    portrait: './assets/portraits/shuichui.png',
    avatar: './assets/portraits/shuichui-avatar.png',
    permissions: [1, 0, 0, 1, 0],
    tag: 'DEFENSE + HACKER',
    summary: '全队最高 7 点生命与 12 点恐怖携带力。举盾吸收直射火力、敲击击退敌军，同时承担团队大型物资搬运中枢。',
    tacticalNote: '注意：行动速率为 3，高频行动将加速团队共享体力消耗，需备妥战地口粮。'
  },
  {
    id: 4,
    code: 'OP-04 // S.C.',
    name: '稻草人',
    enName: 'SCARECROW',
    role: '近战破阵 / 贴身处决',
    faction: '封锁区游荡体',
    hp: 5,
    move: 3,
    speed: 2,
    carry: 3,
    cost: 400,
    portrait: './assets/portraits/scarecrow.png',
    avatar: './assets/portraits/scarecrow-avatar.png',
    permissions: [0, 1, 0, 0, 0],
    tag: 'MELEE BREACHER',
    summary: '轻装极简的高风险近战执行者。虽然仅有 3 点携带力，但 400 出征成本极低，装备等分子剑即可一击撕裂防线。',
    tacticalNote: '配合伏击（×1.5体力）或队友传送仪切入敌后，专克远程狙击与骇客。'
  }
]

export const STREET_CONTRACTORS: StreetContractor[] = [
  { id: 5, name: '街头黑客雇员', hp: 4, move: 3, speed: 2, carry: 6, cost: 300, license: '骇客' },
  { id: 6, name: '街头火铳雇员', hp: 4, move: 3, speed: 2, carry: 4, cost: 300, license: '远程' },
  { id: 7, name: '街头重装雇员', hp: 6, move: 3, speed: 2, carry: 8, cost: 300, license: '防御' },
  { id: 8, name: '街头近卫雇员', hp: 5, move: 3, speed: 2, carry: 3, cost: 0, license: '近战' },
  { id: 9, name: '街头火炮雇员', hp: 5, move: 3, speed: 2, carry: 4, cost: 0, license: '支援' }
]

export const ENEMIES: EnemySpec[] = [
  {
    id: 1,
    name: '人墙',
    codeName: 'SHADOW_SOLDIER',
    hp: 3,
    atk: 1,
    move: 3,
    detectRange: 4,
    avatar: './assets/enemies/wall.png',
    threat: 'MED',
    behavior: '协同影子单位构筑阻挡线，封锁狭窄街口与撤离路径。'
  },
  {
    id: 3,
    name: '制导狙击枪手',
    codeName: 'GUIDED_GUNMAN',
    hp: 2,
    atk: 1,
    move: 3,
    detectRange: 4,
    avatar: './assets/enemies/sniper.png',
    threat: 'CRIT',
    behavior: '高危远程锁敌单元，优先点杀暴露在直线通道中的低血量干员。'
  },
  {
    id: 4,
    name: '骇客',
    codeName: 'HOSTILE_HACKER',
    hp: 2,
    atk: 1,
    move: 2,
    detectRange: 5,
    avatar: './assets/enemies/hacker.png',
    threat: 'HIGH',
    behavior: '5 格超远索敌半径，擅长施加异常状态与干扰武器冷却周期。'
  },
  {
    id: 5,
    name: '暴怒剑士',
    codeName: 'FURIOUS_SWORDSMAN',
    hp: 3,
    atk: 2,
    move: 3,
    detectRange: 3,
    avatar: './assets/enemies/berserker.png',
    threat: 'CRIT',
    behavior: '高伤突进单位，受击或逼近后极具侵略性，需以击退或集火优先肃清。'
  },
  {
    id: 6,
    name: '长矛士兵',
    codeName: 'LANCER',
    hp: 4,
    atk: 2,
    move: 3,
    detectRange: 2,
    avatar: './assets/enemies/lancer.png',
    threat: 'HIGH',
    behavior: '4 点高生命值与 2 点穿刺伤害，擅长中近距离阵列推进。'
  },
  {
    id: 7,
    name: '警觉枪手',
    codeName: 'CAUTIOUS_GUNMAN',
    hp: 3,
    atk: 1,
    move: 3,
    detectRange: 5,
    avatar: './assets/enemies/cautious.png',
    threat: 'MED',
    behavior: '自带警觉姿态与 5 格警戒射界，鲁莽切入房间将立即触发反击。'
  }
]

export const WEAPONS: WeaponSpec[] = [
  {
    id: 3,
    name: '等分子剑',
    category: '近战',
    size: '1×4',
    gridCols: 4,
    gridRows: 1,
    rarity: 3,
    value: 800,
    range: 1,
    damage: 3,
    cooldown: 4,
    slots: 2,
    pattern: '直线',
    knockback: false,
    image: './assets/weapons/molecular-sword.png',
    manufacturer: '玄武工业 // 试验型',
    lore: '玄武工业试验型近战武器，能量刃可调节频率切割不同材质。握柄橡胶上留有一圈深深的牙印，上下两排，成人齿痕。启动开关缠着一根打了三层结的红色头绳，接口有烧融痕迹，像曾被什么强行唤醒过。'
  },
  {
    id: 6,
    name: 'AK',
    category: '火铳',
    size: '1×4',
    gridCols: 4,
    gridRows: 1,
    rarity: 4,
    value: 600,
    range: 4,
    damage: 2,
    cooldown: 4,
    slots: 1,
    pattern: '直线',
    knockback: true,
    image: './assets/weapons/ak.png',
    manufacturer: '东州兵工 // 制式仿制',
    lore: '东州仿制的自动步枪，以极端环境下的可靠性著称。机匣序列号被磨平，护木胶布下压着一枚叠成三角形的旧钞。准星被敲歪过又硬掰回来，那个歪掉的方向曾经站着一个人，后来只剩风。'
  },
  {
    id: 8,
    name: 'AMP',
    category: '火铳',
    size: '1×5',
    gridCols: 5,
    gridRows: 1,
    rarity: 3,
    value: 1000,
    range: 3,
    damage: 3,
    cooldown: 6,
    slots: 1,
    pattern: '直线',
    knockback: false,
    image: './assets/weapons/amp.png',
    manufacturer: '西州「精确国际」// 反恐型',
    lore: '西州“精确国际”反恐型，大口径，重型枪管，两脚架可调。扳机圈上有一抹红色指甲油痕迹——也许前主人的每一次扣动扳机，都在和心爱之人食指相扣。'
  },
  {
    id: 4,
    name: 'M4',
    category: '火铳',
    size: '1×4',
    gridCols: 4,
    gridRows: 1,
    rarity: 3,
    value: 800,
    range: 4,
    damage: 1,
    cooldown: 4,
    slots: 4,
    pattern: '直线',
    knockback: false,
    image: './assets/weapons/m4.png',
    manufacturer: '西州制式 // 4槽模块化平台',
    lore: '全库最高 4 改装槽位的模块化突击平台。基础单发输出保守，但可通过马格南装药、散热护木与高倍光学镜彻底重构为全距离精密火力核心。'
  },
  {
    id: 2,
    name: '月神榴弹枪',
    category: '爆破',
    size: '1×4',
    gridCols: 4,
    gridRows: 1,
    rarity: 3,
    value: 800,
    range: 5,
    damage: 1,
    cooldown: 5,
    slots: 2,
    pattern: '抛物线',
    knockback: false,
    image: './assets/weapons/grenade-launcher.png',
    manufacturer: '轨道防务 // 曲射支援',
    lore: '5 格超远抛物线曲射榴弹发射器，可越过街区半掩体与人墙防线实施跨障打击，专门制裁蹲守掩体后的狙击手与骇客。'
  },
  {
    id: 1,
    name: '传送仪',
    category: '骇具',
    size: '1×2',
    gridCols: 2,
    gridRows: 1,
    rarity: 3,
    value: 400,
    range: 3,
    damage: 0,
    cooldown: 5,
    slots: 1,
    pattern: '点',
    knockback: false,
    image: './assets/weapons/teleporter.png',
    manufacturer: '科罗纳科技 // 相位骇具',
    lore: '紧凑 1×2 格战术位移终端。虽无直接杀伤力，却能在 3 格点位内瞬间重构小队站位，绕过警戒射界或极限抢占撤离出口。'
  },
  {
    id: 15,
    name: '神经骇入锥',
    category: '骇具',
    size: '1×2',
    gridCols: 2,
    gridRows: 1,
    rarity: 3,
    value: 200,
    range: 1,
    damage: 1,
    cooldown: 7,
    slots: 1,
    pattern: '直线',
    knockback: false,
    image: './assets/weapons/neural-spike.png',
    manufacturer: '黑市改装 // 神经入侵件',
    lore: '贴身直插式数据骇入针，直接击穿目标护甲下的义体总线，为后续集火创造致命的电弧与易伤窗口。'
  },
  {
    id: 17,
    name: '防暴盾牌',
    category: '盾牌',
    size: '2×2',
    gridCols: 2,
    gridRows: 2,
    rarity: 1,
    value: 300,
    range: 1,
    damage: 2,
    cooldown: 7,
    slots: 0,
    pattern: '直线',
    knockback: true,
    image: './assets/weapons/riot-shield.png',
    manufacturer: '市政治安厅 // 重型冲撞盾',
    lore: '占 2×2 背包格的复合防弹盾。不仅提供可靠举盾防护，冲撞攻击更附带强制击退效果，可将敌军撞入危险地形或打断阵型。'
  },
  {
    id: 16,
    name: '闪光盾牌',
    category: '盾牌',
    size: '2×2',
    gridCols: 2,
    gridRows: 2,
    rarity: 4,
    value: 300,
    range: 1,
    damage: 1,
    cooldown: 8,
    slots: 1,
    pattern: '直线',
    knockback: false,
    image: './assets/weapons/flash-shield.png',
    manufacturer: '玄武安保 // 高流明破门盾',
    lore: '在盾面集成高能爆闪灯阵，专用于狭窄房间破门切入。保留 1 个改装槽以微调致盲脉冲冷却。'
  },
  {
    id: 0,
    name: 'P90',
    category: '通用',
    size: '1×3',
    gridCols: 3,
    gridRows: 1,
    rarity: 3,
    value: 600,
    range: 3,
    damage: 1,
    cooldown: 5,
    slots: 2,
    pattern: '直线',
    knockback: false,
    image: './assets/weapons/p90.png',
    manufacturer: '西州军工 // 紧凑自卫武器',
    lore: '全干员通用的 1×3 紧凑型个人防卫冲锋枪，双改装槽带来极佳的副武器适应性。'
  },
  {
    id: 5,
    name: '1911',
    category: '通用',
    size: '1×2',
    gridCols: 2,
    gridRows: 1,
    rarity: 3,
    value: 400,
    range: 3,
    damage: 1,
    cooldown: 3,
    slots: 2,
    pattern: '直线',
    knockback: false,
    image: './assets/weapons/m1911.png',
    manufacturer: '旧纪元经典 // 3CD快拔副手',
    lore: '仅占 1×2 格且冷却低至 3 点的可靠手枪，全职业皆可装备，是主武器冷却间隙补刀与压低血线的最佳保障。'
  }
]

export const ACCESSORIES: AccessorySpec[] = [
  {
    id: 5,
    name: '马格南装药协议',
    size: '1×1',
    rarity: 2,
    value: 350,
    image: './assets/goods/magnum.png',
    dmgDelta: 1,
    rangeDelta: 0,
    cdDelta: 2,
    effectText: '伤害 +1 / 冷却 +2',
    lore: '东州制式武器的改装数据，封装在军用级防篡改外壳里。标签警告：“超过3.0g将导致不可逆损坏。”旁边用马克笔加了一句：“3.2。”'
  },
  {
    id: 6,
    name: '散热护木',
    size: '1×2',
    rarity: 4,
    value: 300,
    image: './assets/goods/heatsink.png',
    dmgDelta: -1,
    rangeDelta: 0,
    cdDelta: -4,
    effectText: '冷却 -4 / 伤害 -1',
    lore: '科罗纳科技民用版，握持处被磨出一道浅浅的指槽。护木内侧的加强筋上，刻着四个字母：“L.I.N.”'
  },
  {
    id: 7,
    name: 'wudu高倍镜',
    size: '1×2',
    rarity: 2,
    value: 700,
    image: './assets/goods/wudu-scope.png',
    dmgDelta: 0,
    rangeDelta: 3,
    cdDelta: 2,
    effectText: '最大射程 +3 / 冷却 +2',
    lore: '玄武工业试验型，轻量化，镜身一道深划痕用透明胶带缠着。内侧指纹叠着指纹，最深处有一道指甲掐出的月牙。'
  },
  {
    id: 8,
    name: '全息瞄准镜',
    size: '1×1',
    rarity: 4,
    value: 150,
    image: './assets/goods/holo-sight.png',
    dmgDelta: 0,
    rangeDelta: 1,
    cdDelta: 0,
    effectText: '最大射程 +1',
    lore: '“通信大师”全息镜，红点还在，但边缘多了一圈彩虹纹。侧面医用胶布上写着：“校过了，别动。”'
  },
  {
    id: 9,
    name: '轻量化护手',
    size: '1×1',
    rarity: 3,
    value: 200,
    image: './assets/goods/light-grip.png',
    dmgDelta: 0,
    rangeDelta: 0,
    cdDelta: -2,
    effectText: '冷却 -2',
    lore: '玄武工业出品，握把底部有一个被硬物撬过的缺口，里面塞着一张叠成小方块的泛黄纸片，看不清字。'
  }
]

export const FIELD_ITEMS: FieldItemSpec[] = [
  {
    id: 0,
    name: '克洛诺斯抑制药',
    category: '药品',
    size: '1×1',
    rarity: 2,
    value: 350,
    image: './assets/goods/chronos.png',
    inCombat: false,
    effect: '局外养成消除 Debuff 核心药剂 / 高价值交易物',
    lore: '瓶身标签宣称这是“正品抑制剂”，但成瘾性更加强力。还贴着一张真正的药房标签，上面是一个战士的名字和服用剂量，日期是医疗系统崩溃前的一周。'
  },
  {
    id: 1,
    name: '棕熊户外医疗包',
    category: '药品',
    size: '2×2',
    rarity: 3,
    value: 800,
    image: './assets/goods/medkit.png',
    inCombat: true,
    effect: '回复 4 点生命值（最多 3 次；战中使用占用攻击回合）',
    lore: '西州“棕熊”品牌。止血带少了一条，取而代之的是一张折痕发白的手绘地图，终点坐标位于现在的重度污染区——那是在官方宣布该地区沦陷的很久之后。'
  },
  {
    id: 3,
    name: '麟台柠檬茶',
    category: '食品',
    size: '1×1',
    rarity: 5,
    value: 100,
    image: './assets/goods/lemon-tea.png',
    inCombat: true,
    effect: '下次移动 +3 移动力（不占用攻击回合）',
    lore: '立泉饮料厂经典易拉罐，印着举柠檬的卡通狮子。罐底褪色小字：“阿爸说这是他小时候的味道。”厂址在麟台北，那个如今已经不存在的地方。'
  },
  {
    id: 2,
    name: '战牛能量饮料',
    category: '食品',
    size: '1×1',
    rarity: 4,
    value: 150,
    image: './assets/goods/energy-drink.png',
    inCombat: true,
    effect: '下一次攻击 +2 伤害（不占用攻击回合）',
    lore: '白色易拉罐，浅灰色公牛的角被刮掉了漆。配料表上“牛磺酸”那一行被指甲反复划过，划出一道浅浅的沟。'
  },
  {
    id: 4,
    name: '深海小鱼罐头',
    category: '食品',
    size: '1×1',
    rarity: 5,
    value: 100,
    image: './assets/goods/canned-fish.png',
    inCombat: false,
    effect: '局内非战时回复 1 生命值 + 40 点团队体力',
    lore: '千湄产，铁皮生锈，标签被水泡得只剩“深海”二字。罐底用指甲刻着一条歪歪扭扭的鱼，鱼肚子被划穿，露出里面的铁皮。'
  },
  {
    id: 10,
    name: '西西米托龙舌兰酒',
    category: '杂物',
    size: '2×1',
    rarity: 5,
    value: 1000,
    image: './assets/goods/tequila.png',
    inCombat: false,
    effect: '高净值奢侈战利品 // 估值 1000 信用点',
    lore: '封锁区黑市硬通货。带出双井电街后可在藏身处当铺直接变现，换取成套制式武装或雇佣街头专家。'
  },
  {
    id: 12,
    name: '聚能芯片',
    category: '材料',
    size: '2×2',
    rarity: 3,
    value: 800,
    image: './assets/goods/chip.png',
    inCombat: false,
    effect: '高阶科技材料 // 估值 800',
    lore: '精密封装的高密度能源逻辑芯片，占据 2×2 背包格，是所有 AI 敌方小队在核心区疯狂争夺的首要目标。'
  },
  {
    id: 11,
    name: '白炽灯泡箱',
    category: '材料',
    size: '3×2',
    rarity: 4,
    value: 900,
    image: './assets/goods/bulbs.png',
    inCombat: false,
    effect: '大型据点基建物资 // 占用 3×2 格',
    lore: '足足占据 6 格空间的笨重箱体。唯有携带力高达 12 点的水锤才能在满配武装下将其完好背回藏身处。'
  }
]

/** Faithful reproduction of Resource/Mapkv/FixedMap_ShuangJing.tres (4x5 grid, 16 nodes) */
export const SHUANGJING_NODES: MapNodeSpec[] = [
  { index: 0, row: 1, col: 2, label: '北哨卡入口', sectorCode: 'SJ-00', coreZone: 0, spawnColor: 1, evacType: 1, streetImage: './assets/streets/checkpoint.png', streetName: '封锁区哨卡', heatLevel: 25, desc: '北侧出生区暨常规撤离点。入境装备管制线在此展开。' },
  { index: 1, row: 1, col: 3, label: '北电街廊道', sectorCode: 'SJ-01', coreZone: 0, spawnColor: 0, evacType: 0, streetImage: './assets/streets/electronics.png', streetName: '电子维修街口', heatLevel: 35, desc: '通往双井核心区北沿的必经街区，常有侦察小队经过。' },
  { index: 2, row: 1, col: 4, label: '东北货运巷', sectorCode: 'SJ-02', coreZone: 0, spawnColor: 1, evacType: 0, streetImage: './assets/streets/mall.png', streetName: '百货街口', heatLevel: 30, desc: '北侧投送节点，货箱密集，适合开局快速搜刮基础配件。' },
  { index: 3, row: 2, col: 1, label: '西侧医疗站', sectorCode: 'SJ-03', coreZone: 0, spawnColor: 1, evacType: 0, streetImage: './assets/streets/medcamp.png', streetName: '医疗营地', heatLevel: 40, desc: '废弃急救点，高概率出现棕熊医疗包与克洛诺斯抑制药。' },
  { index: 4, row: 2, col: 2, label: '内环西维修街', sectorCode: 'SJ-04', coreZone: 1, spawnColor: 1, evacType: 0, streetImage: './assets/streets/electronics.png', streetName: '电子维修街口', heatLevel: 65, desc: '核心外环 LV.1。敌方小队高频途经并展开室内搜刮。' },
  { index: 5, row: 2, col: 3, label: '双井十字核心', sectorCode: 'SJ-05', coreZone: 2, spawnColor: 0, evacType: 0, streetImage: './assets/streets/crossroad.png', streetName: '十字街口', heatLevel: 95, desc: '核心区 LV.2。高价值容器聚集，但每世界回合有 40% 情报暴露风险！' },
  { index: 6, row: 2, col: 4, label: '内环东百货口', sectorCode: 'SJ-06', coreZone: 1, spawnColor: 0, evacType: 0, streetImage: './assets/streets/mall.png', streetName: '百货街口', heatLevel: 68, desc: '核心外环 LV.1。多支 AI 小队在此汇合，极易触发多方混战掉箱。' },
  { index: 7, row: 2, col: 5, label: '东侧公共撤离', sectorCode: 'SJ-07', coreZone: 0, spawnColor: 1, evacType: 2, streetImage: './assets/streets/checkpoint.png', streetName: '封锁区哨卡', heatLevel: 72, desc: '第 7 世界回合开放的公共撤离点！所有残存小队都会向此收束。' },
  { index: 8, row: 3, col: 1, label: '西侧公共撤离', sectorCode: 'SJ-08', coreZone: 0, spawnColor: 2, evacType: 2, streetImage: './assets/streets/checkpoint.png', streetName: '封锁区哨卡', heatLevel: 70, desc: '第 7 世界回合同步解锁的西侧红出口，撤离前务必侦察伏击。' },
  { index: 9, row: 3, col: 2, label: '内环西南诊所', sectorCode: 'SJ-09', coreZone: 1, spawnColor: 0, evacType: 0, streetImage: './assets/streets/medcamp.png', streetName: '医疗营地', heatLevel: 62, desc: '核心外环 LV.1。视野受限，极适合利用声纹情报执行伏击切入。' },
  { index: 10, row: 3, col: 3, label: '旧网吧数据核', sectorCode: 'SJ-10', coreZone: 2, spawnColor: 0, evacType: 0, streetImage: './assets/streets/cybercafe.png', streetName: '旧网吧街口', heatLevel: 98, desc: '核心区 LV.2。聚能芯片与高端骇具产区，清道夫增援重点巡逻带。' },
  { index: 11, row: 3, col: 4, label: '内环东南暗巷', sectorCode: 'SJ-11', coreZone: 1, spawnColor: 2, evacType: 0, streetImage: './assets/streets/electronics.png', streetName: '电子维修街口', heatLevel: 64, desc: '核心外环 LV.1。南侧小队切入核心区的主要跳板。' },
  { index: 12, row: 3, col: 5, label: '东外环仓库', sectorCode: 'SJ-12', coreZone: 0, spawnColor: 2, evacType: 0, streetImage: './assets/streets/mall.png', streetName: '百货街口', heatLevel: 38, desc: '建材、机械部件与白炽灯泡箱等重型基建材料的稳定来源。' },
  { index: 13, row: 4, col: 2, label: '南街投送点', sectorCode: 'SJ-13', coreZone: 0, spawnColor: 2, evacType: 0, streetImage: './assets/streets/cybercafe.png', streetName: '旧网吧街口', heatLevel: 32, desc: '南侧阵营出生带，可选择稳健发育或直线突袭核心。' },
  { index: 14, row: 4, col: 3, label: '南主干道', sectorCode: 'SJ-14', coreZone: 0, spawnColor: 0, evacType: 0, streetImage: './assets/streets/crossroad.png', streetName: '十字街口', heatLevel: 44, desc: '宽阔直线射击走廊，狙击手与警觉枪手的天然猎场。' },
  { index: 15, row: 4, col: 4, label: '南哨卡出口', sectorCode: 'SJ-15', coreZone: 0, spawnColor: 2, evacType: 1, streetImage: './assets/streets/checkpoint.png', streetName: '封锁区哨卡', heatLevel: 28, desc: '南侧常规撤离节点。满载战利品且体力见底时的保命退路。' }
]

export const OUTPOST_MODULES: OutpostModuleSpec[] = [
  {
    kind: 'warehouse',
    code: 'MOD-01 // STORAGE',
    name: '前哨仓库',
    buildCost: '建材 ×2 · 机械部件 ×1',
    capacities: '40 → 80 → 120 格',
    summary: '行动带出的所有枪械、配件、抑制剂与稀缺材料的储藏中枢。',
    levels: ['LV.1 基础物资储藏空间 (40格)', 'LV.2 扩建货架，储藏更多行动物资 (80格)', 'LV.3 增设高位货架，扩容至极限 (120格)']
  },
  {
    kind: 'dorm',
    code: 'MOD-02 // QUARTERS',
    name: '员工宿舍',
    buildCost: '建材 ×2 · 电子元件 ×1',
    capacities: '4 → 6 名干员',
    summary: '决定前哨可常驻休整与轮换编队的干员上限，维持持续作战轮换。',
    levels: ['LV.1 供四名干员休整的小型宿舍', 'LV.2 扩建生活区，容纳六名干员轮战']
  },
  {
    kind: 'pawn',
    code: 'MOD-03 // EXCHANGE',
    name: '藏身处当铺',
    buildCost: '初始已部署 // 联络人常驻',
    capacities: '全品类收购与武装补给',
    summary: '联络人供应制式武器与战地补给，并按估值现金收购带出的一切物品。',
    levels: ['常规交易：收购龙舌兰、芯片与残余战利品', '军备补给：采购抑制药、医疗包与改装配件']
  }
]

export const WORLD_PIPELINE_STAGES = [
  { step: '01', name: '瞬态清理与过期情报归零', tag: 'SYNC' },
  { step: '02', name: '第 7 世界回合开放公共红出口', tag: 'EVAC' },
  { step: '03', name: '清道夫增援小队同步空降落地', tag: 'DROP' },
  { step: '04', name: '无人房间产热与控制权同步', tag: 'HEAT' },
  { step: '05', name: '幕后 AI 冲突真实扣血 / 残编逃跑 / 战败掉箱', tag: 'COMBAT' },
  { step: '06', name: '10 支 AI 小队行为树意图规划与跨房移动', tag: 'BT-AI' },
  { step: '07', name: '玩家房间遭遇判定与战死尸体容器补放', tag: 'LOOT' },
  { step: '08', name: '核心区 40% 高危情报暴露掷骰', tag: 'INTEL' },
  { step: '09', name: '评估增援条件并刷新全局声纹雷达', tag: 'RADAR' }
]
