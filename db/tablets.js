// 平板数据库
// 平板通过 processor_id 关联处理器（processors.js）

var tablets = [
  {
    "id": "honor-win-pad",
    "processor_id": "sd8elite5",
    "category": "平板",
    "name": "荣耀 WIN 平板",
    "brand": "荣耀 HONOR",
    "release_date": "2026-10-21",
    "tags": [
      "骁龙8至尊版第五代",
      "8.4 英寸",
      "240Hz OLED",
      "10000mAh",
      "双 VC 风冷"
    ],
    "price": "4499 元",
    "referencePrice": {
      "amount": 4499,
      "currency": "CNY",
      "variant": "12GB+256GB",
      "kind": "建议零售价",
      "observedAt": "2026-10-21",
      "sourceUrl": "https://www.ithome.com/1/015/877.htm"
    },
    "specs": {
      "处理器": "第五代骁龙8至尊版",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12GB+256GB、16GB+512GB",
      "屏幕": "8.4″ OLED，2304×1440，324ppi，60–240Hz 六档，10.7 亿色，DCI-P3，峰值 6000nit",
      "--- 相机 ---": "",
      "后置摄像头": "1300 万像素，f/2.0，自动对焦",
      "前置摄像头": "800 万像素，f/2.0，固定对焦",
      "--- 充电规格 ---": "",
      "电池容量": "10000mAh，额定 9660mAh",
      "有线快充": "66W 超级快充，支持充电分离",
      "反向充电": "有线 27W",
      "标配充电器": "含充电器和 USB-C 数据线",
      "--- 其他 ---": "",
      "网络与连接": "双频 Wi-Fi 7，2×2 MIMO，MLO，蓝牙 6.0，LE Audio，Auracast",
      "接口": "USB-C",
      "散热": "双 VC 主动风冷",
      "尺寸": "189.34 × 121.48 × 6.1 mm",
      "重量": "315g",
      "配色": "黑武士、银骑士",
      "出厂系统": "MagicOS 11，Android 17",
      "振动马达": "双 X 轴线性马达"
    },
    "sources": [
      {
        "name": "荣耀规格参数",
        "url": "https://www.honor.com/cn/tablets/honor-win/spec/",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "荣耀产品介绍",
        "url": "https://www.honor.com/cn/tablets/honor-win/",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "发布配置与价格",
        "url": "https://www.ithome.com/1/015/877.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "荣耀WIN平板上手体验：极客中心2.0能调啥？",
        "url": "https://www.bilibili.com/video/BV1uemdz5Eqf/",
        "platform": "哔哩哔哩",
        "author": "极客湾Geekerwan",
        "publishedAt": "2026-12-18",
        "cover": "https://i0.hdslb.com/bfs/archive/a78a3911d13e96e900f35a4cb80f955318ddbecb.jpg",
        "scope": "上手体验、游戏性能调节",
        "checkedAt": "2026-12-20"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "荣耀商城",
        "url": "https://www.honor.com/cn/shop/product/10086641215167.html",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/tablets/荣耀WIN平板.webp"
  },
  {
    "id": "oppo-pad-air6",
    "processor_id": "dimensity-7360-super",
    "category": "平板",
    "name": "OPPO Pad Air6",
    "brand": "OPPO",
    "model": "OPD2613",
    "release_date": "2026-11-16",
    "tags": [
      "天玑7360 Super",
      "12.1 英寸",
      "2.8K 120Hz",
      "10050mAh",
      "四扬声器"
    ],
    "price": "3099 元",
    "referencePrice": {
      "amount": 3099,
      "currency": "CNY",
      "variant": "8GB+128GB Wi-Fi",
      "kind": "建议零售价",
      "observedAt": "2026-11-16",
      "sourceUrl": "https://www.ithome.com/1/027/950.htm"
    },
    "specs": {
      "处理器": "天玑7360 Super",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8GB+128GB、8GB+256GB、12GB+256GB，LPDDR5X，UFS 3.1",
      "存储扩展": "SIM 卡版支持存储卡",
      "屏幕": "12.1″ LCD，2800×1980，284ppi，7∶5，30/60/90/120Hz，全局激发 900nit，最高 540Hz 触控采样",
      "触控笔": "支持手写笔",
      "--- 相机 ---": "",
      "后置摄像头": "800 万像素，1080p 30fps",
      "前置摄像头": "800 万像素",
      "--- 充电规格 ---": "",
      "电池容量": "10050mAh，38.80Wh，额定 9800mAh",
      "有线快充": "33W 超级闪充",
      "PD协议": "13.5W",
      "PPS协议": "33W",
      "UFCS": "33W",
      "--- 其他 ---": "",
      "网络与连接": "Wi-Fi 6，蓝牙，支持手机通信共享，SIM 卡版支持 Nano-SIM",
      "接口": "USB-C 2.0，数字音频",
      "扬声器": "4 个",
      "麦克风": "2 个",
      "传感器": "环境光、色温、加速度、霍尔，SIM 卡版另含电子罗盘",
      "解锁方式": "人脸识别",
      "尺寸": "266.01 × 192.77 × 6.89 mm",
      "重量": "约 603g",
      "配色": "星光银、奇遇蓝",
      "出厂系统": "ColorOS 17"
    },
    "sources": [
      {
        "name": "OPPO 商城规格参数",
        "url": "https://www.opposhop.cn/cn/web/products/58549.html",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "发布配置与价格",
        "url": "https://www.ithome.com/1/027/950.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "安卓终于有好用的笔记软件了？OPPO Pad Air6 体验",
        "url": "https://www.bilibili.com/video/BV1oEWU6oEXo/",
        "platform": "哔哩哔哩",
        "author": "大狸子切切里",
        "publishedAt": "2026-11-12",
        "cover": "https://i2.hdslb.com/bfs/archive/e2f83c0aee11008206a5d6f5e27ce3f380051f7c.jpg",
        "scope": "手写笔记与应用体验",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "OPPO Pad Air6体验：从课堂到备考，你的无纸化轻装学习搭子",
        "url": "https://www.bilibili.com/video/BV1b2Wa6eEBk/",
        "platform": "哔哩哔哩",
        "author": "太平洋科技网",
        "publishedAt": "2026-11-13",
        "cover": "https://i2.hdslb.com/bfs/archive/6008d5b26de40e4fcb5fc914508371be53f58d06.jpg",
        "scope": "学习场景体验",
        "checkedAt": "2026-12-20"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "OPPO 商城",
        "url": "https://www.opposhop.cn/cn/web/products/58549.html",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/tablets/OPPOPadAir6.webp"
  },
  {
    "id": "redmi-pad-3",
    "processor_id": "helio-g100-ultra-plus",
    "category": "平板",
    "name": "REDMI Pad 3",
    "brand": "小米 Xiaomi",
    "release_date": "2026-12-18",
    "tags": [
      "Helio G100-Ultra+",
      "11 英寸",
      "2.5K 90Hz",
      "10000mAh",
      "四扬声器"
    ],
    "price": "1799 元",
    "referencePrice": {
      "amount": 1799,
      "currency": "CNY",
      "variant": "6GB+128GB",
      "kind": "首发价",
      "observedAt": "2026-12-18",
      "sourceUrl": "https://www.ithome.com/1/043/893.htm"
    },
    "specs": {
      "处理器": "联发科 Helio G100-Ultra+",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "6GB+128GB、8GB+128GB、8GB+256GB，LPDDR4X，UFS 2.2",
      "存储扩展": "microSD",
      "屏幕": "11″ LCD，2560×1600，276ppi，90Hz，10bit，峰值 600nit，最高 360Hz 触控采样",
      "触控笔": "支持主动笔，240Hz 采样",
      "--- 相机 ---": "",
      "后置摄像头": "800 万像素，1080p 30fps",
      "前置摄像头": "500 万像素，1080p 30fps",
      "--- 充电规格 ---": "",
      "电池容量": "10000mAh，最小 9820mAh",
      "有线快充": "18W",
      "标配充电器": "15W",
      "--- 其他 ---": "",
      "网络与连接": "双频 Wi-Fi 5，蓝牙 5.3，AAC、LDAC",
      "接口": "USB-C 2.0，3.5mm 耳机孔",
      "扬声器": "四扬声器，杜比全景声",
      "传感器": "加速度、霍尔",
      "尺寸": "254.61 × 166.17 × 7.36 mm",
      "重量": "522g",
      "配色": "粉色、灰色、银色",
      "出厂系统": "小米澎湃 OS 3"
    },
    "sources": [
      {
        "name": "小米商城",
        "url": "https://www.mi.com/shop/buy/detail?product_id=26061",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "上市时间与屏幕规格",
        "url": "https://www.ithome.com/1/042/282.htm",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "首发配置与价格",
        "url": "https://www.ithome.com/1/043/893.htm",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "外观与接口",
        "url": "https://img.ithome.com/newsuploadfiles/2026/12/8d7fa5a9-6d5a-4e22-90aa-6ae30fbf3232.png",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "处理器与屏幕",
        "url": "https://img.ithome.com/newsuploadfiles/2026/12/e8e500cf-4acc-4a89-9501-df9871b93fc9.png",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "相机、充电与连接",
        "url": "https://img.ithome.com/newsuploadfiles/2026/12/659ba2f7-1826-49de-87e9-da8c014ed5f9.png",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "系统与传感器",
        "url": "https://img.ithome.com/newsuploadfiles/2026/12/a1fc0243-fbb1-4c99-9104-44ec4f8af69d.png",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "红米pad3开箱",
        "url": "https://www.bilibili.com/video/BV1gNUizxEEY/",
        "platform": "哔哩哔哩",
        "author": "带夜光的小豪哥",
        "publishedAt": "2026-12-19",
        "cover": "https://i0.hdslb.com/bfs/archive/f2314b7c9179a7c76d5b686b159a81cfa4c5e2bf.jpg",
        "scope": "实机开箱",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/tablets/REDMIPad3.webp",
    "purchaseLinks": [
      {
        "platform": "小米商城",
        "url": "https://www.mi.com/shop/buy/detail?product_id=26061",
        "checkedAt": "2026-12-20"
      }
    ]
  },
  {
    "id": "lenovo-xiaoxin-10-1-color-ink",
    "processor_id": "helio-g300",
    "category": "平板",
    "name": "联想小新 10.1 彩墨柔光版",
    "brand": "联想 Lenovo",
    "release_date": "2026-11-02",
    "tags": [
      "Helio G300",
      "10.1 英寸",
      "120Hz",
      "AG 柔光屏",
      "7060mAh"
    ],
    "price": "1599 元",
    "referencePrice": {
      "amount": 1599,
      "currency": "CNY",
      "variant": "6GB+128GB Wi-Fi",
      "kind": "首发价",
      "observedAt": "2026-11-02",
      "sourceUrl": "https://www.ithome.com/1/021/016.htm"
    },
    "specs": {
      "处理器": "联发科 Helio G300",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "6GB+128GB、8GB+128GB",
      "存储扩展": "最高 2TB",
      "屏幕": "10.1″ AG 防眩光 LCD，2136×1280，120Hz，典型亮度 500nit，原色、彩纸、墨纸三种模式",
      "触控笔": "趣学版附趣学涂鸦笔",
      "--- 相机 ---": "",
      "后置摄像头": "800 万像素",
      "前置摄像头": "500 万像素",
      "--- 充电规格 ---": "",
      "电池容量": "7060mAh",
      "--- 其他 ---": "",
      "网络与连接": "Wi-Fi，蓝牙",
      "接口": "USB-C 2.0，3.5mm 耳机孔",
      "尺寸": "厚约 7.3 mm",
      "配色": "岩雾灰、冰川蓝",
      "出厂系统": "Android 17",
      "材质": "一体式金属机身",
      "视频播放": "约 10.4 小时"
    },
    "sources": [
      {
        "name": "联想商城 6GB 版",
        "url": "https://item.lenovo.com.cn/product/1058203.html",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "联想商城 8GB 版",
        "url": "https://item.lenovo.com.cn/product/1058206.html",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "首发配置与价格",
        "url": "https://www.ithome.com/1/021/016.htm",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "接口与屏幕规格",
        "url": "https://www.ithome.com/1/016/848.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "彩墨柔光=看书看漫画体验拉满？联想小新10.1彩墨柔光版来啦",
        "url": "https://www.bilibili.com/video/BV1Cvxe6qE7x/",
        "platform": "哔哩哔哩",
        "author": "小狸子切切里",
        "publishedAt": "2026-10-30",
        "cover": "https://i2.hdslb.com/bfs/archive/de340e67a3760efc805d3506b5f48467489ebe4a.jpg",
        "scope": "屏幕模式与阅读体验",
        "checkedAt": "2026-12-20"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "联想商城",
        "url": "https://item.lenovo.com.cn/product/1058203.html",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/tablets/联想小新10.1彩墨柔光版.webp",
    "model": "TB356FC"
  },
  {
    "id": "ipad-mini-a20-pro",
    "processor_id": "a20-pro-5core",
    "category": "平板",
    "name": "iPad mini A20 Pro",
    "brand": "苹果 Apple",
    "release_date": "2026-10-26",
    "tags": [
      "A20 Pro",
      "8.5 英寸 OLED",
      "1200nit",
      "Touch ID",
      "IP67"
    ],
    "price": "5499 元",
    "referencePrice": {
      "amount": 5499,
      "currency": "CNY",
      "variant": "128GB Wi-Fi",
      "kind": "建议零售价",
      "observedAt": "2026-10-26",
      "sourceUrl": "https://www.apple.com.cn/newsroom/2026/10/apple-gives-ipad-mini-its-biggest-update-ever/"
    },
    "specs": {
      "处理器": "A20 Pro",
      "图形处理器": "7 核 GPU",
      "128GB / 256GB 版": "5 核 CPU，16 核神经网络引擎",
      "512GB 版": "6 核 CPU，双 16 核神经网络引擎",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "128GB、256GB、512GB",
      "屏幕": "8.5″ OLED，2316×1512，326ppi，P3，全屏亮度 600nit，HDR 峰值 1200nit，256GB 和 512GB 版可选纳米纹理玻璃",
      "触控笔": "Apple Pencil Pro、Apple Pencil USB-C",
      "--- 相机 ---": "",
      "后置摄像头": "1200 万广角，f/1.8，4K 60fps，原彩闪光灯",
      "前置摄像头": "横向 1200 万像素，f/2.0，人物居中，1080p 60fps",
      "--- 充电规格 ---": "",
      "电池容量": "18.9Wh，锂聚合物电池",
      "快速充电条件": "使用 35W 及以上 USB-C 电源适配器，约 30 分钟可充至 50%",
      "标配充电器": "20W USB-C，附 1m 充电线",
      "续航": "Wi-Fi 浏览网页或视频最长 10 小时，蜂窝网络浏览网页最长 9 小时",
      "--- 其他 ---": "",
      "网络与连接": "N1 芯片，Wi-Fi 7，2×2 MIMO，蓝牙 6，Thread，蜂窝版 A3597 配备 C2 模块，支持 5G、eSIM 和 GPS",
      "接口": "USB-C，USB 3 最高 10Gbps，支持外接 4K 60Hz 显示器",
      "扬声器": "Acoustic Display 立体声",
      "麦克风": "双麦克风",
      "解锁方式": "顶部按钮 Touch ID",
      "尺寸": "195.3 × 132.6 × 5.4 mm",
      "重量": "Wi-Fi 版 255g，蜂窝版 263g",
      "防水防尘": "IP67",
      "配色": "午夜色、星光色",
      "出厂系统": "iPadOS 27"
    },
    "sources": [
      {
        "name": "苹果技术规格",
        "url": "https://www.apple.com.cn/ipad-mini/specs/",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "苹果发布资料与价格",
        "url": "https://www.apple.com.cn/newsroom/2026/10/apple-gives-ipad-mini-its-biggest-update-ever/",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "「科技美学开箱」iPad mini 第八代（A20 Pro）超详细开箱验机 | 对比不同尺寸平板如何选择？",
        "url": "https://www.bilibili.com/video/BV1xk4G6jEpj/",
        "platform": "哔哩哔哩",
        "author": "科技美学",
        "publishedAt": "2026-11-03",
        "cover": "https://i1.hdslb.com/bfs/archive/de9d03e17a427a22b3bee09e89dd543c44d16417.jpg",
        "scope": "厂商送测机开箱与尺寸对比",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "iPad mini 8 游戏性能实测！A20 Pro玩Switch2游戏表现如何？",
        "url": "https://www.bilibili.com/video/BV1vHWx64E5H/",
        "platform": "哔哩哔哩",
        "author": "阿西西的日常",
        "publishedAt": "2026-11-09",
        "cover": "https://i0.hdslb.com/bfs/archive/fd8ddd5d4a411c8e024390693744ec3b287d4cde.jpg",
        "scope": "游戏性能测试",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "不买iPhone duo,买台iPad mini 8行不行?",
        "url": "https://www.bilibili.com/video/BV1BHmZzcExm/",
        "platform": "哔哩哔哩",
        "author": "没错Jamie就是我",
        "publishedAt": "2026-12-18",
        "cover": "https://i2.hdslb.com/bfs/archive/1c78f4eff8d4291034086504415d1e6570691e3d.jpg",
        "scope": "日常使用体验",
        "checkedAt": "2026-12-20"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "Apple Store",
        "url": "https://www.apple.com.cn/shop/buy-ipad/ipad-mini",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/tablets/iPadminiA20Pro.webp"
  },
  {
    "id": "lenovo-y700-gen5-yanyun",
    "processor_id": "sd8elite5",
    "category": "平板",
    "name": "联想拯救者 Y700 五代燕云定制版",
    "brand": "联想 Lenovo",
    "model": "TB323FU",
    "release_date": "2026-12-10",
    "tags": [
      "第五代骁龙8至尊版",
      "8.8 英寸",
      "165Hz",
      "9000mAh",
      "燕云十六声"
    ],
    "price": "4499 元 首销",
    "referencePrice": {
      "amount": 4499,
      "currency": "CNY",
      "variant": "12GB+256GB Wi-Fi",
      "kind": "首销价",
      "observedAt": "2026-12-10",
      "sourceUrl": "https://finance.sina.com.cn/tech/roll/2026-12-10/doc-inkcrski3731589.shtml"
    },
    "specs": {
      "处理器": "第五代骁龙8至尊版",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12GB+256GB、16GB+512GB，LPDDR5T，UFS 4.1 Pro",
      "存储扩展": "microSD 最高 2TB",
      "屏幕": "8.8″，3040×1904，408ppi，165Hz，峰值 800nit，DCI-P3，原生 10bit，480Hz 多指采样，2640Hz 瞬时采样",
      "--- 相机 ---": "",
      "后置摄像头": "5000 万像素",
      "前置摄像头": "800 万像素",
      "--- 充电规格 ---": "",
      "电池容量": "9000mAh",
      "有线快充": "68W，支持旁路充电，约 54 分钟充满",
      "--- 其他 ---": "",
      "网络与连接": "Wi-Fi，蓝牙",
      "接口": "双 USB-C，长边接口支持 USB 3.2 Gen 2 和 DP 视频输出",
      "散热": "17353mm² 三通道液冷 VC",
      "扬声器": "双扬声器",
      "振动马达": "双 X 轴线性马达",
      "解锁方式": "人脸识别",
      "配色": "冰魄白，沧浪扇与荷叶暗纹",
      "出厂系统": "Android 16",
      "特色功能": "LEGION HALO 灯效，燕云主题、开机与充电动画"
    },
    "sources": [
      {
        "name": "联想商城 12GB 版",
        "url": "https://item.lenovo.com.cn/product/1059292.html",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "联想商城 16GB 版",
        "url": "https://item.lenovo.com.cn/product/1059293.html",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "首销价格与存储规格",
        "url": "https://finance.sina.com.cn/tech/roll/2026-12-10/doc-inkcrski3731589.shtml",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "燕云定制版发售信息",
        "url": "https://www.ithome.com/1/039/667.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "燕云联动拯救者Y700平板深度测评",
        "url": "https://www.bilibili.com/video/BV1TkCJztEKE/",
        "platform": "哔哩哔哩",
        "author": "爆辣小锅饭",
        "publishedAt": "2026-12-10",
        "cover": "https://i0.hdslb.com/bfs/archive/4637dd5cd718f8fccc8152a88a72b99bce3a422c.jpg",
        "scope": "燕云定制版体验",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "燕云联想平板开箱",
        "url": "https://www.bilibili.com/video/BV1XCUPzuEcg/",
        "platform": "哔哩哔哩",
        "author": "被窝菌_达拉崩吧",
        "publishedAt": "2026-12-15",
        "cover": "https://i0.hdslb.com/bfs/archive/822db246c73c42e534f5e6744a903a3654f72f88.jpg",
        "scope": "燕云定制版开箱",
        "checkedAt": "2026-12-20"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "联想商城",
        "url": "https://item.lenovo.com.cn/product/1059292.html",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/tablets/联想拯救者Y700五代燕云定制版.webp"
  }
];
