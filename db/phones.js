// 手机数据库
// 手机通过 processor_id 关联处理器（processors.js）
// 添加新手机时，确保对应的处理器已存在于 processors.js

var phones = [
  {
    "id": "iphone-18-pro",
    "processor_id": "a20-pro",
    "category": "手机",
    "name": "iPhone 18 Pro",
    "brand": "苹果 Apple",
    "tags": [
      "A20 Pro",
      "120Hz",
      "15W无线",
      "IP68",
      "可变光圈"
    ],
    "specs": {
      "处理器": "Apple A20 Pro（6核CPU：2超级核心+4能效核心，7核GPU，双16核神经网络引擎）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "256GB / 512GB / 1TB / 2TB；运行内存未公布",
      "屏幕": "6.3″ OLED，2622×1206，460ppi，ProMotion最高120Hz，全天候显示，1000nit典型亮度、1600nit HDR峰值、3000nit户外峰值，抗反射涂层",
      "--- 相机 ---": "",
      "后置摄像头": "4800万融合式主摄，24mm，可变光圈ƒ/1.48、ƒ/1.8、ƒ/2.8、ƒ/4.0，第二代传感器位移式光学防抖；4800万融合式超广角，13mm ƒ/2.2，120°；4800万融合式长焦，100mm ƒ/2.8，4倍光学变焦，3D传感器位移式光学防抖",
      "前置摄像头": "1800万像素Center Stage摄像头，ƒ/1.9，自动对焦",
      "--- 充电规格 ---": "",
      "电池容量": "4056mAh（充电头网实测资料）",
      "有线快充": "约15分钟最多充至50%（需支持AVS的60瓦或更大功率USB-C电源适配器及充电线）",
      "无线快充": "MagSafe / Qi2 最高15W",
      "标配充电器": "无；附1米USB-C充电线",
      "--- 其他 ---": "",
      "网络与连接": "5G，Apple C2基带，Apple N1无线芯片，Wi-Fi 7，蓝牙6，Thread，NFC，双频GPS，USB-C（USB 3最高10Gbps、DisplayPort），双nano-SIM或nano-SIM与eSIM或双eSIM（具体支持视地区而定）",
      "尺寸": "150.0 × 71.9 × 8.75 mm",
      "重量": "211 g",
      "防水防尘": "IP68（最深6米水下最长30分钟）",
      "配色": "黑色、银色、冰川蓝色、勃艮第酒红色",
      "材质": "铝金属一体成型；正面超瓷晶面板2，背面超瓷晶面板",
      "出厂系统": "iOS 27",
      "视频播放": "视频播放最长34小时，流媒体视频播放最长31小时"
    },
    "referencePrice": {
      "amount": 9999,
      "currency": "CNY",
      "variant": "256GB",
      "kind": "首发价",
      "observedAt": "2026-09-09",
      "sourceUrl": "https://www.apple.com.cn/newsroom/2026/09/apple-debuts-iphone-18-pro-and-iphone-18-pro-max/"
    },
    "sources": [
      {
        "name": "Apple 中国大陆：iPhone 18 Pro系列技术规格",
        "url": "https://www.apple.com.cn/iphone-18-pro/specs/",
        "checkedAt": "2026-11-09"
      },
      {
        "name": "Apple 中国大陆：发布与起售价",
        "url": "https://www.apple.com.cn/newsroom/2026/09/apple-debuts-iphone-18-pro-and-iphone-18-pro-max/",
        "checkedAt": "2026-11-09"
      },
      {
        "name": "ChargerLAB：iPhone 18 Pro充电评测",
        "url": "https://www.chargerlab.com/charging-review-of-iphone-18-pro/",
        "checkedAt": "2026-11-09"
      }
    ],
    "reviews": [
      {
        "title": "「小白」iPhone18 Pro/Max全面测评：你想看的都在这！",
        "url": "https://www.bilibili.com/video/BV1WCec6aEY3/",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2026-09-16",
        "cover": "https://i1.hdslb.com/bfs/archive/ea3501f3a0f26c8d1dc8cbeb3c5bf9d9c4102941.jpg",
        "scope": "系列全面测评，覆盖 iPhone 18 Pro 与 Pro Max",
        "checkedAt": "2026-11-09"
      },
      {
        "title": "选哪个？iPhone 18 Pro&Duo深度上手",
        "url": "https://www.bilibili.com/video/BV1cSec6tEux/",
        "platform": "哔哩哔哩",
        "author": "影视飓风",
        "publishedAt": "2026-09-16",
        "cover": "https://i1.hdslb.com/bfs/archive/aec12235afcae7c12ed1eb3684c103ed407434bf.jpg",
        "scope": "iPhone 18 Pro 与 iPhone Duo 的深度上手体验",
        "checkedAt": "2026-11-09"
      }
    ],
    "price": "9999元起（256GB ）",
    "release_date": "2026-09-09",
    "notes": "中国大陆版规格以苹果中国官网为准；60瓦是官方快充测试所需适配器条件，不代表手机充电功率。"
  },
  {
    "id": "iphone-18-pro-max",
    "processor_id": "a20-pro",
    "category": "手机",
    "name": "iPhone 18 Pro Max",
    "brand": "苹果 Apple",
    "tags": [
      "A20 Pro",
      "120Hz",
      "15W无线",
      "IP68",
      "可变光圈"
    ],
    "specs": {
      "处理器": "Apple A20 Pro（6核CPU：2超级核心+4能效核心，7核GPU，双16核神经网络引擎）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "256GB / 512GB / 1TB / 2TB；运行内存未公布",
      "屏幕": "6.9″ OLED，2868×1320，460ppi，ProMotion最高120Hz，全天候显示，1000nit典型亮度、1600nit HDR峰值、3000nit户外峰值，抗反射涂层",
      "--- 相机 ---": "",
      "后置摄像头": "4800万融合式主摄，24mm，可变光圈ƒ/1.48、ƒ/1.8、ƒ/2.8、ƒ/4.0，第二代传感器位移式光学防抖；4800万融合式超广角，13mm ƒ/2.2，120°；4800万融合式长焦，100mm ƒ/2.8，4倍光学变焦，3D传感器位移式光学防抖",
      "前置摄像头": "1800万像素Center Stage摄像头，ƒ/1.9，自动对焦",
      "--- 充电规格 ---": "",
      "电池容量": "5391mAh（欧版能效标签资料，国行容量待核）",
      "有线快充": "约15分钟最多充至50%（需支持AVS的60瓦或更大功率USB-C电源适配器及充电线）",
      "无线快充": "MagSafe / Qi2 最高15W",
      "标配充电器": "无；附1米USB-C充电线",
      "--- 其他 ---": "",
      "网络与连接": "5G，Apple C2基带，Apple N1无线芯片，Wi-Fi 7，蓝牙6，Thread，NFC，双频GPS，USB-C（USB 3最高10Gbps、DisplayPort），双nano-SIM或nano-SIM与eSIM或双eSIM（具体支持视地区而定）",
      "尺寸": "163.4 × 78.0 × 8.75 mm",
      "重量": "249 g",
      "防水防尘": "IP68（最深6米水下最长30分钟）",
      "配色": "黑色、银色、冰川蓝色、勃艮第酒红色",
      "材质": "铝金属一体成型；正面超瓷晶面板2，背面超瓷晶面板",
      "出厂系统": "iOS 27",
      "视频播放": "视频播放最长43小时，流媒体视频播放最长38小时"
    },
    "referencePrice": {
      "amount": 10999,
      "currency": "CNY",
      "variant": "256GB",
      "kind": "首发价",
      "observedAt": "2026-09-09",
      "sourceUrl": "https://www.apple.com.cn/newsroom/2026/09/apple-debuts-iphone-18-pro-and-iphone-18-pro-max/"
    },
    "sources": [
      {
        "name": "Apple 中国大陆：iPhone 18 Pro系列技术规格",
        "url": "https://www.apple.com.cn/iphone-18-pro/specs/",
        "checkedAt": "2026-11-09"
      },
      {
        "name": "Apple 中国大陆：发布与起售价",
        "url": "https://www.apple.com.cn/newsroom/2026/09/apple-debuts-iphone-18-pro-and-iphone-18-pro-max/",
        "checkedAt": "2026-11-09"
      },
      {
        "name": "欧洲能效标签容量资料（国行待核）",
        "url": "https://www.thepaper.cn/newsDetail_forward_34109890",
        "checkedAt": "2026-11-09"
      }
    ],
    "reviews": [
      {
        "title": "「小白」iPhone18 Pro/Max全面测评：你想看的都在这！",
        "url": "https://www.bilibili.com/video/BV1WCec6aEY3/",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2026-09-16",
        "cover": "https://i1.hdslb.com/bfs/archive/ea3501f3a0f26c8d1dc8cbeb3c5bf9d9c4102941.jpg",
        "scope": "系列全面测评，覆盖 iPhone 18 Pro 与 Pro Max",
        "checkedAt": "2026-11-09"
      }
    ],
    "price": "10999元起（256GB ）",
    "release_date": "2026-09-09",
    "notes": "中国大陆版规格以苹果中国官网为准；60瓦是官方快充测试所需适配器条件，不代表手机充电功率。"
  },
  {
    "id": "iphone-duo",
    "processor_id": "a20-pro",
    "category": "手机",
    "name": "iPhone Duo",
    "brand": "苹果 Apple",
    "tags": [
      "A20 Pro",
      "折叠屏",
      "7.6″",
      "15W无线",
      "IP68"
    ],
    "specs": {
      "处理器": "Apple A20 Pro（6核CPU：2性能核+4能效核，7核GPU，双16核神经网络引擎）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "256GB / 512GB / 1TB / 2TB；运行内存未公布",
      "屏幕": "内屏：7.6″可折叠超视网膜XDR OLED，1878×2670，430ppi，纳米纹理表层；外屏：5.4″超视网膜XDR OLED，1398×2034，460ppi；均支持ProMotion最高120Hz、全天候显示、原彩显示、P3广色域，1000nit典型亮度、1600nit HDR峰值、3000nit户外峰值、最低1nit，防油渍防指纹及抗反射涂层",
      "--- 相机 ---": "",
      "后置摄像头": "4800万像素融合式主摄，26mm ƒ/1.6，传感器位移式光学防抖，支持2倍光学品质长焦；4800万像素融合式超广角，13mm ƒ/2.2，120°视角",
      "前置摄像头": "外屏：1200万像素Center Stage摄像头，ƒ/2.2；内屏：屏下FaceTime摄像头，ƒ/1.8，1080p视频",
      "--- 充电规格 ---": "",
      "电池容量": "4883mAh（双电池，拆解资料）",
      "有线快充": "约20分钟最多充至50%（需60瓦或更高功率USB-C PD电源适配器及支持60瓦或更高功率的USB-C线）",
      "无线快充": "MagSafe / Qi2 最高15W",
      "标配充电器": "无；附1米USB-C充电线",
      "--- 其他 ---": "",
      "网络与连接": "5G，Apple C2基带，Apple N1无线芯片，Wi-Fi 7，蓝牙6，Thread，NFC，双频GPS，USB-C（USB 3最高10Gbps、DisplayPort），双eSIM（无实体SIM卡槽）",
      "尺寸": "展开：117.8 × 164.6 × 5.2 mm；折叠：117.8 × 84.1 × 11.3 mm",
      "重量": "254 g",
      "防水防尘": "IP68（最深6米水下最长30分钟）",
      "配色": "夜空色、星光白色",
      "材质": "钛金属可折叠设计；正面超瓷晶面板2，背面超瓷晶面板",
      "出厂系统": "iOS 27",
      "视频播放": "外屏最长44小时、内屏最长31小时；流媒体视频外屏最长37小时、内屏最长26小时"
    },
    "referencePrice": {
      "amount": 15999,
      "currency": "CNY",
      "variant": "256GB",
      "kind": "首发价",
      "observedAt": "2026-09-09",
      "sourceUrl": "https://www.apple.com.cn/newsroom/2026/09/apple-unveils-iphone-duo/"
    },
    "sources": [
      {
        "name": "Apple 中国大陆：iPhone Duo 技术规格",
        "url": "https://www.apple.com.cn/iphone-duo/specs/",
        "checkedAt": "2026-11-09"
      },
      {
        "name": "Apple 中国大陆：发布与起售价",
        "url": "https://www.apple.com.cn/newsroom/2026/09/apple-unveils-iphone-duo/",
        "checkedAt": "2026-11-09"
      },
      {
        "name": "IT之家：各存储版本价格",
        "url": "https://www.ithome.com/1/017/426.htm",
        "checkedAt": "2026-11-09"
      },
      {
        "name": "IT之家：双电池拆解容量",
        "url": "https://www.ithome.com/1/017/578.htm",
        "checkedAt": "2026-11-09"
      }
    ],
    "reviews": [
      {
        "title": "折1万次，会坏吗？iPhone Duo深度评测",
        "url": "https://www.bilibili.com/video/BV1xrnz6gEVD/",
        "platform": "哔哩哔哩",
        "author": "影视飓风",
        "publishedAt": "2026-10-21",
        "scope": "iPhone Duo 深度评测，包含屏幕与铰链、折叠测试和软件体验",
        "checkedAt": "2026-11-09",
        "cover": "https://i0.hdslb.com/bfs/archive/ccacc1c956715cf06db7a29b634c3c269654acea.jpg"
      }
    ],
    "price": "15999元起（256GB ）",
    "release_date": "2026-09-09",
    "notes": "侧边按钮集成触控ID；内外屏均支持Apple Pencil（USB-C），需兼容系统版本。"
  },
  {
    "id": "xiaomi-13",
    "processor_id": "sd8g2",
    "category": "手机",
    "name": "小米13",
    "brand": "小米 Xiaomi",
    "tags": [
      "骁龙8 Gen 2",
      "67W",
      "50W无线",
      "徕卡",
      "IP68",
      "小屏旗舰"
    ],
    "specs": {
      "处理器": "骁龙8 Gen 2（八核 + Adreno 740 GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8/12GB LPDDR5X + 128/256/512GB UFS 4.0",
      "屏幕": "6.36″ AMOLED，2400×1080，120Hz，1900nit峰值亮度，HDR10+，DC调光",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 f/1.8（OIS，索尼IMX800）+ 1200万超广角 f/2.2 + 1000万长焦 f/2.0（3.2×光学变焦），徕卡专业光学镜头",
      "前置摄像头": "3200万像素 f/2.0",
      "--- 充电规格 ---": "",
      "电池容量": "4500mAh（典型值）",
      "有线快充": "67W 小米澎湃有线秒充",
      "无线快充": "50W 小米澎湃无线秒充",
      "反向充电": "支持10W无线反向充电",
      "PD协议": "PD 3.0，最高约27W（PPS 3.3-11V/3A）",
      "PPS协议": "PPS，最高约27W",
      "QC协议": "QC 4+",
      "UFCS": "不支持",
      "标配充电器": "67W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 6E，蓝牙5.3，NFC，红外遥控，USB 2.0",
      "尺寸": "152.8 × 71.6 × 7.98 mm（玻璃版）",
      "重量": "189 g（玻璃版）/ 185 g（科技纳米皮版）",
      "防水防尘": "IP68",
      "配色": "黑色、白色、旷野绿、远山蓝、水泥灰",
      "出厂系统": "MIUI 14（可升级至Xiaomi HyperOS）"
    },
    "referencePrice": {
      "amount": 3999,
      "currency": "CNY",
      "variant": "8GB+128GB",
      "kind": "首发价",
      "observedAt": "2022-12-11",
      "sourceUrl": "https://www.ithome.com/0/660/339.htm"
    },
    "reviews": [
      {
        "title": "小米13性能分析：骁龙8Gen2能效不错！",
        "url": "https://www.bilibili.com/video/BV1RP4y1S77y/",
        "cover": "https://i1.hdslb.com/bfs/archive/050c8577887206dbba9fc13d0e4662e9d026d6eb.jpg",
        "platform": "哔哩哔哩",
        "author": "极客湾Geekerwan",
        "publishedAt": "2022-12-12",
        "scope": "小米13与小米13 Pro性能测试",
        "checkedAt": "2026-11-08"
      },
      {
        "title": "【大家测】3999元起售 小米13开箱体验 | 直角边框+6.36寸直屏 | 联合徕卡研发！第二代骁龙8 / IP68防尘防水",
        "url": "https://www.bilibili.com/video/BV1LA4119756/",
        "platform": "哔哩哔哩",
        "author": "大家测",
        "cover": "https://i2.hdslb.com/bfs/archive/9351f01507ae4fa7042dbaadc5e51b16a6dd6a53.jpg",
        "publishedAt": "2022-12-12",
        "checkedAt": "2026-11-08"
      },
      {
        "title": "「花生」超越标准的标准版/小米13使用报告",
        "url": "https://www.bilibili.com/video/BV1jA41197UU/",
        "platform": "哔哩哔哩",
        "author": "花生説",
        "cover": "https://i1.hdslb.com/bfs/archive/4a94bb1ecb5b3f02cc7893846b6e1c4140a19452.jpg",
        "publishedAt": "2022-12-12",
        "checkedAt": "2026-11-08"
      },
      {
        "title": "「小白」小米13测评：确实像苹果但确实够精致！",
        "url": "https://www.bilibili.com/video/BV1SP411K7DL/",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "cover": "https://i0.hdslb.com/bfs/archive/54f35aa1fc57bcecb10c339587c4a0538952279e.jpg",
        "publishedAt": "2022-12-12",
        "checkedAt": "2026-11-08"
      },
      {
        "title": "续航离谱！小米13、13Pro体验评测：有小米6内味了 | 大米评测",
        "url": "https://www.bilibili.com/video/BV1F84y1x7Mu/",
        "platform": "哔哩哔哩",
        "author": "大米评测",
        "cover": "https://i2.hdslb.com/bfs/archive/20a1618c853342dc31b95174e3c64002ae2e501d.jpg",
        "publishedAt": "2022-12-24",
        "checkedAt": "2026-11-08"
      }
    ],
    "price": "3999 元起（8+128GB）",
    "release_date": "2022-12-11",
    "notes": "小米小尺寸旗舰，徕卡专业光学镜头；公有PD/PPS约27W，私有67W；IP68防水"
  },
  {
    "id": "xiaomi-13-pro",
    "processor_id": "sd8g2",
    "category": "手机",
    "name": "小米13 Pro",
    "brand": "小米 Xiaomi",
    "tags": [
      "骁龙8 Gen 2",
      "120W",
      "50W无线",
      "徕卡",
      "1英寸",
      "IP68"
    ],
    "specs": {
      "处理器": "骁龙8 Gen 2（八核 + Adreno 740 GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8/12GB LPDDR5X + 128/256/512GB UFS 4.0",
      "屏幕": "6.73″ AMOLED，3200×1440，120Hz LTPO，1900nit峰值亮度，HDR10+，DC调光，三星E6",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 f/1.9（OIS，索尼IMX989 1英寸大底）+ 5000万超广角 f/2.2 + 5000万长焦 f/2.0（3.2×光学变焦），徕卡专业光学镜头",
      "前置摄像头": "3200万像素 f/2.0",
      "--- 充电规格 ---": "",
      "电池容量": "4820mAh（典型值）",
      "有线快充": "120W 小米澎湃有线秒充（20V/6A）",
      "无线快充": "50W 小米澎湃无线秒充",
      "反向充电": "支持10W无线反向充电",
      "PD协议": "PD 3.0，最高约27W（PPS 3.3-11V/3A）",
      "PPS协议": "PPS，最高约27W",
      "QC协议": "QC 4+",
      "UFCS": "不支持",
      "标配充电器": "120W氮化镓充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 6E，蓝牙5.3，NFC，红外遥控，USB 2.0",
      "尺寸": "162.9 × 74.6 × 8.38 mm（玻璃版）/ 8.7 mm（陶瓷版）",
      "重量": "210 g（玻璃版）/ 229 g（陶瓷版）",
      "防水防尘": "IP68",
      "配色": "黑色、白色、旷野绿、远山蓝",
      "出厂系统": "MIUI 14（可升级至Xiaomi HyperOS）"
    },
    "price": "4999 元起（8+128GB）",
    "release_date": "2022-12-11",
    "notes": "1英寸索尼IMX989大底主摄，徕卡专业光学镜头；公有PD/PPS约27W，私有120W；2K E6屏",
    "reviews": [
      {
        "title": "小米13性能分析：骁龙8Gen2能效不错！",
        "url": "https://www.bilibili.com/video/BV1RP4y1S77y/",
        "platform": "B站",
        "author": "极客湾Geekerwan",
        "publishedAt": "2022-12-12",
        "cover": "https://i1.hdslb.com/bfs/archive/050c8577887206dbba9fc13d0e4662e9d026d6eb.jpg",
        "checkedAt": "2026-11-06",
        "scope": "小米13 / 13 Pro 性能与能效实测"
      }
    ]
  },
  {
    "id": "xiaomi-13-ultra",
    "processor_id": "sd8g2",
    "category": "手机",
    "name": "小米13 Ultra",
    "brand": "小米 Xiaomi",
    "tags": [
      "骁龙8 Gen 2",
      "90W",
      "50W无线",
      "徕卡",
      "1英寸",
      "可变光圈",
      "IP68"
    ],
    "specs": {
      "处理器": "骁龙8 Gen 2（八核 + Adreno 740 GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X + 256/512GB/1TB UFS 4.0",
      "屏幕": "6.73″ AMOLED，3200×1440，120Hz LTPO，2600nit峰值亮度，HDR10+，DC调光，三星C7",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 f/1.9-f/4.0（OIS，索尼IMX989 1英寸大底，可变光圈）+ 5000万超广角 f/2.2 + 5000万长焦 f/2.0（3.2×光学变焦）+ 5000万超长焦 f/3.0（5×潜望光学变焦），徕卡Summilux光学系统",
      "前置摄像头": "3200万像素 f/2.0",
      "--- 充电规格 ---": "",
      "电池容量": "5000mAh（典型值）",
      "有线快充": "90W 小米澎湃有线秒充",
      "无线快充": "50W 小米澎湃无线秒充",
      "反向充电": "支持10W无线反向充电",
      "PD协议": "PD 3.0，最高约27W（PPS 3.3-11V/3A）",
      "PPS协议": "PPS，最高约27W",
      "QC协议": "QC 4+",
      "UFCS": "不支持",
      "标配充电器": "90W氮化镓充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 6E，蓝牙5.3，NFC，红外遥控，USB 3.2 Gen 1",
      "尺寸": "163.18 × 74.64 × 9.06 mm",
      "重量": "227 g",
      "防水防尘": "IP68",
      "配色": "黑色、白色、橄榄绿",
      "出厂系统": "MIUI 14（可升级至Xiaomi HyperOS）"
    },
    "price": "5999 元起（12+256GB）",
    "release_date": "2023-04-18",
    "notes": "小米影像旗舰，1英寸可变光圈主摄+四摄全焦段；徕卡Summilux光学系统；公有PD/PPS约27W，私有90W",
    "reviews": [
      {
        "title": "「小白」小米13 Ultra全面测评：这是直接发台“相机”么？",
        "url": "https://www.bilibili.com/video/BV1mM411L7HJ/",
        "cover": "https://i2.hdslb.com/bfs/archive/bb7c69f038fdc9ef6fb7747017c9ba58eb1782c0.jpg",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2023-04-19",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "「小泽」小米 13 Ultra 影像评测：来自小米和徕卡的礼物",
        "url": "https://www.bilibili.com/video/BV1oh4y1H7d8/",
        "cover": "https://i1.hdslb.com/bfs/archive/c3683a7093cf749ea4709e8234be6ac7dabef450.jpg",
        "platform": "哔哩哔哩",
        "author": "钟文泽",
        "publishedAt": "2023-04-19",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "「科技美学体验」小米13 Ultra详细体验 | 5999元起售！全新外观 小米联合徕卡联合共同打造影像旗舰",
        "url": "https://www.bilibili.com/video/BV1824y1c7EG/",
        "cover": "https://i1.hdslb.com/bfs/archive/f2ce0d519f5dc763416be6e78fecad840af8af7c.jpg",
        "platform": "哔哩哔哩",
        "author": "科技美学",
        "publishedAt": "2023-04-19",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "xiaomi-14-pro",
    "processor_id": "sd8g3",
    "category": "手机",
    "name": "小米14 Pro",
    "brand": "小米 Xiaomi",
    "tags": [
      "骁龙8 Gen 3",
      "120W",
      "50W无线",
      "徕卡",
      "可变光圈",
      "2K",
      "IP68"
    ],
    "specs": {
      "处理器": "骁龙8 Gen 3（八核 + Adreno 750 GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X + 256/1TB UFS 4.0",
      "屏幕": "6.73″ AMOLED，3200×1440，120Hz LTPO，3000nit峰值亮度，12bit色深，2160Hz PWM调光，龙晶玻璃",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 光影猎人900 ƒ/1.42-ƒ/4.0（1024级可变光圈，OIS）+ 5000万75mm浮动长焦 ƒ/2.0 + 5000万超广角 ƒ/2.2，徕卡光学",
      "前置摄像头": "3200万像素 f/2.0",
      "--- 充电规格 ---": "",
      "电池容量": "4880mAh（典型值）",
      "有线快充": "120W 小米澎湃有线秒充",
      "无线快充": "50W 小米澎湃无线秒充",
      "反向充电": "支持无线反向充电",
      "PD协议": "PD 3.0，最高约27W（PPS 3.3-11V/3A）",
      "PPS协议": "PPS，最高约27W",
      "QC协议": "QC 4+",
      "UFCS": "不支持",
      "标配充电器": "120W氮化镓充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙5.4，NFC，红外遥控，USB 3.2 Gen2（10Gbps）",
      "尺寸": "161.4 × 75.3 × 8.49 mm",
      "重量": "223 g（玻璃版）/ 230 g（钛金属特别版）",
      "防水防尘": "IP68",
      "配色": "黑色、白色、岩石青、雪山粉",
      "出厂系统": "Xiaomi HyperOS"
    },
    "price": "4999 元起（12+256GB）",
    "release_date": "2023-10-26",
    "notes": "徕卡超动态主摄，1024级可变光圈；2K龙晶玻璃；公有PD/PPS约27W，私有120W；钛金属特别版230g",
    "reviews": [
      {
        "title": "「花生」浅谈小米14 Pro：极致平庸，却恰恰是一台好手机",
        "url": "https://www.bilibili.com/video/BV1ka4y1S7EC/",
        "platform": "B站",
        "author": "花生説",
        "publishedAt": "2023-11-11",
        "cover": "https://i2.hdslb.com/bfs/archive/61ebab63b9049d1c7f30f85ab2045741da16f389.jpg",
        "checkedAt": "2026-11-06"
      },
      {
        "title": "「小白」关于小米 14/14 Pro 都在这了！",
        "url": "https://www.bilibili.com/video/BV1nu4y1Y7XZ/",
        "platform": "B站",
        "author": "小白测评",
        "publishedAt": "2023-10-27",
        "cover": "https://i0.hdslb.com/bfs/archive/7128b11926e000e11f86600da720f726ccaf7131.jpg",
        "checkedAt": "2026-11-06",
        "scope": "小米14 / 14 Pro 系列评测"
      }
    ]
  },
  {
    "id": "xiaomi-14-ultra",
    "processor_id": "sd8g3",
    "category": "手机",
    "name": "小米14 Ultra",
    "brand": "小米 Xiaomi",
    "tags": [
      "骁龙8 Gen 3",
      "90W",
      "80W无线",
      "徕卡",
      "1英寸",
      "可变光圈",
      "卫星通信",
      "IP68"
    ],
    "specs": {
      "处理器": "骁龙8 Gen 3（八核 + Adreno 750 GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X + 256/512GB/1TB UFS 4.0",
      "屏幕": "6.73″ AMOLED，3200×1440，120Hz LTPO，3000nit峰值亮度，DC调光",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 索尼LYT-900 1英寸 ƒ/1.63-ƒ/4.0（可变光圈，OIS）+ 5000万浮动长焦 索尼IMX858 ƒ/1.8 + 5000万超广角 索尼IMX858 ƒ/2.5 + 5000万人像 索尼IMX858 ƒ/1.8，徕卡光学Summilux镜头",
      "前置摄像头": "3200万像素 f/2.0",
      "--- 充电规格 ---": "",
      "电池容量": "5300mAh（典型值）",
      "有线快充": "90W 小米澎湃有线秒充",
      "无线快充": "80W 小米澎湃无线秒充",
      "反向充电": "支持无线反向充电",
      "PD协议": "PD 3.0，最高约27W",
      "PPS协议": "PPS，最高约27W",
      "QC协议": "QC 4+",
      "UFCS": "不支持",
      "标配充电器": "90W氮化镓充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙5.4，NFC，红外遥控，USB 3.2 Gen1，双向卫星通信",
      "尺寸": "161.4 × 75.3 × 9.2 mm",
      "重量": "224.4 g（玻璃版）/ 229.5 g（素皮版）",
      "防水防尘": "IP68",
      "配色": "黑色、白色、龙晶蓝、龙晶陶瓷",
      "出厂系统": "Xiaomi HyperOS"
    },
    "price": "6499 元起（12+256GB）",
    "release_date": "2024-02-22",
    "notes": "1英寸索尼LYT-900可变光圈主摄+徕卡Summilux光学四摄；80W无线快充；双向卫星通信；公有PD/PPS约27W，私有90W",
    "reviews": [
      {
        "title": "「小白」小米14 Ultra全面测评：手感进化 全能旗舰？",
        "url": "https://www.bilibili.com/video/BV1cW421K7Yd/",
        "cover": "https://i1.hdslb.com/bfs/archive/194acf4557fe97584486829af82c22f0e2f56a40.jpg",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2024-02-23",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "「科技美学」详细测试 小米14 Ultra | 6499元起售 AI大模型加持 全新一代影像旗舰 徕卡四摄六焦段",
        "url": "https://www.bilibili.com/video/BV11m411U7pu/",
        "cover": "https://i0.hdslb.com/bfs/archive/71ca1b728088a56ea5e17e10db712af282b35323.jpg",
        "platform": "哔哩哔哩",
        "author": "科技美学",
        "publishedAt": "2024-02-23",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "xiaomi-14",
    "processor_id": "sd8g3",
    "category": "手机",
    "name": "小米14",
    "brand": "小米 Xiaomi",
    "tags": [
      "骁龙8 Gen 3",
      "90W",
      "50W无线",
      "徕卡",
      "IP68"
    ],
    "specs": {
      "处理器": "骁龙8 Gen 3（八核 + Adreno 750 GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8/12/16GB LPDDR5X + 256/512GB/1TB UFS 4.0",
      "屏幕": "6.36″ OLED，2670×1200，120Hz LTPO，3000nit峰值亮度，12bit色深，DC调光",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 f/1.6（OIS）+ 5000万超广角 f/2.2 + 5000万长焦 f/2.0（75mm），徕卡Summilux",
      "前置摄像头": "3200万像素 f/2.0",
      "--- 充电规格 ---": "",
      "电池容量": "4610mAh（典型值）",
      "有线快充": "90W 小米澎湃有线秒充（MiPPS 20V/4.5A）",
      "无线快充": "50W 小米澎湃无线秒充",
      "反向充电": "支持无线反向充电",
      "PD协议": "PD 3.0，最高约27W（PPS 3.3-11V/3A）",
      "PPS协议": "PPS，最高约27W",
      "QC协议": "QC 3.0/4.0，最高约18W",
      "UFCS": "支持融合快充",
      "标配充电器": "MDY-14-EC 90W氮化镓充电器（1A2C）",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙5.4，NFC，红外遥控，USB 3.2 Gen 1",
      "尺寸": "152.8 × 71.5 × 8.2 mm（玻璃版）",
      "重量": "193 g（玻璃版）/ 188 g（科技纳米皮版）",
      "防水防尘": "IP68",
      "配色": "黑色、白色、岩石青、粉色、雪山粉",
      "出厂系统": "Xiaomi HyperOS"
    },
    "price": "3999 元起（8+256GB）",
    "release_date": "2023-10-26",
    "notes": "6.36″小屏旗舰，徕卡光学Summilux镜头；公有PD/PPS约27W，私有MiPPS 90W；标配90W氮化镓充电器",
    "reviews": [
      {
        "title": "「花生」浅谈小米14+澎湃OS：万众期待，可否乘胜追击？",
        "url": "https://www.bilibili.com/video/BV1Gw411q7PQ/",
        "platform": "B站",
        "author": "花生説",
        "publishedAt": "2023-10-27",
        "cover": "https://i0.hdslb.com/bfs/archive/cc10b4c5f17ef109ac148c47946a501b72c022fc.jpg",
        "checkedAt": "2026-11-06"
      },
      {
        "title": "「小白」关于小米 14/14 Pro 都在这了！",
        "url": "https://www.bilibili.com/video/BV1nu4y1Y7XZ/",
        "platform": "B站",
        "author": "小白测评",
        "publishedAt": "2023-10-27",
        "cover": "https://i0.hdslb.com/bfs/archive/7128b11926e000e11f86600da720f726ccaf7131.jpg",
        "checkedAt": "2026-11-06",
        "scope": "小米14 / 14 Pro 系列评测"
      }
    ]
  },
  {
    "id": "xiaomi-15",
    "processor_id": "sd8elite",
    "category": "手机",
    "name": "小米15",
    "brand": "小米 Xiaomi",
    "tags": [
      "骁龙8至尊版",
      "90W",
      "50W无线",
      "徕卡",
      "IP68"
    ],
    "specs": {
      "处理器": "骁龙8至尊版（2+6全大核，Adreno 830 GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X + 256/512GB/1TB UFS 4.0",
      "屏幕": "6.36″ AMOLED，2670×1200，120Hz LTPO，3200nit峰值亮度，DC调光",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 光影猎人900 ƒ/1.62（OIS）+ 5000万浮动长焦 ƒ/2.0（60mm，OIS，10cm~∞）+ 5000万超广角 ƒ/2.2（115°），徕卡光学",
      "前置摄像头": "3200万像素 f/2.0",
      "--- 充电规格 ---": "",
      "电池容量": "5400mAh（小米金沙江电池）",
      "有线快充": "90W 小米澎湃有线秒充",
      "无线快充": "50W 小米澎湃无线秒充",
      "反向充电": "支持10W无线反向充电",
      "PD协议": "PD 3.0（PPS）",
      "PPS协议": "PPS，最高约27W",
      "QC协议": "QC 4+",
      "UFCS": "支持融合快充",
      "标配充电器": "90W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙5.4，NFC，红外遥控",
      "尺寸": "152.3 × 71.2 × 8.08 mm",
      "重量": "191 g",
      "防水防尘": "IP68",
      "配色": "黑色、白色、浅草绿、丁香紫",
      "出厂系统": "Xiaomi HyperOS 2"
    },
    "price": "4499元起（12+256GB）",
    "release_date": "2024-10-29",
    "notes": "小尺寸旗舰，光影猎人900主摄+徕卡光学；5400mAh金沙江电池；骁龙8至尊版",
    "reviews": [
      {
        "title": "「小白」关于小米 15/15 Pro 都在这了！",
        "url": "https://www.bilibili.com/video/BV139SbYPE6u/",
        "cover": "https://i1.hdslb.com/bfs/archive/307ca2b6f3f12e8111cecff35d3c207acf5920bc.jpg",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2024-10-30",
        "checkedAt": "2026-11-07",
        "scope": "小米 15 与 15 Pro 双机测评"
      },
      {
        "title": "小米15系列上手体验：能效给力，系统大优化！",
        "url": "https://www.bilibili.com/video/BV1WWyDYvEr8/",
        "cover": "https://i0.hdslb.com/bfs/archive/e3d5ad2b19e6b961f61294a290384950d69ec8ec.jpg",
        "platform": "哔哩哔哩",
        "author": "极客湾Geekerwan",
        "publishedAt": "2024-10-25",
        "checkedAt": "2026-11-07",
        "scope": "小米15 系列上手体验，覆盖 15/15 Pro"
      }
    ]
  },
  {
    "id": "xiaomi-15-pro",
    "processor_id": "sd8elite",
    "category": "手机",
    "name": "小米15 Pro",
    "brand": "小米 Xiaomi",
    "tags": [
      "骁龙8至尊版",
      "90W",
      "50W无线",
      "徕卡",
      "潜望长焦",
      "2K",
      "IP68"
    ],
    "specs": {
      "处理器": "骁龙8至尊版（2+6全大核，Adreno 830 GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X + 256/512GB/1TB UFS 4.0",
      "屏幕": "6.73″ OLED，3200×1440，120Hz LTPO，3200nit峰值亮度，华星光电M9发光材料",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 光影猎人900 ƒ/1.44（OIS）+ 5000万潜望长焦 索尼IMX858 ƒ/2.5（120mm，5×光学变焦，OIS，30cm微距）+ 5000万超广角 ƒ/2.2（115°），徕卡光学",
      "前置摄像头": "3200万像素 f/2.2",
      "--- 充电规格 ---": "",
      "电池容量": "6100mAh（小米金沙江电池）",
      "有线快充": "90W 小米澎湃有线秒充",
      "无线快充": "50W 小米澎湃无线秒充",
      "反向充电": "支持",
      "PD协议": "PD 3.0（PPS）",
      "PPS协议": "PPS，最高约27W",
      "QC协议": "QC 4+",
      "UFCS": "支持融合快充",
      "标配充电器": "90W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双通，Wi-Fi 7，蓝牙5.4，NFC，红外遥控",
      "尺寸": "161.3 × 75.3 × 8.35 mm",
      "重量": "213 g",
      "防水防尘": "IP68",
      "配色": "岩石灰、白色、云杉绿",
      "出厂系统": "Xiaomi HyperOS 2"
    },
    "price": "5299元起（12+256GB）",
    "release_date": "2024-10-29",
    "notes": "2K大屏旗舰，潜望长焦+徕卡光学；6100mAh金沙江电池；骁龙8至尊版",
    "reviews": [
      {
        "title": "「科技美学」四大旗舰2025（上篇） iPhone16 Pro Max | 华为Mate70 Pro+ | 小米15 Pro | vivo X200 Pro",
        "url": "https://www.bilibili.com/video/BV1L7rQYmE2i/",
        "platform": "B站",
        "author": "科技美学",
        "publishedAt": "2025-01-07",
        "cover": "https://i2.hdslb.com/bfs/archive/b58fe70b7a02916af547d2a83042d34f20e298f9.jpg",
        "checkedAt": "2026-11-06",
        "scope": "四旗舰横评（上篇），含小米15 Pro、iPhone 16 Pro Max"
      }
    ]
  },
  {
    "id": "xiaomi-15-ultra",
    "processor_id": "sd8elite",
    "category": "手机",
    "name": "小米15 Ultra",
    "brand": "小米 Xiaomi",
    "tags": [
      "骁龙8至尊版",
      "90W",
      "80W无线",
      "徕卡",
      "1英寸",
      "2亿长焦",
      "四摄",
      "天通卫星",
      "IP68"
    ],
    "specs": {
      "处理器": "骁龙8至尊版（2+6全大核，Adreno 830 GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X + 256/512GB/1TB UFS 4.1",
      "屏幕": "6.73″ AMOLED，3200×1440，120Hz LTPO，3200nit峰值亮度，DC调光",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 索尼LYT-900 1英寸 ƒ/1.63（23mm，OIS）+ 2亿超级长焦 三星HP9 ƒ/2.6（100mm，OIS）+ 5000万浮动长焦 索尼IMX858 ƒ/1.8（70mm，OIS，10cm微距）+ 5000万超广角 ƒ/2.2（14mm，115°），徕卡超纯光学系统",
      "前置摄像头": "3200万像素 f/2.0",
      "--- 充电规格 ---": "",
      "电池容量": "6000mAh（小米金沙江电池）",
      "有线快充": "90W 小米澎湃有线秒充",
      "无线快充": "80W 小米澎湃无线秒充",
      "反向充电": "支持18W有线反充",
      "PD协议": "PD 3.0",
      "PPS协议": "PPS，支持 3.3-20V/5A",
      "QC协议": "QC3+、QC3.0、QC2.0",
      "UFCS": "支持融合快充",
      "标配充电器": "90W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙6.0，NFC，红外遥控，天通卫星通信",
      "尺寸": "161.3 × 75.3 × 9.35 mm",
      "重量": "226 g",
      "防水防尘": "IP68",
      "配色": "黑色、白色、经典黑银、松柏绿",
      "出厂系统": "Xiaomi HyperOS 2"
    },
    "price": "6499元起（12+256GB）",
    "release_date": "2025-02-27",
    "notes": "1英寸主摄+2亿超级长焦+四摄徕卡超纯光学；80W无线充电；天通卫星通信；骁龙8至尊版",
    "reviews": [
      {
        "title": "最后一次6499元？小米15 Ultra值得吗？",
        "url": "https://www.bilibili.com/video/BV1979NY5EXA/",
        "cover": "https://i2.hdslb.com/bfs/archive/7a4e219d8e89a56e88e13e8bbc8ddb84bdadfc34.jpg",
        "platform": "哔哩哔哩",
        "author": "影视飓风",
        "publishedAt": "2025-02-28",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "「小白」小米15Ultra全面测评：除了2亿长焦 还有什么？",
        "url": "https://www.bilibili.com/video/BV1Sb9TYyER7/",
        "cover": "https://i0.hdslb.com/bfs/archive/4960f5cd34b0cf0a6dec9e57b299e82abb8afd09.jpg",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2025-02-28",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "xiaomi-17-ultra",
    "processor_id": "sd8elite5",
    "category": "手机",
    "name": "小米17 Ultra",
    "brand": "小米 Xiaomi",
    "tags": [
      "第五代骁龙8至尊版",
      "90W",
      "50W无线",
      "徕卡",
      "1英寸",
      "2亿光变长焦",
      "三摄",
      "IP68",
      "2025"
    ],
    "specs": {
      "处理器": "第五代骁龙8至尊版（2+6全大核，最高4.6GHz，台积电3nm N3E）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X + 256/512GB/1TB UFS 4.1",
      "屏幕": "6.9″ AMOLED直屏，2608×1200，1-120Hz刷新率，3500nit峰值亮度，全程DC调光+2160Hz PWM，小米龙晶玻璃3.0",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 光影猎人1050L 1英寸 ƒ/1.67（23mm，OIS，LOFIC超维感光）+ 2亿光学变焦长焦 三星HPE 1/1.4″ ƒ/2.39-ƒ/2.96（75-100mm连续光变，OIS，徕卡APO）+ 5000万超广角 三星JN5 ƒ/2.2（14mm，115°，5cm微距），徕卡Summilux光学",
      "前置摄像头": "5000万像素 f/2.2（OV50B，自动对焦）",
      "--- 充电规格 ---": "",
      "电池容量": "6800mAh（小米金沙江电池）",
      "有线快充": "90W 小米澎湃有线秒充",
      "无线快充": "50W 小米澎湃无线秒充",
      "反向充电": "22.5W有线反充 + 20W无线反充",
      "PD协议": "PD 3.0",
      "UFCS": "支持融合快充",
      "标配充电器": "90W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待（支持eSIM），Wi-Fi 7，蓝牙6.0，NFC，红外遥控，UWB超宽带，小米星辰通信系统",
      "尺寸": "162.9 × 77.6 × 8.29 mm",
      "重量": "218.4 g（黑/白）/ 219 g（星空绿）",
      "防水防尘": "IP66/IP68/IP69",
      "配色": "黑色、白色、冷烟紫、星空绿",
      "出厂系统": "Xiaomi HyperOS 3",
      "PPS协议": "90W PPS",
      "QC协议": "QC 3.0+"
    },
    "price": "6999元起（12+256GB）",
    "release_date": "2025-12-25",
    "notes": "首款2亿像素75-100mm连续光学变焦长焦；1英寸光影猎人1050L主摄+LOFIC；首款Ultra 2D直屏；6800mAh金沙江电池；徕卡版7999元起独享红标+大师变焦环",
    "reviews": [
      {
        "title": "「小白」小米17 Ultra全面测评：连续光变 游戏续航表现如何？",
        "url": "https://www.bilibili.com/video/BV1u2BSBUEMb/",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2025-12-25",
        "cover": "http://i0.hdslb.com/bfs/archive/d5eaa969f0f02dca42f2cbf717fb2d896c53a133.jpg"
      },
      {
        "title": "小米 17 Ultra 徕卡版评测：自带两款殿堂级徕卡相机",
        "url": "https://www.bilibili.com/video/BV1cuBRBJEia/",
        "cover": "https://i2.hdslb.com/bfs/archive/c65757c07e00b5d59441513914fa4aea129c1fe0.jpg",
        "platform": "哔哩哔哩",
        "author": "钟文泽",
        "publishedAt": "2025-12-26",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "redmi-turbo-4",
    "processor_id": "dimensity-8400-ultra",
    "category": "手机",
    "name": "REDMI Turbo 4",
    "brand": "小米 Xiaomi",
    "tags": [
      "天玑8400-Ultra",
      "90W",
      "6550mAh",
      "IP68"
    ],
    "specs": {
      "处理器": "天玑8400-Ultra（八核A725全大核 + Mali-G720 GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X + 256/512GB UFS 4.0",
      "屏幕": "6.67″ OLED，2712×1220，120Hz，3200nit峰值亮度，12bit色深，1920Hz PWM调光",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 f/1.5（OIS，索尼LYT-600）+ 800万超广角",
      "前置摄像头": "2000万像素",
      "--- 充电规格 ---": "",
      "电池容量": "6550mAh（小米金沙江电池）",
      "有线快充": "90W 小米澎湃快充",
      "无线快充": "不支持",
      "反向充电": "不支持",
      "PD协议": "PD 3.0，最高约27W",
      "PPS协议": "PPS，最高约27W",
      "QC协议": "QC 3.0+",
      "UFCS": "支持融合快充",
      "标配充电器": "90W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 6，蓝牙6.0，NFC，红外遥控，USB 2.0",
      "尺寸": "160.95 × 75.24 × 8.06 mm",
      "重量": "203.5 g",
      "防水防尘": "IP68 / IP69",
      "配色": "祥云白、浅海青、暗影黑",
      "出厂系统": "Xiaomi HyperOS 2"
    },
    "reviews": [
      {
        "title": "【大家测】REDMI Turbo 4开箱体验 低温续航有保障 搭载天玑8400-Ultra处理器",
        "platform": "哔哩哔哩",
        "author": "大家测",
        "cover": "https://i1.hdslb.com/bfs/archive/b25720683c0f785e0f1a293794ddc0bf8b96756d.jpg",
        "publishedAt": "2025-01-06",
        "url": "https://www.bilibili.com/video/BV1werVYpERF/"
      },
      {
        "title": "「英短」Turbo4量产机测评：首发新中端适合什么人？",
        "platform": "哔哩哔哩",
        "author": "咕科技",
        "cover": "https://i2.hdslb.com/bfs/archive/a345926c82a538494bfa86cb54550d31876340e7.jpg",
        "publishedAt": "2025-01-04",
        "url": "https://www.bilibili.com/video/BV19Vr4YVEd6/"
      },
      {
        "title": "「小白」红米Turbo 4测评：天玑8400落地表现如何？",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "cover": "https://i2.hdslb.com/bfs/archive/e59ed77b671b319aa530f7766d0a09d4fca91c23.jpg",
        "publishedAt": "2025-01-02",
        "url": "https://www.bilibili.com/video/BV1fz6qYGEn1/"
      }
    ],
    "price": "1599 元起（12+256GB）",
    "release_date": "2025-01-02",
    "notes": "天玑8400-Ultra全大核架构，6550mAh超大电池+90W快充；公有PD/PPS约27W，私有90W"
  },
  {
    "id": "iphone-14-pro",
    "processor_id": "a16-bionic",
    "category": "手机",
    "name": "iPhone 14 Pro",
    "brand": "苹果 Apple",
    "tags": [
      "A16仿生",
      "20W",
      "15W MagSafe",
      "灵动岛",
      "IP68"
    ],
    "specs": {
      "处理器": "A16仿生（6核CPU + 5核GPU + 16核NPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "6GB + 128/256/512GB/1TB NVMe",
      "屏幕": "6.12″ OLED，2556×1179，120Hz ProMotion，2000nit户外峰值亮度，P3广色域，灵动岛",
      "--- 相机 ---": "",
      "后置摄像头": "4800万主摄 f/1.78（OIS）+ 1200万超广角 f/2.2 + 1200万长焦 f/2.8（3倍光学变焦）",
      "前置摄像头": "1200万像素 f/1.9（自动对焦）",
      "--- 充电规格 ---": "",
      "电池容量": "约3200mAh（官方未公布）",
      "有线快充": "20W USB-C PD快充（9V/2.22A，Lightning接口）",
      "无线快充": "15W MagSafe磁吸无线快充 / 7.5W Qi无线充电",
      "反向充电": "支持7.5W Qi无线反向充电",
      "PD协议": "PD 2.0，最高约27W（9V/3A，需30W+ PD充电器）",
      "PPS协议": "不支持",
      "QC协议": "不支持",
      "UFCS": "不支持",
      "标配充电器": "无（仅附赠1m USB-C转Lightning线）",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 6，蓝牙5.3，NFC，卫星SOS，Lightning接口",
      "尺寸": "147.5 × 71.5 × 7.85 mm",
      "重量": "206 g",
      "防水防尘": "IP68",
      "配色": "深空黑、银色、金色、暗紫色",
      "出厂系统": "iOS 16（可升级至iOS 26）"
    },
    "price": "7999 元起（128GB）",
    "release_date": "2022-09-08",
    "notes": "A16仿生芯片，灵动岛设计；仅支持PD协议最高27W，15W MagSafe无线；无标配充电器；支持车祸检测",
    "reviews": [
      {
        "title": "「小泽」iPhone 14 Pro系列评测：灵动岛居然不是终极大招？",
        "url": "https://www.bilibili.com/video/BV1Ae411g7VM/",
        "cover": "https://i0.hdslb.com/bfs/archive/411b1ac1c68b19637d38fbcc748132b7a62119d0.jpg",
        "platform": "哔哩哔哩",
        "author": "钟文泽",
        "publishedAt": "2022-09-14",
        "checkedAt": "2026-11-07",
        "scope": "iPhone 14 Pro 系列评测，覆盖 Pro 与 Pro Max"
      },
      {
        "title": "大胆创新or摆烂升级？iPhone 14 Pro上手评测",
        "url": "https://www.bilibili.com/video/BV1p14y1v757/",
        "cover": "https://i0.hdslb.com/bfs/archive/e92319bf26bfb355e65c181b7c37fd8ce8708494.jpg",
        "platform": "哔哩哔哩",
        "author": "影视飓风",
        "publishedAt": "2022-09-14",
        "checkedAt": "2026-11-07",
        "scope": "iPhone 14 Pro 与 Pro Max 上手评测"
      }
    ]
  },
  {
    "id": "xiaomi-10",
    "processor_id": "sd865",
    "category": "手机",
    "name": "小米10",
    "brand": "小米 Xiaomi",
    "tags": [
      "骁龙865",
      "30W",
      "30W无线",
      "1亿像素",
      "90Hz"
    ],
    "specs": {
      "处理器": "骁龙865（八核 + Adreno 650 GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8/12GB LPDDR5 + 128/256GB UFS 3.0",
      "屏幕": "6.67″ AMOLED，2340×1080，90Hz，1120nit峰值亮度，HDR10+",
      "--- 相机 ---": "",
      "后置摄像头": "1亿像素主摄 f/1.69（OIS）+ 1300万超广角 f/2.4 + 200万景深 + 200万微距",
      "前置摄像头": "2000万像素",
      "--- 充电规格 ---": "",
      "电池容量": "4780mAh（典型值）",
      "有线快充": "30W 小米Charge Turbo",
      "无线快充": "30W 小米无线快充",
      "反向充电": "支持10W无线反向充电",
      "PD协议": "PD 3.0，最高约27W",
      "PPS协议": "PPS，最高约27W",
      "QC协议": "QC 4+",
      "UFCS": "不支持",
      "标配充电器": "MDY-11-EX 30W充电器",
      "--- 其他 ---": "",
      "网络与连接": "5G双模，Wi-Fi 6，蓝牙5.1，NFC，红外遥控，USB 3.1 Gen 1",
      "尺寸": "162.6 × 74.8 × 8.96 mm",
      "重量": "208 g",
      "防水防尘": "未标注",
      "配色": "钛银黑、蜜桃金、冰海蓝、国风雅灰",
      "出厂系统": "MIUI 11（可升级至MIUI 14）"
    },
    "price": "3999 元起（8+128GB）",
    "release_date": "2020-02-13",
    "notes": "小米十周年旗舰，1亿像素主摄+30W无线快充；公有PD/PPS约27W，私有Charge Turbo 30W",
    "reviews": [
      {
        "title": "「科技美学直播」小米10、小米10Pro 有何区别？零售版开箱对比体验",
        "url": "https://www.bilibili.com/video/BV1d7411w7KQ/",
        "cover": "https://i1.hdslb.com/bfs/archive/b1ddb4582e53865cb3136851486b2b55dfff70fc.jpg",
        "platform": "哔哩哔哩",
        "author": "科技美学",
        "publishedAt": "2020-02-21",
        "checkedAt": "2026-11-16",
        "scope": "小米10 与小米10 Pro 零售版开箱对比"
      }
    ]
  },
  {
    "id": "xiaomi-10-pro",
    "processor_id": "sd865",
    "category": "手机",
    "name": "小米10 Pro",
    "brand": "小米 Xiaomi",
    "tags": [
      "骁龙865",
      "50W",
      "30W无线",
      "1亿像素",
      "90Hz"
    ],
    "specs": {
      "处理器": "骁龙865（八核 + Adreno 650 GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8/12GB LPDDR5 + 256/512GB UFS 3.0",
      "屏幕": "6.67″ AMOLED，2340×1080，90Hz，1120nit峰值亮度，HDR10+，DCI-P3",
      "--- 相机 ---": "",
      "后置摄像头": "1亿像素主摄 f/1.69（OIS，8P镜头）+ 2000万超广角 f/2.2 + 1200万2×长焦 f/2.0 + 800万3.7×长焦 f/2.0（OIS）",
      "前置摄像头": "2000万像素",
      "--- 充电规格 ---": "",
      "电池容量": "4500mAh（典型值）",
      "有线快充": "50W 小米Charge Turbo",
      "无线快充": "30W 小米无线快充",
      "反向充电": "支持10W无线反向充电",
      "PD协议": "PD 3.0，最高约50W（PPS 11V/4.55A）",
      "PPS协议": "PPS，最高约50W",
      "QC协议": "QC 4+",
      "UFCS": "不支持",
      "标配充电器": "MDY-11-EB 65W充电器",
      "--- 其他 ---": "",
      "网络与连接": "5G双模，Wi-Fi 6，蓝牙5.1，NFC，红外遥控，USB 3.1 Gen 1",
      "尺寸": "162.6 × 74.8 × 8.96 mm",
      "重量": "208 g",
      "防水防尘": "未标注",
      "配色": "星空蓝、珍珠白",
      "出厂系统": "MIUI 11（可升级至MIUI 14）"
    },
    "price": "4999 元起（8+256GB）",
    "release_date": "2020-02-13",
    "notes": "小米10高配版，1亿像素四摄+50W有线+30W无线；公有PD/PPS约50W，私有Charge Turbo 50W",
    "reviews": [
      {
        "title": "「科技美学直播」小米10 Pro（5G）开箱上手体验 骁龙865 一亿像素四摄 | 全系双曲面屏、LPDDR5 |3999元起售",
        "url": "https://www.bilibili.com/video/BV1v741137cs/",
        "cover": "https://i2.hdslb.com/bfs/archive/9945197a68c5ef8f2f367e21ed74977563583cbb.jpg",
        "platform": "哔哩哔哩",
        "author": "科技美学",
        "publishedAt": "2020-02-13",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "【小泽】小米10 Pro体验：一亿像素十倍变焦",
        "url": "https://www.bilibili.com/video/BV1U7411V7CF/",
        "cover": "https://i1.hdslb.com/bfs/archive/8855923a8885803f7dbcebb026a2728864db5d8b.jpg",
        "platform": "哔哩哔哩",
        "author": "钟文泽",
        "publishedAt": "2020-02-13",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "「小白测评」关于小米10Pro的一切 一台很“稳”的机",
        "url": "https://www.bilibili.com/video/BV127411G7pz/",
        "cover": "https://i2.hdslb.com/bfs/archive/55141cc10ecd475f0e08516388d98e30b6734e1d.jpg",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2020-02-13",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "「科技美学直播」小米10、小米10Pro 有何区别？零售版开箱对比体验",
        "url": "https://www.bilibili.com/video/BV1d7411w7KQ/",
        "cover": "https://i1.hdslb.com/bfs/archive/b1ddb4582e53865cb3136851486b2b55dfff70fc.jpg",
        "platform": "哔哩哔哩",
        "author": "科技美学",
        "publishedAt": "2020-02-21",
        "checkedAt": "2026-11-16",
        "scope": "小米10 与小米10 Pro 零售版开箱对比"
      }
    ]
  },
  {
    "id": "xiaomi-10-ultra",
    "processor_id": "sd865",
    "category": "手机",
    "name": "小米10 至尊纪念版",
    "brand": "小米 Xiaomi",
    "tags": [
      "骁龙865",
      "120W",
      "50W无线",
      "120倍变焦",
      "120Hz"
    ],
    "specs": {
      "处理器": "骁龙865（八核 + Adreno 650 GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8/12/16GB LPDDR5 + 128/256/512GB UFS 3.1",
      "屏幕": "6.67″ AMOLED，2340×1080，120Hz，1120nit峰值亮度，10bit色深，HDR10+",
      "--- 相机 ---": "",
      "后置摄像头": "4800万主摄 f/1.85（OIS）+ 4800万超长焦（5×光学变焦，OIS）+ 1200万人像（2×光学变焦）+ 2000万超广角（128°）",
      "前置摄像头": "2000万像素（EIS电子防抖）",
      "--- 充电规格 ---": "",
      "电池容量": "4500mAh（典型值）",
      "有线快充": "120W 小米秒充（20V/6A）",
      "无线快充": "50W 小米无线秒充",
      "反向充电": "支持10W无线反向充电",
      "PD协议": "PD 3.0，最高约27W",
      "PPS协议": "PPS，最高约27W",
      "QC协议": "QC 5",
      "UFCS": "不支持",
      "标配充电器": "MDY-12-ED 120W氮化镓充电器",
      "--- 其他 ---": "",
      "网络与连接": "5G双模，Wi-Fi 6，蓝牙5.1，NFC，红外遥控，USB Type-C",
      "尺寸": "162.38 × 75.04 × 9.45 mm",
      "重量": "221.8 g",
      "防水防尘": "未标注",
      "配色": "透明版、陶瓷黑、亮银版",
      "出厂系统": "MIUI 12（可升级至MIUI 14）"
    },
    "price": "5299 元起（8+128GB）",
    "release_date": "2020-08-11",
    "notes": "小米十周年至尊版，首款120W有线+50W无线；120倍变焦；公有PD/PPS约27W，私有120W",
    "reviews": [
      {
        "title": "【小泽】小米10至尊纪念版评测：120倍变焦对决华为超大杯100倍",
        "url": "https://www.bilibili.com/video/BV1DK4y1v7q1/",
        "cover": "https://i2.hdslb.com/bfs/archive/7bcbc7928081826d9cffcce720623a15bcde0103.jpg",
        "platform": "哔哩哔哩",
        "author": "钟文泽",
        "publishedAt": "2020-08-12",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "「小白测评」小米10至尊纪念版深度测评 十年饮冰 难凉热血！",
        "url": "https://www.bilibili.com/video/BV12T4y1L7mH/",
        "cover": "https://i1.hdslb.com/bfs/archive/28705b4a016ee4152f84164cc663b25b192c53cf.jpg",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2020-08-28",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "「科技美学直播」小米10至尊纪念版开箱上手体验 | 120倍变焦 120W快充 120Hz刷新率等 诚意满满 5299元起售",
        "url": "https://www.bilibili.com/video/BV1y54y1i7PQ/",
        "cover": "https://i2.hdslb.com/bfs/archive/23f329813b9bfac5221ea7e1b12e24b61b1de30a.jpg",
        "platform": "哔哩哔哩",
        "author": "科技美学",
        "publishedAt": "2020-08-12",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "【影视飓风】米10超大杯8K VS 5K电影机，参数代表一切吗？",
        "url": "https://www.bilibili.com/video/BV1YD4y127Gw/",
        "cover": "https://i2.hdslb.com/bfs/archive/188197402244cb85f31317208b57bf6ad710dfc9.jpg",
        "platform": "哔哩哔哩",
        "author": "影视飓风",
        "publishedAt": "2020-08-24",
        "checkedAt": "2026-11-16",
        "scope": "小米10 至尊纪念版 8K 视频拍摄对比 RED 5K 电影机"
      }
    ]
  },
  {
    "id": "xiaomi-10s",
    "processor_id": "sd870",
    "category": "手机",
    "name": "小米10S",
    "brand": "小米 Xiaomi",
    "tags": [
      "骁龙870",
      "33W",
      "30W无线",
      "1亿像素",
      "90Hz",
      "哈曼卡顿"
    ],
    "specs": {
      "处理器": "骁龙870（八核 + Adreno 650 GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8/12GB LPDDR5 + 128/256GB UFS 3.0",
      "屏幕": "6.67″ AMOLED双曲面，2340×1080，90Hz，180Hz触控采样率",
      "--- 相机 ---": "",
      "后置摄像头": "1亿像素主摄 f/1.69（OIS）+ 1300万超广角 f/2.4（123°）+ 200万景深 + 200万微距",
      "前置摄像头": "2000万像素",
      "--- 充电规格 ---": "",
      "电池容量": "4780mAh（典型值）",
      "有线快充": "33W 小米Charge Turbo",
      "无线快充": "30W 小米无线快充",
      "反向充电": "支持10W无线反向充电",
      "PD协议": "PD 3.0，最高约27W",
      "PPS协议": "PPS，最高约27W",
      "QC协议": "QC 4+",
      "UFCS": "不支持",
      "标配充电器": "33W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双模，Wi-Fi 6，蓝牙5.1，NFC，红外遥控，USB 3.1 Gen 1",
      "尺寸": "162.6 × 74.8 × 8.96 mm",
      "重量": "208 g",
      "防水防尘": "未标注",
      "配色": "黑色、白色、蓝色",
      "出厂系统": "MIUI 12（可升级至MIUI 14）"
    },
    "price": "3299 元起（8+128GB）",
    "release_date": "2021-03-10",
    "notes": "哈曼卡顿对称式双扬声器立体声；骁龙870加持；公有PD/PPS约27W，私有33W",
    "reviews": [
      {
        "title": "「小白」小米10S体验：换上Ultra皮肤的最强音乐手机",
        "url": "https://www.bilibili.com/video/BV17i4y1K7Gq/",
        "cover": "https://i1.hdslb.com/bfs/archive/21816ea652a230e64593c0bfb9f35a62e2bb7e27.jpg",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2021-03-10",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "「科技美学直播」彻底拔掉小米6钉子户？小米10S开箱体验 | 3299元起售 | 骁龙 870 旗舰处理器 升级后的双扬声器",
        "url": "https://www.bilibili.com/video/BV1nK4y1U7gD/",
        "cover": "https://i1.hdslb.com/bfs/archive/d6c1c2e595aa3f8cb04642b705c0ef553fdbd48e.jpg",
        "platform": "哔哩哔哩",
        "author": "科技美学",
        "publishedAt": "2021-03-10",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "xiaomi-10-youth",
    "processor_id": "sd765g",
    "category": "手机",
    "name": "小米10青春版",
    "brand": "小米 Xiaomi",
    "tags": [
      "骁龙765G",
      "20W",
      "5倍潜望长焦",
      "60Hz"
    ],
    "specs": {
      "处理器": "骁龙765G（八核 + Adreno 620 GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "6/8GB LPDDR4X + 64/128/256GB UFS 2.1",
      "屏幕": "6.57″ AMOLED，2400×1080，60Hz，800nit峰值亮度，HDR10+",
      "--- 相机 ---": "",
      "后置摄像头": "4800万主摄 f/1.79 + 800万潜望长焦 f/3.4（5×光学变焦，OIS）+ 800万超广角 f/2.2（120°）+ 200万微距",
      "前置摄像头": "1600万像素",
      "--- 充电规格 ---": "",
      "电池容量": "4160mAh（典型值）",
      "有线快充": "20W QC快充",
      "无线快充": "不支持",
      "反向充电": "不支持",
      "PD协议": "PD 3.0，最高约18W",
      "PPS协议": "不支持",
      "QC协议": "QC 3.0/4+",
      "UFCS": "不支持",
      "标配充电器": "22.5W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双模，Wi-Fi 5，蓝牙5.1，NFC，红外遥控，3.5mm耳机孔",
      "尺寸": "164.02 × 74.77 × 7.88 mm",
      "重量": "192 g",
      "防水防尘": "未标注",
      "配色": "黑巧风暴、蓝莓薄荷、桃子西柚、四季春奶绿、白桃乌龙",
      "出厂系统": "MIUI 11（可升级至MIUI 14）"
    },
    "price": "2099 元起（6+64GB）",
    "release_date": "2020-04-27",
    "notes": "潜望式5倍光学变焦，50倍数码变焦；仅7.88mm厚；保留3.5mm耳机孔；20W有线快充（标配22.5W充电器），无无线充电",
    "reviews": [
      {
        "title": "「科技美学直播」小米10青春版开箱上手体验 | 骁龙765G | 50倍潜望镜头 售价2099元起",
        "url": "https://www.bilibili.com/video/BV16i4y1t74z/",
        "cover": "https://i2.hdslb.com/bfs/archive/b1c15803be1a8085d5816556d891f01130cfec06.jpg",
        "platform": "哔哩哔哩",
        "author": "科技美学",
        "publishedAt": "2020-04-27",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "「小白测评」小米10青春版体验测评 你的青春回来了么？",
        "url": "https://www.bilibili.com/video/BV1Vz411z7BJ/",
        "cover": "https://i0.hdslb.com/bfs/archive/4ad282ca83941a519d586ee54e1be14818215cd3.jpg",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2020-04-27",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "iphone-14",
    "processor_id": "a15-bionic",
    "category": "手机",
    "name": "iPhone 14",
    "brand": "苹果 Apple",
    "tags": [
      "A15仿生",
      "20W",
      "15W MagSafe",
      "6.06寸",
      "IP68"
    ],
    "specs": {
      "处理器": "A15仿生（6核CPU + 5核GPU + 16核NPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "6GB + 128/256/512GB NVMe",
      "屏幕": "6.06″ OLED，2532×1170，60Hz，1200nit HDR峰值，P3广色域，刘海屏",
      "--- 相机 ---": "",
      "后置摄像头": "1200万主摄 f/1.5（OIS）+ 1200万超广角 f/2.4（120°）",
      "前置摄像头": "1200万像素 f/1.9（自动对焦）",
      "--- 充电规格 ---": "",
      "电池容量": "约3279mAh（官方未公布）",
      "有线快充": "20W USB-C PD快充（9V/2.22A，Lightning接口）",
      "无线快充": "15W MagSafe磁吸无线快充 / 7.5W Qi无线充电",
      "反向充电": "支持7.5W Qi无线反向充电",
      "PD协议": "PD 2.0，最高约27W（9V/3A，需30W+ PD充电器）",
      "PPS协议": "不支持",
      "QC协议": "不支持",
      "UFCS": "不支持",
      "标配充电器": "无（仅附赠1m USB-C转Lightning线）",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 6，蓝牙5.3，NFC，卫星SOS，Lightning接口",
      "尺寸": "146.7 × 71.5 × 7.80 mm",
      "重量": "172 g",
      "防水防尘": "IP68",
      "配色": "午夜色、星光色、蓝色、紫色、红色、黄色",
      "出厂系统": "iOS 16（可升级至iOS 26）"
    },
    "price": "5999 元起（128GB）",
    "release_date": "2022-09-08",
    "notes": "A15仿生（5核GPU）；20W有线+15W MagSafe；60Hz刘海屏；支持车祸检测",
    "reviews": [
      {
        "title": "「小泽」iPhone 14 评测：就差一个电商大促",
        "url": "https://www.bilibili.com/video/BV14e4y187YN/",
        "cover": "https://i0.hdslb.com/bfs/archive/ea78aa94d30fa7f91d4ddef12fc88af5d28afd49.jpg",
        "platform": "哔哩哔哩",
        "author": "钟文泽",
        "publishedAt": "2022-09-14",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "浅谈iPhone14系列：这就是当年的iPhone7/诚意不足可以不买",
        "url": "https://www.bilibili.com/video/BV1x24y1o7gj/",
        "cover": "https://i2.hdslb.com/bfs/archive/6c234d3ff6e150f83c545c29974ffc2248344d53.jpg",
        "platform": "哔哩哔哩",
        "author": "花生説",
        "publishedAt": "2022-09-24",
        "checkedAt": "2026-11-07",
        "scope": "iPhone14 系列浅谈，标准款为主体"
      }
    ]
  },
  {
    "id": "iphone-14-plus",
    "processor_id": "a15-bionic",
    "category": "手机",
    "name": "iPhone 14 Plus",
    "brand": "苹果 Apple",
    "tags": [
      "A15仿生",
      "20W",
      "15W MagSafe",
      "6.68寸",
      "IP68"
    ],
    "specs": {
      "处理器": "A15仿生（6核CPU + 5核GPU + 16核NPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "6GB + 128/256/512GB NVMe",
      "屏幕": "6.68″ OLED，2778×1284，60Hz，1200nit HDR峰值，P3广色域，刘海屏",
      "--- 相机 ---": "",
      "后置摄像头": "1200万主摄 f/1.5（OIS）+ 1200万超广角 f/2.4（120°）",
      "前置摄像头": "1200万像素 f/1.9（自动对焦）",
      "--- 充电规格 ---": "",
      "电池容量": "约4325mAh（官方未公布）",
      "有线快充": "20W USB-C PD快充（9V/2.22A，Lightning接口）",
      "无线快充": "15W MagSafe磁吸无线快充 / 7.5W Qi无线充电",
      "反向充电": "支持7.5W Qi无线反向充电",
      "PD协议": "PD 2.0，最高约27W（9V/3A，需30W+ PD充电器）",
      "PPS协议": "不支持",
      "QC协议": "不支持",
      "UFCS": "不支持",
      "标配充电器": "无（仅附赠1m USB-C转Lightning线）",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 6，蓝牙5.3，NFC，卫星SOS，Lightning接口",
      "尺寸": "160.8 × 78.1 × 7.80 mm",
      "重量": "203 g",
      "防水防尘": "IP68",
      "配色": "午夜色、星光色、蓝色、紫色、红色",
      "出厂系统": "iOS 16（可升级至iOS 26）"
    },
    "price": "6999 元起（128GB）",
    "release_date": "2022-09-08",
    "notes": "A15仿生（5核GPU）；20W有线+15W MagSafe；6.7寸大屏60Hz；支持车祸检测；2022年10月上市",
    "reviews": [
      {
        "title": "「小泽」iPhone 14 Plus评测：这块大屏适合谁？",
        "url": "https://www.bilibili.com/video/BV1ve4y1i7e3/",
        "cover": "https://i2.hdslb.com/bfs/archive/fc9986b4a61d1fc65c5b283201431433ebc87bbf.jpg",
        "platform": "哔哩哔哩",
        "author": "钟文泽",
        "publishedAt": "2022-10-06",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "「花生」原价，___都不买！/iPhone 14 Plus使用报告",
        "url": "https://www.bilibili.com/video/BV1i14y177ma/",
        "cover": "https://i1.hdslb.com/bfs/archive/183477affc24440a793e52d9f7b1c63d42a5988b.jpg",
        "platform": "哔哩哔哩",
        "author": "花生説",
        "publishedAt": "2022-10-15",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "iPhone 14 Plus性能简评，是新一代8 Plus吗？和mini 6相比游戏性能又如何",
        "url": "https://www.bilibili.com/video/BV1MR4y1976g/",
        "cover": "https://i0.hdslb.com/bfs/archive/86a9280f33c266fc74f9c97cf2f619b9e8b72cbf.jpg",
        "platform": "哔哩哔哩",
        "author": "极客湾Geekerwan",
        "publishedAt": "2022-10-19",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "iphone-14-pro-max",
    "processor_id": "a16-bionic",
    "category": "手机",
    "name": "iPhone 14 Pro Max",
    "brand": "苹果 Apple",
    "tags": [
      "A16仿生",
      "20W",
      "15W MagSafe",
      "6.69寸",
      "120Hz",
      "灵动岛",
      "IP68"
    ],
    "specs": {
      "处理器": "A16仿生（6核CPU + 5核GPU + 16核NPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "6GB + 128/256/512GB/1TB NVMe",
      "屏幕": "6.69″ OLED，2796×1290，120Hz ProMotion，2000nit户外峰值，灵动岛，Always-On Display",
      "--- 相机 ---": "",
      "后置摄像头": "4800万主摄 f/1.78（OIS，四像素传感器，支持2×光学变焦）+ 1200万超广角 f/2.2 + 1200万3×长焦 f/2.8（OIS）+ 激光雷达",
      "前置摄像头": "1200万像素 f/1.9（自动对焦）",
      "--- 充电规格 ---": "",
      "电池容量": "约4323mAh（官方未公布）",
      "有线快充": "20W USB-C PD快充（9V/2.22A，Lightning接口）",
      "无线快充": "15W MagSafe磁吸无线快充 / 7.5W Qi无线充电",
      "反向充电": "支持7.5W Qi无线反向充电",
      "PD协议": "PD 2.0，最高约27W（9V/3A，需30W+ PD充电器）",
      "PPS协议": "不支持",
      "QC协议": "不支持",
      "UFCS": "不支持",
      "标配充电器": "无（仅附赠1m USB-C转Lightning线）",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 6，蓝牙5.3，NFC，卫星SOS，Lightning接口",
      "尺寸": "160.7 × 77.6 × 7.85 mm",
      "重量": "240 g",
      "防水防尘": "IP68",
      "配色": "深空黑色、银色、金色、暗紫色",
      "出厂系统": "iOS 16（可升级至iOS 26）"
    },
    "price": "8999 元起（128GB）",
    "release_date": "2022-09-08",
    "notes": "A16仿生；4800万主摄四像素传感器；120Hz ProMotion灵动岛；Always-On Display；20W有线+15W MagSafe；支持车祸检测",
    "reviews": [
      {
        "title": "「小泽」iPhone 14 Pro系列评测：灵动岛居然不是终极大招？",
        "url": "https://www.bilibili.com/video/BV1Ae411g7VM/",
        "cover": "https://i0.hdslb.com/bfs/archive/411b1ac1c68b19637d38fbcc748132b7a62119d0.jpg",
        "platform": "哔哩哔哩",
        "author": "钟文泽",
        "publishedAt": "2022-09-14",
        "checkedAt": "2026-11-07",
        "scope": "iPhone 14 Pro 系列评测，覆盖 Pro 与 Pro Max"
      }
    ]
  },
  {
    "id": "iphone-17",
    "processor_id": "a19-bionic",
    "category": "手机",
    "name": "iPhone 17",
    "brand": "苹果 Apple",
    "release_date": "2025-09-10",
    "tags": [
      "A19",
      "6.3″",
      "15W MagSafe",
      "177g"
    ],
    "specs": {
      "处理器": "A19（6核CPU+5核GPU，16核神经网络引擎）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8GB + 128GB / 256GB / 512GB",
      "屏幕": "6.3″ Super Retina XDR OLED，2622×1206，460ppi，ProMotion 120Hz，3000nit峰值",
      "--- 相机 ---": "",
      "后置摄像头": "4800万 Fusion主摄 ƒ/1.6 + 4800万超广角 ƒ/2.2",
      "前置摄像头": "1800万像素 Center Stage，ƒ/1.9",
      "--- 充电规格 ---": "",
      "电池容量": "约3500mAh",
      "有线快充": "20分钟充至50%（需40W+ USB-C充电器）",
      "无线快充": "MagSafe/Qi2 最高15W",
      "反向充电": "支持",
      "PD协议": "PD 3.0，最高约27W（9V/3A）",
      "PPS协议": "不支持",
      "QC协议": "不支持",
      "UFCS": "不支持",
      "标配充电器": "无（仅附赠1m USB-C线）",
      "--- 其他 ---": "",
      "重量": "177g",
      "尺寸": "149.6×71.5×7.95mm",
      "防水防尘": "IP68",
      "出厂系统": "iOS 26",
      "视频播放": "最长30小时"
    },
    "price": "5999元起",
    "notes": "支持Center Stage前置摄像头、灵动岛、全天候显示",
    "reviews": [
      {
        "title": "「小白」iPhone17全面测评：你想看的都在这了！",
        "url": "https://www.bilibili.com/video/BV12Kpxz9Eyb/",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2025-09-17",
        "cover": "http://i2.hdslb.com/bfs/archive/49063e3093ee62c90813f7a852aff3b92cd31454.jpg"
      }
    ]
  },
  {
    "id": "iphone-17-air",
    "processor_id": "a19-pro-bionic",
    "category": "手机",
    "name": "iPhone 17 Air",
    "brand": "苹果 Apple",
    "release_date": "2025-09-10",
    "tags": [
      "A19 Pro",
      "6.5″",
      "20W MagSafe",
      "165g",
      "超薄"
    ],
    "specs": {
      "处理器": "A19 Pro（6核CPU+5核GPU，16核神经网络引擎）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8GB + 256GB / 512GB / 1TB",
      "屏幕": "6.5″ Super Retina XDR OLED，2736×1260，460ppi，ProMotion 120Hz，3000nit峰值",
      "--- 相机 ---": "",
      "后置摄像头": "4800万 Fusion主摄 ƒ/1.6 + 1200万2×光学品质长焦",
      "前置摄像头": "1800万像素 Center Stage，ƒ/1.9",
      "--- 充电规格 ---": "",
      "电池容量": "3149mAh",
      "有线快充": "30分钟充至50%（需20W+适配器）",
      "无线快充": "MagSafe/Qi2 最高20W",
      "反向充电": "支持",
      "PD协议": "PD 3.0，最高约27W（9V/3A）",
      "PPS协议": "不支持",
      "QC协议": "不支持",
      "UFCS": "不支持",
      "标配充电器": "无（仅附赠1m USB-C线）",
      "--- 其他 ---": "",
      "重量": "165g",
      "尺寸": "156.2×74.7×5.64mm",
      "防水防尘": "IP68",
      "出厂系统": "iOS 26",
      "材质": "五级钛合金一体成型",
      "视频播放": "最长27小时"
    },
    "price": "6999元起",
    "notes": "超薄设计（5.64mm），取代Plus系列定位，支持Center Stage",
    "reviews": [
      {
        "title": "外观变了，值得买吗？iPhone 17 Pro&Air评测",
        "url": "https://www.bilibili.com/video/BV1Enpxz5Ef3/",
        "platform": "B站",
        "author": "影视飓风",
        "publishedAt": "2025-09-17",
        "cover": "https://i0.hdslb.com/bfs/archive/ffcc0191d049481fa39325249780999a67c29f65.jpg",
        "checkedAt": "2026-11-06",
        "scope": "iPhone 17 Pro / iPhone Air 评测"
      }
    ]
  },
  {
    "id": "iphone-17-pro",
    "processor_id": "a19-pro-bionic",
    "category": "手机",
    "name": "iPhone 17 Pro",
    "brand": "苹果 Apple",
    "release_date": "2025-09-10",
    "tags": [
      "A19 Pro",
      "6.3″",
      "15W MagSafe",
      "204g",
      "Pro相机"
    ],
    "specs": {
      "处理器": "A19 Pro（6核CPU+6核GPU，16核神经网络引擎，硬件光追）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8GB + 256GB / 512GB / 1TB",
      "屏幕": "6.3″ Super Retina XDR OLED，2622×1206，460ppi，ProMotion 120Hz，3000nit峰值",
      "--- 相机 ---": "",
      "后置摄像头": "4800万主摄 ƒ/1.78 + 4800万超广角 ƒ/2.2 + 4800万长焦（4×）ƒ/2.8 + 1200万长焦（8×）ƒ/2.8",
      "前置摄像头": "1800万像素 Center Stage，ƒ/1.9",
      "--- 充电规格 ---": "",
      "电池容量": "约3582mAh",
      "有线快充": "20分钟充至50%（需40W+ USB-C充电器）",
      "无线快充": "MagSafe/Qi2 最高15W",
      "反向充电": "支持",
      "PD协议": "PD 3.0，最高约27W（9V/3A）",
      "PPS协议": "不支持",
      "QC协议": "不支持",
      "UFCS": "不支持",
      "标配充电器": "无（仅附赠1m USB-C线）",
      "--- 其他 ---": "",
      "重量": "204g",
      "尺寸": "150.0×71.9×8.75mm",
      "防水防尘": "IP68",
      "出厂系统": "iOS 26",
      "材质": "铝金属一体成型，超瓷晶面板2",
      "视频播放": "最长31小时"
    },
    "price": "7999元起",
    "notes": "首款搭载四摄系统（含8×光学变焦），支持ProRes视频、空间视频",
    "reviews": [
      {
        "title": "iPhone 17 Pro 系列评测：成为 Pro！",
        "url": "https://www.bilibili.com/video/BV1Uwpxz4E4w/",
        "platform": "哔哩哔哩",
        "author": "钟文泽",
        "publishedAt": "2025-09-17",
        "cover": "http://i1.hdslb.com/bfs/archive/e28cb0ba9a33841acbecc43be7936e96e019e255.jpg"
      },
      {
        "title": "外观变了，值得买吗？iPhone 17 Pro&Air评测",
        "url": "https://www.bilibili.com/video/BV1Enpxz5Ef3/",
        "platform": "B站",
        "author": "影视飓风",
        "publishedAt": "2025-09-17",
        "cover": "https://i0.hdslb.com/bfs/archive/ffcc0191d049481fa39325249780999a67c29f65.jpg",
        "checkedAt": "2026-11-06",
        "scope": "iPhone 17 Pro / iPhone Air 评测"
      }
    ]
  },
  {
    "id": "iphone-17-pro-max",
    "processor_id": "a19-pro-bionic",
    "category": "手机",
    "name": "iPhone 17 Pro Max",
    "brand": "苹果 Apple",
    "tags": [
      "A19 Pro",
      "6.9″",
      "15W MagSafe",
      "231g",
      "最长续航"
    ],
    "specs": {
      "处理器": "A19 Pro（6核CPU+6核GPU，16核神经网络引擎，硬件光追）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8GB + 256GB / 512GB / 1TB / 2TB",
      "屏幕": "6.9″ Super Retina XDR OLED，2868×1320，460ppi，ProMotion 120Hz，3000nit峰值",
      "--- 相机 ---": "",
      "后置摄像头": "4800万主摄 ƒ/1.78 + 4800万超广角 ƒ/2.2 + 4800万长焦（4×）ƒ/2.8 + 1200万长焦（8×）ƒ/2.8",
      "前置摄像头": "1800万像素 Center Stage，ƒ/1.9",
      "--- 充电规格 ---": "",
      "电池容量": "4823mAh",
      "有线快充": "20分钟充至50%（需40W+ USB-C充电器）",
      "无线快充": "MagSafe/Qi2 最高15W",
      "反向充电": "支持",
      "PD协议": "PD 3.0，最高约27W（9V/3A）",
      "PPS协议": "不支持",
      "QC协议": "不支持",
      "UFCS": "不支持",
      "标配充电器": "无（仅附赠1m USB-C线）",
      "--- 其他 ---": "",
      "重量": "231g",
      "尺寸": "163.4×78.0×8.75mm",
      "防水防尘": "IP68",
      "出厂系统": "iOS 26",
      "材质": "铝金属一体成型，超瓷晶面板2",
      "视频播放": "最长37小时"
    },
    "reviews": [
      {
        "title": "iPhone 17 Pro 系列评测：成为 Pro！",
        "url": "https://www.bilibili.com/video/BV1Uwpxz4E4w/",
        "platform": "B站",
        "author": "钟文泽",
        "publishedAt": "2025-09-17",
        "cover": "https://i1.hdslb.com/bfs/archive/e28cb0ba9a33841acbecc43be7936e96e019e255.jpg",
        "checkedAt": "2026-11-06",
        "scope": "iPhone 17 Pro 系列评测"
      },
      {
        "title": "外观变了，值得买吗？iPhone 17 Pro&Air评测",
        "url": "https://www.bilibili.com/video/BV1Enpxz5Ef3/",
        "platform": "哔哩哔哩",
        "author": "影视飓风",
        "cover": "https://i0.hdslb.com/bfs/archive/ffcc0191d049481fa39325249780999a67c29f65.jpg",
        "publishedAt": "2025-09-17"
      }
    ],
    "price": "9999元起",
    "release_date": "2025-09-10",
    "notes": "史上最长续航iPhone，6.9英寸大屏，支持ProRes 4K 120fps",
    "image": "db/images/phones/iPhone17ProMax.webp"
  },
  {
    "id": "xiaomi-17",
    "processor_id": "sd8elite5",
    "category": "手机",
    "name": "小米17",
    "brand": "小米 Xiaomi",
    "tags": [
      "第五代骁龙8至尊版",
      "100W",
      "50W无线",
      "徕卡",
      "IP68"
    ],
    "specs": {
      "处理器": "第五代骁龙8至尊版（2+6全大核，最高4.6GHz + Adreno GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X + 256/512GB/1TB UFS 4.0",
      "屏幕": "6.3″ OLED，2656×1220，120Hz，3500nit峰值亮度，DC调光，龙晶玻璃",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 光影猎人950 ƒ/1.67（OIS）+ 5000万长焦 ƒ/2.0 60mm（OIS）+ 5000万超广角 ƒ/2.4 17mm，徕卡光学",
      "前置摄像头": "5000万像素，支持AF自动对焦",
      "--- 充电规格 ---": "",
      "电池容量": "7000mAh（小米金沙江电池）",
      "有线快充": "100W 小米澎湃有线秒充（支持PPS 100W）",
      "无线快充": "50W 小米澎湃无线秒充",
      "反向充电": "支持22.5W有线反向快充 + 22.5W无线反向快充",
      "PD协议": "PD 3.0（PPS）",
      "UFCS": "支持融合快充",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙5.4，NFC，红外遥控",
      "尺寸": "151.1 × 71.8 × 8.06 mm",
      "重量": "191 g",
      "防水防尘": "IP68（4米防水）",
      "配色": "雪山粉、冰融蓝、白色、黑色",
      "出厂系统": "小米澎湃OS 3",
      "PPS协议": "100W PPS通用快充（3.3-20V/5A）",
      "QC协议": "QC3+、QC3.0、QC2.0",
      "标配充电器": "MDY-18-EW 100W氮化镓充电器（USB-A）"
    },
    "price": "4499元起（12+256GB）",
    "release_date": "2025-09-25",
    "notes": "史上最强标准版；7000mAh金沙江电池；第五代骁龙8至尊版；入网型号暂未公开",
    "reviews": [
      {
        "title": "小米17系列上手体验：这款17表现如何？",
        "url": "https://www.bilibili.com/video/BV1cSnuzYE88/",
        "cover": "https://i2.hdslb.com/bfs/archive/200d770287e6dc151cd2b1bd645195a2ec812a82.jpg",
        "platform": "哔哩哔哩",
        "author": "极客湾Geekerwan",
        "publishedAt": "2025-09-26",
        "checkedAt": "2026-11-07",
        "scope": "小米17 系列上手体验，标准款为主体"
      }
    ]
  },
  {
    "id": "xiaomi-17-max",
    "processor_id": "sd8elite5",
    "category": "手机",
    "name": "小米17 Max",
    "brand": "小米 Xiaomi",
    "tags": [
      "第五代骁龙8至尊版",
      "100W",
      "50W无线",
      "2亿像素",
      "徕卡影像",
      "IP68"
    ],
    "specs": {
      "处理器": "第五代骁龙8至尊版（台积电第三代 3nm工艺，高通第三代Oryon架构，最高4.6GHz + Adreno GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X + 256/512GB UFS 4.1",
      "屏幕": "6.9″ AMOLED，2608×1200，120Hz LTPO，300Hz触控采样，P3广色域，1nit最低亮度，3500nit峰值亮度，小米龙晶玻璃3.0",
      "--- 相机 ---": "",
      "后置摄像头": "2亿主摄 HP9 ƒ/1.65（OIS，十六合一2.24μm大像素）+ 5000万潜望长焦 ƒ/2.4 3倍光变 15cm微距（OIS）+ 5000万超广角 ƒ/2.4 102°，徕卡光学",
      "前置摄像头": "3200万 ƒ/2.2 90°广视角",
      "--- 充电规格 ---": "",
      "电池容量": "8000mAh（typ）/ 7830mAh（min）小米金沙江电池",
      "有线快充": "100W 小米澎湃有线秒充（支持QC3+/QC3.0/QC2.0/PD3.0/PD2.0 + 100W PPS）",
      "无线快充": "50W 小米澎湃无线秒充",
      "反向充电": "22.5W 有线反充 + 支持无线反充",
      "PD协议": "PD 3.0 / PD 2.0",
      "UFCS": "支持融合快充",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，Bluetooth 5.4（LDAC/LHDC 5.0/aptX Adaptive），NFC，红外遥控，USB 3.2 Gen1",
      "卫星定位": "北斗B1I+B1C+B2a / GPS:L1+L5 / Galileo:E1+E5a / GLONASS:G1 / QZSS:L1+L5 / NavIC:L5",
      "指纹解锁": "3D超声波屏下指纹",
      "尺寸": "162.9 × 77.6 × 8.20mm（玻璃版）/ 8.15mm（玻纤版）",
      "重量": "225g（玻璃版）/ 219g（玻纤版）",
      "防水防尘": "IP68（最深1.5米30分钟）",
      "配色": "像素黑（玻纤）/ 白色（玻璃）/ 晴空蓝（玻璃）",
      "出厂系统": "Xiaomi HyperOS 3",
      "标配充电器": "MDY-18-EW 100W氮化镓充电器（USB-A）"
    },
    "price": "4799元起（12+256GB）",
    "release_date": "2026-05-21",
    "notes": "小米17系列大屏旗舰；2亿像素徕卡三摄；8000mAh超大电池；第五代骁龙8至尊版；玻纤版219g/玻璃版225g",
    "reviews": [
      {
        "title": "「小白」小米17 Max测评：变大了 也变强了？",
        "url": "https://www.bilibili.com/video/BV1jQLi6MEi5/",
        "cover": "https://i1.hdslb.com/bfs/archive/09d6bb08ad899939921a31128d5da4cfa969fc9b.jpg",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2026-05-22",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "不花哨 才实用 小米17 Max 开箱体验 | 尺寸电池更大 配旗舰处理器 升级2亿主摄、潜望长焦「科技美学开箱」",
        "url": "https://www.bilibili.com/video/BV1seLi6SE41/",
        "cover": "https://i2.hdslb.com/bfs/archive/d54199a84516ed22fcf43a6796b265c19499da27.jpg",
        "platform": "哔哩哔哩",
        "author": "科技美学",
        "publishedAt": "2026-05-22",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "xiaomi-17-pro",
    "processor_id": "sd8elite5",
    "category": "手机",
    "name": "小米17 Pro",
    "brand": "小米 Xiaomi",
    "tags": [
      "第五代骁龙8至尊版",
      "100W",
      "50W无线",
      "徕卡潜望",
      "IP68"
    ],
    "specs": {
      "处理器": "第五代骁龙8至尊版（2+6全大核，最高4.6GHz + Adreno GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X + 256/512GB/1TB UFS 4.0",
      "屏幕": "6.36″ OLED，2670×1200，120Hz LTPO，3000nit峰值亮度，DC调光",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 光影猎人950 ƒ/1.67（OIS）+ 5000万潜望长焦（OIS）+ 5000万超广角 ƒ/2.4 17mm，徕卡光学",
      "前置摄像头": "5000万像素，支持AF自动对焦",
      "--- 充电规格 ---": "",
      "电池容量": "6300mAh（小米金沙江电池）",
      "有线快充": "100W 小米澎湃有线秒充（支持PPS 100W）",
      "无线快充": "50W 小米澎湃无线秒充",
      "反向充电": "支持22.5W有线反向快充 + 22.5W无线反向快充",
      "PD协议": "PD 3.0（PPS）",
      "UFCS": "支持融合快充",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙5.4，NFC，红外遥控",
      "尺寸": "151.1 × 71.8 × 8.06 mm",
      "重量": "192 g",
      "防水防尘": "IP68（4米防水）",
      "配色": "黑色、白色、冷烟紫、森野绿",
      "出厂系统": "小米澎湃OS 3",
      "PPS协议": "100W PPS通用快充（3.3-20V/5A）",
      "QC协议": "QC3+、QC3.0、QC2.0",
      "标配充电器": "MDY-18-EW 100W氮化镓充电器（USB-A）"
    },
    "price": "4999元起（12+256GB）",
    "release_date": "2025-09-25",
    "notes": "小尺寸科技影像旗舰；潜望长焦；第五代骁龙8至尊版；入网型号暂未公开",
    "reviews": [
      {
        "title": "「小白」关于小米17 Pro/Max 你想看的都在这！",
        "url": "https://www.bilibili.com/video/BV14VnbzfEtm/",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2025-09-26",
        "cover": "http://i1.hdslb.com/bfs/archive/0ff7dcafcbe885e61c392f5316c1d01fba6dcae1.jpg"
      }
    ]
  },
  {
    "id": "xiaomi-17-pro-max",
    "processor_id": "sd8elite5",
    "category": "手机",
    "name": "小米17 Pro Max",
    "brand": "小米 Xiaomi",
    "tags": [
      "第五代骁龙8至尊版",
      "100W",
      "50W无线",
      "徕卡影像",
      "IP68"
    ],
    "specs": {
      "处理器": "第五代骁龙8至尊版（2+6全大核，最高4.6GHz + Adreno GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X + 512GB/1TB UFS 4.0",
      "屏幕": "6.9″ OLED，2608×1200，120Hz LTPO，3500nit峰值亮度，DC调光",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 光影猎人950 ƒ/1.67（OIS）+ 5000万潜望长焦（OIS）+ 5000万超广角 ƒ/2.4 17mm，徕卡光学，影像接近Ultra",
      "前置摄像头": "5000万像素，支持AF自动对焦",
      "--- 充电规格 ---": "",
      "电池容量": "7500mAh（小米金沙江电池）",
      "有线快充": "100W 小米澎湃有线秒充（支持PPS 100W）",
      "无线快充": "50W 小米澎湃无线秒充",
      "反向充电": "支持22.5W有线反向快充 + 22.5W无线反向快充",
      "PD协议": "PD 3.0（PPS）",
      "UFCS": "支持融合快充",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙5.4，NFC，红外遥控",
      "尺寸": "162.9 × 77.6 × 8 mm",
      "重量": "219 g",
      "防水防尘": "IP68（4米防水）",
      "配色": "黑色、白色、冷烟紫、森野绿",
      "出厂系统": "小米澎湃OS 3",
      "PPS协议": "100W PPS通用快充（3.3-20V/5A）",
      "QC协议": "QC3+、QC3.0、QC2.0",
      "标配充电器": "MDY-18-EW 100W氮化镓充电器（USB-A）"
    },
    "price": "5999元起（12+512GB）",
    "release_date": "2025-09-25",
    "notes": "小米史上最强巅峰科技影像旗舰；影像表现接近Ultra机型；第五代骁龙8至尊版；入网型号暂未公开",
    "reviews": [
      {
        "title": "「小白」关于小米17 Pro/Max 你想看的都在这！",
        "url": "https://www.bilibili.com/video/BV14VnbzfEtm/",
        "platform": "B站",
        "author": "小白测评",
        "publishedAt": "2025-09-26",
        "cover": "https://i1.hdslb.com/bfs/archive/0ff7dcafcbe885e61c392f5316c1d01fba6dcae1.jpg",
        "checkedAt": "2026-11-06",
        "scope": "小米17 Pro / Pro Max 系列评测"
      }
    ]
  },
  {
    "id": "iphone-16",
    "processor_id": "a18-bionic",
    "category": "手机",
    "name": "iPhone 16",
    "brand": "苹果 Apple",
    "tags": [
      "A18",
      "6.1\"",
      "20W",
      "15W MagSafe",
      "4800万",
      "IP68"
    ],
    "specs": {
      "处理器": "A18（6核CPU + 4核GPU + 16核NPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8GB + 128/256/512GB NVMe",
      "屏幕": "6.1″ OLED，2556×1179，60Hz，2000nit户外峰值亮度，P3广色域，灵动岛",
      "--- 相机 ---": "",
      "后置摄像头": "4800万主摄 f/1.6（融合式，26mm）+ 1200万超广角 f/2.2（13mm，120°）",
      "前置摄像头": "1200万像素 f/1.9（自动对焦）",
      "--- 充电规格 ---": "",
      "电池容量": "3561mAh（官方未公布）",
      "有线快充": "20W USB-C PD快充（9V/2.22A）",
      "无线快充": "15W MagSafe磁吸无线快充 / 15W Qi2 / 7.5W Qi",
      "反向充电": "支持",
      "PD协议": "PD 3.0，最高约27W（9V/3A）",
      "PPS协议": "不支持",
      "QC协议": "不支持",
      "UFCS": "不支持",
      "标配充电器": "无（仅附赠1m USB-C线）",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 6，蓝牙5.3，NFC，USB-C 2.0",
      "尺寸": "147.6 × 71.6 × 7.80 mm",
      "重量": "170 g",
      "防水防尘": "IP68",
      "配色": "黑色、白色、粉色、深青色、群青色",
      "出厂系统": "iOS 18（可升级至iOS 26）"
    },
    "price": "5999 元起（128GB）",
    "release_date": "2024-09-10",
    "notes": "A18芯片；20W有线+15W MagSafe无线；60Hz灵动岛；新增拍摄按钮；支持Apple Intelligence",
    "reviews": [
      {
        "title": "「小白」iPhone16上手体验：梦回iPhone X？",
        "url": "https://www.bilibili.com/video/BV1SMpHe4EbD/",
        "cover": "https://i1.hdslb.com/bfs/archive/d23552790e25a47cead350de8ec6422a820af1c1.jpg",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2024-09-10",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "iphone-16-plus",
    "processor_id": "a18-bionic",
    "category": "手机",
    "name": "iPhone 16 Plus",
    "brand": "苹果 Apple",
    "tags": [
      "A18",
      "6.7\"",
      "20W",
      "15W MagSafe",
      "4800万",
      "IP68"
    ],
    "specs": {
      "处理器": "A18（6核CPU + 4核GPU + 16核NPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8GB + 128/256/512GB NVMe",
      "屏幕": "6.7″ OLED，2796×1290，60Hz，2000nit户外峰值亮度，P3广色域，灵动岛",
      "--- 相机 ---": "",
      "后置摄像头": "4800万主摄 f/1.6（融合式，26mm）+ 1200万超广角 f/2.2（13mm，120°）",
      "前置摄像头": "1200万像素 f/1.9（自动对焦）",
      "--- 充电规格 ---": "",
      "电池容量": "4674mAh（官方未公布）",
      "有线快充": "20W USB-C PD快充（9V/2.22A）",
      "无线快充": "15W MagSafe磁吸无线快充 / 15W Qi2 / 7.5W Qi",
      "反向充电": "支持",
      "PD协议": "PD 3.0，最高约27W（9V/3A）",
      "PPS协议": "不支持",
      "QC协议": "不支持",
      "UFCS": "不支持",
      "标配充电器": "无（仅附赠1m USB-C线）",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 6，蓝牙5.3，NFC，USB-C 2.0",
      "尺寸": "160.9 × 77.8 × 7.80 mm",
      "重量": "199 g",
      "防水防尘": "IP68",
      "配色": "黑色、白色、粉色、深青色、群青色",
      "出厂系统": "iOS 18（可升级至iOS 26）"
    },
    "price": "6999 元起（128GB）",
    "release_date": "2024-09-10",
    "notes": "A18芯片；20W有线+15W MagSafe无线；6.7寸大屏60Hz灵动岛；新增拍摄按钮；支持Apple Intelligence",
    "reviews": [
      {
        "title": "iPhone16 Plus详细充电实测：27分钟充电50%，峰值36W与Max表现持平",
        "url": "https://www.bilibili.com/video/BV1xt2GYKECG/",
        "cover": "https://i1.hdslb.com/bfs/archive/0814f28a7b58163b43eb6dcbc219b5a91171c3bb.jpg",
        "platform": "哔哩哔哩",
        "author": "充电头网评测室",
        "publishedAt": "2024-10-10",
        "checkedAt": "2026-11-07",
        "scope": "iPhone 16 Plus 充电实测"
      }
    ]
  },
  {
    "id": "iphone-16-pro",
    "processor_id": "a18-pro-bionic",
    "category": "手机",
    "name": "iPhone 16 Pro",
    "brand": "苹果 Apple",
    "tags": [
      "A18 Pro",
      "6.3\"",
      "20W",
      "15W MagSafe",
      "4800万",
      "120Hz",
      "ProMotion",
      "IP68"
    ],
    "specs": {
      "处理器": "A18 Pro（6核CPU + 6核GPU + 16核NPU，硬件光追）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8GB + 128/256/512GB/1TB NVMe",
      "屏幕": "6.3″ OLED，2622×1206，120Hz ProMotion，2000nit户外峰值亮度，P3广色域，Always-On Display，灵动岛",
      "--- 相机 ---": "",
      "后置摄像头": "4800万主摄 f/1.78（OIS，四像素传感器）+ 4800万超广角 f/2.2 + 1200万5×长焦 f/2.8（OIS，四重反射棱镜）",
      "前置摄像头": "1200万像素 f/1.9（自动对焦）",
      "--- 充电规格 ---": "",
      "电池容量": "3577mAh（官方未公布）",
      "有线快充": "20W USB-C PD快充（9V/2.22A）",
      "无线快充": "15W MagSafe磁吸无线快充 / 15W Qi2 / 7.5W Qi",
      "反向充电": "支持",
      "PD协议": "PD 3.0，最高约27W（9V/3A）",
      "PPS协议": "不支持",
      "QC协议": "不支持",
      "UFCS": "不支持",
      "标配充电器": "无（仅附赠1m USB-C线）",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙5.3，NFC，USB-C 3.0（10Gb/s）",
      "尺寸": "149.6 × 71.5 × 8.25 mm",
      "重量": "199 g",
      "防水防尘": "IP68",
      "配色": "沙漠色钛金属、原色钛金属、白色钛金属、黑色钛金属",
      "出厂系统": "iOS 18（可升级至iOS 26）"
    },
    "price": "7999 元起（128GB）",
    "release_date": "2024-09-10",
    "notes": "A18 Pro芯片；4800万四像素主摄+5×四重反射棱镜长焦；120Hz ProMotion Always-On Display；20W有线+15W MagSafe；支持ProRes视频录制",
    "reviews": [
      {
        "title": "iPhone 16 Pro 系列评测：瞬息全宇宙！",
        "url": "https://www.bilibili.com/video/BV1pGt5euEyh/",
        "platform": "哔哩哔哩",
        "author": "钟文泽",
        "publishedAt": "2024-09-18",
        "cover": "http://i0.hdslb.com/bfs/archive/69d2fc2c6c0dbd742583fa9a3a19d82cd0cb82de.jpg"
      },
      {
        "title": "没有AI，它有什么？iPhone 16 Pro国行评测！",
        "url": "https://www.bilibili.com/video/BV1yXtjeSEDZ/",
        "platform": "B站",
        "author": "影视飓风",
        "publishedAt": "2024-09-19",
        "cover": "https://i2.hdslb.com/bfs/archive/7479e0f479ed37fde449deff442aba2b6cb82af8.jpg",
        "checkedAt": "2026-11-06",
        "scope": "国行 iPhone 16 Pro 评测"
      }
    ]
  },
  {
    "id": "iphone-16-pro-max",
    "processor_id": "a18-pro-bionic",
    "category": "手机",
    "name": "iPhone 16 Pro Max",
    "brand": "苹果 Apple",
    "tags": [
      "A18 Pro",
      "6.9\"",
      "20W",
      "15W MagSafe",
      "4800万",
      "120Hz",
      "ProMotion",
      "IP68"
    ],
    "specs": {
      "处理器": "A18 Pro（6核CPU + 6核GPU + 16核NPU，硬件光追）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8GB + 256/512GB/1TB NVMe",
      "屏幕": "6.9″ OLED，2868×1320，120Hz ProMotion，2000nit户外峰值亮度，P3广色域，Always-On Display，灵动岛",
      "--- 相机 ---": "",
      "后置摄像头": "4800万主摄 f/1.78（OIS，四像素传感器）+ 4800万超广角 f/2.2 + 1200万5×长焦 f/2.8（OIS，四重反射棱镜）",
      "前置摄像头": "1200万像素 f/1.9（自动对焦）",
      "--- 充电规格 ---": "",
      "电池容量": "4685mAh（官方未公布）",
      "有线快充": "20W USB-C PD快充（9V/2.22A）",
      "无线快充": "15W MagSafe磁吸无线快充 / 15W Qi2 / 7.5W Qi",
      "反向充电": "支持",
      "PD协议": "PD 3.0，最高约27W（9V/3A）",
      "PPS协议": "不支持",
      "QC协议": "不支持",
      "UFCS": "不支持",
      "标配充电器": "无（仅附赠1m USB-C线）",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙5.3，NFC，USB-C 3.0（10Gb/s）",
      "尺寸": "163.0 × 77.6 × 8.25 mm",
      "重量": "227 g",
      "防水防尘": "IP68",
      "配色": "沙漠色钛金属、原色钛金属、白色钛金属、黑色钛金属",
      "出厂系统": "iOS 18（可升级至iOS 26）"
    },
    "price": "9999 元起（256GB）",
    "release_date": "2024-09-10",
    "notes": "A18 Pro芯片；6.9寸最大屏；4800万四像素主摄+5×四重反射棱镜长焦；120Hz ProMotion Always-On Display；20W有线+15W MagSafe；支持ProRes 4K 120fps",
    "reviews": [
      {
        "title": "「科技美学」四大旗舰2025（上篇） iPhone16 Pro Max | 华为Mate70 Pro+ | 小米15 Pro | vivo X200 Pro",
        "url": "https://www.bilibili.com/video/BV1L7rQYmE2i/",
        "platform": "B站",
        "author": "科技美学",
        "publishedAt": "2025-01-07",
        "cover": "https://i2.hdslb.com/bfs/archive/b58fe70b7a02916af547d2a83042d34f20e298f9.jpg",
        "checkedAt": "2026-11-06",
        "scope": "四旗舰横评（上篇），含小米15 Pro、iPhone 16 Pro Max"
      },
      {
        "title": "iPhone 16 Pro 系列评测：瞬息全宇宙！",
        "url": "https://www.bilibili.com/video/BV1pGt5euEyh/",
        "platform": "B站",
        "author": "钟文泽",
        "publishedAt": "2024-09-18",
        "cover": "https://i0.hdslb.com/bfs/archive/69d2fc2c6c0dbd742583fa9a3a19d82cd0cb82de.jpg",
        "checkedAt": "2026-11-06",
        "scope": "iPhone 16 Pro / Pro Max 系列评测"
      }
    ]
  },
  {
    "id": "iphone-16e",
    "processor_id": "a18-bionic",
    "category": "手机",
    "name": "iPhone 16e",
    "brand": "苹果 Apple",
    "tags": [
      "A18",
      "6.1\"",
      "20W",
      "15W MagSafe",
      "4800万",
      "IP68"
    ],
    "specs": {
      "处理器": "A18（6核CPU + 4核GPU + 16核NPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8GB + 128/256/512GB NVMe",
      "屏幕": "6.1″ OLED，2532×1170，60Hz，800nit典型/1200nit HDR峰值亮度，P3广色域，刘海屏",
      "--- 相机 ---": "",
      "后置摄像头": "4800万融合式主摄 f/1.6（26mm）",
      "前置摄像头": "1200万像素 f/1.9（自动对焦）",
      "--- 充电规格 ---": "",
      "电池容量": "4005mAh（15.55Wh）",
      "有线快充": "20W USB-C PD快充（9V/2.22A）",
      "无线快充": "15W MagSafe磁吸无线快充 / 7.5W Qi",
      "反向充电": "不支持",
      "PD协议": "PD 2.0，最高约27W（9V/3A）",
      "PPS协议": "不支持",
      "QC协议": "不支持",
      "UFCS": "不支持",
      "标配充电器": "无（仅附赠1m USB-C线）",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 6，蓝牙5.3，NFC，USB-C 2.0",
      "尺寸": "146.7 × 71.5 × 7.80 mm",
      "重量": "167 g",
      "防水防尘": "IP68",
      "配色": "黑色、白色",
      "出厂系统": "iOS 18（可升级至iOS 26）"
    },
    "price": "4499 元起（128GB）",
    "release_date": "2025-02-19",
    "notes": "A18芯片（4核GPU）；6.1寸刘海屏60Hz；单摄4800万融合式；20W有线+15W MagSafe无线；iPhone SE系列替代品；支持Apple Intelligence",
    "reviews": [
      {
        "title": "iPhone 16e深度评测：苹果C1自研通信模块省电吗？信号如何？",
        "url": "https://www.bilibili.com/video/BV1ERPEeXEtR/",
        "cover": "https://i2.hdslb.com/bfs/archive/29ad6cdfa1060aec213ede7ef2eb88219a6ba044.jpg",
        "platform": "哔哩哔哩",
        "author": "极客湾Geekerwan",
        "publishedAt": "2025-02-27",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "iPhone 16e 开箱评测：厨的刀",
        "url": "https://www.bilibili.com/video/BV1okPJeSEox/",
        "cover": "https://i1.hdslb.com/bfs/archive/c24d05d100a6eb2aa3b01387497d71fa5644528c.jpg",
        "platform": "哔哩哔哩",
        "author": "钟文泽",
        "publishedAt": "2025-02-27",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "「小白」iPhone 16e测评：最便宜苹果机体验如何？",
        "url": "https://www.bilibili.com/video/BV1fhPLerEEy/",
        "cover": "https://i0.hdslb.com/bfs/archive/37c67126f4ddcc68587f9a59f3ee9d5ffbc8594e.jpg",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2025-02-27",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "「科技美学」iPhone 16e 详细测试对比 iPhone 16 | 到底是否值得购买？",
        "url": "https://www.bilibili.com/video/BV1TW9cYREjH/",
        "cover": "https://i0.hdslb.com/bfs/archive/4b14558488f0125c69f6d9f7a2906239ece77242.jpg",
        "platform": "哔哩哔哩",
        "author": "科技美学",
        "publishedAt": "2025-02-27",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "vivo-s30",
    "processor_id": "sd7gen4",
    "category": "手机",
    "name": "vivo S30",
    "brand": "vivo",
    "tags": [
      "骁龙7 Gen4",
      "90W",
      "6500mAh",
      "潜望长焦",
      "IP64"
    ],
    "specs": {
      "处理器": "骁龙7 Gen 4（1+4+3八核 + Adreno 722 GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8/12/16GB LPDDR4X + 256/512GB UFS 2.2",
      "屏幕": "6.67″ OLED，2800×1260，120Hz，5000nit局部峰值亮度，3840Hz PWM调光，金刚盾三强玻璃",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 索尼LYT700V ƒ/1.88（OIS，23mm）+ 800万超广角 ƒ/2.2（106°）+ 5000万潜望长焦 索尼LYT600 ƒ/2.65（3×光学变焦，73mm，OIS）",
      "前置摄像头": "5000万像素 三星JN1 ƒ/2.0（AF，双柔光灯）",
      "--- 充电规格 ---": "",
      "电池容量": "6500mAh（第三代硅负极电池，845Wh/L）",
      "有线快充": "90W",
      "无线快充": "不支持",
      "反向充电": "支持OTG反向充电",
      "PD协议": "PD 3.0",
      "PPS协议": "5-11V/5A（55W MAX）",
      "QC协议": "QC 3.0",
      "UFCS": "支持融合快充",
      "标配充电器": "90W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 6，蓝牙5.4，NFC，红外遥控，USB 2.0",
      "尺寸": "160.21 × 74.39 × 7.49 mm",
      "重量": "192 g",
      "防水防尘": "IP64",
      "配色": "柠檬黄、可可黑、薄荷青、桃桃粉",
      "出厂系统": "OriginOS 5（Android 15）"
    },
    "price": "2699 元起（8+256GB）",
    "release_date": "2025-05-29",
    "notes": "主打影像中端机，潜望长焦+5000万前置；6500mAh蓝海电池；7.49mm轻薄机身；实况拼图+视频转实况",
    "reviews": [
      {
        "title": "「小白」vivo S30系列体验：撞色设计 氛围感出片！",
        "url": "https://www.bilibili.com/video/BV1BE7Vz8EQk/",
        "cover": "https://i0.hdslb.com/bfs/archive/a7428b18773ff892e541a56013e775a378662992.jpg",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2025-05-29",
        "checkedAt": "2026-11-07",
        "scope": "vivo S30 系列体验，覆盖 S30 与 S30 Pro mini"
      },
      {
        "title": "我变小了，却变强了！vivo S30系列体验",
        "url": "https://www.bilibili.com/video/BV1GojYz3EB6/",
        "cover": "https://i1.hdslb.com/bfs/archive/0024d8bb2db61f6939cd7358cb03b3c07c470ab8.jpg",
        "platform": "哔哩哔哩",
        "author": "花生説",
        "publishedAt": "2025-05-29",
        "checkedAt": "2026-11-07",
        "scope": "vivo S30 系列体验，覆盖 S30 与 S30 Pro mini"
      }
    ]
  },
  {
    "id": "vivo-s30-pro-mini",
    "processor_id": "dimensity-9300-plus",
    "category": "手机",
    "name": "vivo S30 Pro mini",
    "brand": "vivo",
    "tags": [
      "天玑9300+",
      "90W",
      "6500mAh",
      "潜望长焦",
      "小屏旗舰",
      "IP68"
    ],
    "specs": {
      "处理器": "天玑9300+（全八核 + Immortalis-G720 MC12 GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X + 256/512GB UFS 3.1",
      "屏幕": "6.31″ OLED，2640×1216，120Hz LTPO，5000nit局部峰值亮度，4320Hz PWM调光，金刚盾三强玻璃",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 索尼IMX921 ƒ/1.88（OIS，23mm）+ 800万超广角 ƒ/2.2（106°）+ 5000万潜望长焦 索尼LYT600 ƒ/2.65（3×光学变焦，73mm，OIS）",
      "前置摄像头": "5000万像素 三星JN1 ƒ/2.0（AF，双柔光灯）",
      "--- 充电规格 ---": "",
      "电池容量": "6500mAh（第三代硅负极电池，845Wh/L）",
      "有线快充": "90W",
      "无线快充": "不支持",
      "反向充电": "支持OTG反向充电",
      "PD协议": "PD 3.0",
      "PPS协议": "5-11V/5A（55W MAX）",
      "QC协议": "QC 3.0",
      "UFCS": "支持融合快充",
      "标配充电器": "90W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙5.4，NFC，红外遥控，USB 2.0",
      "尺寸": "150.83 × 71.76 × 7.99 mm",
      "重量": "186 g",
      "防水防尘": "IP68 + IP69",
      "配色": "酷莓粉、柠檬黄、薄荷青、可可黑",
      "出厂系统": "OriginOS 5（Android 15）"
    },
    "price": "3199 元起（12+256GB）",
    "release_date": "2025-05-29",
    "notes": "小屏旗舰影像机，天玑9300+全大核；6.31″小屏+6500mAh大电池创纪录；IP68+IP69双防护；希区柯克变焦实况；磐石抗摔结构",
    "reviews": [
      {
        "title": "「小白」vivo S30系列体验：撞色设计 氛围感出片！",
        "url": "https://www.bilibili.com/video/BV1BE7Vz8EQk/",
        "cover": "https://i0.hdslb.com/bfs/archive/a7428b18773ff892e541a56013e775a378662992.jpg",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2025-05-29",
        "checkedAt": "2026-11-16",
        "scope": "vivo S30 系列体验，覆盖 S30 与 S30 Pro mini"
      },
      {
        "title": "硬件≠体验?! vivo S30 Pro mini 10天使用，实话实说!",
        "url": "https://www.bilibili.com/video/BV1Zo7pzWEHJ/",
        "cover": "https://i2.hdslb.com/bfs/archive/6929ff96fb1925c152ca27ca6c7785f4a8187f03.jpg",
        "platform": "哔哩哔哩",
        "author": "小猪隊长",
        "publishedAt": "2025-05-30",
        "checkedAt": "2026-11-16"
      },
      {
        "title": "自费拿下! vivo S30 Pro mini好用吗？对比X200pm怎么说？优缺点都有啥？一期视频全拿下",
        "url": "https://www.bilibili.com/video/BV1gaMgzDE9o/",
        "cover": "https://i0.hdslb.com/bfs/archive/c34c326ab0dbf008520ff130ea745b0e1d1a9850.jpg",
        "platform": "哔哩哔哩",
        "author": "盐酸HClknight",
        "publishedAt": "2025-06-13",
        "checkedAt": "2026-11-16",
        "scope": "vivo S30 Pro mini 自费体验，与 X200 Pro mini 对比"
      }
    ]
  },
  {
    "id": "honor-win",
    "processor_id": "sd8elite5",
    "category": "手机",
    "name": "荣耀 WIN",
    "brand": "荣耀 HONOR",
    "tags": [
      "第五代骁龙8至尊版",
      "10000mAh",
      "100W",
      "80W无线",
      "内置风扇",
      "IP69K",
      "游戏手机"
    ],
    "specs": {
      "处理器": "第五代骁龙8至尊版（2+6全大核，Adreno GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X（16GB版10.7Gbps）+ 256/512GB UFS 4.1",
      "屏幕": "6.83″ OLED，2800×1272，185Hz LTPS，6000nit局部峰值亮度，5920Hz PWM调光，圆偏振光2.0，1.4mm四等边",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 索尼LYT700 ƒ/1.95（OIS，CIPA 5.0，24mm）+ 1200万超广角 ƒ/2.2（112°，16mm，微距AF）+ 5000万长焦 索尼IMX856 ƒ/2.4（3×光学变焦，68mm，OIS）",
      "前置摄像头": "5000万像素 ƒ/2.0（90°）",
      "--- 充电规格 ---": "",
      "电池容量": "10000mAh（青海湖电池，910Wh/L，15%硅含量）",
      "有线快充": "100W（67分钟充满）",
      "无线快充": "80W",
      "反向充电": "27W有线反充 + 无线反向充电",
      "PD协议": "PD 18W",
      "PPS协议": "100W PPS",
      "UFCS": "40W UFCS",
      "标配充电器": "100W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7（802.11be），蓝牙6.0，NFC，红外遥控，USB 2.0",
      "散热": "东风涡轮散热（25000转/分钟防水防尘风扇）+ 3D蝶翼VC",
      "尺寸": "163.1 × 76.6 × 8.3 mm",
      "重量": "229 g",
      "防水防尘": "IP68 + IP69 + IP69K",
      "配色": "指定赢（银白）、不怕蓝、快开黑",
      "出厂系统": "MagicOS 10（Android 16）"
    },
    "price": "3999 元起（12+256GB）",
    "release_date": "2025-12-26",
    "notes": "电竞旗舰，内置25000转防水防尘风扇；10000mAh青海湖电池+100W有线+80W无线；IP69K最高防护；第五代骁龙8至尊版；185Hz 1.5K直屏",
    "reviews": [
      {
        "title": "荣耀WIN上手体验：10000mAh大电池+风扇的西装暴徒！",
        "url": "https://www.bilibili.com/video/BV1mFBiBkE8z/",
        "cover": "https://i0.hdslb.com/bfs/archive/e91ef6e6806264e20c223cd33d77ac5f8ce61423.jpg",
        "platform": "哔哩哔哩",
        "author": "极客湾Geekerwan",
        "publishedAt": "2025-12-26",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "「小白」荣耀WIN测评：续航性能都耀赢？",
        "url": "https://www.bilibili.com/video/BV1iRBDBwELR/",
        "cover": "https://i0.hdslb.com/bfs/archive/066c18c46df3c8a011b75a59d6912aabd23b8477.jpg",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2025-12-26",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "honor-win-rt",
    "processor_id": "sd8elite",
    "category": "手机",
    "name": "荣耀 WIN RT",
    "brand": "荣耀 HONOR",
    "tags": [
      "骁龙8至尊版",
      "10000mAh",
      "100W",
      "内置风扇",
      "IP69K",
      "游戏手机"
    ],
    "specs": {
      "处理器": "骁龙8至尊版（2+6全大核，Adreno 830 GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X Ultra（9600Mbps）+ 256/512GB UFS 4.1",
      "屏幕": "6.83″ OLED，2800×1272，185Hz LTPS，6000nit局部峰值亮度，5920Hz PWM调光，圆偏振光2.0，1.4mm四等边",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 索尼LYT700 ƒ/1.95（OIS，CIPA 5.0，24mm）+ 1200万超广角 ƒ/2.2（112°，16mm，微距AF）",
      "前置摄像头": "5000万像素 ƒ/2.0（90°）",
      "--- 充电规格 ---": "",
      "电池容量": "10000mAh（青海湖电池，910Wh/L，15%硅含量）",
      "有线快充": "100W",
      "无线快充": "不支持",
      "反向充电": "27W有线反充",
      "PD协议": "PD 18W",
      "PPS协议": "100W PPS",
      "UFCS": "40W UFCS",
      "标配充电器": "100W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7（802.11be），蓝牙6.0，NFC，红外遥控，USB 2.0",
      "散热": "东风涡轮散热（25000转/分钟防水防尘风扇）+ 3D蝶翼VC",
      "尺寸": "163.1 × 76.6 × 8.3 mm",
      "重量": "225 g",
      "防水防尘": "IP68 + IP69 + IP69K",
      "配色": "快开黑、指定赢、不怕蓝",
      "出厂系统": "MagicOS 10（Android 16）"
    },
    "price": "2699 元起（12+256GB）",
    "release_date": "2025-12-26",
    "notes": "电竞旗舰RT版，骁龙8至尊版；10000mAh青海湖电池+100W有线；内置防水防尘风扇；IP69K最高防护；185Hz 1.5K直屏；无长焦和无线充电",
    "reviews": [
      {
        "title": "全网都在吹，到底行不行？荣耀WIN RT全面评测 vs K90、Ace6、Neo11 | 大米评测",
        "url": "https://www.bilibili.com/video/BV1W4rkBFE9P/",
        "cover": "https://i0.hdslb.com/bfs/archive/def893ad6c28f7622253e432b2684d900c149ea6.jpg",
        "platform": "哔哩哔哩",
        "author": "大米评测",
        "publishedAt": "2026-01-16",
        "checkedAt": "2026-11-07",
        "scope": "荣耀WIN RT 全面评测，附 K90、Ace6、Neo11 对比"
      }
    ]
  },
  {
    "id": "redmi-k80",
    "processor_id": "sd8g3",
    "price": "1999元起",
    "release_date": "2024-11-27",
    "category": "手机",
    "name": "REDMI K80",
    "brand": "小米 Xiaomi",
    "tags": [
      "第三代骁龙8",
      "90W",
      "6550mAh",
      "2K护眼直屏",
      "3D超声波指纹",
      "IP68"
    ],
    "specs": {
      "处理器": "第三代骁龙8（台积电4nm，八核，最高3.3GHz + Adreno GPU + 高通AI引擎）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X + 256/512GB/1TB UFS 4.0",
      "屏幕": "6.67″ AMOLED，3200×1440，120Hz，480Hz触控采样，2560Hz瞬时触控，全程DC调光，P3广色域，1800nit全局亮度，3200nit峰值亮度，康宁大猩猩玻璃7i",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 光影猎人800 ƒ/1.6（OIS，4in1 2.0μm融合像素）+ 800万超广角，Xiaomi AISP计算摄影",
      "前置摄像头": "2000万像素",
      "--- 充电规格 ---": "",
      "电池容量": "6550mAh（typ）/ 6410mAh（min）小米澎湃P3+G1芯片",
      "有线快充": "90W 小米澎湃有线秒充（支持QC3+/PD2.0/PD3.0）",
      "无线快充": "不支持",
      "反向充电": "不支持",
      "PD协议": "PD 3.0 / PD 2.0",
      "PPS协议": "不支持",
      "QC协议": "QC3+ / QC3.0 / QC2.0",
      "UFCS": "支持融合快充",
      "标配充电器": "90W充电器套装（MDY-16-EC）",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，Bluetooth 5.4（LDAC/LHDC 5.0/aptX Adaptive），NFC，红外遥控，USB 3.2 Gen1",
      "卫星定位": "北斗B1I+B1C+B2a / GPS:L1+L5 / Galileo:E1+E5a / GLONASS:G1 / QZSS:L1+L5 / NavIC:L5",
      "指纹解锁": "3D超声波屏下指纹（支持湿手触控）",
      "尺寸": "160.26 × 74.95 × 8.12 mm",
      "重量": "206 g",
      "防水防尘": "IP68（最深2.5米）",
      "配色": "雪岩白 / 玄夜黑 / 山峦青 / 汐月蓝",
      "出厂系统": "Xiaomi HyperOS 2 / Xiaomi HyperOS 3"
    },
    "notes": "K系列标准版，第三代骁龙8；6550mAh+90W；2K 6.67英寸护眼直屏，峰值3200nit；光影猎人800主摄+OIS；3D超声波指纹；IP68 2.5米防水"
  },
  {
    "id": "redmi-k80-ultra",
    "processor_id": "dimensity-9400-plus",
    "category": "手机",
    "name": "REDMI K80 至尊版",
    "brand": "小米 Xiaomi",
    "tags": [
      "天玑9400+",
      "D2独显芯片",
      "100W",
      "7410mAh",
      "144Hz电竞屏",
      "IP68"
    ],
    "specs": {
      "处理器": "天玑9400+（台积电3nm，八核，最高3.73GHz + Immortalis-G925 MC12 GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X + 256/512GB/1TB UFS 4.1",
      "屏幕": "6.83″ AMOLED，2772×1280，144Hz，480Hz触控采样，2560Hz瞬时触控，全程DC调光，P3广色域，3200nit峰值亮度，小米龙晶玻璃",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 光影猎人800 ƒ/1.88（OIS，4in1 2.0μm融合像素）+ 800万超广角，Xiaomi AISP计算摄影",
      "前置摄像头": "2000万像素",
      "--- 充电规格 ---": "",
      "电池容量": "7410mAh（typ）/ 7270mAh（min）小米金沙江电池",
      "有线快充": "100W 小米澎湃有线秒充（支持PD2.0/PD3.0）",
      "无线快充": "不支持",
      "反向充电": "不支持",
      "PD协议": "PD 3.0 / PD 2.0",
      "PPS协议": "不支持",
      "QC协议": "（待确认）",
      "UFCS": "支持融合快充",
      "标配充电器": "120W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，Bluetooth 5.4（LDAC/LHDC 5.0），NFC，红外遥控，USB 3.2 Gen1",
      "卫星定位": "北斗B1I+B1C+B2a+B2b / GPS:L1+L5 / Galileo:E1+E5a+E5b / GLONASS:G1 / QZSS:L1+L5 / NavIC:L5",
      "指纹解锁": "3D超声波屏下指纹（支持湿手触控）",
      "散热": "6500mm² 冰封循环冷泵散热",
      "尺寸": "163.08 × 77.93 × 8.18 mm",
      "重量": "219 g",
      "防水防尘": "IP68",
      "配色": "砂岩灰 / 月岩白 / 云杉绿 / 冰锋蓝",
      "出厂系统": "Xiaomi HyperOS 2"
    },
    "price": "2499元起",
    "release_date": "2025-06-26",
    "notes": "K系列顶配旗舰，天玑9400+ + D2独显；7410mAh+100W；6.83寸144Hz 1.5K电竞屏，峰值3200nit；光影猎人800主摄；3D超声波指纹；6500mm²冰封循环冷泵",
    "reviews": [
      {
        "title": "「小白」红米K80 至尊版测评：这次调校如何？",
        "url": "https://www.bilibili.com/video/BV1vBNnz1EbE/",
        "cover": "https://i2.hdslb.com/bfs/archive/6ad03e7dd16bcf96236cac785289b776f8cabb6c.jpg",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2025-06-19",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "redmi-k90",
    "processor_id": "sd8elite",
    "category": "手机",
    "name": "REDMI K90",
    "brand": "小米 Xiaomi",
    "tags": [
      "骁龙8至尊版",
      "100W",
      "7100mAh",
      "IP68",
      "BOSE调音"
    ],
    "specs": {
      "处理器": "骁龙8至尊版（2+6全大核，Adreno 830 GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X + 256/512GB UFS 4.0",
      "屏幕": "6.59″ OLED，2510×1156，120Hz，M10发光材料，全亮度DC调光，小米龙晶玻璃",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 光影猎人800 ƒ/1.88（OIS）+ 800万超广角 ƒ/2.2 + 5000万长焦 ƒ/2.2（2×光学变焦）",
      "前置摄像头": "2000万像素",
      "--- 充电规格 ---": "",
      "电池容量": "7100mAh（小米金沙江电池）",
      "有线快充": "100W 小米澎湃有线秒充",
      "无线快充": "不支持",
      "反向充电": "不支持",
      "PD协议": "PD 3.0",
      "PPS协议": "100W PPS（3.3-20V/5A）",
      "QC协议": "QC2.0、QC3.0、QC3+",
      "UFCS": "支持融合快充",
      "标配充电器": "100W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙5.4，NFC，红外遥控，USB 2.0",
      "尺寸": "159.3 × 74.6 × 7.9 mm",
      "重量": "206 g",
      "防水防尘": "IP68",
      "配色": "黑色、白色、浅紫色",
      "出厂系统": "Xiaomi HyperOS 3"
    },
    "price": "2599 元起（12+256GB）",
    "release_date": "2025-10-23",
    "notes": "K系列标准版，骁龙8至尊版（上代）；7100mAh+100W；6.59英寸黄金尺寸直屏；BOSE联合调音对称双扬；光影猎人800主摄+2×长焦"
  },
  {
    "id": "redmi-k90-pro-max",
    "processor_id": "sd8elite5",
    "category": "手机",
    "name": "REDMI K90 Pro Max",
    "brand": "小米 Xiaomi",
    "tags": [
      "第五代骁龙8至尊版",
      "100W",
      "50W无线",
      "7560mAh",
      "潜望长焦",
      "BOSE调音",
      "IP68"
    ],
    "specs": {
      "处理器": "第五代骁龙8至尊版（2+6全大核，Adreno GPU + D2独显芯片）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X（9600Mbps）+ 256/512GB/1TB UFS 4.1",
      "屏幕": "6.9″ OLED，2608×1200，120Hz LTPS，M10发光材料，3500nit局部峰值亮度，全亮度DC调光，小米龙晶玻璃",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 光影猎人950 ƒ/1.67（OIS，1/1.31英寸，23mm）+ 5000万超广角 ƒ/2.4（17mm）+ 5000万潜望长焦 ƒ/3.0（115mm，5×光学变焦，OIS）",
      "前置摄像头": "3200万像素 ƒ/2.2",
      "--- 充电规格 ---": "",
      "电池容量": "7560mAh（小米金沙江电池，881Wh/L，16%硅含量）",
      "有线快充": "100W 小米澎湃有线秒充",
      "无线快充": "50W 小米澎湃无线秒充",
      "反向充电": "22.5W有线反充 + 22.5W无线反充",
      "PD协议": "PD 3.0",
      "PPS协议": "100W PPS（3.3-20V/5A）",
      "QC协议": "QC2.0、QC3.0、QC3+",
      "UFCS": "支持融合快充",
      "标配充电器": "100W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙5.4，NFC，红外遥控，USB 3.2 Gen1（5Gbps），DP视频输出",
      "散热": "6700mm² VC均热板（双阶凸台环冷泵）",
      "尺寸": "163.33 × 77.82 × 7.9 mm",
      "重量": "218 g（玻璃版）/ 220 g（丹宁科纳皮版）",
      "防水防尘": "IP68 + IP69",
      "配色": "流金白、黑色、丹宁蓝、冠军版",
      "出厂系统": "Xiaomi HyperOS 3"
    },
    "price": "3999 元起（12+256GB）",
    "release_date": "2025-10-23",
    "notes": "K系列旗舰；第五代骁龙8至尊版+D2独显；光影猎人950 1/1.31英寸主摄+5×潜望长焦；7560mAh+100W有线+50W无线；BOSE 2.1声道三扬声器；超声波指纹",
    "reviews": [
      {
        "title": "「小白」REDMI K90 Pro Max全面测评：KO大哥？",
        "url": "https://www.bilibili.com/video/BV17psBzEExk/",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2025-10-23",
        "cover": "http://i2.hdslb.com/bfs/archive/17825befd9c898f1fb63248647d5d1719c9651b1.jpg"
      }
    ]
  },
  {
    "id": "redmi-k90-max",
    "processor_id": "dimensity-9500",
    "category": "手机",
    "name": "REDMI K90 Max",
    "brand": "小米 Xiaomi",
    "tags": [
      "天玑9500",
      "100W",
      "8550mAh",
      "内置风扇",
      "165Hz",
      "BOSE调音",
      "IP68"
    ],
    "specs": {
      "处理器": "天玑9500（全大核 + Mali-G1 Ultra MC12 GPU + D2独显芯片）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X + 256/512GB/1TB UFS 4.1",
      "屏幕": "6.83″ OLED，2608×1200，165Hz LTPS，M10发光材料，全亮度DC调光，1nit低亮度",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 ƒ/1.88（OIS）+ 800万超广角 ƒ/2.2",
      "前置摄像头": "2000万像素",
      "--- 充电规格 ---": "",
      "电池容量": "8550mAh（单电芯）",
      "有线快充": "100W",
      "无线快充": "不支持",
      "反向充电": "不支持",
      "PD协议": "PD 3.0",
      "PPS协议": "100W PPS",
      "QC协议": "QC2.0、QC3.0、QC3+",
      "UFCS": "支持融合快充",
      "标配充电器": "100W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙5.4，NFC，红外遥控",
      "散热": "内置风扇（独立密闭风道、全金属轴承）+ VC均热板",
      "尺寸": "162.5 × 77.5 × 8.5 mm",
      "重量": "227 g",
      "防水防尘": "IP66 + IP68 + IP69",
      "配色": "暗影黑、天际蓝",
      "出厂系统": "Xiaomi HyperOS 3"
    },
    "price": "3499 元起（12+256GB）",
    "release_date": "2026-04-21",
    "notes": "小米首款内置风扇散热手机；天玑9500+D2独显；8550mAh超大电池+100W快充；165Hz超高刷；BOSE调音双扬；无长焦镜头"
  },
  {
    "id": "huawei-pura90",
    "processor_id": "kirin-9010s",
    "category": "手机",
    "name": "华为 Pura90",
    "brand": "华为 Huawei",
    "tags": [
      "麒麟9010S",
      "100W有线",
      "50W无线",
      "6500mAh",
      "潜望长焦",
      "IP68",
      "鸿蒙OS 5",
      "三折铰链"
    ],
    "specs": {
      "处理器": "麒麟9010S（中芯国际 N+2 7nm，7核架构）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5 + 256/512GB ROM",
      "屏幕": "6.8英寸 OLED，2856×1320，120Hz，1.5K分辨率，1800nit峰值亮度",
      "--- 相机 ---": "",
      "后置摄像头": "5000万像素超感知主摄（RYYB，F/1.4-F/4.0可变光圈，OIS）+ 1250万像素超广角（120°视角）+ 5000万像素潜望式长焦（10倍光学变焦，OIS）",
      "前置摄像头": "13000万像素超广角（支持人脸解锁）",
      "--- 充电规格 ---": "",
      "电池容量": "6500mAh",
      "有线快充": "100W 有线超级快充",
      "无线快充": "50W 无线超级快充",
      "反向充电": "7.5W 无线反向充电",
      "PD协议": "PD 3.0",
      "PPS协议": "支持",
      "UFCS": "支持融合快充",
      "标配充电器": "100W超级快充充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 6E，蓝牙5.3，NFC，卫星通信（北斗+GPS）",
      "尺寸": "163.3 × 75.3 × 7.2 mm",
      "重量": "215 g",
      "防水防尘": "IP68",
      "配色": "玄黑、皓白、樱雪粉、青山黛",
      "出厂系统": "鸿蒙OS 5.0"
    },
    "price": "4699 元起（12+256GB）",
    "release_date": "2026-04-20",
    "notes": "标准版；麒麟9010S中端SoC；6500mAh+100W有线+50W无线；5000万可变光圈主摄+10倍潜望长焦；三折屏设计",
    "reviews": []
  },
  {
    "id": "huawei-pura90-pro",
    "processor_id": "kirin-9030s",
    "category": "手机",
    "name": "华为 Pura90 Pro",
    "brand": "华为 Huawei",
    "tags": [
      "麒麟9030S",
      "66W有线",
      "80W无线",
      "6000mAh",
      "可变光圈",
      "微距长焦",
      "IP68",
      "鸿蒙OS 5",
      "卫星通信"
    ],
    "specs": {
      "处理器": "麒麟9030S（中芯国际 N+2 7nm，9核架构）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X + 256/512GB/1TB ROM",
      "屏幕": "6.6英寸 OLED，2760×1256，120Hz，1.5K分辨率，1800nit峰值亮度，LTPO",
      "--- 相机 ---": "",
      "后置摄像头": "5000万像素超感知主摄（RYYB，F/1.4-F/4.0十档可变光圈，OIS）+ 1250万像素超广角（120°视角）+ 5000万像素超微距长焦（50倍数字变焦，OIS）",
      "前置摄像头": "13000万像素超广角（支持人脸解锁）",
      "--- 充电规格 ---": "",
      "电池容量": "6000mAh",
      "有线快充": "66W 有线超级快充",
      "无线快充": "80W 无线超级快充",
      "反向充电": "7.5W 无线反向充电",
      "PD协议": "PD 3.0",
      "PPS协议": "支持",
      "UFCS": "支持融合快充",
      "标配充电器": "66W超级快充充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙5.4，NFC，卫星通信（北斗+GPS+GLONASS+Galileo）",
      "尺寸": "161.5 × 75.5 × 8.3 mm",
      "重量": "230 g",
      "防水防尘": "IP68",
      "配色": "玄黑、皓白、樱雪粉、青山黛、星河银",
      "出厂系统": "鸿蒙OS 5.0"
    },
    "price": "5499 元起（12+256GB）",
    "release_date": "2026-04-20",
    "notes": "Pro版；麒麟9030S旗舰SoC；6000mAh+66W有线+80W无线；5000万十档可变光圈主摄+超微距长焦；卫星通信；影像专用芯片",
    "reviews": [
      {
        "title": "「小白」华为Pura 90 Pro全系体验：这颜色 够吸睛！",
        "url": "https://www.bilibili.com/video/BV1DLoTByEhe/",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2026-04-20",
        "cover": "http://i2.hdslb.com/bfs/archive/348ea45a0a73cbcd8967cc966de2999622df8d8a.jpg"
      }
    ]
  },
  {
    "id": "huawei-pura90-pro-max",
    "processor_id": "kirin-9030s",
    "category": "手机",
    "name": "华为 Pura90 Pro Max",
    "brand": "华为 Huawei",
    "tags": [
      "麒麟9030S",
      "100W有线",
      "80W无线",
      "6000mAh",
      "2亿像素",
      "可变光圈",
      "潜望长焦",
      "IP68",
      "鸿蒙OS 5",
      "卫星通信"
    ],
    "specs": {
      "处理器": "麒麟9030S（中芯国际 N+2 7nm，9核架构）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "16GB LPDDR5X + 512GB/1TB ROM",
      "屏幕": "6.9英寸 OLED，2880×1308，120Hz，1.5K分辨率，2000nit峰值亮度，LTPO",
      "--- 相机 ---": "",
      "后置摄像头": "2亿像素超感知主摄（F/1.4-F/4.0可变光圈，OIS）+ 4000万像素超广角（120°视角，微距）+ 5000万像素潜望式长焦（10倍光学变焦，OIS）",
      "前置摄像头": "13000万像素超广角（支持3D人脸解锁）",
      "--- 充电规格 ---": "",
      "电池容量": "6000mAh",
      "有线快充": "100W 有线超级快充",
      "无线快充": "80W 无线超级快充",
      "反向充电": "7.5W 无线反向充电",
      "PD协议": "PD 3.0",
      "PPS协议": "支持",
      "UFCS": "支持融合快充",
      "标配充电器": "100W超级快充充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙5.4，NFC，卫星通信（北斗+GPS+GLONASS+Galileo+北斗BDS-3）",
      "尺寸": "165.0 × 77.3 × 8.7 mm",
      "重量": "240 g",
      "防水防尘": "IP68",
      "配色": "玄黑、皓白、樱雪粉、青山黛、星河银、曜石黑",
      "出厂系统": "鸿蒙OS 5.0"
    },
    "price": "6499 元起（16+512GB）",
    "release_date": "2026-04-20",
    "notes": "Pro Max版；麒麟9030S旗舰SoC；6000mAh+100W有线+80W无线；2亿像素主摄+10倍潜望长焦；卫星通信；影像旗舰",
    "reviews": [
      {
        "title": "「小白」华为 Pura 90 Pro Max测评：XMAGE智拍新体验？",
        "url": "https://www.bilibili.com/video/BV1VGoXB5EnW/",
        "platform": "B站",
        "author": "小白测评",
        "publishedAt": "2026-04-27",
        "cover": "https://i2.hdslb.com/bfs/archive/e02c2a37a3315fdbec2a8012a3de2a5f75ee492e.jpg",
        "checkedAt": "2026-11-06"
      }
    ]
  },
  {
    "id": "redmi-k80-pro",
    "processor_id": "sd8elite",
    "category": "手机",
    "name": "REDMI K80 Pro",
    "brand": "小米 Xiaomi",
    "tags": [
      "骁龙8至尊版",
      "120W",
      "50W无线",
      "6000mAh",
      "IP68",
      "光影猎人800"
    ],
    "specs": {
      "处理器": "骁龙8至尊版（2+6全大核，Adreno 830 GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X + 256/512GB/1TB UFS 4.0",
      "屏幕": "6.67\" OLED，3200×1440，120Hz，全程DC调光，小米龙晶玻璃",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 光影猎人800 ƒ/1.63（OIS）+ 3200万超广角 + 5000万长焦（2.5×光学变焦）",
      "前置摄像头": "2000万像素",
      "--- 充电规格 ---": "",
      "电池容量": "6000mAh（小米金沙江电池）",
      "有线快充": "120W 小米澎湃有线秒充",
      "无线快充": "50W 小米澎湃无线秒充",
      "反向充电": "支持10W无线反向充电",
      "PD协议": "PD 3.0，最高约27W",
      "PPS协议": "PPS，最高约27W",
      "QC协议": "QC 4+",
      "UFCS": "支持融合快充",
      "标配充电器": "120W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙5.4，NFC，红外遥控，USB 2.0",
      "尺寸": "160.26 × 74.95 × 8.39 mm",
      "重量": "221 g",
      "防水防尘": "IP68",
      "配色": "黑色、白色、青色",
      "出厂系统": "Xiaomi HyperOS 2"
    },
    "price": "3299元起",
    "release_date": "2024-11-27",
    "notes": "K系列旗舰，骁龙8至尊版+光影猎人800主摄；6000mAh+120W；IP68",
    "reviews": [
      {
        "title": "「小白」REDMI K80 Pro测评：影像元年？",
        "url": "https://www.bilibili.com/video/BV12BB9YcEMf/",
        "cover": "https://i0.hdslb.com/bfs/archive/7e1cd9664319cbe4bfd8cbe823372c42e857e9f8.jpg",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2024-11-27",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "redmi-note-15",
    "processor_id": "sd6g3",
    "category": "手机",
    "name": "REDMI Note 15",
    "brand": "小米 Xiaomi",
    "tags": [
      "第三代骁龙6",
      "45W",
      "5800mAh",
      "OLED",
      "IP66",
      "2025"
    ],
    "specs": {
      "处理器": "第三代骁龙6（4nm，八核最高2.4GHz）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "6/8/12GB LPDDR4X + 128/256GB UFS 2.2",
      "屏幕": "6.77″ OLED，2392×1080，120Hz刷新率，3200nit峰值亮度",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄（光影猎人400，1/2.88″，ƒ/1.8）+ 200万景深",
      "前置摄像头": "800万像素",
      "--- 充电规格 ---": "",
      "电池容量": "5800mAh（小米金沙江电池）",
      "有线快充": "45W 有线快充",
      "无线快充": "不支持",
      "反向充电": "不支持",
      "PD协议": "PD",
      "UFCS": "不支持",
      "标配充电器": "45W充电器",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 5，蓝牙5.1",
      "尺寸": "164 × 75.42 × 7.35 mm",
      "重量": "178 g",
      "防水防尘": "IP66",
      "配色": "子夜黑、星辉白、天青蓝、车厘子红",
      "出厂系统": "Xiaomi HyperOS 2",
      "PPS协议": "不支持",
      "QC协议": "不支持"
    },
    "price": "999元起（6+128GB）",
    "release_date": "2025-08-21",
    "notes": "千元入门5G；7.35mm轻薄机身；5800mAh大电池；300%大音量"
  },
  {
    "id": "redmi-note-15-pro",
    "processor_id": "dimensity-7400-ultra",
    "category": "手机",
    "name": "REDMI Note 15 Pro",
    "brand": "小米 Xiaomi",
    "tags": [
      "天玑7400-Ultra",
      "45W",
      "7000mAh",
      "1.5K直屏",
      "IP68",
      "2025"
    ],
    "specs": {
      "处理器": "天玑7400-Ultra（4nm，八核最高2.6GHz，Mali-G615 MC2）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8/12GB LPDDR4X + 256/512GB UFS 2.2",
      "屏幕": "6.83″ OLED直屏，2772×1280，120Hz刷新率，3200nit峰值亮度，3840Hz PWM+DC调光，小米龙晶玻璃",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄（索尼LYT-600，OIS，1/1.95″，ƒ/1.5）+ 5000万长焦（2.5X光学变焦）+ 800万超广角（112°）",
      "前置摄像头": "2000万像素",
      "--- 充电规格 ---": "",
      "电池容量": "7000mAh（小米金沙江电池）",
      "有线快充": "45W 有线快充",
      "无线快充": "不支持",
      "反向充电": "22.5W有线反充",
      "PD协议": "PD",
      "UFCS": "支持融合快充",
      "标配充电器": "45W充电器",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 6，蓝牙5.4，NFC，红外遥控",
      "尺寸": "163.61 × 78.09 × 7.78 mm",
      "重量": "210.6 g",
      "防水防尘": "IP66/IP68/IP69/IP69K",
      "配色": "子夜黑、云霞紫、天青蓝、雪松白、车厘子红",
      "出厂系统": "Xiaomi HyperOS 2",
      "PPS协议": "不支持",
      "QC协议": "不支持"
    },
    "price": "1399元起（8+256GB）",
    "release_date": "2025-08-21",
    "notes": "直屏小金刚；7000mAh+45W；天玑7400-Ultra；小米龙晶玻璃；400%立体声大音量"
  },
  {
    "id": "redmi-note-15-pro-plus",
    "processor_id": "sd7sg4",
    "category": "手机",
    "name": "REDMI Note 15 Pro+",
    "brand": "小米 Xiaomi",
    "tags": [
      "第四代骁龙7s",
      "90W",
      "7000mAh",
      "1.5K曲屏",
      "2亿长焦",
      "IP68",
      "卫星通信",
      "2025"
    ],
    "specs": {
      "处理器": "第四代骁龙7s（4nm，1×2.7GHz+3×2.4GHz+4×1.8GHz，Adreno 810）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR4X + 256/512GB UFS 2.2",
      "屏幕": "6.83″ OLED全等深微曲屏，2772×1280，120Hz刷新率，3200nit峰值亮度，DC+3840Hz PWM调光，小米龙晶玻璃",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄（光影猎人800，OIS，1/1.55″）+ 5000万长焦（2.5X）+ 800万超广角",
      "前置摄像头": "3200万像素",
      "--- 充电规格 ---": "",
      "电池容量": "7000mAh（小米金沙江电池）",
      "有线快充": "90W 小米澎湃有线秒充",
      "无线快充": "不支持",
      "反向充电": "22.5W有线反充",
      "PD协议": "PD 3.0",
      "UFCS": "支持融合快充",
      "标配充电器": "90W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 6，蓝牙5.4，NFC，红外遥控，澎湃T1s信号增强芯片，公里级无网通话",
      "尺寸": "163.34 × 78.31 × 7.91 mm",
      "重量": "210.8 g",
      "防水防尘": "IP66/IP68/IP69/IP69K",
      "配色": "子夜黑、天青蓝、雪松白、烟霞紫、摩卡棕",
      "出厂系统": "Xiaomi HyperOS 2",
      "PPS协议": "不支持",
      "QC协议": "QC 3.0+"
    },
    "price": "1899元起（12+256GB）",
    "release_date": "2025-08-21",
    "notes": "首发第四代骁龙7s；7000mAh+90W；2.5X光学长焦；冰封循环冷泵；北斗卫星消息版可选；5200mm²冷泵"
  },
  {
    "id": "redmi-turbo-5",
    "processor_id": "dimensity-8500-ultra",
    "category": "手机",
    "name": "REDMI Turbo 5",
    "brand": "小米 Xiaomi",
    "tags": [
      "天玑8500-Ultra",
      "100W",
      "7560mAh",
      "1.5K直屏",
      "超声波指纹",
      "IP68",
      "2026"
    ],
    "specs": {
      "处理器": "天玑8500-Ultra（台积电4nm，1×3.4GHz+3×3.2GHz+4×2.2GHz A725全大核，Mali-G720 MC8 GPU）",
      "内存/存储": "12/16GB LPDDR5X Ultra + 256/512GB UFS 4.1",
      "屏幕": "6.59英寸 AMOLED直屏，2756×1268（1.5K），120Hz刷新率，480Hz触控采样率，峰值亮度3500nit，3840Hz PWM+DC调光，12bit色深（687亿色），DCI-P3广色域，HDR10+/Dolby Vision",
      "后置摄像头": "5000万主摄（索尼IMX882，OIS，ƒ/1.5，1/1.95″，6P镜头）+ 800万超广角（f/2.2，5P镜头）",
      "前置摄像头": "2000万像素（f/2.2，4P镜头）",
      "电池容量": "7560mAh",
      "有线快充": "100W 小米澎湃有线秒充",
      "无线快充": "不支持",
      "反向充电": "27W有线反向充电",
      "PD协议": "PD 3.0",
      "PPS协议": "100W PPS",
      "QC协议": "QC 3.0+",
      "UFCS": "支持融合快充",
      "标配充电器": "100W超低功耗氮化镓充电器（兼容PD充电协议）",
      "网络与连接": "5G双卡双待，Wi-Fi 6，蓝牙5.4，NFC，红外遥控",
      "散热": "5300mm² 双阶凸台LHP冰封循环冷泵",
      "尺寸": "157.5 × 75.2 × 8.18 mm",
      "重量": "204 g",
      "防水防尘": "IP66/IP68/IP69/IP69K",
      "配色": "祥云白、暗影黑、浅海青",
      "出厂系统": "Xiaomi HyperOS 3"
    },
    "price": "1999元起（12+256GB）",
    "release_date": "2026-01-29",
    "notes": "2K档性能机，天玑8500-Ultra全球首发；7560mAh金沙江电池+100W秒充；索尼IMX882大光圈主摄；金属中框+玻璃背板；满级防水"
  },
  {
    "id": "redmi-turbo-5-max",
    "processor_id": "dimensity-9500s",
    "category": "手机",
    "name": "REDMI Turbo 5 Max",
    "brand": "小米 Xiaomi",
    "tags": [
      "天玑9500s",
      "100W",
      "9000mAh",
      "1.5K直屏",
      "超声波指纹",
      "IP68",
      "2026"
    ],
    "specs": {
      "处理器": "天玑9500s（台积电3nm，1×3.73GHz X925+3×3.3GHz X4+4×2.4GHz A720全大核，Immortalis-G925 MC12 GPU，第八代NPU 890）",
      "内存/存储": "12/16GB LPDDR5X Ultra + 256/512GB/1TB UFS 4.1",
      "屏幕": "6.83英寸 AMOLED直屏，2772×1280（1.5K），120Hz刷新率，480Hz触控采样率，峰值亮度3500nit，3840Hz PWM+DC调光，12bit色深（687亿色），DCI-P3广色域，HDR10+/Dolby Vision，3D超声波指纹",
      "后置摄像头": "5000万主摄（光影猎人600，OIS，ƒ/1.5，1/1.95″，6P镜头）+ 800万超广角（1/4″，ƒ/2.2，5P镜头）",
      "前置摄像头": "2000万像素（1/4″，ƒ/2.2，4P镜头）",
      "电池容量": "9000mAh",
      "有线快充": "100W 小米澎湃有线秒充",
      "无线快充": "不支持",
      "反向充电": "27W有线反向充电",
      "PD协议": "PD 3.0",
      "PPS协议": "100W PPS",
      "QC协议": "QC 3.0+",
      "UFCS": "支持融合快充",
      "标配充电器": "100W超低功耗氮化镓充电器（兼容PD充电协议）",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙5.4，NFC，红外遥控",
      "散热": "5800mm² 3D循环冷泵",
      "尺寸": "162.99 × 77.93 × 8.15 mm",
      "重量": "219 g",
      "防水防尘": "IP66/IP68/IP69/IP69K",
      "配色": "阳光橙、海风蓝、祥云白、暗影黑",
      "出厂系统": "Xiaomi HyperOS 3"
    },
    "price": "2199元起（12+256GB）",
    "release_date": "2026-01-29",
    "notes": "Turbo系列首款Max机型；天玑9500s全球首发；9000mAh金沙江电池+100W秒充；光影猎人600主摄；Wi-Fi 7；3D超声波指纹；满级防水",
    "reviews": [
      {
        "title": "搭载天玑9500s REDMI Turbo 5 Max 日常游戏性能前瞻测试",
        "url": "https://www.bilibili.com/video/BV1arrfB9E7P/",
        "cover": "https://i0.hdslb.com/bfs/archive/8cbc4a938cd9e847d45324505a1abe74798f3cab.jpg",
        "platform": "哔哩哔哩",
        "author": "科技美学",
        "publishedAt": "2026-01-15",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "xiaomi-mix-flip-2",
    "processor_id": "sd8elite",
    "category": "手机",
    "name": "小米MIX Flip 2",
    "brand": "小米 Xiaomi",
    "tags": [
      "骁龙8至尊版",
      "67W",
      "50W无线",
      "徕卡",
      "IPX8",
      "折叠屏",
      "小折叠"
    ],
    "specs": {
      "处理器": "骁龙8至尊版（2×Oryon 超大核 4.32GHz + 6×Oryon 大核 3.53GHz，Adreno 830 GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X + 256/512GB/1TB UFS 4.1",
      "屏幕": "内屏：6.86″ AMOLED，2912×1224（1.5K），1-120Hz LTPO自适应刷新率，3200nit峰值亮度；外屏：4.01″ AMOLED，1392×1208（1.5K），120Hz刷新率，3200nit峰值亮度，龙晶玻璃2.0",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 f/1.7（光影猎人800，OIS防抖）+ 5000万超广角 f/2.2（115°FOV，微距），徕卡光学镜头",
      "前置摄像头": "3200万像素",
      "--- 充电规格 ---": "",
      "电池容量": "5165mAh（典型值）",
      "有线快充": "67W 小米澎湃有线秒充",
      "无线快充": "50W 小米澎湃无线秒充",
      "反向充电": "支持10W无线反向充电",
      "PD协议": "PD 3.0",
      "PPS协议": "PPS",
      "QC协议": "QC 4+",
      "UFCS": "不支持",
      "标配充电器": "67W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙5.4，NFC，红外遥控",
      "尺寸": "展开：166.89 × 73.8 × 7.57 mm；闭合：86.13 × 73.8 × 15.87 mm",
      "重量": "199 g",
      "防水防尘": "IPX8",
      "配色": "贝壳白、星云紫、梅子青、格子金",
      "出厂系统": "Xiaomi HyperOS 2"
    },
    "price": "5999 元起",
    "release_date": "2025-06-26",
    "notes": "小米小折叠旗舰，搭载骁龙8至尊版，4.01英寸超大外屏，5165mAh大电池，IPX8防水",
    "reviews": [
      {
        "title": "用了一个月小米MIX Flip 2之后，我有点儿没蚌住。。。【X.PIN】",
        "url": "https://www.bilibili.com/video/BV11KbQz3EwV/",
        "cover": "https://i0.hdslb.com/bfs/archive/f65077f9be5ed3b08c3197a5fb291137dc4904ea.jpg",
        "platform": "哔哩哔哩",
        "author": "差评硬件部",
        "publishedAt": "2025-07-25",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "oneplus-15",
    "image": "db/images/phones/oneplus-15.webp",
    "processor_id": "sd8elite5",
    "category": "手机",
    "name": "一加15",
    "brand": "一加 OnePlus",
    "tags": [
      "骁龙8至尊版Gen5",
      "120W",
      "50W无线",
      "7300mAh",
      "165Hz"
    ],
    "specs": {
      "处理器": "第五代骁龙8至尊版（2+6全大核，Adreno 830 GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X + 256/512GB/1TB UFS 4.0",
      "屏幕": "6.78″ AMOLED（BOE X3），2772×1272，165Hz，1.15mm四等边",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 f/1.8（OIS，索尼LYT-700）+ 5000万超广角 f/2.0 + 5000万3X潜望长焦 f/2.8（85mm）",
      "前置摄像头": "3200万像素 f/2.4",
      "--- 充电规格 ---": "",
      "电池容量": "7300mAh（典型值）",
      "有线快充": "120W 超级闪充",
      "无线快充": "50W 无线闪充",
      "反向充电": "支持",
      "PD协议": "PD 3.0",
      "PPS协议": "PPS",
      "QC协议": "QC 5",
      "UFCS": "支持",
      "标配充电器": "120W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙5.4，NFC，红外遥控，USB 3.2 Gen1",
      "尺寸": "约 162.8 × 76.5 × 8.18 mm",
      "重量": "约 211 g",
      "防水防尘": "IP65/IP68",
      "配色": "绝对黑、原色沙丘",
      "出厂系统": "ColorOS 16.0（Android 16）",
      "特色功能": "3D超声波指纹、LUMO影像、双扬声器"
    },
    "price": "4299 元起",
    "release_date": "2025-10-27",
    "notes": "全球首发骁龙8至尊版Gen5；7300mAh+120W+50W无线",
    "reviews": [
      {
        "title": "「小白」一加15全面测评：165Hz性能Ultra？",
        "url": "https://www.bilibili.com/video/BV1Eis2zrEdP/",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2025-10-27",
        "cover": "http://i0.hdslb.com/bfs/archive/bc5ec7d72d80d84f8941cd90b2f3d448d429c671.jpg"
      }
    ]
  },
  {
    "id": "xiaomi-17t",
    "processor_id": "dimensity-8500-ultra",
    "category": "手机",
    "name": "小米17T",
    "brand": "小米 Xiaomi",
    "tags": [
      "天玑8500-Ultra",
      "67W",
      "7000mAh",
      "徕卡",
      "5X潜望",
      "IP68"
    ],
    "specs": {
      "处理器": "天玑8500-Ultra（8核全大核 Cortex-A725 + Mali-G720 MC8 GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12GB LPDDR5X + 256/512GB UFS 4.1",
      "屏幕": "6.59″ OLED直屏，2756×1268（1.5K），120Hz，3500nit峰值亮度，3840Hz PWM调光",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 f/1.7（OIS，光影猎人800，1G+6P）+ 5000万徕卡5X潜望长焦 f/3.0（OIS，115mm）+ 1200万超广角 f/2.2（120°），徕卡光学Summilux",
      "前置摄像头": "3200万像素",
      "--- 充电规格 ---": "",
      "电池容量": "7000mAh（典型值）",
      "有线快充": "67W 小米澎湃有线秒充",
      "无线快充": "不支持",
      "反向充电": "支持22.5W有线反向充电",
      "PD协议": "PD 3.0 / PD 2.0",
      "PPS协议": "PPS，最高50W",
      "QC协议": "QC 4+",
      "UFCS": "不支持",
      "标配充电器": "67W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 6，蓝牙5.4，NFC，红外遥控，USB 2.0",
      "尺寸": "157.63 × 75.19 × 8.17 mm",
      "重量": "203 g",
      "防水防尘": "IP68",
      "配色": "黑色、冰莓紫、幻彩白",
      "出厂系统": "Xiaomi HyperOS 3"
    },
    "price": "2999 元起（12+256GB）",
    "release_date": "2026-06-08",
    "notes": "天玑8500-Ultra全大核，7000mAh金沙江电池，徕卡5X潜望长焦，PPS最高50W"
  },
  {
    "id": "xiaomi-17t-pro",
    "processor_id": "dimensity-9500",
    "category": "手机",
    "name": "小米17T Pro",
    "brand": "小米 Xiaomi",
    "tags": [
      "天玑9500",
      "100W",
      "50W无线",
      "7000mAh",
      "徕卡",
      "5X潜望",
      "IP68",
      "144Hz"
    ],
    "specs": {
      "处理器": "天玑9500（8核全大核 + Mali-G1 Ultra GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X + 256/512GB UFS 4.1",
      "屏幕": "6.83″ OLED直屏，2772×1280（1.5K），144Hz，3500nit峰值亮度，全局DC调光",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 f/1.67（OIS，光影猎人950，1G+6P）+ 5000万徕卡5X潜望长焦 f/3.0（OIS，115mm）+ 1200万超广角 f/2.2（120°），徕卡光学Summilux",
      "前置摄像头": "3200万像素",
      "--- 充电规格 ---": "",
      "电池容量": "7000mAh（典型值）",
      "有线快充": "100W 小米澎湃有线秒充",
      "无线快充": "50W 小米澎湃无线秒充",
      "反向充电": "支持22.5W有线反向充电",
      "PD协议": "PD 3.0 / PD 2.0",
      "PPS协议": "PPS，最高100W",
      "QC协议": "QC 4+",
      "UFCS": "不支持",
      "标配充电器": "100W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙5.4，NFC，红外遥控，USB 2.0",
      "尺寸": "162.28 × 77.51 × 8.25 mm",
      "重量": "219 g",
      "防水防尘": "IP68",
      "配色": "黑色、星云紫、午夜蓝",
      "出厂系统": "Xiaomi HyperOS 3"
    },
    "price": "3999 元起（12+256GB）",
    "release_date": "2026-06-08",
    "notes": "天玑9500旗舰，7000mAh金沙江电池+100W+50W无线，徕卡5X潜望长焦，PPS最高100W"
  },
  {
    "id": "oppo-find-x9-ultra",
    "processor_id": "sd8elite5",
    "category": "手机",
    "name": "OPPO Find X9 Ultra",
    "brand": "OPPO",
    "tags": [
      "骁龙8至尊版Gen5",
      "100W",
      "50W无线",
      "哈苏",
      "IP68",
      "潜望长焦"
    ],
    "specs": {
      "处理器": "第五代骁龙8至尊版（八核，最高4.6GHz）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X + 256/512GB/1TB UFS 4.1",
      "屏幕": "6.82″ QHD+ 3168×1440，144Hz，1800nit峰值亮度，直面屏",
      "--- 相机 ---": "",
      "后置摄像头": "2亿主摄 f/1.5（OIS）+ 5000万超广角 f/2.0（AF，123°）+ 2亿长焦 f/2.2（OIS，70mm）+ 5000万超长焦 f/3.5（OIS，230mm，10×光学）+ 丹霞色彩还原镜头，哈苏",
      "前置摄像头": "5000万像素 f/2.4（AF）",
      "--- 充电规格 ---": "",
      "电池容量": "7050mAh（典型值）",
      "有线快充": "100W 超级闪充",
      "无线快充": "50W 无线闪充",
      "PD协议": "PD 3.0，最高18W",
      "PPS协议": "PPS，最高55W",
      "QC协议": "QC，最高18W",
      "UFCS": "支持100W UFCS",
      "标配充电器": "100W充电器",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙6.0，NFC，USB 3.2 Gen1",
      "尺寸": "163.16 × 76.97 × 8.65/9.10 mm（极地冰川/绒砂峡谷/大地苔原）",
      "重量": "235/236 g",
      "防水防尘": "IP66/IP68/IP69",
      "配色": "绒砂峡谷、极地冰川、大地苔原",
      "出厂系统": "ColorOS 16.0"
    },
    "price": "7499 元起（12+256GB）",
    "release_date": "2026-04-21",
    "notes": "骁龙8至尊版Gen5旗舰，7050mAh+100W+50W无线，2亿四主摄+哈苏，支持10×光学/120×数码变焦",
    "reviews": [
      {
        "title": "OPPO Find X9 Ultra 影像评测：10 倍镜头口袋哈苏来了！",
        "url": "https://www.bilibili.com/video/BV16CdUBCEJT/",
        "platform": "哔哩哔哩",
        "author": "钟文泽",
        "publishedAt": "2026-04-22",
        "cover": "http://i0.hdslb.com/bfs/archive/0144c144a7255082eeb3542bbae53d668a4a7104.jpg"
      }
    ]
  },
  {
    "id": "oppo-find-x9s-pro",
    "processor_id": "dimensity-9500",
    "category": "手机",
    "name": "OPPO Find X9s Pro",
    "brand": "OPPO",
    "tags": [
      "天玑9500",
      "80W",
      "50W无线",
      "哈苏",
      "小屏旗舰"
    ],
    "specs": {
      "处理器": "天玑9500（八核，最高4.21GHz）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X + 256/512GB/1TB UFS 4.1",
      "屏幕": "6.32″ FHD+ 2640×1216，144Hz，1800nit峰值亮度，直面屏",
      "--- 相机 ---": "",
      "后置摄像头": "2亿主摄 f/1.6（OIS）+ 5000万超广角 f/2.0（AF，120°）+ 2亿长焦 f/2.6（OIS，65mm，2.8×光学）+ 丹霞色彩还原镜头，哈苏",
      "前置摄像头": "3200万像素 f/2.4",
      "--- 充电规格 ---": "",
      "电池容量": "7025mAh（典型值）",
      "有线快充": "80W 超级闪充",
      "无线快充": "50W 无线闪充",
      "PD协议": "PD 3.0，最高13.5W",
      "PPS协议": "PPS，最高55W",
      "UFCS": "支持80W UFCS",
      "标配充电器": "80W充电器",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙6.1，NFC，USB Type-C",
      "尺寸": "150.46 × 71.72 × 8.40/8.60 mm",
      "重量": "198/200 g",
      "防水防尘": "IP66/IP68/IP69",
      "配色": "原生钛、自在白、元气橙、乘风青",
      "出厂系统": "ColorOS 16.0"
    },
    "price": "5299 元起（12+256GB）",
    "release_date": "2026-04-21",
    "notes": "天玑9500小屏旗舰，7025mAh+80W+50W无线，2亿三主摄+哈苏，2.8×光学/120×数码变焦",
    "reviews": [
      {
        "title": "OPPO Find X9s Pro 详细体验 | 哈苏双2亿 旅拍小Ultra",
        "url": "https://www.bilibili.com/video/BV14WoTBuEzr/",
        "cover": "https://i2.hdslb.com/bfs/archive/230f442c97655e52c9648feec15cfccea711983a.jpg",
        "platform": "哔哩哔哩",
        "author": "科技美学",
        "publishedAt": "2026-04-21",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "oppo-find-x9",
    "processor_id": "dimensity-9500",
    "category": "手机",
    "name": "OPPO Find X9",
    "brand": "OPPO",
    "tags": [
      "天玑9500",
      "80W",
      "50W无线",
      "哈苏"
    ],
    "specs": {
      "处理器": "天玑9500（八核，最高4.21GHz）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X + 256/512GB/1TB UFS 4.1",
      "屏幕": "6.59″ FHD+ 2760×1256，120Hz，1800nit峰值亮度，AMOLED柔性屏",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 f/1.6（OIS）+ 5000万超广角 f/2.0（AF，120°）+ 5000万长焦 f/2.6（OIS，73mm，3×光学）+ 丹霞色彩还原镜头，哈苏",
      "前置摄像头": "3200万像素 f/2.4",
      "--- 充电规格 ---": "",
      "电池容量": "7025mAh（典型值）",
      "有线快充": "80W 超级闪充",
      "无线快充": "50W 无线闪充",
      "PD协议": "PD 3.0，最高11.7W",
      "PPS协议": "PPS，最高55W",
      "UFCS": "支持80W UFCS",
      "标配充电器": "80W充电器",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙6.0，NFC，USB Type-C",
      "尺寸": "156.98 × 73.93 × 7.99 mm",
      "重量": "203 g",
      "防水防尘": "IP66/IP68/IP69",
      "配色": "雾黑、霜白、绒光钛、追光红",
      "出厂系统": "ColorOS 16.0"
    },
    "price": "4399 元起（12+256GB）",
    "release_date": "2025-10-16",
    "notes": "天玑9500，7025mAh+80W+50W无线，5000万三主摄+哈苏，3×光学/120×数码变焦",
    "reviews": [
      {
        "title": "「小白」OPPO Find X9全面测评：超水桶旗舰？",
        "url": "https://www.bilibili.com/video/BV1adWYz4E9x/",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2025-10-16",
        "cover": "http://i0.hdslb.com/bfs/archive/6983b6ed5ac5d98b176282f2627a9df38b04114c.jpg"
      }
    ]
  },
  {
    "id": "iqoo-15",
    "image": "db/images/phones/iqoo15.webp",
    "processor_id": "sd8elite5",
    "category": "手机",
    "name": "iQOO 15",
    "brand": "iQOO",
    "tags": [
      "第五代骁龙8至尊版",
      "100W",
      "40W无线",
      "自研电竞芯片Q3",
      "2K",
      "144Hz",
      "IP68"
    ],
    "specs": {
      "处理器": "第五代骁龙8至尊版（2+6全大核，最高4.6GHz + 自研电竞芯片Q3）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X Ultra + 256/512GB/1TB UFS 4.1",
      "屏幕": "6.85″ AMOLED，3168×1440，144Hz LTPO，6000nit峰值亮度，三星M14发光材料，全程DC调光",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 f/1.6（OIS，索尼超防抖大底）+ 5000万潜望长焦 f/2.8（OIS，索尼超级潜望）+ 5000万超广角 f/2.2",
      "前置摄像头": "3200万像素 f/2.0",
      "--- 充电规格 ---": "",
      "电池容量": "7000mAh（典型值）",
      "有线快充": "100W 有线闪充",
      "无线快充": "40W 无线闪充",
      "反向充电": "支持",
      "PD协议": "PD 3.0",
      "PPS协议": "PPS，最高约55W",
      "QC协议": "QC 3.0+",
      "UFCS": "支持融合快充",
      "标配充电器": "100W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙5.4，NFC，红外遥控，USB 3.2 Gen1",
      "尺寸": "163.7 × 76.8 × 8.1 mm",
      "重量": "赛道版：约215g；传奇版/旷野：约220g；凌云：约221g",
      "防水防尘": "IP68/IP69",
      "配色": "赛道版、传奇版、旷野、凌云",
      "出厂系统": "OriginOS 5（基于Android 15）"
    },
    "price": "4199 元起（12+256GB）",
    "release_date": "2025-10-21",
    "notes": "双芯电竞旗舰，第五代骁龙8至尊版+自研Q3芯片，7000mAh大电池+100W有线+40W无线，2K 144Hz三星M14旗舰屏，主打游戏稳帧体验",
    "reviews": [
      {
        "title": "「小白」iQOO 15全面测评：性能旗舰 这次屏幕很顶",
        "url": "https://www.bilibili.com/video/BV1v6sgzAEJ5/",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2025-10-20",
        "cover": "http://i2.hdslb.com/bfs/archive/8e2980ae5404f7cf72c97a09964250f0699a91c4.jpg"
      }
    ]
  },
  {
    "id": "iqoo-15t",
    "processor_id": "dimensity-9500",
    "category": "手机",
    "name": "iQOO 15T",
    "brand": "iQOO",
    "tags": [
      "天玑9500 Monster版",
      "100W",
      "自研电竞芯片Q3",
      "2K",
      "144Hz",
      "8000mAh",
      "IP68/IP69"
    ],
    "specs": {
      "处理器": "天玑9500 Monster版（全大核，iQOO定制调度 + 自研电竞芯片Q3）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X Ultra + 256/512GB/1TB UFS 4.1",
      "屏幕": "6.82″ AMOLED，3168×1440，1-144Hz LTPO，4500nit峰值亮度，京东方Q10+发光材料，全程DC调光",
      "--- 相机 ---": "",
      "后置摄像头": "2亿像素主摄 f/1.6（CIPA 4.5级防抖，4X无损变焦）+ 5000万超广角 f/2.2",
      "前置摄像头": "1600万像素",
      "--- 充电规格 ---": "",
      "电池容量": "8000mAh（典型值）",
      "有线快充": "100W 有线闪充",
      "无线快充": "不支持",
      "反向充电": "支持OTG反向充电",
      "PD协议": "PD 3.0",
      "PPS协议": "PPS，最高约55W",
      "QC协议": "QC 3.0+",
      "UFCS": "支持融合快充",
      "标配充电器": "100W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙5.4，NFC，红外遥控，USB 2.0",
      "尺寸": "163.37 × 76.71 × 8.25 mm",
      "重量": "约216g",
      "防水防尘": "IP68/IP69",
      "配色": "青云、赛道版、传奇版",
      "出厂系统": "OriginOS 6（基于Android 16）"
    },
    "price": "3799 元起（12+256GB）",
    "release_date": "2026-05-20",
    "notes": "首发天玑9500 Monster定制芯片，8000mAh超大电池+100W闪充，2K 144Hz珠峰屏，8K冰穹VC液冷散热，主打高性价比电竞体验",
    "reviews": [
      {
        "title": "「小白」iQOO15T测评：超核引擎+8000mAh体验如何？",
        "url": "https://www.bilibili.com/video/BV1eGL16dEqK/",
        "cover": "https://i1.hdslb.com/bfs/archive/9bb43846fabe8d9e8e3fb12640471deb72e8c965.jpg",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2026-05-20",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "vivo-s60",
    "processor_id": "sd8sgen3",
    "category": "手机",
    "name": "vivo S60",
    "brand": "vivo",
    "tags": [
      "骁龙8s Gen3",
      "90W",
      "7200mAh",
      "潜望长焦",
      "1.5K",
      "144Hz",
      "IP68"
    ],
    "specs": {
      "处理器": "骁龙8s Gen3（4nm，1+4+3架构 + 4K原生感Live影像芯片）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X + 256/512GB UFS 3.1",
      "屏幕": "6.59″ AMOLED，2750×1260，144Hz，5000nit峰值亮度，4320Hz高频PWM调光",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 f/1.88（OIS，索尼LYTIA700V）+ 5000万潜望长焦 f/2.8（3倍光变，IMX882）+ 800万超广角 f/2.2",
      "前置摄像头": "5000万像素",
      "--- 充电规格 ---": "",
      "电池容量": "7200mAh（典型值，蓝海电池，第四代硅负极）",
      "有线快充": "90W 有线闪充",
      "无线快充": "不支持",
      "反向充电": "支持OTG反向充电",
      "PD协议": "PD 3.0",
      "PPS协议": "PPS，最高约55W",
      "QC协议": "QC 3.0+",
      "UFCS": "支持融合快充",
      "标配充电器": "90W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙5.4，NFC，红外遥控，USB 2.0",
      "尺寸": "157.52 × 74.33 × 7.79/7.92 mm",
      "重量": "星星海:约207g；初夏绿、仲夏夜:约205g",
      "防水防尘": "IP68/IP69",
      "配色": "星星海、初夏绿、仲夏夜",
      "出厂系统": "OriginOS 6（基于Android 16）"
    },
    "price": "3599 元起（12+256GB）",
    "release_date": "2026-05-29",
    "notes": "中端影像旗舰，骁龙8s Gen3处理器，7200mAh超大蓝海电池+90W快充，标配3倍潜望长焦，支持4K原生感Live影像"
  },
  {
    "id": "vivo-s60-yuanqi",
    "processor_id": "dimensity-7500",
    "category": "手机",
    "name": "vivo S60元气版",
    "brand": "vivo",
    "tags": [
      "天玑7500",
      "90W",
      "7200mAh",
      "1.5K",
      "144Hz",
      "IP68"
    ],
    "specs": {
      "处理器": "天玑7500（4nm，4+4 C1架构，满血版）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8/12/16GB LPDDR5 + 256/512GB UFS 3.1",
      "屏幕": "6.59″ AMOLED，2750×1260，144Hz，5000nit峰值亮度，4320Hz高频PWM调光",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 f/1.88（OIS，索尼LYTIA700V）+ 800万超广角 f/2.2",
      "前置摄像头": "5000万像素",
      "--- 充电规格 ---": "",
      "电池容量": "7200mAh（典型值，蓝海电池，第四代硅负极）",
      "有线快充": "90W 有线闪充",
      "无线快充": "不支持",
      "反向充电": "支持OTG反向充电",
      "PD协议": "PD 3.0",
      "PPS协议": "PPS，最高约55W",
      "QC协议": "QC 3.0+",
      "UFCS": "支持融合快充",
      "标配充电器": "90W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙5.4，NFC，红外遥控，USB 2.0",
      "尺寸": "157.52 × 74.33 × 7.79/7.92 mm",
      "重量": "星星海:约199g；初夏绿、仲夏夜:约196g",
      "防水防尘": "IP68/IP69",
      "配色": "星星海、初夏绿、仲夏夜",
      "出厂系统": "OriginOS 6（基于Android 16）"
    },
    "price": "2899 元起（8+256GB）",
    "release_date": "2026-05-29",
    "notes": "高性价比版本，天玑7500满血处理器，7200mAh超大蓝海电池+90W快充，保留IP68防水，主打日常长续航体验"
  },
  {
    "id": "honor-win-turbo",
    "processor_id": "dimensity-8500-ultra",
    "category": "手机",
    "name": "荣耀WIN Turbo",
    "brand": "荣耀 HONOR",
    "tags": [
      "天玑8500-Ultra",
      "80W",
      "10000mAh",
      "IP68",
      "长续航"
    ],
    "specs": {
      "处理器": "天玑8500-Ultra（8核全大核A725架构）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8/12/16GB LPDDR5X + 256/512GB UFS 4.1",
      "屏幕": "6.78″ AMOLED，2750×1260，144Hz，5000nit峰值亮度，高频PWM调光",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 f/1.8（OIS）+ 800万超广角 f/2.2",
      "前置摄像头": "1600万像素",
      "--- 充电规格 ---": "",
      "电池容量": "10000mAh（典型值，第四代青海湖电池）",
      "有线快充": "80W 有线超级快充",
      "无线快充": "不支持",
      "反向充电": "支持27W有线反向充电",
      "PD协议": "PD 3.0",
      "PPS协议": "PPS，最高约80W",
      "QC协议": "QC 3.0+",
      "UFCS": "支持融合快充",
      "标配充电器": "80W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙5.4，NFC，红外遥控，荣耀C1+射频增强芯片",
      "尺寸": "166.5 × 76.8 × 7.98 mm",
      "重量": "约216g",
      "防水防尘": "IP68/IP69K",
      "配色": "黑色、白色、青色",
      "出厂系统": "MagicOS 8.0（基于Android 16）"
    },
    "price": "2699 元起（8+256GB）",
    "release_date": "2026-05-29",
    "notes": "超长续航机型，10000mAh超大青海湖电池，全大核处理器，主打长续航与信号增强"
  },
  {
    "id": "vivo-x300-s",
    "processor_id": "dimensity-9500",
    "category": "手机",
    "name": "vivo X300s",
    "brand": "vivo",
    "tags": [
      "天玑9500",
      "90W",
      "40W 无线充",
      "7100mAh",
      "蔡司 2 亿主摄",
      "IP69"
    ],
    "specs": {
      "处理器": "天玑9500",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12GB+256GB、12GB+512GB、16GB+512GB、16GB+1TB，LPDDR5X Ultra，1TB 版为 Ultra Pro，UFS 4.1",
      "屏幕": "6.78″ AMOLED，2800×1260，1–144Hz，10.7 亿色",
      "--- 相机 ---": "",
      "后置摄像头": "2 亿蔡司主摄 f/1.68，OIS + 5000 万 APO 长焦 f/2.57，OIS，3 倍光学变焦 + 5000 万超广角 f/2.0，4K 视频",
      "前置摄像头": "5000 万像素，f/2.0",
      "--- 充电规格 ---": "",
      "电池容量": "7100mAh，26.56Wh，额定 6900mAh",
      "有线快充": "90W 闪充",
      "无线快充": "40W 闪充",
      "反向充电": "OTG 有线反充",
      "--- 其他 ---": "",
      "网络与连接": "双卡 5G 双通，Wi-Fi 7，蓝牙 6.0，NFC，红外遥控",
      "接口": "USB-C 3.2 Gen 1",
      "定位": "四频北斗、双频 GPS、GLONASS、Galileo、QZSS",
      "扬声器": "立体声双扬声器",
      "解锁方式": "3D 超声波指纹",
      "尺寸": "161.98 × 75.48 × 8.00 mm",
      "重量": "217g",
      "防水防尘": "IP68、IP69",
      "配色": "胶片绿、梦核紫、银白、钛黑",
      "出厂系统": "OriginOS 6，Android 16",
      "振动马达": "X 轴线性马达"
    },
    "price": "5299 元",
    "release_date": "2026-03-30",
    "reviews": [
      {
        "title": "「小白」vivo X300s测评：标准版里的长枪大炮怎么样？",
        "url": "https://www.bilibili.com/video/BV1VPQSBsEHb/",
        "cover": "https://i1.hdslb.com/bfs/archive/7de841613819f4857f4d0e07d45dc42430f79e7c.jpg",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2026-03-26",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "vivo X300s超能小V单 详细体验 | 影像和性能都很顶的旗舰手机 随手一拍就是专业质感照片",
        "url": "https://www.bilibili.com/video/BV1ggXHBrEVM/",
        "cover": "https://i1.hdslb.com/bfs/archive/b08ec420b7afb53e852466378dd346583abf2252.jpg",
        "platform": "哔哩哔哩",
        "author": "科技美学",
        "publishedAt": "2026-03-26",
        "checkedAt": "2026-11-07"
      }
    ],
    "sources": [
      {
        "name": "vivo 规格参数",
        "url": "https://www.vivo.com.cn/vivo/param/x300s",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "vivo 产品介绍",
        "url": "https://www.vivo.com.cn/vivo/x300s",
        "checkedAt": "2026-12-20"
      }
    ],
    "referencePrice": {
      "amount": 5299,
      "currency": "CNY",
      "variant": "12GB+256GB",
      "kind": "建议零售价",
      "observedAt": "2026-12-20",
      "sourceUrl": "https://www.vivo.com.cn/vivo/param/x300s"
    },
    "model": "V2548A",
    "image": "db/images/phones/vivoX300s.webp"
  },
  {
    "id": "vivo-x300-ultra",
    "processor_id": "sd8elite5",
    "category": "手机",
    "name": "vivo X300 Ultra",
    "brand": "vivo",
    "tags": [
      "第五代骁龙8至尊版",
      "100W",
      "40W无线",
      "6600mAh",
      "蔡司影像",
      "IP68"
    ],
    "specs": {
      "处理器": "第五代骁龙8至尊版（3nm，2+6全大核架构）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12/16GB LPDDR5X Ultra + 256/512GB/1TB UFS 4.1",
      "屏幕": "6.82″ AMOLED，3168×1440，144Hz LTPO，5000nit峰值亮度，高频PWM调光",
      "--- 相机 ---": "",
      "后置摄像头": "2亿像素蔡司主摄 f/1.4（OIS）+ 2亿像素长焦 f/2.8（OIS，10倍光变）+ 1200万超广角 f/2.2",
      "前置摄像头": "3200万像素",
      "--- 充电规格 ---": "",
      "电池容量": "6600mAh（典型值，蓝海电池）",
      "有线快充": "100W 有线闪充",
      "无线快充": "40W 无线闪充",
      "反向充电": "支持OTG反向充电",
      "PD协议": "PD 3.0",
      "PPS协议": "PPS，最高约100W",
      "QC协议": "QC 3.0+",
      "UFCS": "支持融合快充",
      "标配充电器": "100W充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7，蓝牙5.4，NFC，红外遥控，USB 3.2 Gen1",
      "尺寸": "163.0 × 76.8 × 8.2 mm",
      "重量": "约229g",
      "防水防尘": "IP68/IP69",
      "配色": "旷野绿、雪峰白、火山黑",
      "出厂系统": "OriginOS 6（基于Android 16）"
    },
    "price": "5999 元起（12+256GB）",
    "release_date": "2026-03-30",
    "notes": "顶级影像旗舰，第五代骁龙8至尊版处理器，6600mAh蓝海电池，蔡司全焦段影像系统，专业影像创作旗舰",
    "reviews": [
      {
        "title": "vivo X300 Ultra 影像评测：能街拍的演唱会电影机？",
        "url": "https://www.bilibili.com/video/BV1z5XoB9EVq/",
        "platform": "哔哩哔哩",
        "author": "钟文泽",
        "publishedAt": "2026-03-30",
        "cover": "http://i0.hdslb.com/bfs/archive/e2f49d1dbe73f90d5e0a364e078bb089a1797b0a.jpg"
      }
    ]
  },
  {
    "id": "xiaomi-6",
    "processor_id": "sd835",
    "category": "手机",
    "name": "小米6",
    "brand": "小米 Xiaomi",
    "tags": [
      "骁龙835",
      "18W",
      "双摄",
      "3350mAh",
      "5.15寸",
      "四曲面玻璃"
    ],
    "specs": {
      "处理器": "骁龙835（八核 Kryo 280 + Adreno 540 GPU）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "4/6GB LPDDR4X + 64/128GB UFS 2.1",
      "屏幕": "5.15″ IPS LCD，1920×1080，428ppi，1500:1对比度，600nit亮度",
      "--- 相机 ---": "",
      "后置摄像头": "1200万主摄 f/1.8（索尼IMX386，OIS四轴光学防抖）+ 1200万长焦 f/2.6（三星S5K3M3，2×光学变焦），人像模式",
      "前置摄像头": "800万像素 f/2.0（索尼IMX268）",
      "--- 充电规格 ---": "",
      "电池容量": "3350mAh（典型值）",
      "有线快充": "18W QC3.0快充",
      "无线快充": "不支持",
      "反向充电": "不支持",
      "PD协议": "不支持",
      "PPS协议": "不支持",
      "QC协议": "QC 3.0",
      "UFCS": "不支持",
      "标配充电器": "18W QC3.0充电器套装",
      "--- 其他 ---": "",
      "网络与连接": "4G双卡双待，Wi-Fi 802.11 a/b/g/n/ac（2.4G+5G），蓝牙5.0，NFC，红外遥控，USB Type-C",
      "尺寸": "145.17 × 70.49 × 7.45 mm",
      "重量": "168 g（玻璃版）/ 182 g（陶瓷版）",
      "防水防尘": "未标注（生活防泼溅）",
      "配色": "亮黑、亮蓝、亮白、陶瓷黑",
      "出厂系统": "MIUI 8（基于Android 7.1.1，可升级至MIUI 11）",
      "材质": "四曲面玻璃/陶瓷机身+不锈钢中框"
    },
    "price": "2499 元起（4+64GB）",
    "release_date": "2017-04-19",
    "notes": "小米经典水桶旗舰，骁龙835+四曲面玻璃/陶瓷机身；12MP双摄变焦+四轴OIS；3350mAh+18W QC3.0；无3.5mm耳机孔争议设计"
  },
  {
    "id": "huawei-mate-90-air",
    "processor_id": "kirin-9020",
    "category": "手机",
    "name": "华为 Mate 90 Air",
    "brand": "华为 Huawei",
    "tags": [
      "麒麟9020",
      "66W",
      "6500mAh",
      "7英寸",
      "IP69",
      "超薄"
    ],
    "specs": {
      "处理器": "麒麟9020",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12GB + 256GB / 512GB",
      "屏幕": "7″ OLED，2760×1320，2160Hz 高频 PWM 调光，300Hz 触控采样率，10.7 亿色 P3 广色域，4000nits 峰值亮度（20% APL）",
      "--- 相机 ---": "",
      "后置摄像头": "5000万主摄 1/1.3″ ƒ/1.8（OIS）+ 1200万 RYYB 长焦 ƒ/2.4（OIS，3x 光学、30x 数字）+ 800万超广角微距 ƒ/2.2 + 150万多光谱红枫摄像头",
      "前置摄像头": "1070万超广角 ƒ/2.2",
      "--- 充电规格 ---": "",
      "电池容量": "6500mAh（典型值，额定 6380mAh）",
      "有线快充": "66W（11V/6A）",
      "无线快充": "不支持",
      "标配充电器": "华为 SuperCharge 充电器",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7+（802.11be），蓝牙6.0，星闪 E2.0，NFC，双向北斗卫星消息，USB 2.0，侧边指纹",
      "尺寸": "165.0 × 81.4 × 6.58 mm",
      "重量": "208 g",
      "防水防尘": "IP68（2 米抗水）/ IP69",
      "配色": "皓月银、玫瑰金、曜石黑",
      "出厂系统": "HarmonyOS 7.0"
    },
    "price": "4999 元起（12+256GB 首发价）",
    "referencePrice": {
      "amount": 4999,
      "currency": "CNY",
      "variant": "12GB+256GB",
      "kind": "首发价",
      "observedAt": "2026-12-04",
      "sourceUrl": "https://www.ithome.com/1/036/743.htm"
    },
    "sources": [
      {
        "name": "华为官网：Mate 90 Air 规格参数",
        "url": "https://consumer.huawei.com/cn/phones/mate90-air/specs/",
        "checkedAt": "2026-12-06"
      },
      {
        "name": "IT之家：Mate 90 Air 开售与价格",
        "url": "https://www.ithome.com/1/036/743.htm",
        "checkedAt": "2026-12-06"
      },
      {
        "name": "安兔兔：Mate 90 Air 参数",
        "url": "https://www.antutu.com/doc/138724.htm",
        "checkedAt": "2026-12-06"
      }
    ],
    "release_date": "2026-11-24",
    "notes": "2026-12-04 10:08 全渠道开售；无线充电不支持。",
    "reviews": [
      {
        "title": "华为Mate90 Air 深度体验！华为最薄Mate直板机体验怎么样？",
        "url": "https://www.bilibili.com/video/BV1edkzz4EHx/",
        "platform": "哔哩哔哩",
        "author": "李大锤同学",
        "publishedAt": "2026-12-03",
        "cover": "https://i1.hdslb.com/bfs/archive/87608b8b30a8c6749a69c4349a1d1aeef6dcb781.jpg",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/phones/华为Mate90Air.webp"
  },
  {
    "id": "huawei-mate-x8",
    "processor_id": "kirin-9050-pro",
    "category": "手机",
    "name": "华为 Mate X8",
    "brand": "华为 Huawei",
    "tags": [
      "麒麟9050 Pro",
      "大折叠",
      "8.2英寸内屏",
      "3.5x潜望",
      "50W无线",
      "典藏版"
    ],
    "specs": {
      "处理器": "麒麟9050 Pro 逻辑折叠τ芯片（9核16线程）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "标准版 12GB+256GB / 512GB；典藏版 16GB+512GB / 1TB / 2TB",
      "屏幕": "内屏 8.2″ 可折叠柔性 OLED，2424×2340，1-120Hz LTPO，1440Hz PWM 调光，1% APL 峰值 8000nits；外屏 6.54″ 双层 OLED，2444×1132，1-120Hz LTPO，1440Hz PWM 调光，1% APL 峰值 12000nits；均 412ppi",
      "--- 相机 ---": "",
      "后置摄像头": "5000万超高动态主摄（ƒ/1.4-4.0 连续可变光圈、OIS、RYYB，1/1.56″，典藏版 1/1.28″ ƒ/1.49-4.0）+ 5000万潜望长焦 ƒ/2.2（RYYB、OIS，3.5x 光学、100x 数字）+ 4000万超广角 ƒ/2.2（RYYB）+ 第三代红枫原色摄像头",
      "前置摄像头": "外屏 800万超广角 ƒ/2.4 + 内屏 800万超广角 ƒ/2.4",
      "--- 充电规格 ---": "",
      "电池容量": "6200mAh（典型值，额定 6025mAh）",
      "有线快充": "66W（11V/6A）",
      "无线快充": "50W",
      "反向充电": "支持无线反向充电",
      "标配充电器": "华为 SuperCharge 充电器",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待、四卡三待（含 eSIM），Wi-Fi 7（802.11be），蓝牙6.0，星闪 E2.0，NFC，双向北斗卫星消息，USB 3.1 Gen 1，侧边指纹",
      "尺寸": "156.9 × 77.3（折叠）/ 152（展开）× 8.95 / 4.2 mm",
      "重量": "约 237g（典藏版 239g）",
      "防水防尘": "IP58/IP59",
      "配色": "紫金锦、丹霞锦、青云锦、苍穹黑、雪域白",
      "出厂系统": "HarmonyOS 7.0"
    },
    "price": "12999 元起（标准版 12+256GB 开售价；典藏版 2TB 20999 元）",
    "referencePrice": {
      "amount": 12999,
      "currency": "CNY",
      "variant": "12GB+256GB",
      "kind": "首发价",
      "observedAt": "2026-12-04",
      "sourceUrl": "https://www.xinhuatone.com/chuangtou/202612/94700.html"
    },
    "sources": [
      {
        "name": "华为官网：Mate X8 规格参数",
        "url": "https://consumer.huawei.com/cn/phones/mate-x8/specs/",
        "checkedAt": "2026-12-06"
      },
      {
        "name": "新经网/CNMO：Mate X8 开售与规格",
        "url": "https://www.xinhuatone.com/chuangtou/202612/94700.html",
        "checkedAt": "2026-12-06"
      },
      {
        "name": "北青网：Mate X8 开售报道",
        "url": "http://news.ynet.com/2026/12/04/4068197t70.html",
        "checkedAt": "2026-12-06"
      }
    ],
    "release_date": "2026-11-24",
    "notes": "2026-12-04 10:08 开售，线上首批现货售罄；可搭配华为睿影 Z10 模块相机（24-240mm 10x 连续光学变焦）。",
    "reviews": [
      {
        "title": "「小白」华为Mate X8体验：这屏幕太舒服了",
        "url": "https://www.bilibili.com/video/BV1SF1szEEmJ/",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2026-11-27",
        "cover": "https://i0.hdslb.com/bfs/archive/61f8df82b41b3982ebc7c3e046502fa8ddabaec2.jpg",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/phones/华为MateX8.webp"
  },
  {
    "id": "honor-700-pro",
    "processor_id": "sd8g5",
    "category": "手机",
    "name": "荣耀700 Pro",
    "brand": "荣耀 HONOR",
    "tags": [
      "第五代骁龙8",
      "80W",
      "50W无线",
      "9000mAh",
      "2亿主摄",
      "潜望长焦",
      "IP69K"
    ],
    "specs": {
      "处理器": "第五代骁龙8（骁龙8 Gen 5，2×3.8GHz + 6×3.32GHz，Adreno 829）+ 自研射频增强芯片 HONOR C3",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12GB / 16GB + 256GB / 512GB",
      "屏幕": "6.57″ AMOLED 直屏，2728×1264，120Hz，8000nits 峰值亮度（1% APL），3840Hz PWM 调光，458ppi；1.59″ 灵动背屏 364×384，4000nits",
      "--- 相机 ---": "",
      "后置摄像头": "2亿主摄 1/1.56″ ƒ/1.9（OIS，CIPA 6.5）+ 5000万潜望长焦 ƒ/2.85（OIS，3.5x 光学、120x 数字）+ 1200万超广角微距 ƒ/2.2（112°，2.5cm 对焦）",
      "前置摄像头": "5000万像素 ƒ/2.0（4K Live 直出）",
      "--- 充电规格 ---": "",
      "电池容量": "9000mAh 第五代青海湖（能量密度 962.5Wh/L）",
      "有线快充": "80W",
      "无线快充": "50W",
      "反向充电": "27W 有线反向充电",
      "标配充电器": "HONOR SuperCharge 充电器",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双通，Wi-Fi 7（802.11be），蓝牙6.0（aptX Lossless、LHDC 5.0、LC3），NFC，红外遥控，USB 2.0，屏下指纹，立体声双扬声器",
      "尺寸": "156 × 74.7 × 7.96 mm",
      "重量": "约 213g",
      "防水防尘": "IP68/IP69/IP69K",
      "配色": "晴空、冷白、粉雾、蓝调",
      "出厂系统": "MagicOS 11（Android 17）"
    },
    "price": "4099 元起（国补到手价）",
    "sources": [
      {
        "name": "太平洋电脑网：荣耀700 Pro 详细参数",
        "url": "https://g.pconline.com.cn/product/mobile/honor/3024934_detail.html",
        "checkedAt": "2026-12-06"
      },
      {
        "name": "IT168：荣耀700系列参数拆解",
        "url": "https://mobile.it168.com/a2026/1203/6960/000006960724.shtml",
        "checkedAt": "2026-12-06"
      },
      {
        "name": "中关村在线：荣耀700系列参数",
        "url": "https://mobile.zol.com.cn/1278/12785618.html",
        "checkedAt": "2026-12-06"
      }
    ],
    "release_date": "2026-11-23",
    "notes": "AI 灵动背屏（1.59″，支持后置镜头取景自拍）；Pro 独享 50W 无线充电与 AI 视觉健康监测。",
    "reviews": [
      {
        "title": "「小白」全系大升级？ 荣耀700 Pro全面体验",
        "url": "https://www.bilibili.com/video/BV1JCyJzDEZF/",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2026-11-23",
        "cover": "https://i0.hdslb.com/bfs/archive/70ec6e507add1c8afdb6dc550daa3d90ef2ed7b8.jpg",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/phones/荣耀700Pro.webp"
  },
  {
    "id": "honor-700",
    "processor_id": "sd8sgen4",
    "category": "手机",
    "name": "荣耀700",
    "brand": "荣耀 HONOR",
    "tags": [
      "第四代骁龙8s",
      "80W",
      "9000mAh",
      "2亿主摄",
      "潜望长焦"
    ],
    "specs": {
      "处理器": "第四代骁龙8s（骁龙8s Gen 4，1×3.2GHz + 3×3.0GHz + 2×2.8GHz + 2×2.0GHz，Adreno 825）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12GB / 16GB + 256GB / 512GB",
      "屏幕": "6.57″ AMOLED 直屏，2728×1264，120Hz，8000nits 峰值亮度（1% APL），3840Hz PWM 调光，458ppi；1.59″ 灵动背屏 364×384，4000nits",
      "--- 相机 ---": "",
      "后置摄像头": "2亿主摄 1/1.56″ ƒ/1.9（OIS，CIPA 6.5）+ 5000万潜望长焦 ƒ/2.85（OIS，3.5x 光学、120x 数字）+ 1200万超广角微距 ƒ/2.2（112°，2.5cm 对焦）",
      "前置摄像头": "5000万像素 ƒ/2.0（4K Live 直出）",
      "--- 充电规格 ---": "",
      "电池容量": "9000mAh 第五代青海湖",
      "有线快充": "80W",
      "无线快充": "不支持",
      "反向充电": "27W 有线反向充电",
      "标配充电器": "HONOR SuperCharge 充电器",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7（802.11be），蓝牙6.0，NFC，红外遥控，USB 2.0，屏下指纹，立体声双扬声器",
      "尺寸": "156 × 74.7 × 7.96 mm",
      "重量": "约 211g",
      "防水防尘": "IP68/IP69/IP69K",
      "配色": "晴空、冷白、粉雾、蓝调",
      "出厂系统": "MagicOS 11（Android 17）"
    },
    "price": "3199 元起（国补到手价）",
    "sources": [
      {
        "name": "太平洋电脑网：荣耀700 详细参数",
        "url": "https://g.pconline.com.cn/product/mobile/honor/2984142_detail.html",
        "checkedAt": "2026-12-06"
      },
      {
        "name": "IT168：荣耀700系列参数拆解",
        "url": "https://mobile.it168.com/a2026/1203/6960/000006960724.shtml",
        "checkedAt": "2026-12-06"
      },
      {
        "name": "中关村在线：荣耀700系列参数",
        "url": "https://mobile.zol.com.cn/1278/12785618.html",
        "checkedAt": "2026-12-06"
      }
    ],
    "release_date": "2026-11-23",
    "notes": "AI 灵动背屏（1.59″，支持后置镜头取景自拍）；无无线充电。",
    "reviews": [
      {
        "title": "荣耀700深度测评，5大亮点和2个缺点，3K起可以冲吗？",
        "url": "https://www.bilibili.com/video/BV1xfyozNE5y/",
        "platform": "哔哩哔哩",
        "author": "老Q的数码盒子",
        "publishedAt": "2026-11-24",
        "cover": "https://i2.hdslb.com/bfs/archive/b781683afd140fcdc13eb6c7df452835681e206e.jpg",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/phones/荣耀700.webp"
  },
  {
    "id": "honor-700s",
    "processor_id": "sd7gen4",
    "category": "手机",
    "name": "荣耀700S",
    "brand": "荣耀 HONOR",
    "tags": [
      "第四代骁龙7",
      "80W",
      "9000mAh",
      "2亿主摄",
      "无长焦"
    ],
    "specs": {
      "处理器": "第四代骁龙7（骁龙7 Gen 4）",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12GB + 256GB / 512GB",
      "屏幕": "6.57″ AMOLED 直屏，2728×1264，120Hz，8000nits 峰值亮度（1% APL），3840Hz PWM 调光，458ppi；1.59″ 灵动背屏 364×384，4000nits",
      "--- 相机 ---": "",
      "后置摄像头": "2亿主摄 1/1.56″ ƒ/1.9（OIS，CIPA 6.5）+ 1200万超广角微距 ƒ/2.2（112°，2.5cm 对焦）",
      "前置摄像头": "5000万像素 ƒ/2.0（4K Live 直出）",
      "--- 充电规格 ---": "",
      "电池容量": "9000mAh 第五代青海湖",
      "有线快充": "80W",
      "无线快充": "不支持",
      "反向充电": "27W 有线反向充电",
      "标配充电器": "HONOR SuperCharge 充电器",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待，Wi-Fi 7（802.11be），蓝牙6.0，NFC，红外遥控，USB 2.0，屏下指纹，立体声双扬声器",
      "尺寸": "156 × 74.7 × 7.96 mm",
      "重量": "约 208g",
      "防水防尘": "IP68/IP69/IP69K",
      "配色": "晴空、冷白、粉雾、蓝调",
      "出厂系统": "MagicOS 11（Android 17）"
    },
    "price": "2899 元起（国补到手价）",
    "sources": [
      {
        "name": "IT168：荣耀700系列参数拆解",
        "url": "https://mobile.it168.com/a2026/1203/6960/000006960724.shtml",
        "checkedAt": "2026-12-06"
      },
      {
        "name": "百度百科：荣耀700S 规格",
        "url": "https://baike.baidu.com/item/%E8%8D%A3%E8%80%80700S/69645895",
        "checkedAt": "2026-12-06"
      },
      {
        "name": "中关村在线：荣耀700系列参数",
        "url": "https://mobile.zol.com.cn/1278/12785618.html",
        "checkedAt": "2026-12-06"
      }
    ],
    "release_date": "2026-11-23",
    "notes": "AI 灵动背屏；无潜望长焦与无线充电。",
    "reviews": [
      {
        "title": "荣耀700S开箱视频",
        "url": "https://www.bilibili.com/video/BV1wCsT6WEos/",
        "platform": "哔哩哔哩",
        "author": "开挖掘机去打杂",
        "publishedAt": "2026-11-17",
        "cover": "https://i1.hdslb.com/bfs/archive/9a4872d9a4e4f4560d562ba1311462e347f91ab7.jpg",
        "scope": "开箱",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "荣耀 700S 简单上手 看看频闪",
        "url": "https://www.bilibili.com/video/BV112WD6jEfn/",
        "platform": "哔哩哔哩",
        "author": "黄曲霉毒素B1",
        "publishedAt": "2026-11-12",
        "cover": "https://i2.hdslb.com/bfs/archive/705c735ec4c932cdf22b2fdb1999e2380734ca68.jpg",
        "scope": "上手与屏幕频闪",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/phones/荣耀700S.webp"
  },
  {
    "id": "honor-magic9-pro-max",
    "processor_id": "sd8-elite-extreme-gen6",
    "category": "手机",
    "name": "荣耀 Magic9 Pro Max",
    "brand": "荣耀 HONOR",
    "tags": [
      "第六代骁龙8超级至尊版",
      "100W",
      "80W无线",
      "8800mAh",
      "2亿主摄",
      "潜望长焦",
      "IP69K"
    ],
    "specs": {
      "处理器": "第六代骁龙8超级至尊版（2nm，2×5.01GHz + 3×4.03GHz + 3×3.74GHz，Adreno 850）+ 自研射频增强芯片 HONOR C3",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12GB / 16GB LPDDR5X + 256GB / 512GB / 1TB",
      "屏幕": "6.8″ OLED，1320×2868，1-120Hz LTPO，464ppi，10000nits 峰值亮度（2000nits 全局），4320Hz PWM 调光，荣耀至臻黑钻屏",
      "--- 相机 ---": "",
      "后置摄像头": "2亿主摄 ƒ/1.57（OIS，CIPA 8.0）+ 2亿潜望长焦 ƒ/2.6（OIS，3.5x 光学、200x 数字）+ 5000万超广角 ƒ/2.0 + 荣耀驭光 H1 影像芯片",
      "前置摄像头": "5500万像素 ƒ/2.0（92°）+ 3D 深感摄像头",
      "--- 充电规格 ---": "",
      "电池容量": "8800mAh 青海湖刀片电池",
      "有线快充": "100W",
      "无线快充": "80W",
      "反向充电": "27W 有线反充 + 无线反充",
      "标配充电器": "HONOR SuperCharge 充电器",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待（含 eSIM），Wi-Fi 8，蓝牙6.3（aptX Lossless、LHDC 5.0），NFC，红外遥控，北斗卫星消息，USB 3.2 Gen 1，3D 超声波指纹，立体声双扬声器",
      "尺寸": "161.64 × 76.98 × 8.59 mm",
      "重量": "233 g",
      "防水防尘": "IP68/IP69/IP69K",
      "配色": "苔青、影黑、银盐",
      "材质": "一体全金属机身",
      "出厂系统": "MagicOS 11（Android 17）"
    },
    "price": "6499 元起（发布价）",
    "sources": [
      {
        "name": "太平洋电脑网：Magic9 Pro Max 详细参数",
        "url": "https://g.pconline.com.cn/product/mobile/honor/2819091_detail.html",
        "checkedAt": "2026-12-06"
      },
      {
        "name": "IT之家：Magic9 Pro Max 新年配色",
        "url": "https://www.ithome.com/1/036/927.htm",
        "checkedAt": "2026-12-06"
      },
      {
        "name": "百度百科：Magic9 Pro Max 规格",
        "url": "https://baike.baidu.com/item/%E8%8D%A3%E8%80%80Magic9%20Pro%20Max/69200904",
        "checkedAt": "2026-12-06"
      }
    ],
    "release_date": "2026-09-28",
    "notes": "另有 50W 无线车充；新年限定红色配色待发布。"
  },
  {
    "id": "maimang-50",
    "processor_id": "kirin-8020",
    "category": "手机",
    "name": "华为 麦芒50",
    "brand": "华为 Huawei",
    "tags": [
      "麒麟8020",
      "40W",
      "8800mAh",
      "北斗卫星通信",
      "1.5K直屏",
      "IP65"
    ],
    "specs": {
      "处理器": "麒麟8020",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8GB+256GB、8GB+512GB",
      "屏幕": "6.84″ OLED，2756×1272，120Hz，10.7 亿色，P3，局部峰值 8000nit",
      "--- 相机 ---": "",
      "后置摄像头": "5000 万 RYYB 主摄，f/1.8，自动对焦，10 倍数码变焦，4K 视频",
      "前置摄像头": "800 万像素，f/2.0，4K 视频",
      "--- 充电规格 ---": "",
      "电池容量": "8800mAh，额定 8560mAh",
      "有线快充": "40W 超级快充 Turbo，10V/4A",
      "--- 其他 ---": "",
      "网络与连接": "双 Nano-SIM，Wi-Fi 7，蓝牙 6.0，星闪 E2.0，NFC，红外遥控，双向北斗卫星消息",
      "接口": "USB-C 2.0",
      "定位": "双频 GPS",
      "扬声器": "对称立体声双扬声器",
      "解锁方式": "侧边指纹",
      "尺寸": "163.3 × 78 × 7.98 mm",
      "重量": "约 228g",
      "防水防尘": "IP65",
      "配色": "曜金黑、雪域白、寰宇红",
      "出厂系统": "HarmonyOS 7"
    },
    "price": "2599 元",
    "sources": [
      {
        "name": "中国电信发布与价格",
        "url": "https://www.ithome.com/1/036/401.htm",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "屏幕、影像与通信",
        "url": "https://pad.zol.com.cn/1279/12797053.html",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "存储版本与机身规格",
        "url": "https://www.itbear.com.cn/html/2026-12/1622367.html",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "机身、相机与连接参数",
        "url": "https://www.0731m.cn/product/p00260",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "上市信息",
        "url": "https://www.ithome.com/1/043/937.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "release_date": "2026-12-03",
    "reviews": [
      {
        "title": "麦芒50上手国补真香！",
        "url": "https://www.bilibili.com/video/BV1MQk9zxE2t/",
        "platform": "哔哩哔哩",
        "author": "海峰看科技",
        "publishedAt": "2026-12-07",
        "cover": "https://i2.hdslb.com/bfs/archive/7e88b061c79401e1ba6436e45523e73c92f3c84e.jpg",
        "scope": "实机上手",
        "checkedAt": "2026-12-20"
      }
    ],
    "referencePrice": {
      "amount": 2599,
      "currency": "CNY",
      "variant": "8GB+256GB",
      "kind": "首发价",
      "observedAt": "2026-12-03",
      "sourceUrl": "https://www.ithome.com/1/036/401.htm"
    },
    "image": "db/images/phones/华为麦芒50.webp"
  },
  {
    "id": "huawei-pura-x-max",
    "processor_id": "kirin-9030-pro",
    "category": "手机",
    "name": "华为 Pura X Max",
    "brand": "华为 Huawei",
    "tags": [
      "麒麟9030 Pro",
      "阔折叠",
      "7.7英寸内屏",
      "5.4英寸外屏",
      "50W无线"
    ],
    "specs": {
      "处理器": "麒麟9030 Pro",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12GB + 256GB / 512GB；典藏版 16GB + 512GB / 1TB",
      "屏幕": "外屏 5.4″ 1848×1264，1-120Hz LTPO 2.0，1440Hz PWM 调光，3500nits，第二代昆仑玻璃；内屏 7.7″ 2584×1828，1-120Hz LTPO 2.0，1440Hz PWM 调光，3000nits",
      "--- 相机 ---": "",
      "后置摄像头": "5000万超光变主摄 ƒ/1.4-4.0（十档物理可变光圈、RYYB、OIS）+ 1250万超广角 ƒ/2.2（RYYB）+ 5000万潜望长焦 ƒ/2.2（RYYB、OIS，3.5x 光学、100x 数字）+ 第二代红枫原色摄像头",
      "前置摄像头": "外屏 800万 ƒ/2.4 + 内屏 800万 ƒ/2.2",
      "--- 充电规格 ---": "",
      "电池容量": "5300mAh（典型值，额定 5150mAh）",
      "有线快充": "66W（11V/6A）",
      "无线快充": "50W",
      "反向充电": "支持无线反向充电",
      "标配充电器": "华为 SuperCharge 充电器",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待（含 eSIM），Wi-Fi 7（802.11be），蓝牙6.0，星闪 E2.0，NFC，USB 3.1 Gen 1，侧边指纹；典藏版支持北斗卫星消息",
      "尺寸": "120 × 85（折叠）/ 166.5（展开）× 11.2 / 5.2 mm",
      "重量": "约 229g",
      "防水防尘": "IP58/IP59",
      "配色": "星际蓝、活力橙、尼斯蓝、波尔多红、零度白、橄榄金、幻夜黑",
      "出厂系统": "HarmonyOS 7.0"
    },
    "price": "10999 元起（国内标准版 12+256GB）",
    "referencePrice": {
      "amount": 10999,
      "currency": "CNY",
      "variant": "12GB+256GB",
      "kind": "首发价",
      "observedAt": "2026-04-20",
      "sourceUrl": "https://www.toutiao.com/article/7714881491125191168/"
    },
    "sources": [
      {
        "name": "华为官网：Pura X Max 规格参数",
        "url": "https://consumer.huawei.com/cn/phones/pura-x-max/specs/",
        "checkedAt": "2026-12-06"
      },
      {
        "name": "今日头条：Pura X Max 规格",
        "url": "https://www.toutiao.com/article/7714881491125191168/",
        "checkedAt": "2026-12-06"
      },
      {
        "name": "全球TMT：华为 12 月 10 日全球发布会",
        "url": "https://www.tmtnews.tech/archives/62097",
        "checkedAt": "2026-12-06"
      }
    ],
    "release_date": "2026-04-20",
    "notes": "2026-12-10 海外首发。"
  },
  {
    "id": "osta-o1-pro",
    "processor_id": "kirin-9030s",
    "category": "手机",
    "name": "星芒 OSTA O1 Pro",
    "brand": "华为 Huawei",
    "tags": [
      "麒麟9030S",
      "66W",
      "50W无线",
      "7000mAh",
      "2亿主摄",
      "3.7x潜望"
    ],
    "specs": {
      "处理器": "麒麟9030S",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12GB / 16GB + 256GB / 512GB / 1TB",
      "屏幕": "6.39″ OLED，2232×1320，120Hz，406ppi，昆仑玻璃",
      "--- 相机 ---": "",
      "后置摄像头": "2亿超聚光主摄 ƒ/1.8（OIS）+ 5000万超聚光潜望长焦 ƒ/2.6（OIS，3.7x 光学、100x 数字）+ 第二代红枫原色摄像头",
      "前置摄像头": "5000万超清人像镜头 ƒ/2.4",
      "--- 充电规格 ---": "",
      "电池容量": "7000mAh（典型值，额定 6815mAh）",
      "有线快充": "66W（11V/6A）",
      "无线快充": "50W",
      "反向充电": "5W 有线反充 + 无线反充",
      "标配充电器": "无",
      "--- 其他 ---": "",
      "网络与连接": "5G双卡双待（含 eSIM），Wi-Fi 7（802.11be），蓝牙6.0，星闪 E2.0，NFC，USB Type-C，侧边指纹",
      "尺寸": "144.1 × 87.0 × 6.68 mm",
      "重量": "约 200g",
      "防水防尘": "IP68（2 米抗水）/ IP69",
      "配色": "星芒紫、星云白、星空黑",
      "出厂系统": "HarmonyOS 7.0"
    },
    "price": "5499 元起（发布价）",
    "sources": [
      {
        "name": "华为官网：OSTA O1 Pro 规格参数",
        "url": "https://consumer.huawei.com/cn/osta/phones/o1-pro/specs",
        "checkedAt": "2026-12-06"
      },
      {
        "name": "太平洋电脑网：OSTA O1 Pro 详细参数",
        "url": "https://g.pconline.com.cn/product/mobile/osta/3024794_detail.html",
        "checkedAt": "2026-12-06"
      },
      {
        "name": "搜狐（转 IT之家）：星芒 O1 Pro 发布",
        "url": "https://www.sohu.com/a/1109440045_114760",
        "checkedAt": "2026-12-06"
      }
    ],
    "release_date": "2026-11-20",
    "notes": "华为子品牌 OSTA 星芒首款机型；包装不含充电器，国补后 4999 元起。",
    "reviews": [
      {
        "title": "「小白」OSTA O1 Pro深度体验：华为新品牌星芒的AI有多强？",
        "url": "https://www.bilibili.com/video/BV1uwsB6XEZx/",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2026-11-20",
        "cover": "https://i2.hdslb.com/bfs/archive/e9e78b651c406adbf119f1c3bf933ad36da69771.jpg",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/phones/星芒OSTAO1Pro.webp"
  },
  {
    "id": "redmi-k100",
    "processor_id": "sd8elite",
    "category": "手机",
    "name": "REDMI K100",
    "brand": "小米 Xiaomi",
    "tags": [
      "骁龙8至尊版",
      "100W",
      "10000mAh",
      "165Hz",
      "独显芯片D2",
      "Bose",
      "IP69K"
    ],
    "specs": {
      "处理器": "骁龙8至尊版，独显芯片 D2",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12GB+256GB、12GB+512GB、16GB+512GB，LPDDR5X Ultra，UFS 4.1",
      "屏幕": "6.83″ AMOLED，2772×1280，165Hz，480Hz 触控采样，峰值 3500nit，全亮度 DC 调光",
      "--- 相机 ---": "",
      "后置摄像头": "5000 万主摄光影猎人 800，1/1.55″，f/1.68，OIS + 800 万超广角，f/2.2，112°",
      "前置摄像头": "2000 万像素",
      "--- 充电规格 ---": "",
      "电池容量": "10000mAh，最小 9800mAh",
      "有线快充": "100W 小米澎湃秒充，支持旁路充电",
      "反向充电": "有线 27W",
      "PD协议": "PD 2.0、PD 3.0",
      "标配充电器": "100W 氮化镓充电器",
      "--- 其他 ---": "",
      "网络与连接": "双卡 5G 双通，Wi-Fi 7，蓝牙 5.4，NFC，红外遥控",
      "接口": "USB-C",
      "扬声器": "Bose 对称双扬声器，1115X",
      "解锁方式": "3D 超声波指纹",
      "尺寸": "162.91 × 77.93 × 8.65 mm",
      "重量": "234.5 g",
      "防水防尘": "IP68、IP69K",
      "配色": "黑色、雪岩白、流萤绿",
      "出厂系统": "Xiaomi HyperOS 4"
    },
    "price": "3499 元",
    "sources": [
      {
        "name": "小米产品规格",
        "url": "https://www.mi.com/prod/redmi-k100/specs",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "发布配置与价格",
        "url": "https://www.ithome.com/0/101/8635.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "release_date": "2026-10-27",
    "reviews": [
      {
        "title": "「小白」REDMI K100体验：万级电池！",
        "url": "https://www.bilibili.com/video/BV1jund6TE5T/",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2026-10-27",
        "cover": "https://i1.hdslb.com/bfs/archive/185bf7e2c9b66e23d37d5c5bb32ea919f4f7369b.jpg",
        "checkedAt": "2026-12-20"
      }
    ],
    "referencePrice": {
      "amount": 3499,
      "currency": "CNY",
      "variant": "12GB+256GB",
      "kind": "建议零售价",
      "observedAt": "2026-10-27",
      "sourceUrl": "https://www.ithome.com/0/101/8635.htm"
    },
    "image": "db/images/phones/REDMIK100.webp"
  },
  {
    "id": "redmi-k100-pro",
    "processor_id": "sd8elite5",
    "category": "手机",
    "name": "REDMI K100 Pro",
    "brand": "小米 Xiaomi",
    "tags": [
      "第五代骁龙8至尊版",
      "100W",
      "50W无线",
      "8580mAh",
      "2亿主摄",
      "185Hz",
      "IP69"
    ],
    "specs": {
      "处理器": "第五代骁龙8至尊版 V Series，独显芯片 D2",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12GB+256GB、12GB+512GB、16GB+256GB、16GB+512GB，LPDDR5X Ultra，UFS 4.1",
      "屏幕": "6.59″ AMOLED，2510×1156，185Hz，4800Hz 瞬时触控，25% 窗口峰值 4500nit，1% 窗口峰值 10000nit，全亮度 DC 调光",
      "--- 相机 ---": "",
      "后置摄像头": "2 亿主摄 HP5，1/1.56″，f/1.68，OIS + 5000 万长焦 JN5，f/2.0，OIS，2.5 倍光学变焦，10cm 微距 + 800 万超广角，112°",
      "前置摄像头": "3200 万像素",
      "--- 充电规格 ---": "",
      "电池容量": "8580mAh，最小 8410mAh",
      "有线快充": "100W 小米澎湃秒充，支持旁路充电",
      "无线快充": "50W 小米澎湃秒充",
      "反向充电": "有线 27W，无线 22.5W",
      "PD协议": "PD 2.0、PD 3.0",
      "QC协议": "QC 2.0、QC 3.0",
      "标配充电器": "100W 充电器",
      "--- 其他 ---": "",
      "网络与连接": "双卡 5G 双通，Wi-Fi 7，蓝牙 6.0，NFC，红外遥控",
      "接口": "USB-C 2.0",
      "扬声器": "Bose 对称双扬声器，1115F",
      "解锁方式": "3D 超声波指纹",
      "尺寸": "157.49 × 75.25 × 8.55 mm",
      "重量": "218 g",
      "防水防尘": "IP68、IP69",
      "配色": "赤霞珠红、流萤追光、白色、黑色",
      "出厂系统": "Xiaomi HyperOS 3"
    },
    "price": "3999 元",
    "sources": [
      {
        "name": "小米产品规格",
        "url": "https://www.mi.com/prod/redmi-k100-pro/specs",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "发布配置与价格",
        "url": "https://www.ithome.com/0/988/472.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "release_date": "2026-08-11",
    "reviews": [
      {
        "title": "大涨价时代，性价比如何？红米 K100 Pro &  K100 Pro Max  使用报告 | 大米评测",
        "url": "https://www.bilibili.com/video/BV1y58q6pEJ1/",
        "platform": "哔哩哔哩",
        "author": "大米评测",
        "publishedAt": "2026-08-21",
        "cover": "https://i2.hdslb.com/bfs/archive/eab5b3100842e27ee3934dd28b6d6f1987c17de0.jpg",
        "scope": "K100 Pro 和 Pro Max 对比",
        "checkedAt": "2026-12-20"
      }
    ],
    "referencePrice": {
      "amount": 3999,
      "currency": "CNY",
      "variant": "12GB+256GB",
      "kind": "建议零售价",
      "observedAt": "2026-08-11",
      "sourceUrl": "https://www.ithome.com/0/988/472.htm"
    },
    "image": "db/images/phones/REDMIK100Pro.webp"
  },
  {
    "id": "redmi-k100-pro-max",
    "processor_id": "sd8elite5",
    "category": "手机",
    "name": "REDMI K100 Pro Max",
    "brand": "小米 Xiaomi",
    "tags": [
      "第五代骁龙8至尊版",
      "100W",
      "50W无线",
      "9070mAh",
      "5x潜望",
      "2.1声道",
      "IP69"
    ],
    "specs": {
      "处理器": "第五代骁龙8至尊版，独显芯片 D2",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12GB+256GB、12GB+512GB、16GB+256GB、16GB+512GB、16GB+1TB",
      "屏幕": "6.9″ AMOLED，2608×1200，185Hz，4800Hz 瞬时触控，25% 窗口峰值 4500nit，1% 窗口峰值 10000nit，全亮度 DC 调光",
      "--- 相机 ---": "",
      "后置摄像头": "2 亿主摄 HP5，1/1.56″，f/1.68，OIS + 5000 万潜望长焦 JN5，120mm，OIS，5 倍光学变焦 + 5000 万超广角 OV50M，102°",
      "前置摄像头": "3200 万像素",
      "--- 充电规格 ---": "",
      "电池容量": "9070mAh，额定 8870mAh",
      "有线快充": "100W 小米澎湃秒充，支持旁路充电",
      "无线快充": "50W 小米澎湃秒充",
      "反向充电": "有线 27W，无线 22.5W",
      "PPS协议": "100W",
      "标配充电器": "100W 充电器",
      "--- 其他 ---": "",
      "网络与连接": "双卡 5G 双通，Wi-Fi 7，蓝牙 6.0，NFC，红外遥控",
      "接口": "USB-C 3.2 Gen 1",
      "扬声器": "Bose 2.1 声道，1115D 双扬声器与 1620 低音单元",
      "解锁方式": "3D 超声波指纹",
      "尺寸": "163.49 × 77.94 × 8.45 mm",
      "重量": "238 g",
      "防水防尘": "IP68、IP69",
      "配色": "流金白、黑色、赤霞珠红、追风蓝",
      "材质": "6 系铝中框 + 康宁大猩猩玻璃 7i"
    },
    "price": "4499 元",
    "sources": [
      {
        "name": "小米产品规格",
        "url": "https://www.mi.com/prod/redmi-k100-pro-max/specs",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "发布配置与价格",
        "url": "https://www.ithome.com/0/988/472.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "release_date": "2026-08-11",
    "reviews": [
      {
        "title": "大涨价时代，性价比如何？红米 K100 Pro &  K100 Pro Max  使用报告 | 大米评测",
        "url": "https://www.bilibili.com/video/BV1y58q6pEJ1/",
        "platform": "哔哩哔哩",
        "author": "大米评测",
        "publishedAt": "2026-08-21",
        "cover": "https://i2.hdslb.com/bfs/archive/eab5b3100842e27ee3934dd28b6d6f1987c17de0.jpg",
        "scope": "K100 Pro 和 Pro Max 对比",
        "checkedAt": "2026-12-20"
      }
    ],
    "referencePrice": {
      "amount": 4499,
      "currency": "CNY",
      "variant": "12GB+256GB",
      "kind": "建议零售价",
      "observedAt": "2026-08-11",
      "sourceUrl": "https://www.ithome.com/0/988/472.htm"
    },
    "image": "db/images/phones/REDMIK100ProMax.webp"
  },
  {
    "id": "oneplus-ace-6",
    "processor_id": "sd8elite",
    "category": "手机",
    "name": "一加 Ace 6",
    "brand": "一加 OnePlus",
    "tags": [
      "骁龙8至尊版",
      "120W",
      "7800mAh",
      "165Hz",
      "IP69K",
      "超声波指纹"
    ],
    "specs": {
      "处理器": "骁龙8至尊版",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12GB+256GB、12GB+512GB、16GB+256GB、16GB+512GB、16GB+1TB，LPDDR5X，UFS 4.1",
      "屏幕": "6.83″ 柔性直屏，2800×1272，450ppi，60/90/120Hz，部分场景 144/165Hz",
      "--- 相机 ---": "",
      "后置摄像头": "5000 万主摄 IMX906，f/1.8，24mm，OIS + 800 万超广角 f/2.2，16mm，112°，4K 120fps",
      "前置摄像头": "1600 万像素，f/2.4，23mm，1080p 30fps",
      "--- 充电规格 ---": "",
      "电池容量": "7800mAh，29.33Wh，额定 7620mAh",
      "有线快充": "120W 超级闪充",
      "PD协议": "18W",
      "PPS协议": "55W",
      "QC协议": "18W",
      "UFCS": "120W，第三方 44W",
      "标配充电器": "含充电器和数据线",
      "--- 其他 ---": "",
      "网络与连接": "双卡 5G，Wi-Fi 7，蓝牙 5.4，NFC，红外遥控",
      "接口": "USB-C 2.0",
      "定位": "双频北斗、双频 GPS、GLONASS、Galileo、QZSS、NavIC",
      "扬声器": "立体声双扬声器",
      "解锁方式": "超声波指纹",
      "尺寸": "163.41 × 77.04 × 8.30 mm",
      "重量": "约 213g",
      "防水防尘": "IP66、IP68、IP69、IP69K",
      "配色": "快银、闪白、竞黑",
      "出厂系统": "ColorOS 16"
    },
    "price": "2599 元",
    "sources": [
      {
        "name": "一加规格参数",
        "url": "https://www.oneplus.com/cn/ace-6/specs",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "发布配置与价格",
        "url": "https://www.ithome.com/0/892/735.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "release_date": "2025-10-27",
    "reviews": [
      {
        "title": "「小白」一加 Ace 6中端新旗舰：7800mAh+165Hz！",
        "url": "https://www.bilibili.com/video/BV1Zos1zMEUw/",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2025-10-27",
        "cover": "https://i0.hdslb.com/bfs/archive/ae9fded7d214265be6549586dc7b742c8ca4dd30.jpg",
        "checkedAt": "2026-12-20"
      }
    ],
    "referencePrice": {
      "amount": 2599,
      "currency": "CNY",
      "variant": "12GB+256GB",
      "kind": "首发价",
      "observedAt": "2025-10-27",
      "sourceUrl": "https://www.ithome.com/0/892/735.htm"
    },
    "image": "db/images/phones/一加Ace6.webp",
    "model": "PLQ110"
  },
  {
    "id": "honor-win2",
    "processor_id": "sd8-elite-extreme-gen6",
    "category": "手机",
    "name": "荣耀 WIN2",
    "brand": "荣耀 HONOR",
    "release_date": "2026-10-21",
    "tags": [
      "第六代骁龙8超级至尊版",
      "185Hz OLED",
      "10100mAh",
      "100W",
      "80W 无线充",
      "双风扇"
    ],
    "price": "5499 元",
    "referencePrice": {
      "amount": 5499,
      "currency": "CNY",
      "variant": "12GB+256GB",
      "kind": "首发价",
      "observedAt": "2026-10-21",
      "sourceUrl": "https://www.ithome.com/0/101/5878.htm"
    },
    "specs": {
      "处理器": "第六代骁龙8超级至尊版",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12GB+256GB、12GB+512GB、16GB+256GB、16GB+512GB、16GB+1TB，LPDDR5X Ultra，UFS 4.1",
      "屏幕": "6.89″ OLED，3104×1440，185Hz，10.7 亿色，DCI-P3，全局峰值 2000nit，5920Hz PWM 调光",
      "--- 相机 ---": "",
      "后置摄像头": "2 亿像素，1/1.4″，f/1.9，OIS + 1200 万超广角 f/2.2，4K 60fps，30 倍数码变焦",
      "前置摄像头": "5000 万像素，f/2.0，90°，4K 视频",
      "--- 充电规格 ---": "",
      "电池容量": "10100mAh，额定 9850mAh",
      "有线快充": "100W 超级快充，20V/5A",
      "无线快充": "80W 超级快充",
      "反向充电": "有线 27W，支持无线反充",
      "标配充电器": "HONOR SuperCharge",
      "--- 其他 ---": "",
      "网络与连接": "双卡 5G-A，Wi-Fi 7，蓝牙 6.3，NFC，红外遥控",
      "接口": "USB-C 3.2，支持有线投屏",
      "定位": "四频北斗、双频 GPS、GLONASS、三频 Galileo、QZSS、NavIC",
      "传感器": "重力、红外、陀螺仪、指南针、环境光、接近、加速度",
      "解锁方式": "3D 超声波指纹，2D 人脸识别",
      "散热": "双风扇主动散热，风量 1.19CFM",
      "尺寸": "163 × 78 × 8.5 mm",
      "重量": "约 237g",
      "防水防尘": "IP68、IP69、IP69K",
      "配色": "红蓝 Buff、快开黑、指定赢",
      "出厂系统": "MagicOS 11，Android 17",
      "材质": "雾面金属中框"
    },
    "sources": [
      {
        "name": "荣耀规格参数",
        "url": "https://www.honor.com/cn/phones/honor-win2/spec/",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "发布配置与价格",
        "url": "https://www.ithome.com/0/101/5878.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "荣耀WIN2&荣耀WIN RT2全面测评：双风扇和大电池配置，续航性能赢两次？",
        "url": "https://www.bilibili.com/video/BV13snq65EcW/",
        "platform": "哔哩哔哩",
        "author": "WHYLAB",
        "publishedAt": "2026-10-21",
        "cover": "https://i0.hdslb.com/bfs/archive/4a4d0e9efd503a8cbe381d55154ca208182face8.jpg",
        "scope": "WIN2 与 WIN RT2 性能、续航对比",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "2K 185Hz+双风扇散热有多夯？荣耀WIN2系列首发体验【新评科技】",
        "url": "https://www.bilibili.com/video/BV1wFnv6XEuY/",
        "platform": "哔哩哔哩",
        "author": "新评科技",
        "publishedAt": "2026-10-21",
        "cover": "https://i2.hdslb.com/bfs/archive/c2f4a779bbfe15df0a808d5d659e268c352e491d.jpg",
        "scope": "WIN2 系列屏幕与散热体验",
        "checkedAt": "2026-12-20"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "荣耀商城",
        "url": "https://www.honor.com/cn/shop/product/10086249682976.html",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/phones/荣耀WIN2.webp"
  },
  {
    "id": "honor-win-rt2",
    "processor_id": "sd8elite5",
    "category": "手机",
    "name": "荣耀 WIN RT2",
    "brand": "荣耀 HONOR",
    "release_date": "2026-10-21",
    "tags": [
      "第五代骁龙8至尊版",
      "185Hz OLED",
      "12070mAh",
      "90W",
      "双风扇"
    ],
    "price": "4199 元 首销",
    "referencePrice": {
      "amount": 4199,
      "currency": "CNY",
      "variant": "12GB+256GB",
      "kind": "首销价",
      "observedAt": "2026-10-21",
      "sourceUrl": "https://m.ithome.com/html/1015880.htm"
    },
    "specs": {
      "处理器": "第五代骁龙8至尊版",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12GB+256GB、12GB+512GB、16GB+256GB、16GB+512GB，LPDDR5X，UFS 4.1",
      "屏幕": "6.89″ OLED，3104×1440，185Hz，10.7 亿色，DCI-P3，全局峰值 2000nit，5920Hz PWM 调光",
      "--- 相机 ---": "",
      "后置摄像头": "2 亿像素，1/1.55″，f/1.9，OIS + 1200 万超广角 f/2.2，4K 60fps，30 倍数码变焦",
      "前置摄像头": "5000 万像素，f/2.0，90°，4K 视频",
      "--- 充电规格 ---": "",
      "电池容量": "12070mAh，额定 11790mAh",
      "有线快充": "90W 超级快充，20V/4.5A",
      "反向充电": "有线 27W",
      "标配充电器": "HONOR SuperCharge",
      "--- 其他 ---": "",
      "网络与连接": "双卡 5G-A，Wi-Fi 7，蓝牙 6.0，NFC，红外遥控",
      "接口": "USB-C 2.0",
      "定位": "四频北斗、双频 GPS、GLONASS、三频 Galileo、QZSS、NavIC",
      "传感器": "重力、红外、陀螺仪、指南针、环境光、接近、加速度",
      "解锁方式": "3D 超声波指纹，2D 人脸识别",
      "散热": "双风扇主动散热，风量 1.19CFM",
      "尺寸": "163 × 78 × 8.5 mm",
      "重量": "约 238g",
      "防水防尘": "IP68、IP69、IP69K",
      "配色": "红蓝 Buff、快开黑、指定赢",
      "出厂系统": "MagicOS 11，Android 17",
      "材质": "雾面金属中框"
    },
    "sources": [
      {
        "name": "荣耀规格参数",
        "url": "https://www.honor.com/cn/phones/honor-win-rt2/spec/",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "发布配置与价格",
        "url": "https://m.ithome.com/html/1015880.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "荣耀WIN2&荣耀WIN RT2全面测评：双风扇和大电池配置，续航性能赢两次？",
        "url": "https://www.bilibili.com/video/BV13snq65EcW/",
        "platform": "哔哩哔哩",
        "author": "WHYLAB",
        "publishedAt": "2026-10-21",
        "cover": "https://i0.hdslb.com/bfs/archive/4a4d0e9efd503a8cbe381d55154ca208182face8.jpg",
        "scope": "WIN2 与 WIN RT2 性能、续航对比",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "「小白」荣耀WIN2系列体验：两颗风扇！12070mAh电池！",
        "url": "https://www.bilibili.com/video/BV1vFnB6JEje/",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2026-10-21",
        "cover": "https://i1.hdslb.com/bfs/archive/ce8b2b1f860cbf53590a90392fec6e5c6d85be5b.jpg",
        "scope": "WIN2 系列散热与续航体验",
        "checkedAt": "2026-12-20"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "荣耀商城",
        "url": "https://www.honor.com/cn/shop/product/10086713333114.html",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/phones/荣耀WINRT2.webp"
  },
  {
    "id": "honor-win-turbo2",
    "processor_id": "sd8sgen4",
    "category": "手机",
    "name": "荣耀 WIN Turbo2",
    "brand": "荣耀 HONOR",
    "release_date": "2026-10-21",
    "tags": [
      "第四代骁龙8s",
      "185Hz OLED",
      "12070mAh",
      "90W",
      "IP69K"
    ],
    "price": "3199 元",
    "referencePrice": {
      "amount": 3199,
      "currency": "CNY",
      "variant": "8GB+256GB",
      "kind": "首发价",
      "observedAt": "2026-10-21",
      "sourceUrl": "https://www.ithome.com/1/015/883.htm"
    },
    "specs": {
      "处理器": "第四代骁龙8s",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8GB+256GB、12GB+256GB、12GB+512GB、16GB+256GB、16GB+512GB",
      "屏幕": "6.89″ OLED，3104×1440，185Hz，10.7 亿色，DCI-P3，全局峰值 2000nit，5920Hz PWM 调光",
      "--- 相机 ---": "",
      "后置摄像头": "5000 万像素，1/2″，f/1.9，OIS + 1200 万超广角 f/2.2，4K 60fps，20 倍数码变焦",
      "前置摄像头": "5000 万像素，f/2.0，90°，4K 视频",
      "--- 充电规格 ---": "",
      "电池容量": "12070mAh，额定 11790mAh",
      "有线快充": "90W 超级快充，20V/4.5A",
      "反向充电": "有线 27W",
      "标配充电器": "HONOR SuperCharge",
      "--- 其他 ---": "",
      "网络与连接": "双卡 5G-A，Wi-Fi 7，蓝牙 6.0，NFC，红外遥控",
      "接口": "USB-C 2.0",
      "定位": "四频北斗、双频 GPS、GLONASS、三频 Galileo、QZSS、NavIC",
      "传感器": "重力、红外、陀螺仪、指南针、环境光、接近、加速度",
      "解锁方式": "3D 超声波指纹，2D 人脸识别",
      "尺寸": "163 × 78 × 8.5 mm",
      "重量": "约 235g",
      "防水防尘": "IP68、IP69、IP69K",
      "配色": "红蓝 Buff、快开黑、指定赢",
      "出厂系统": "MagicOS 11，Android 17"
    },
    "sources": [
      {
        "name": "荣耀规格参数",
        "url": "https://www.honor.com/cn/phones/honor-win-turbo2/spec/",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "发布配置与价格",
        "url": "https://www.ithome.com/1/015/883.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "荣耀win turbo2上手评测",
        "url": "https://www.bilibili.com/video/BV1NNHK6DEXb/",
        "platform": "哔哩哔哩",
        "author": "评分君",
        "publishedAt": "2026-10-24",
        "cover": "https://i1.hdslb.com/bfs/archive/03d609bca22c3ff41a9e7e5b7310b5682b270509.jpg",
        "scope": "实机上手",
        "checkedAt": "2026-12-20"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "荣耀商城",
        "url": "https://www.honor.com/cn/shop/product/10086395731257.html",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/phones/荣耀WINTurbo2.webp"
  },
  {
    "id": "oneplus-ace-7",
    "processor_id": "sd8elite5",
    "category": "手机",
    "name": "一加 Ace 7",
    "brand": "一加 OnePlus",
    "release_date": "2026-10-29",
    "tags": [
      "第五代骁龙8至尊版 V Series",
      "185Hz",
      "9000mAh",
      "100W",
      "双路风冷"
    ],
    "price": "4399 元",
    "referencePrice": {
      "amount": 4399,
      "currency": "CNY",
      "variant": "12GB+256GB",
      "kind": "首发价",
      "observedAt": "2026-10-29",
      "sourceUrl": "https://www.ithome.com/1/019/744.htm"
    },
    "specs": {
      "处理器": "第五代骁龙8至尊版 V Series",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12GB+256GB、12GB+512GB、16GB+256GB、16GB+512GB，LPDDR5X Ultra，UFS 4.1",
      "屏幕": "6.78″ 直屏，2772×1272，450ppi，1–165Hz，部分游戏 185Hz，10bit，全局激发 2000nit",
      "--- 相机 ---": "",
      "后置摄像头": "2 亿主摄 f/1.8，23mm，OIS + 800 万超广角 f/2.2，16mm，112°，8K 30fps、4K 120fps",
      "前置摄像头": "1600 万像素，f/2.4，23mm，1080p 30fps",
      "--- 充电规格 ---": "",
      "电池容量": "9000mAh，33.57Wh，额定 8775mAh",
      "有线快充": "100W 超级闪充",
      "PD协议": "18W",
      "PPS协议": "55W",
      "QC协议": "18W",
      "UFCS": "100W，第三方 44W",
      "标配充电器": "含充电器和数据线",
      "--- 其他 ---": "",
      "网络与连接": "双卡 5G，Wi-Fi 7，蓝牙 5.4，NFC，红外遥控",
      "接口": "USB-C 2.0",
      "定位": "三频北斗、三频 GPS、GLONASS、Galileo、QZSS",
      "扬声器": "立体声双扬声器",
      "传感器": "接近、环境光、色温、电子罗盘、加速度、陀螺仪",
      "解锁方式": "屏下超声波指纹",
      "散热": "双路冰河风冷",
      "尺寸": "162.30 × 77.37 × 8.50 mm，淬火厚 8.59 mm",
      "重量": "约 217g，淬火 223g",
      "防水防尘": "IP66、IP68、IP69、IP69K",
      "配色": "淬火、极夜黑、流光白",
      "出厂系统": "ColorOS 17",
      "材质": "铝合金中框，淬火为玻璃后盖，另两色为玻纤后盖",
      "振动马达": "X 轴线性马达"
    },
    "sources": [
      {
        "name": "一加规格参数",
        "url": "https://www.oneplus.com/cn/ace-7/specs",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "发布配置与价格",
        "url": "https://www.ithome.com/1/019/744.htm",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "OPPO 商城进网型号",
        "url": "https://www.opposhop.cn/cn/web/products/56786.html",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "「小白」一加Ace 7系列全面体验：双路风冷 性能跨代？",
        "url": "https://www.bilibili.com/video/BV1j2sZ6WE3G/",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2026-10-29",
        "cover": "https://i2.hdslb.com/bfs/archive/8eecb7a3522cd0d0b2f76519fec690b5bdea8738.jpg",
        "scope": "Ace 7 系列性能与风冷体验",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/phones/一加Ace7.webp",
    "model": "PYF110",
    "purchaseLinks": [
      {
        "platform": "OPPO 商城",
        "url": "https://www.opposhop.cn/cn/web/products/56786.html",
        "checkedAt": "2026-12-20"
      }
    ]
  },
  {
    "id": "oneplus-ace-7-pro",
    "processor_id": "sd8elite5",
    "category": "手机",
    "name": "一加 Ace 7 Pro",
    "brand": "一加 OnePlus",
    "release_date": "2026-10-29",
    "tags": [
      "第五代骁龙8至尊版",
      "185Hz",
      "9000mAh",
      "100W",
      "双路风冷",
      "3.5 倍光学变焦"
    ],
    "price": "4799 元",
    "referencePrice": {
      "amount": 4799,
      "currency": "CNY",
      "variant": "12GB+256GB",
      "kind": "首发价",
      "observedAt": "2026-10-29",
      "sourceUrl": "https://www.ithome.com/1/019/744.htm"
    },
    "specs": {
      "处理器": "第五代骁龙8至尊版",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12GB+256GB、12GB+512GB、16GB+256GB、16GB+512GB、16GB+1TB，LPDDR5X Ultra，UFS 4.1",
      "屏幕": "6.78″ 直屏，2772×1272，450ppi，1–165Hz，部分游戏 185Hz，10bit，全局激发 2000nit",
      "--- 相机 ---": "",
      "后置摄像头": "2 亿主摄 f/1.8，23mm，OIS + 5000 万长焦 f/2.8，80mm，OIS，3.5 倍光学变焦，8K 30fps、4K 120fps",
      "前置摄像头": "1600 万像素，f/2.4，23mm，1080p 30fps",
      "--- 充电规格 ---": "",
      "电池容量": "9000mAh，33.57Wh，额定 8775mAh",
      "有线快充": "100W 超级闪充",
      "PD协议": "18W",
      "PPS协议": "55W",
      "QC协议": "18W",
      "UFCS": "100W，第三方 44W",
      "标配充电器": "含充电器和数据线",
      "--- 其他 ---": "",
      "网络与连接": "双卡 5G，Wi-Fi 7，蓝牙 5.4，NFC，红外遥控",
      "接口": "USB-C 2.0",
      "定位": "三频北斗、三频 GPS、GLONASS、Galileo、QZSS",
      "扬声器": "立体声双扬声器",
      "传感器": "接近、环境光、色温、电子罗盘、加速度、陀螺仪",
      "解锁方式": "屏下超声波指纹",
      "散热": "双路冰河风冷",
      "尺寸": "162.30 × 77.37 × 8.50 mm，破风厚 8.59 mm",
      "重量": "约 218g，破风 225g",
      "防水防尘": "IP66、IP68、IP69、IP69K",
      "配色": "破风、流光白、极夜黑",
      "出厂系统": "ColorOS 17",
      "材质": "铝合金中框，破风为玻璃后盖，另两色为玻纤后盖",
      "振动马达": "X 轴线性马达"
    },
    "sources": [
      {
        "name": "一加规格参数",
        "url": "https://www.oneplus.com/cn/ace-7-pro/specs",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "发布配置与价格",
        "url": "https://www.ithome.com/1/019/744.htm",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "OPPO 商城进网型号",
        "url": "https://www.opposhop.cn/cn/web/products/56775.html",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "「小白」一加Ace 7系列全面体验：双路风冷 性能跨代？",
        "url": "https://www.bilibili.com/video/BV1j2sZ6WE3G/",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2026-10-29",
        "cover": "https://i2.hdslb.com/bfs/archive/8eecb7a3522cd0d0b2f76519fec690b5bdea8738.jpg",
        "scope": "Ace 7 系列性能与风冷体验",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "「小白」一加 Ace 7 Pro 性能前瞻：比8EE6还猛？",
        "url": "https://www.bilibili.com/video/BV1yknz6zEyo/",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2026-10-22",
        "cover": "https://i0.hdslb.com/bfs/archive/155de678cd9cd44ec28ee0db69a9feece7d28374.jpg",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/phones/一加Ace7Pro.webp",
    "model": "PMS110",
    "purchaseLinks": [
      {
        "platform": "OPPO 商城",
        "url": "https://www.opposhop.cn/cn/web/products/56775.html",
        "checkedAt": "2026-12-20"
      }
    ]
  },
  {
    "id": "oneplus-turbo-7",
    "processor_id": "dimensity-7550-super",
    "category": "手机",
    "name": "一加 Turbo 7",
    "brand": "一加 OnePlus",
    "model": "PYN110",
    "release_date": "2026-12-17",
    "tags": [
      "天玑7550 SUPER",
      "165Hz",
      "10000mAh",
      "80W"
    ],
    "price": "2999 元",
    "referencePrice": {
      "amount": 2999,
      "currency": "CNY",
      "variant": "8GB+256GB",
      "kind": "首发价",
      "observedAt": "2026-12-17",
      "sourceUrl": "https://www.ithome.com/1/043/721.htm"
    },
    "specs": {
      "处理器": "天玑7550 SUPER",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8GB+256GB、12GB+256GB、12GB+512GB，LPDDR5X，UFS 3.1",
      "屏幕": "6.78″ 直屏，2772×1272，450ppi，60/90/120Hz，部分场景 144/165Hz，10bit，全局激发 1800nit",
      "--- 相机 ---": "",
      "后置摄像头": "5000 万主摄 f/1.8，26mm，OIS + 800 万超广角 f/2.2，16mm，112°，4K 30fps",
      "前置摄像头": "1600 万像素，f/2.4，23mm，1080p 30fps",
      "--- 充电规格 ---": "",
      "电池容量": "10000mAh，37.20Wh，额定 9700mAh",
      "有线快充": "80W 超级闪充",
      "PD协议": "13.5W",
      "PPS协议": "55W",
      "QC协议": "13.5W",
      "UFCS": "80W，第三方 44W",
      "标配充电器": "含充电器和数据线",
      "--- 其他 ---": "",
      "网络与连接": "双卡 5G，Wi-Fi 6，蓝牙 5.4，NFC，红外遥控",
      "接口": "USB-C 2.0",
      "定位": "双频北斗、双频 GPS、GLONASS、Galileo、QZSS、NavIC",
      "扬声器": "立体声双扬声器",
      "传感器": "接近、环境光、色温、电子罗盘、加速度、陀螺仪",
      "解锁方式": "屏下光学指纹",
      "尺寸": "162.80 × 77.70 mm，乘风蓝厚 8.79 mm，极速黑厚 8.89 mm",
      "重量": "极速黑约 220g，乘风蓝约 221g",
      "防水防尘": "IP66、IP68、IP69、IP69K",
      "配色": "极速黑、乘风蓝",
      "出厂系统": "ColorOS 17",
      "振动马达": "X 轴线性马达"
    },
    "sources": [
      {
        "name": "一加规格参数",
        "url": "https://www.oneplus.com/cn/turbo-7/specs",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "发布配置与价格",
        "url": "https://www.ithome.com/1/043/721.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "标准版也能开165超帧？一加Turbo7开箱评测",
        "url": "https://www.bilibili.com/video/BV158mZzRE5X/",
        "platform": "哔哩哔哩",
        "author": "机械BOY",
        "publishedAt": "2026-12-17",
        "cover": "https://i1.hdslb.com/bfs/archive/928f9a074659ccc8a8b50c163577028981ed03e2.jpg",
        "scope": "标准版开箱与游戏测试",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "【大家测】预售2649元起 一加 Turbo 7/Turbo 7 Pro全系列开箱体验",
        "url": "https://www.bilibili.com/video/BV1vTmfzbExT/",
        "platform": "哔哩哔哩",
        "author": "大家测",
        "publishedAt": "2026-12-17",
        "cover": "https://i2.hdslb.com/bfs/archive/379d121e5615e5b3405aed91092dcad3891ac475.jpg",
        "scope": "Turbo 7、Turbo 7 Pro 开箱对比",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/phones/一加Turbo7.webp"
  },
  {
    "id": "oneplus-turbo-7-pro",
    "processor_id": "sd8g5",
    "category": "手机",
    "name": "一加 Turbo 7 Pro",
    "brand": "一加 OnePlus",
    "model": "PYP110",
    "release_date": "2026-12-17",
    "tags": [
      "第五代骁龙8",
      "185Hz",
      "9000mAh",
      "100W"
    ],
    "price": "4299 元",
    "referencePrice": {
      "amount": 4299,
      "currency": "CNY",
      "variant": "12GB+256GB",
      "kind": "首发价",
      "observedAt": "2026-12-17",
      "sourceUrl": "https://www.ithome.com/1/043/720.htm"
    },
    "specs": {
      "处理器": "第五代骁龙8",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12GB+256GB、12GB+512GB、16GB+256GB、16GB+512GB，LPDDR5X，UFS 4.1",
      "屏幕": "6.78″ 直屏，2772×1272，450ppi，1–165Hz，部分游戏 185Hz，10bit，全局激发 2000nit",
      "--- 相机 ---": "",
      "后置摄像头": "2 亿主摄 f/1.8，23mm，OIS + 800 万超广角 f/2.2，16mm，112°，4K 120fps",
      "前置摄像头": "1600 万像素，f/2.4，23mm，1080p 30fps",
      "--- 充电规格 ---": "",
      "电池容量": "9000mAh，33.57Wh，额定 8775mAh",
      "有线快充": "100W 超级闪充",
      "PD协议": "13.5W",
      "PPS协议": "55W",
      "QC协议": "13.5W",
      "UFCS": "100W，第三方 44W",
      "标配充电器": "含充电器和数据线",
      "--- 其他 ---": "",
      "网络与连接": "双卡 5G，Wi-Fi 7，蓝牙 6.0，NFC，红外遥控",
      "接口": "USB-C 2.0",
      "定位": "四频北斗、三频 GPS、GLONASS、Galileo、QZSS",
      "扬声器": "立体声双扬声器",
      "传感器": "接近、环境光、色温、电子罗盘、加速度、陀螺仪、霍尔",
      "解锁方式": "屏下超声波指纹",
      "散热": "标配风神战甲外置风扇，触点供电",
      "尺寸": "162.40 × 77.40 × 8.50 mm，决胜紫厚 8.59 mm",
      "重量": "约 217g，决胜紫 223g",
      "防水防尘": "IP66、IP68、IP69、IP69K",
      "配色": "决胜紫、曜影灰、追光白",
      "出厂系统": "ColorOS 17",
      "材质": "铝合金中框，决胜紫为玻璃后盖，另两色为玻纤后盖",
      "振动马达": "X 轴线性马达"
    },
    "sources": [
      {
        "name": "一加规格参数",
        "url": "https://www.oneplus.com/cn/turbo-7-pro/specs",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "发布配置与价格",
        "url": "https://www.ithome.com/1/043/720.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "一加 Turbo 7 Pro自带的散热风扇真的有用吗？实测表现到底如何？",
        "url": "https://www.bilibili.com/video/BV1cXU8zFE2d/",
        "platform": "哔哩哔哩",
        "author": "一木大叔_",
        "publishedAt": "2026-12-18",
        "cover": "https://i0.hdslb.com/bfs/archive/f9bc9f60f7ad16481792ff796afba3897be91a76.jpg",
        "scope": "风神战甲散热测试",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "【大家测】预售2649元起 一加 Turbo 7/Turbo 7 Pro全系列开箱体验",
        "url": "https://www.bilibili.com/video/BV1vTmfzbExT/",
        "platform": "哔哩哔哩",
        "author": "大家测",
        "publishedAt": "2026-12-17",
        "cover": "https://i2.hdslb.com/bfs/archive/379d121e5615e5b3405aed91092dcad3891ac475.jpg",
        "scope": "Turbo 7、Turbo 7 Pro 开箱对比",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/phones/一加Turbo7Pro.webp"
  },
  {
    "id": "huawei-enjoy-100",
    "processor_id": "kirin-8000s",
    "category": "手机",
    "name": "华为 畅享 100",
    "brand": "华为 Huawei",
    "release_date": "2026-10-28",
    "tags": [
      "麒麟8000S",
      "6100mAh",
      "40W",
      "90Hz LCD",
      "HarmonyOS 7"
    ],
    "price": "1399 元",
    "referencePrice": {
      "amount": 1399,
      "currency": "CNY",
      "variant": "128GB",
      "kind": "首发价",
      "observedAt": "2026-10-28",
      "sourceUrl": "https://www.ithome.com/0/101/8922.htm"
    },
    "specs": {
      "处理器": "麒麟8000S",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "128GB、256GB",
      "屏幕": "6.56″ LCD，1612×720，90Hz，180Hz 触控采样",
      "--- 相机 ---": "",
      "后置摄像头": "1300 万像素，f/1.8，10 倍数码变焦，2416×1080 视频",
      "前置摄像头": "800 万像素，f/2.0，2416×1080 视频",
      "--- 充电规格 ---": "",
      "电池容量": "6100mAh，额定 6000mAh",
      "有线快充": "40W 华为超级快充 Turbo，10V/4A",
      "标配充电器": "40W",
      "--- 其他 ---": "",
      "网络与连接": "双频 Wi-Fi 7，蓝牙 6.0，星闪 E1.0，LDAC、L2HC",
      "接口": "USB-C 2.0",
      "定位": "北斗、GPS、GLONASS、Galileo、QZSS",
      "解锁方式": "侧边指纹",
      "尺寸": "163.84 × 75.23 × 8.98 mm",
      "重量": "约 204g",
      "配色": "丹霞橙、冰川白、幻夜黑",
      "出厂系统": "HarmonyOS 7"
    },
    "sources": [
      {
        "name": "华为规格参数",
        "url": "https://consumer.huawei.com/cn/phones/changxiang-100/specs/",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "华为产品介绍",
        "url": "https://consumer.huawei.com/cn/phones/changxiang-100/",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "发布配置与价格",
        "url": "https://www.ithome.com/0/101/8922.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "华为畅享100首发开箱！",
        "url": "https://www.bilibili.com/video/BV1Pin26oEgy/",
        "platform": "哔哩哔哩",
        "author": "FoReMyCaL",
        "publishedAt": "2026-10-23",
        "cover": "https://i0.hdslb.com/bfs/archive/7f12f7adf9a13df9890fe9769a8a6ea1c6c8c6a0.jpg",
        "scope": "标准版开箱",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "【大家测】新品抢先看！华为畅享100全系列开箱 | 华为畅享100、100 Pro、100 Pro Max",
        "url": "https://www.bilibili.com/video/BV1PCHw6MEg1/",
        "platform": "哔哩哔哩",
        "author": "大家测",
        "publishedAt": "2026-10-24",
        "cover": "https://i2.hdslb.com/bfs/archive/cdfefd7fc773a210f505a629774270834a3effff.jpg",
        "scope": "畅享 100、100 Pro、100 Pro Max 开箱",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/phones/华为畅享100.webp"
  },
  {
    "id": "huawei-enjoy-100-pro",
    "processor_id": "kirin-8020a",
    "category": "手机",
    "name": "华为 畅享 100 Pro",
    "brand": "华为 Huawei",
    "release_date": "2026-10-28",
    "tags": [
      "麒麟8020A",
      "6100mAh",
      "40W",
      "120Hz OLED",
      "HarmonyOS 7"
    ],
    "price": "1799 元",
    "referencePrice": {
      "amount": 1799,
      "currency": "CNY",
      "variant": "128GB",
      "kind": "首发价",
      "observedAt": "2026-10-28",
      "sourceUrl": "https://www.ithome.com/1/018/920.htm"
    },
    "specs": {
      "处理器": "麒麟8020A",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "128GB、256GB、512GB",
      "屏幕": "6.7″ OLED，2412×1080，120Hz，2160Hz PWM 调光，300Hz 触控采样",
      "--- 相机 ---": "",
      "后置摄像头": "5000 万像素，f/1.8，RYYB，10 倍数码变焦，4K 视频",
      "前置摄像头": "3200 万像素，f/2.2，4K 视频",
      "--- 充电规格 ---": "",
      "电池容量": "6100mAh，额定 6000mAh",
      "有线快充": "40W 华为超级快充 Turbo，10V/4A",
      "标配充电器": "40W",
      "--- 其他 ---": "",
      "网络与连接": "双频 Wi-Fi 7，蓝牙 6.0，星闪 E1.0，NFC，红外，LDAC、L2HC",
      "接口": "USB-C 2.0",
      "定位": "北斗、GPS、GLONASS、Galileo、QZSS",
      "解锁方式": "侧边指纹",
      "尺寸": "161.4 × 74.8 × 7.9 mm",
      "重量": "约 192g",
      "配色": "雀翎蓝、羽砂紫、羽砂白、幻夜黑",
      "出厂系统": "HarmonyOS 7"
    },
    "sources": [
      {
        "name": "华为规格参数",
        "url": "https://consumer.huawei.com/cn/phones/changxiang-100-pro/specs/",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "发布配置与价格",
        "url": "https://www.ithome.com/1/018/920.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "首发麒麟8020A，华为畅享100Pro超细开箱体验，昆仑玻璃+WiFi7+星闪+红外+NFC，畅享也是好起来了",
        "url": "https://www.bilibili.com/video/BV1Sant62Ez9/",
        "platform": "哔哩哔哩",
        "author": "别龙马吃牛内面",
        "publishedAt": "2026-10-23",
        "cover": "https://i0.hdslb.com/bfs/archive/8303906e012561a1fea2bd2cde49b0b21baf44a8.jpg",
        "scope": "Pro 版开箱与功能体验",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "【大家测】新品抢先看！华为畅享100全系列开箱 | 华为畅享100、100 Pro、100 Pro Max",
        "url": "https://www.bilibili.com/video/BV1PCHw6MEg1/",
        "platform": "哔哩哔哩",
        "author": "大家测",
        "publishedAt": "2026-10-24",
        "cover": "https://i2.hdslb.com/bfs/archive/cdfefd7fc773a210f505a629774270834a3effff.jpg",
        "scope": "畅享 100、100 Pro、100 Pro Max 开箱",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/phones/华为畅享100Pro.webp"
  },
  {
    "id": "huawei-enjoy-100-pro-max",
    "processor_id": "kirin-8020a",
    "category": "手机",
    "name": "华为 畅享 100 Pro Max",
    "brand": "华为 Huawei",
    "release_date": "2026-10-28",
    "tags": [
      "麒麟8020A / 8020",
      "8800mAh",
      "40W",
      "120Hz OLED",
      "HarmonyOS 7"
    ],
    "price": "1999 元",
    "referencePrice": {
      "amount": 1999,
      "currency": "CNY",
      "variant": "128GB",
      "kind": "首发价",
      "observedAt": "2026-10-28",
      "sourceUrl": "https://www.ithome.com/1/018/919.htm"
    },
    "specs": {
      "处理器": "麒麟8020A / 8020",
      "芯片版本": "128GB、256GB 版搭载麒麟8020A，512GB 版搭载麒麟8020",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "128GB、256GB、512GB",
      "屏幕": "6.84″ OLED，2756×1272，120Hz，2160Hz PWM 调光，300Hz 触控采样",
      "--- 相机 ---": "",
      "后置摄像头": "5000 万像素，f/1.8，RYYB，10 倍数码变焦，4K 视频",
      "前置摄像头": "800 万像素，f/2.0，4K 视频",
      "--- 充电规格 ---": "",
      "电池容量": "8800mAh，额定 8560mAh",
      "有线快充": "40W 华为超级快充 Turbo，10V/4A",
      "标配充电器": "40W",
      "--- 其他 ---": "",
      "网络与连接": "双频 Wi-Fi 7，蓝牙 6.0，星闪 E2.0，NFC，红外，LDAC、L2HC",
      "接口": "USB-C 2.0",
      "定位": "三频北斗、双频 GPS、GLONASS、双频 Galileo、双频 QZSS、NavIC",
      "扬声器": "对称立体声",
      "解锁方式": "侧边指纹",
      "尺寸": "163.3 × 78 × 7.98 mm",
      "重量": "约 228g",
      "配色": "流沙金、蔚蓝海、雪域白、曜金黑",
      "出厂系统": "HarmonyOS 7"
    },
    "sources": [
      {
        "name": "华为规格参数",
        "url": "https://consumer.huawei.com/cn/phones/changxiang-100-pro-max/specs/",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "发布配置与价格",
        "url": "https://www.ithome.com/1/018/919.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "开箱华为畅享100ProMax",
        "url": "https://www.bilibili.com/video/BV1BwUcz6EZ7/",
        "platform": "哔哩哔哩",
        "author": "梦叶餮",
        "publishedAt": "2026-12-14",
        "cover": "https://i0.hdslb.com/bfs/archive/0b0edce7766c6c4cacda2f78bd91971d1525d4cd.jpg",
        "scope": "Pro Max 开箱",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "【大家测】新品抢先看！华为畅享100全系列开箱 | 华为畅享100、100 Pro、100 Pro Max",
        "url": "https://www.bilibili.com/video/BV1PCHw6MEg1/",
        "platform": "哔哩哔哩",
        "author": "大家测",
        "publishedAt": "2026-10-24",
        "cover": "https://i2.hdslb.com/bfs/archive/cdfefd7fc773a210f505a629774270834a3effff.jpg",
        "scope": "畅享 100、100 Pro、100 Pro Max 开箱",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/phones/华为畅享100ProMax.webp"
  },
  {
    "id": "huawei-pura-90-plus",
    "processor_id": "kirin-9025",
    "category": "手机",
    "name": "华为 Pura 90 Plus",
    "brand": "华为 Huawei",
    "release_date": "2026-10-28",
    "tags": [
      "麒麟9025",
      "1 英寸主摄",
      "4 倍光学变焦",
      "100W",
      "80W 无线充",
      "IP69"
    ],
    "price": "5499 元",
    "referencePrice": {
      "amount": 5499,
      "currency": "CNY",
      "variant": "12GB+256GB",
      "kind": "首发价",
      "observedAt": "2026-10-28",
      "sourceUrl": "https://www.ithome.com/1/018/915.htm"
    },
    "specs": {
      "处理器": "麒麟9025",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12GB+256GB、12GB+512GB、12GB+1TB",
      "屏幕": "6.8″ LTPO OLED，2848×1276，460ppi，1–120Hz，10.7 亿色，P3，1440Hz PWM 调光，300Hz 触控采样",
      "--- 相机 ---": "",
      "后置摄像头": "5000 万主摄 1″，f/1.6–4.0，OIS + 4800 万微距长焦 f/2.1，OIS，4 倍光学变焦 + 4000 万超广角 f/2.2 + 150 万多光谱通道红枫原色摄像头",
      "前置摄像头": "1300 万超广角，f/2.0，自动对焦，4K 视频",
      "--- 充电规格 ---": "",
      "电池容量": "5700mAh，额定 5580mAh",
      "有线快充": "100W 华为超级快充，20V/5A",
      "无线快充": "80W 华为无线超级快充",
      "反向充电": "有线 18W，支持无线反充",
      "标配充电器": "华为 SuperCharge",
      "--- 其他 ---": "",
      "网络与连接": "双 Nano-SIM，Wi-Fi 7，蓝牙 6.0，星闪 E2.0，NFC，红外，北斗卫星消息",
      "接口": "USB-C 3.1 Gen 1",
      "定位": "四频北斗、双频 GPS、GLONASS、Galileo、QZSS",
      "扬声器": "立体声，HUAWEI Histen",
      "解锁方式": "侧边指纹",
      "尺寸": "163 × 76.1 × 8.3 mm",
      "重量": "约 220g",
      "防水防尘": "IP68，2 米静水 30 分钟，IP69",
      "配色": "霞光紫、晨曦金、雪域白、曜石黑",
      "出厂系统": "HarmonyOS 7",
      "材质": "第二代昆仑玻璃"
    },
    "sources": [
      {
        "name": "华为规格参数",
        "url": "https://consumer.huawei.com/cn/phones/pura90-plus/specs/",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "发布配置与价格",
        "url": "https://www.ithome.com/1/018/915.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "四千多起售价的华为Pura 90 Plus到底值不值得买？",
        "url": "https://www.bilibili.com/video/BV1Mp1vz5EDT/",
        "platform": "哔哩哔哩",
        "author": "李大锤同学",
        "publishedAt": "2026-12-01",
        "cover": "https://i0.hdslb.com/bfs/archive/2118f7c38ea0061e32ec99ec086f9c7adb650699.jpg",
        "scope": "影像与整机体验",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/phones/华为Pura90Plus.webp"
  },
  {
    "id": "vivo-y600",
    "processor_id": "dimensity-7300e",
    "category": "手机",
    "name": "vivo Y600",
    "brand": "vivo",
    "model": "V2607A",
    "release_date": "2026-10-26",
    "tags": [
      "天玑7300e",
      "10000mAh",
      "44W",
      "120Hz AMOLED",
      "IP69"
    ],
    "price": "1999 元",
    "referencePrice": {
      "amount": 1999,
      "currency": "CNY",
      "variant": "6GB+128GB",
      "kind": "建议零售价",
      "observedAt": "2026-10-26",
      "sourceUrl": "https://www.ithome.com/1/017/810.htm"
    },
    "specs": {
      "处理器": "天玑7300e",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "6GB+128GB、8GB+128GB、6GB+256GB、8GB+256GB，LPDDR4X，UFS 3.1",
      "屏幕": "6.83″ AMOLED，2800×1260，120Hz，10.7 亿色，P3",
      "--- 相机 ---": "",
      "后置摄像头": "5000 万像素，f/1.8，自动对焦，10 倍数码变焦",
      "前置摄像头": "800 万像素，f/2.05，固定对焦",
      "--- 充电规格 ---": "",
      "电池容量": "10000mAh，37.30Wh，额定 9800mAh",
      "有线快充": "44W 闪充",
      "反向充电": "OTG 有线反充",
      "--- 其他 ---": "",
      "网络与连接": "双卡 5G，双频 WLAN，蓝牙 5.4，NFC，红外遥控",
      "接口": "USB-C 2.0",
      "定位": "北斗、GPS、GLONASS、Galileo、QZSS",
      "解锁方式": "屏下光学指纹",
      "尺寸": "163.90 × 76.50 × 8.59 mm，钻石金厚 8.69 mm",
      "重量": "224g，钻石金 225g",
      "防水防尘": "IP68、IP69",
      "配色": "宝石蓝、钻石金、曜石黑",
      "出厂系统": "OriginOS 6"
    },
    "sources": [
      {
        "name": "vivo 规格参数",
        "url": "https://www.vivo.com.cn/vivo/param/y600",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "发布配置与价格",
        "url": "https://www.ithome.com/1/017/810.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "vivo Y600 上手：10000mAh+7年耐用，两千档的三防续航怪兽",
        "url": "https://www.bilibili.com/video/BV1oxHK6NE26/",
        "platform": "哔哩哔哩",
        "author": "太平洋科技网",
        "publishedAt": "2026-10-26",
        "cover": "https://i0.hdslb.com/bfs/archive/f7638b8091ad2348dcf03036762303afae4a22f2.jpg",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "两千块买它?vivo Y600真机体验",
        "url": "https://www.bilibili.com/video/BV1VtWT66EQ1/",
        "platform": "哔哩哔哩",
        "author": "镜才LensTal",
        "publishedAt": "2026-11-10",
        "cover": "https://i1.hdslb.com/bfs/archive/65f1c7546ba6e6c642c5ee3b25df8719a27e0d7c.jpg",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/phones/vivoY600.webp"
  },
  {
    "id": "iqoo-neo12",
    "processor_id": "sd8elite5",
    "category": "手机",
    "name": "iQOO Neo12",
    "brand": "iQOO",
    "model": "V2618A",
    "release_date": "2026-10-28",
    "tags": [
      "第五代骁龙8至尊版",
      "2K 185Hz",
      "9000mAh",
      "100W",
      "主动风冷",
      "IP69"
    ],
    "price": "4399 元",
    "referencePrice": {
      "amount": 4399,
      "currency": "CNY",
      "variant": "12GB+256GB",
      "kind": "建议零售价",
      "observedAt": "2026-10-28",
      "sourceUrl": "https://www.ithome.com/1/019/165.htm"
    },
    "specs": {
      "处理器": "第五代骁龙8至尊版，电竞芯片 Q3",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12GB+256GB、16GB+256GB、12GB+512GB、16GB+512GB、16GB+1TB，LPDDR5X Ultra，UFS 4.1",
      "屏幕": "6.83″ AMOLED，3200×1440，185Hz，10.7 亿色，P3",
      "--- 相机 ---": "",
      "后置摄像头": "5000 万主摄 IMX921，f/1.88，OIS + 800 万超广角 f/2.2，20 倍数码变焦，8K 视频",
      "前置摄像头": "1600 万像素，f/2.45，1080p 视频",
      "--- 充电规格 ---": "",
      "电池容量": "9000mAh，33.57Wh，额定 8820mAh",
      "有线快充": "100W VFCP 闪充",
      "反向充电": "OTG 有线反充",
      "PD协议": "18W",
      "PPS协议": "55W",
      "QC协议": "HVDCP 18W",
      "UFCS": "44W",
      "标配充电器": "100W",
      "--- 其他 ---": "",
      "网络与连接": "双卡 5G 双通，Wi-Fi 7，蓝牙 5.4，NFC，红外遥控",
      "接口": "USB-C 2.0",
      "定位": "三频北斗、双频 GPS、GLONASS、Galileo、QZSS",
      "扬声器": "对称双扬声器",
      "解锁方式": "3D 超声波指纹",
      "散热": "17mm 冰穹风扇，59 片扇叶，3D VC 均热板",
      "尺寸": "163.42 × 75.89 × 8.50 mm，争锋厚 8.67 mm",
      "重量": "疾影黑 225g，霜刃蓝 226g，争锋 229g",
      "防水防尘": "IP68、IP69",
      "配色": "疾影黑、霜刃蓝、争锋",
      "出厂系统": "OriginOS 7，Android 17"
    },
    "sources": [
      {
        "name": "iQOO 规格参数",
        "url": "https://www.vivo.com.cn/vivo/param/iqooneo12",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "iQOO 产品介绍",
        "url": "https://www.vivo.com.cn/vivo/iqooneo12",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "发布配置与价格",
        "url": "https://www.ithome.com/1/019/165.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "「小白」iQOO Neo12 超高刷体验：超高刷和超清画质全都要？",
        "url": "https://www.bilibili.com/video/BV1QMxj6wEfZ/",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2026-10-28",
        "cover": "https://i0.hdslb.com/bfs/archive/1a0cebf55ef7d793ea67c7f3071e4ea8e1dadb2b.jpg",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/phones/iQOONeo12.webp"
  },
  {
    "id": "vivo-s70",
    "processor_id": "dimensity-8450",
    "category": "手机",
    "name": "vivo S70",
    "brand": "vivo",
    "model": "V2637A",
    "release_date": "2026-12-14",
    "tags": [
      "天玑8450 满血版",
      "144Hz AMOLED",
      "8000mAh",
      "90W",
      "5000 万前摄",
      "IP69"
    ],
    "price": "3399 元",
    "referencePrice": {
      "amount": 3399,
      "currency": "CNY",
      "variant": "8GB+256GB",
      "kind": "建议零售价",
      "observedAt": "2026-12-14",
      "sourceUrl": "https://www.ithome.com/1/041/765.htm"
    },
    "specs": {
      "处理器": "天玑8450 满血版",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8GB+256GB、12GB+256GB、12GB+512GB",
      "屏幕": "6.59″ AMOLED，2750×1260，60/90/120/144Hz，10bit，P3",
      "--- 相机 ---": "",
      "后置摄像头": "5000 万主摄 f/1.88，OIS + 110° 超广角 f/2.2，30 倍数码变焦，4K 视频",
      "前置摄像头": "5000 万像素，f/2.0，自动对焦，4K 视频",
      "--- 充电规格 ---": "",
      "电池容量": "8000mAh，29.84Wh，额定 7800mAh",
      "有线快充": "90W 闪充",
      "反向充电": "OTG 有线反充",
      "--- 其他 ---": "",
      "网络与连接": "双卡 5G，Wi-Fi 6，蓝牙 6.0，NFC，红外遥控",
      "接口": "USB-C 2.0",
      "定位": "北斗、GPS、GLONASS、Galileo、QZSS",
      "解锁方式": "屏下光学指纹",
      "尺寸": "157.37 × 74.91 × 7.99 mm",
      "重量": "约 206g",
      "防水防尘": "IP68、IP69",
      "配色": "雪地精灵、晴空蓝、星空黑",
      "出厂系统": "OriginOS 7，Android 17",
      "振动马达": "X 轴线性马达"
    },
    "sources": [
      {
        "name": "vivo 规格参数",
        "url": "https://www.vivo.com.cn/vivo/param/s70",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "发布配置与价格",
        "url": "https://www.ithome.com/1/041/765.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "开箱vivo S70标准版，对比S70旗舰版差距有多大，应该怎么选？",
        "url": "https://www.bilibili.com/video/BV1HLkSzeEAY/",
        "platform": "哔哩哔哩",
        "author": "数码手机站",
        "publishedAt": "2026-12-07",
        "cover": "https://i1.hdslb.com/bfs/archive/233b5533542438e0b1f119678dff46e93159ad22.jpg",
        "scope": "标准版开箱与旗舰版对比",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "【大家测】vivo S70系列开箱体验 新增闪光灯配件｜懂女生的人像旗舰？",
        "url": "https://www.bilibili.com/video/BV1hRCRzKEC7/",
        "platform": "哔哩哔哩",
        "author": "大家测",
        "publishedAt": "2026-12-14",
        "cover": "https://i2.hdslb.com/bfs/archive/616f3eb8f7313ffb347c55085aa45cd0c67e3447.jpg",
        "scope": "S70 系列开箱与闪光灯体验",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/phones/vivoS70.webp"
  },
  {
    "id": "vivo-s70-flagship",
    "processor_id": "sd8sgen4",
    "category": "手机",
    "name": "vivo S70 旗舰版",
    "brand": "vivo",
    "model": "V2626A",
    "release_date": "2026-12-14",
    "tags": [
      "第四代骁龙8s",
      "144Hz AMOLED",
      "8000mAh",
      "90W",
      "6400 万潜望长焦",
      "IP69"
    ],
    "price": "3999 元",
    "referencePrice": {
      "amount": 3999,
      "currency": "CNY",
      "variant": "12GB+256GB",
      "kind": "建议零售价",
      "observedAt": "2026-12-14",
      "sourceUrl": "https://www.ithome.com/1/041/765.htm"
    },
    "specs": {
      "处理器": "第四代骁龙8s",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12GB+256GB、12GB+512GB、16GB+512GB",
      "屏幕": "6.59″ AMOLED，2750×1260，60/90/120/144Hz，10bit，P3",
      "--- 相机 ---": "",
      "后置摄像头": "5000 万主摄 f/1.75，OIS + 6400 万潜望长焦 LYT-610，f/2.65，OIS + 110° 超广角 f/2.2，100 倍数码变焦，4K 视频",
      "前置摄像头": "5000 万像素，f/2.0，自动对焦，4K 视频",
      "--- 充电规格 ---": "",
      "电池容量": "8000mAh，29.84Wh，额定 7800mAh",
      "有线快充": "90W 闪充",
      "反向充电": "OTG 有线反充",
      "--- 其他 ---": "",
      "网络与连接": "双卡 5G，Wi-Fi 7，蓝牙 6.0，NFC，红外遥控",
      "接口": "USB-C 2.0",
      "定位": "北斗、GPS、GLONASS、Galileo、QZSS",
      "解锁方式": "3D 超声波指纹",
      "尺寸": "157.37 × 74.91 × 7.99 mm",
      "重量": "约 210g",
      "防水防尘": "IP68、IP69",
      "配色": "雪地精灵、晴空蓝、星空黑",
      "出厂系统": "OriginOS 7，Android 17",
      "振动马达": "X 轴线性马达"
    },
    "sources": [
      {
        "name": "vivo 规格参数",
        "url": "https://www.vivo.com.cn/vivo/param/s70pro",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "发布配置与价格",
        "url": "https://www.ithome.com/1/041/765.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "颜值机影像也有大招！vivo S70旗舰版体验",
        "url": "https://www.bilibili.com/video/BV1qfChzLEZB/",
        "platform": "哔哩哔哩",
        "author": "花生説",
        "publishedAt": "2026-12-09",
        "cover": "https://i0.hdslb.com/bfs/archive/8b0da1799f79f488fbde7fd7b6b1978b3fd58f36.jpg",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "硬件≠体验?! vivo S70旗舰版,14天使用实话实说！",
        "url": "https://www.bilibili.com/video/BV1aHUAzvEzV/",
        "platform": "哔哩哔哩",
        "author": "小猪隊长",
        "publishedAt": "2026-12-15",
        "cover": "https://i1.hdslb.com/bfs/archive/1a83b2b109fca52e62dc378804f5e38df4b4d6d4.jpg",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "开箱vivo S70标准版，对比S70旗舰版差距有多大，应该怎么选？",
        "url": "https://www.bilibili.com/video/BV1HLkSzeEAY/",
        "platform": "哔哩哔哩",
        "author": "数码手机站",
        "publishedAt": "2026-12-07",
        "cover": "https://i1.hdslb.com/bfs/archive/233b5533542438e0b1f119678dff46e93159ad22.jpg",
        "scope": "标准版与旗舰版对比",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/phones/vivoS70旗舰版.webp"
  },
  {
    "id": "oppo-reno17",
    "processor_id": "sd7gen4",
    "category": "手机",
    "name": "OPPO Reno17",
    "brand": "OPPO",
    "model": "PYK110",
    "release_date": "2026-11-16",
    "tags": [
      "第四代骁龙7",
      "3.5 倍光学变焦",
      "5000 万三摄",
      "8000mAh",
      "80W",
      "IP69K"
    ],
    "price": "3599 元",
    "referencePrice": {
      "amount": 3599,
      "currency": "CNY",
      "variant": "8GB+256GB",
      "kind": "首发价",
      "observedAt": "2026-11-16",
      "sourceUrl": "https://www.ithome.com/1/027/948.htm"
    },
    "specs": {
      "处理器": "第四代骁龙7",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8GB+256GB、12GB+256GB、12GB+512GB、12GB+1TB，LPDDR5X，UFS 3.1",
      "屏幕": "6.56″ LTPS，2624×1208，440ppi，120Hz，10bit，DCI-P3，240Hz 触控采样，全局激发 1800nit",
      "--- 相机 ---": "",
      "后置摄像头": "5000 万主摄 f/1.8，26mm，OIS + 5000 万长焦 f/2.8，80mm，OIS，3.5 倍光学变焦 + 5000 万超广角 f/2.0，16mm，116°，4K 60fps",
      "前置摄像头": "5000 万像素，f/2.0，18mm，自动对焦，4K 60fps",
      "--- 充电规格 ---": "",
      "电池容量": "8000mAh，30Wh，额定 7765mAh",
      "有线快充": "80W 超级闪充",
      "PD协议": "13.5W",
      "PPS协议": "55W",
      "QC协议": "13.5W",
      "UFCS": "80W，第三方 44W",
      "标配充电器": "含充电器和数据线",
      "--- 其他 ---": "",
      "网络与连接": "双卡 5G，Wi-Fi 6，蓝牙 5.4，NFC，红外遥控",
      "接口": "USB-C，数字音频",
      "定位": "三频北斗、双频 GPS、GLONASS、Galileo、QZSS",
      "传感器": "接近、环境光、前置色温、电子罗盘、加速度、陀螺仪",
      "解锁方式": "屏下光学指纹",
      "尺寸": "157.64 × 75.27 × 8.28 mm，奇遇喵厚 8.47 mm",
      "重量": "约 206g，奇遇喵 208g",
      "防水防尘": "IP69K",
      "配色": "冰月白、可可棕、奇遇喵",
      "出厂系统": "ColorOS 17",
      "材质": "金属中框"
    },
    "sources": [
      {
        "name": "OPPO 规格参数",
        "url": "https://www.oppo.com/cn/smartphones/series-reno/reno17/specs/",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "OPPO 产品介绍",
        "url": "https://www.oppo.com/cn/smartphones/series-reno/reno17/",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "发布配置与价格",
        "url": "https://www.ithome.com/1/027/948.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "OPPO Reno 17游戏测试，玩吃鸡能稳定流畅90帧吗",
        "url": "https://www.bilibili.com/video/BV1891kzKEN5/",
        "platform": "哔哩哔哩",
        "author": "喂驴来了",
        "publishedAt": "2026-12-02",
        "cover": "https://i0.hdslb.com/bfs/archive/32ed01b81ab24edb4762d6fff002ab69e48fd646.jpg",
        "scope": "游戏帧率测试",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "【OPPO Reno17】到底值不值？我不是舔狗",
        "url": "https://www.bilibili.com/video/BV1hiyDzdEgo/",
        "platform": "哔哩哔哩",
        "author": "Yoko视频工作室",
        "publishedAt": "2026-11-25",
        "cover": "https://i1.hdslb.com/bfs/archive/6e8dbd983c4bcd17bcdcb15147b442592b2772a5.jpg",
        "scope": "影像与日常体验",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/phones/OPPOReno17.webp"
  },
  {
    "id": "oppo-reno17-pro",
    "processor_id": "dimensity-8550-super",
    "category": "手机",
    "name": "OPPO Reno17 Pro",
    "brand": "OPPO",
    "model": "PND110",
    "release_date": "2026-11-16",
    "tags": [
      "天玑8550 SUPER",
      "3.5 倍光学变焦",
      "2 亿主摄",
      "7250mAh",
      "80W",
      "IP69K"
    ],
    "price": "4199 元",
    "referencePrice": {
      "amount": 4199,
      "currency": "CNY",
      "variant": "8GB+256GB",
      "kind": "首发价",
      "observedAt": "2026-11-16",
      "sourceUrl": "https://www.ithome.com/1/027/948.htm"
    },
    "specs": {
      "处理器": "天玑8550 SUPER",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8GB+256GB、12GB+256GB、12GB+512GB，LPDDR5X，UFS 3.1",
      "屏幕": "6.32″ LTPS，2640×1216，460ppi，120Hz，10bit，DCI-P3，240Hz 触控采样，全局激发 1800nit",
      "--- 相机 ---": "",
      "后置摄像头": "2 亿主摄 f/1.8，24mm，OIS + 5000 万长焦 f/2.8，80mm，OIS，3.5 倍光学变焦 + 5000 万超广角 f/2.0，16mm，116°，4K 60fps",
      "前置摄像头": "5000 万像素，f/2.0，18mm，自动对焦，4K 60fps",
      "--- 充电规格 ---": "",
      "电池容量": "7250mAh，27.34Wh，额定 7020mAh",
      "有线快充": "80W 超级闪充",
      "PD协议": "13.5W",
      "PPS协议": "55W",
      "UFCS": "80W，第三方 44W",
      "标配充电器": "含充电器和数据线",
      "--- 其他 ---": "",
      "网络与连接": "双卡 5G，Wi-Fi 6，蓝牙 5.4，NFC，红外遥控",
      "接口": "USB-C，数字音频",
      "定位": "三频北斗、双频 GPS、GLONASS、Galileo、QZSS",
      "传感器": "接近、环境光、前置色温、电子罗盘、加速度、陀螺仪",
      "解锁方式": "屏下光学指纹",
      "尺寸": "151.21 × 72.42 × 8.32 mm，奇遇喵厚 8.50 mm",
      "重量": "约 192g，奇遇喵 194g",
      "防水防尘": "IP69K",
      "配色": "初雪白、可可棕、奇遇喵",
      "出厂系统": "ColorOS 17",
      "材质": "金属中框"
    },
    "sources": [
      {
        "name": "OPPO 规格参数",
        "url": "https://www.oppo.com/cn/smartphones/series-reno/reno17-pro/specs/",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "OPPO 产品介绍",
        "url": "https://www.oppo.com/cn/smartphones/series-reno/reno17-pro/",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "发布配置与价格",
        "url": "https://www.ithome.com/1/027/948.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "OPPOReno17Pro真体验，我憋了一肚子话想说～",
        "url": "https://www.bilibili.com/video/BV1qqsH69EmC/",
        "platform": "哔哩哔哩",
        "author": "差评帝",
        "publishedAt": "2026-11-16",
        "cover": "https://i1.hdslb.com/bfs/archive/439f311fe8d0e83fd55b72cb7b8e591b426abe56.jpg",
        "checkedAt": "2026-12-20"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "OPPO 商城",
        "url": "https://www.opposhop.cn/cn/web/products/58365.html?download_app=0",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/phones/OPPOReno17Pro.webp"
  },
  {
    "id": "xiaomi-18",
    "processor_id": "sd8-elite-gen6",
    "category": "手机",
    "name": "小米18",
    "brand": "小米 Xiaomi",
    "release_date": "2026-12-10",
    "tags": [
      "第六代骁龙8至尊版",
      "6.4 英寸",
      "双 2 亿像素",
      "7250mAh",
      "100W",
      "50W 无线充"
    ],
    "price": "5499 元",
    "referencePrice": {
      "amount": 5499,
      "currency": "CNY",
      "variant": "12GB+256GB",
      "kind": "建议零售价",
      "observedAt": "2026-12-10",
      "sourceUrl": "https://www.ithome.com/1/040/111.htm"
    },
    "specs": {
      "处理器": "第六代骁龙8至尊版，最高 5GHz",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "12GB+256GB、12GB+512GB、16GB+512GB、16GB+1TB，LPDDR5X，UFS 4.1",
      "屏幕": "6.4″ LTPO AMOLED，2436×1120，1–120Hz，300Hz 触控采样，峰值 4000nit，全亮度 DC 调光，杜比视界",
      "--- 相机 ---": "",
      "后置摄像头": "2 亿主摄光影猎人 960，1/1.28″，f/1.67，23mm，OIS + 2 亿潜望长焦，1/1.56″，f/2.6，75mm，3.2 倍光学变焦，OIS + 5000 万超广角 f/2.4，102°，8K 30fps、4K 120fps",
      "前置摄像头": "5000 万像素，f/2.2，90°，自动对焦，4K 60fps",
      "--- 充电规格 ---": "",
      "电池容量": "7250mAh，最小 7080mAh",
      "有线快充": "100W 小米澎湃秒充",
      "无线快充": "50W 小米澎湃秒充",
      "反向充电": "有线 27W，支持无线反充",
      "PD协议": "PD 2.0、PD 3.0",
      "PPS协议": "100W",
      "QC协议": "QC 2.0、QC 3.0、QC 3+",
      "标配充电器": "含电源适配器和 USB-C 数据线",
      "--- 其他 ---": "",
      "网络与连接": "双卡 5G 双通，Wi-Fi 7，蓝牙 6.0，NFC，红外遥控",
      "接口": "USB-C 3.2 Gen 1，5Gbps",
      "定位": "北斗 B1I、B1C、B2a，双频 GPS、Galileo",
      "扬声器": "立体声双扬声器，杜比全景声",
      "麦克风": "四麦克风阵列",
      "传感器": "距离、前后环境光和色温、加速度、陀螺仪、电子罗盘、气压计、霍尔",
      "解锁方式": "3D 超声波指纹",
      "尺寸": "151.8 × 72 × 8.41 mm，碎冰紫厚 8.53 mm",
      "重量": "200g，碎冰紫 205g",
      "防水防尘": "IP68，1.5 米静水 30 分钟",
      "配色": "黑色、白色、碎冰紫",
      "出厂系统": "Xiaomi HyperOS 4",
      "材质": "小米龙晶玻璃 3.0",
      "振动马达": "7514 X 轴线性马达"
    },
    "sources": [
      {
        "name": "小米规格参数",
        "url": "https://www.mi.com/prod/xiaomi-18/specs",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "小米产品介绍",
        "url": "https://www.mi.com/prod/xiaomi-18",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "发布配置与价格",
        "url": "https://www.ithome.com/1/040/111.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "「小白」小米 18体验：标准版里的影像旗舰？",
        "url": "https://www.bilibili.com/video/BV1wUCbzLE2y/",
        "platform": "哔哩哔哩",
        "author": "小白测评",
        "publishedAt": "2026-12-09",
        "cover": "https://i0.hdslb.com/bfs/archive/cde37c268d2eea72be284c572154b9fa754421fa.jpg",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "首发抢先看！杀疯了 小米18标准版详细体验 | 双两亿镜头 潜望大底长焦看齐Pro「科技美学体验」",
        "url": "https://www.bilibili.com/video/BV1X4CbzbEiS/",
        "platform": "哔哩哔哩",
        "author": "科技美学",
        "publishedAt": "2026-12-09",
        "cover": "https://i2.hdslb.com/bfs/archive/52d3ca7e0cc9159dde711f4f508cfd99eaa0c066.jpg",
        "scope": "标准版开箱与影像体验",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "小米18全面测评：牙膏挤爆的小屏标准版",
        "url": "https://www.bilibili.com/video/BV1hgC8zFEVr/",
        "platform": "哔哩哔哩",
        "author": "WHYLAB",
        "publishedAt": "2026-12-09",
        "cover": "https://i2.hdslb.com/bfs/archive/355a6034bf423492f910c0790cd104a959c3f081.jpg",
        "checkedAt": "2026-12-20"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "小米商城",
        "url": "https://www.mi.com/shop/buy?product_id=25971",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/phones/小米18.webp"
  },
  {
    "id": "meizu-mblu-30",
    "processor_id": "helio-g99",
    "category": "手机",
    "name": "魅蓝 30",
    "brand": "魅族 Meizu",
    "release_date": "2026-12-08",
    "tags": [
      "Helio G99",
      "4G",
      "120Hz LCD",
      "4900mAh",
      "18W",
      "TF 卡扩展"
    ],
    "price": "899 元",
    "referencePrice": {
      "amount": 899,
      "currency": "CNY",
      "variant": "8GB+128GB",
      "kind": "首发价",
      "observedAt": "2026-12-08",
      "sourceUrl": "https://www.ithome.com/1/038/894.htm"
    },
    "specs": {
      "处理器": "联发科 Helio G99，MT6789",
      "--- 存储与屏幕 ---": "",
      "内存/存储": "8GB+128GB、8GB+256GB",
      "存储扩展": "TF 卡",
      "屏幕": "6.56″ LCD 直屏，HD+，120Hz，居中打孔",
      "--- 相机 ---": "",
      "后置摄像头": "1300 万主摄 + 200 万微距",
      "前置摄像头": "500 万像素",
      "--- 充电规格 ---": "",
      "电池容量": "4900mAh",
      "有线快充": "18W",
      "标配充电器": "附数据线，不含充电器",
      "--- 其他 ---": "",
      "网络与连接": "4G，Wi-Fi，蓝牙",
      "定位": "GPS",
      "传感器": "重力感应",
      "解锁方式": "人脸识别",
      "出厂系统": "Android 16",
      "特色功能": "简易模式"
    },
    "sources": [
      {
        "name": "魅蓝 30 发布与价格",
        "url": "https://www.ithome.com/1/038/894.htm",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "魅蓝 30 产品参数表",
        "url": "https://img.ithome.com/newsuploadfiles/2026/12/d7990d41-d952-457f-9aa4-782d0b4e7c9d.jpg",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "影像、网络与包装",
        "url": "https://phone.cnmo.com/news/824436.html",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "预装系统与上市信息",
        "url": "https://www.ithome.com/1/042/461.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/phones/魅蓝30.webp"
  }
];
