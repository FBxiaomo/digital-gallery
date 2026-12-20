// 充电器数据库

var chargers = [
  {
    "id": "cuktech-10-120w",
    "category": "充电器",
    "name": "酷态科10号SE 超级电能充",
    "brand": "酷态科 CUKTECH",
    "model": "AD1003",
    "tags": [
      "氮化镓",
      "120W",
      "2C1A",
      "小米快充"
    ],
    "specs": {
      "最大功率": "120W MAX",
      "接口配置": "2C1A",
      "输入电压": "100-240V~ 50/60Hz 1.7A MAX",
      "C口输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/5A、20V/6A（小米）",
      "C口PPS": "5-11V/6.1A",
      "A口输出": "5V/3A、9V/2A、12V/1.5A、11V/3A（UFCS 33W）",
      "私有协议": "小米：120W（向下兼容）",
      "多口功率分配": "C1+C2: 67W+33W / 三口: 45W+33W+18W",
      "尺寸": "56.92 x 32.08 x 73.07 mm",
      "体积": "约 133.43 cm3",
      "重量": "约 210.4 g",
      "快充协议": "PD 3.0（PPS）、UFCS、QC3+、FCP、SCP、AFC",
      "特色功能": "氮化镓、折叠插脚、自研ADC 2.1动态功率分配",
      "附赠线材": "1.5m 6A C to C（支持240W EPR）",
      "配色": "银滩白、落日橙、星云灰、海湾蓝"
    },
    "price": "参考价 108 元",
    "release_date": "2024-08",
    "notes": "首次搭载自研ADC 2.1实时动态功率分配；功率密度约0.9W/cm3",
    "valueInputs": {
      "singlePortPowerW": 120,
      "powerConditions": "C1/C2，220V 输入，小米私有快充；PD 最大 100W",
      "sourceUrl": "https://www.chongdiantou.com/archives/362857.html"
    },
    "reviews": [
      {
        "title": "32分钟深度测试 酷态科10号充电器 120W AD1003",
        "url": "https://www.bilibili.com/video/BV1PkHNeKEUE/",
        "cover": "https://i1.hdslb.com/bfs/archive/37c3263748f0ed55004f74b9382ddd5b2c9b2a1e.jpg",
        "platform": "哔哩哔哩",
        "scope": "AD1003 2C1A 充电器",
        "author": "机电匠",
        "publishedAt": "2024-08-29",
        "checkedAt": "2026-11-06"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "京东",
        "url": "https://item.jd.com/100109850408.html",
        "variant": "AD1003",
        "checkedAt": "2026-11-18"
      }
    ]
  },
  {
    "id": "cuktech-15-140w",
    "category": "充电器",
    "name": "酷态科15号超级电能充",
    "brand": "酷态科 CUKTECH",
    "model": "AD1404U",
    "tags": [
      "氮化镓",
      "140W",
      "3C1A",
      "小米快充",
      "PD3.1"
    ],
    "specs": {
      "最大功率": "140W MAX",
      "接口配置": "3C1A",
      "输入电压": "100-240V~ 50/60Hz 2A",
      "C1/C2输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/5A、28V/5A",
      "C1/C2 PPS": "5-11V/3A、5-20V/3A",
      "C3输出": "5V/2.4A、9V/2A、12V/1.5A（33W MAX）",
      "A口输出": "5V/2.4A、9V/2A、12V/1.5A、11V/3A（UFCS 33W）",
      "私有协议": "小米：120W（向下兼容）",
      "多口功率分配": "C1+C2: 100W+33W 或 65W+45W / 三口: 65W+45W+22.5W 等",
      "尺寸": "65.04 x 32.18 x 79.38 mm",
      "体积": "约 166.14 cm³",
      "重量": "约 329.9 g",
      "快充协议": "PD 3.1（PPS）、UFCS、QC5、QC4+、FCP、AFC",
      "特色功能": "氮化镓、折叠插脚、PD 3.1 EPR 140W",
      "附赠线材": "1.5m 6A C to C（支持240W EPR）"
    },
    "price": "参考价 130 元",
    "release_date": "2024-03",
    "notes": "C1/C2支持PD 3.1 EPR 28V/5A 140W；功率密度约0.84W/cm³",
    "reviews": [
      {
        "title": "140W PD3.1与120W小米快充全都要！连UFCS融合快充也要！CUKTECH酷态科15号充电器评测",
        "url": "https://www.bilibili.com/video/BV15J4m1n7fw/",
        "cover": "https://i2.hdslb.com/bfs/archive/1c6d4f567eb721b757c88f0e36f1d109d7b314d7.jpg",
        "platform": "哔哩哔哩",
        "author": "充电头网评测室",
        "publishedAt": "2024-04-30",
        "checkedAt": "2026-11-07"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "京东",
        "url": "https://item.jd.com/100068768072.html",
        "variant": "AD1404U",
        "checkedAt": "2026-11-18"
      }
    ]
  },
  {
    "id": "anker-zhixian-lite-100w",
    "category": "充电器",
    "name": "安克智显充 Lite 100W",
    "brand": "安克 Anker",
    "model": "A121B",
    "tags": [
      "氮化镓",
      "100W",
      "2C1A",
      "小米快充",
      "屏显"
    ],
    "specs": {
      "最大功率": "100W MAX",
      "接口配置": "2C1A",
      "输入电压": "100-240V~ 50/60Hz 2.3A MAX",
      "C1/C2输出": "5V/3A、9V/3A、15V/3A、20V/5A（100W MAX）",
      "C1/C2 PPS": "5-11V/5A、5-16V/5A、4.5-21V/5A",
      "A口输出": "5V/3A、9V/2A、12V/1.5A、10V/2.25A、11V/3A（UFCS 33W）",
      "私有协议": "小米：90W（向下兼容）",
      "多口功率分配": "C1+C2: 70W+30W / C+A: 67W+33W / 三口: 80W+12W+7.5W",
      "尺寸": "55.21 × 34.02 × 69.27 mm",
      "体积": "约 130.11 cm³",
      "重量": "约 214 g",
      "快充协议": "PD 3.0（PPS）、UFCS、QC3.0、FCP、SCP、AFC",
      "特色功能": "智能双视窗屏显、小米澎湃秒充官方授权认证、AI智显充电系统2.0、触摸切换",
      "附赠线材": "1.53m C to C 编织线（支持240W EPR）",
      "配色": "深空灰"
    },
    "price": "参考价 150 元",
    "release_date": "2025-05",
    "notes": "品牌首款小米90W Max官方授权认证充电器；给小米手机充电时屏幕显示澎湃秒充标识",
    "reviews": [
      {
        "title": "评测拆解安克100W屏显充电器，支持小米90W快充，199元值不值？",
        "url": "https://www.bilibili.com/video/BV1LuTuz9E4M/",
        "platform": "B站",
        "author": "阿甘体验",
        "publishedAt": "2025-06-06",
        "cover": "https://i2.hdslb.com/bfs/archive/731c6cc923c91afc0aee72acb7b485a07716b1d4.jpg",
        "checkedAt": "2026-11-06"
      }
    ]
  },
  {
    "id": "cuktech-6-card-ad652s",
    "category": "充电器",
    "name": "酷态科6号氮化镓电能卡片",
    "brand": "酷态科 CUKTECH",
    "model": "AD652S",
    "tags": [
      "氮化镓",
      "65W",
      "2C",
      "超薄",
      "折叠插脚"
    ],
    "specs": {
      "最大功率": "65W MAX",
      "接口配置": "2C",
      "输入电压": "100-240V~ 50/60Hz 1.8A",
      "C1输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/3.25A（65W MAX）",
      "C口最大输出": "65W",
      "C1 PPS": "5-11V/5A、5-20V/3.25A",
      "C2输出": "5V/3A、9V/2.22A、10V/2.25A（SCP 22.5W）",
      "多口功率分配": "C1+C2: 45W+20W（220V）/ 25W+20W（110V）",
      "私有协议": "小米：65W（C1，5-20V/3.25A）",
      "尺寸": "77.5 × 42.41 × 14.23 mm",
      "重量": "约 82 g",
      "快充协议": "PD 3.0（PPS）、QC3+、QC4+、FCP、SCP（C2 22.5W）、AFC",
      "特色功能": "氮化镓、折叠插脚、超薄卡片形态、平面变压器+纯铜散热",
      "配色": "深邃黑、橙黑玩家版"
    },
    "price": "参考价 88 元",
    "release_date": "2024-11",
    "notes": "C2口支持华为SCP 22.5W；厚度仅14.23mm比银行卡还小；玩家版2025年10月发布售99元",
    "reviews": [
      {
        "title": "99元值不值？评测拆解酷态科6号超薄氮化镓",
        "url": "https://www.bilibili.com/video/BV1N2m6YDE44/",
        "cover": "https://i2.hdslb.com/bfs/archive/18f0d42e836f8f0b2b76f7f5b61f8c498dc3ab91.jpg",
        "platform": "哔哩哔哩",
        "author": "阿甘体验",
        "publishedAt": "2024-11-10",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "能否再续辉煌？体验拆解酷态科新款6号卡片充电器",
        "url": "https://www.bilibili.com/video/BV1jn3b6rECf/",
        "cover": "https://i1.hdslb.com/bfs/archive/e0de8c77e735f4baf7072a59ec7edddce0457edd.jpg",
        "platform": "哔哩哔哩",
        "author": "阿甘体验",
        "publishedAt": "2026-07-31",
        "checkedAt": "2026-11-07"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "京东",
        "url": "https://item.jd.com/100125429325.html",
        "variant": "AD652S",
        "checkedAt": "2026-11-18"
      }
    ]
  },
  {
    "id": "cuktech-30-300w-ultra",
    "reviews": [
      {
        "title": "300W性能怪兽！首发评测酷态科30号超级电能站Ultra",
        "url": "https://www.bilibili.com/video/BV1k577zmEU3/",
        "cover": "https://i1.hdslb.com/bfs/archive/889d452a32a74647eba7de3f667984973e16f047.jpg",
        "platform": "哔哩哔哩",
        "author": "阿甘体验",
        "publishedAt": "2025-05-30"
      },
      {
        "title": "全网首拆酷态科30号Ultra电能站，如何实现300W狂暴输出的？",
        "url": "https://www.bilibili.com/video/BV1Nr7pzvEcR/",
        "cover": "https://i1.hdslb.com/bfs/archive/739f400c5626e8e5e9636480a4be48c7ce37f364.jpg",
        "platform": "哔哩哔哩",
        "author": "阿甘体验",
        "publishedAt": "2025-05-31"
      }
    ],
    "category": "充电器",
    "name": "酷态科30号超级电能站Ultra",
    "brand": "酷态科 CUKTECH",
    "model": "TA3005U",
    "tags": [
      "氮化镓",
      "300W",
      "3C1A+DC",
      "小米快充",
      "PD3.1",
      "IPS屏显"
    ],
    "specs": {
      "最大功率": "300W MAX",
      "接口配置": "3C1A1DC",
      "输入电压": "100-240V~50/60Hz 4.4-2.5A",
      "C1/C2输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/5A、28V/5A（140W Max）",
      "C1/C2 PPS": "5-11V/5A、5-20V/5A",
      "C3输出": "5V/3A、9V/3A、12V/2.5A、15V/2A（固定PD最高30W）；11V/4A为44W私有/UFCS档",
      "C3 PPS": "5-11V/3A",
      "C3 UFCS": "5-11V/4A（44W）",
      "A口输出": "5V/3A、9V/2A、12V/1.5A、10V/2.25A（22.5W Max）",
      "DC口输出": "20V/15A 300W Max",
      "私有协议": "小米：120W（向下兼容）",
      "多口功率分配": "五口同时输出最高300W总功率，AI智能动态功率调节",
      "尺寸": "43 × 85 × 108 mm",
      "重量": "约 632 g",
      "快充协议": "PD 3.1 EPR（PPS）、UFCS、QC5、QC4+、FCP、SCP、AFC等13种",
      "特色功能": "氮化镓、1.83英寸IPS万象屏（850nit/170°可视角度）、DC口300W输出、磁吸定位底座、ADC 2.0动态功率分配、Mode+Display双触感按键",
      "附赠线材": "1.52m 6A C to C（支持240W EPR）、DC编织线（约81cm）、1.5m电源线、磁吸底座",
      "配色": "钛灰"
    },
    "price": "参考价 469 元",
    "release_date": "2025-05",
    "notes": "桌面充电站形态，DC口支持300W为游戏本供电；配备IPS屏幕可实时显示各接口功率/电压/电流/温控；DC口支持100W/140W/180W/240W四档模式切换；采用PFC+LLC+SR拓扑+五路独立DC-DC二次降压架构",
    "purchaseLinks": [
      {
        "platform": "京东",
        "url": "https://item.jd.com/100176230601.html",
        "variant": "TA3005U",
        "checkedAt": "2026-11-18"
      }
    ]
  },
  {
    "id": "cuktech-10-ultra-120w",
    "reviews": [
      {
        "title": "后发制人！酷态科10号Ultra充电器首发评测",
        "url": "https://www.bilibili.com/video/BV1R7MMzHEHx/",
        "cover": "https://i1.hdslb.com/bfs/archive/17bc46ac69618022f5aabaf11fc25a78efd1d0f3.jpg",
        "platform": "哔哩哔哩",
        "author": "阿甘体验",
        "publishedAt": "2025-06-13"
      },
      {
        "title": "219元值不值？全网首拆酷态科10号Ultra充电器",
        "url": "https://www.bilibili.com/video/BV1eHNvzXEZd/",
        "cover": "https://i2.hdslb.com/bfs/archive/03a683f2f1774f42b8f35c3220030b4213d0e9d2.jpg",
        "platform": "哔哩哔哩",
        "author": "阿甘体验",
        "publishedAt": "2025-06-17"
      }
    ],
    "category": "充电器",
    "name": "酷态科10号超级电能充Ultra",
    "brand": "酷态科 CUKTECH",
    "model": "AD1204U",
    "tags": [
      "氮化镓",
      "120W",
      "3C1A",
      "小米快充",
      "屏显",
      "蓝牙"
    ],
    "specs": {
      "最大功率": "120W MAX",
      "接口配置": "3C1A",
      "输入电压": "100-130V~50/60Hz 1.7A / 200-240V~50/60Hz 1.7A",
      "C1/C2输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/5A（100W Max）；20V/6A（120W Max，仅220V输入）",
      "C1/C2 PPS": "5-11V/5A、5-20V/5A",
      "C1/C2 UFCS": "5-11V/3A、5-20V/3A",
      "C3输出": "5V/3A、9V/3A、12V/2.5A、15V/2A（固定PD最高30W）；11V/4A为44W私有/UFCS档",
      "C3 PPS": "5-11V/3A",
      "C3 UFCS": "5-11V/4A",
      "A口输出": "5V/3A、9V/2A、12V/1.5A、11V/3A（33W Max）",
      "私有协议": "小米：120W（向下兼容，仅220V输入）",
      "多口功率分配": "120W Max（220V）/ 110W Max（110V），自适应动态功率分配，插拔不断连",
      "尺寸": "66.89 × 75.59 × 33.13 mm",
      "重量": "约 234 g",
      "快充协议": "PD 3.0（PPS）、UFCS、QC5、QC4+、FCP、SCP、AFC",
      "特色功能": "氮化镓、折叠插脚（新国标半包胶）、1.57英寸万象屏（700nit/160°可视角度）、蓝牙连接米家APP、OTA云端升级、四种输出模式（智能分配/数码全家桶/大功率优先/均衡输出）、触控按键、UI界面90°旋转",
      "附赠线材": "1.02m 编织线 6A C to C（支持240W EPR）",
      "配色": "钛灰"
    },
    "price": "参考价 169 元（线充套装）",
    "release_date": "2025-06",
    "notes": "便携定位，支持蓝牙连接米家APP自定义输出模式和接口开关；采用PFC+QR反激拓扑+三路独立DC-DC二次降压架构；必易微KP2806+KP2208X+KP4070全套电源方案",
    "purchaseLinks": [
      {
        "platform": "京东",
        "url": "https://item.jd.com/100241977018.html",
        "variant": "AD1204U",
        "checkedAt": "2026-11-18"
      }
    ]
  },
  {
    "id": "cuktech-6-mini-90w",
    "category": "充电器",
    "name": "酷态科6号超级电能充mini",
    "brand": "酷态科 CUKTECH",
    "model": "AD653",
    "tags": [
      "氮化镓",
      "90W",
      "2C1A",
      "小米快充",
      "迷你"
    ],
    "specs": {
      "最大功率": "90W MAX",
      "接口配置": "2C1A",
      "输入电压": "100-240V~50/60Hz 1.8A（110V）/ 200-240V~50/60Hz 1.8A（220V）",
      "C1/C2输出": "5V/3A、9V/3A、11V/5A、12V/3A、15V/3A、20V/3.25A（65W Max）；11V/6.1A、20V/4.5A（90W Max，仅220V输入）",
      "A口输出": "5V/3A、9V/2A、10V/2.25A、12V/1.5A（22.5W Max）",
      "私有协议": "小米：90W（向下兼容，仅220V输入）",
      "多口功率分配": "C1+C2: 45W+20W / C1+A: 45W+22.5W / C2+A: 5V/4A / 三口: 45W+5V/3A",
      "尺寸": "60.45 × 32.04 × 41.13 mm",
      "重量": "约 140 g",
      "快充协议": "PD 3.0、QC3.0、FCP、SCP、AFC",
      "特色功能": "氮化镓、折叠插脚（新国标）、灌胶工艺",
      "附赠线材": "1.02m 编织线 6A C to C"
    },
    "price": "参考价 89 元（单体）/ 99 元（套装）",
    "release_date": "2026-01",
    "notes": "10号mini青春版，小米90W澎湃秒充+65W PD；南芯科技SC3057B合封氮化镓方案；PCBA灌胶工艺",
    "reviews": [
      {
        "title": "99元值不值？首发评测酷态科6号Mini充电器",
        "url": "https://www.bilibili.com/video/BV1TJktBaEDR/",
        "platform": "B站",
        "author": "阿甘体验",
        "publishedAt": "2026-01-19",
        "cover": "https://i1.hdslb.com/bfs/archive/b9eab3c1cfe5159f1654b47cb6867968527d21e9.jpg",
        "checkedAt": "2026-11-06"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "京东",
        "url": "https://item.jd.com/100213696319.html",
        "variant": "AD653",
        "checkedAt": "2026-11-18"
      }
    ]
  },
  {
    "id": "cuktech-6-ultra-100w",
    "category": "充电器",
    "name": "酷态科6号屏显充Ultra",
    "brand": "酷态科 CUKTECH",
    "model": "AD653U",
    "tags": [
      "氮化镓",
      "100W",
      "2C1A",
      "小米快充",
      "PD3.2",
      "屏显"
    ],
    "specs": {
      "最大功率": "100W MAX",
      "接口配置": "2C1A",
      "输入电压": "100-240V~50/60Hz 2A（110V）/ 200-240V~50/60Hz 2A（220V）",
      "C1/C2输出": "5V/3A、9V/3A、11V/5A、12V/3A、15V/3A、20V/3.25A（65W Max）；11V/6.1A、20V/5A（100W Max，仅220V输入）",
      "C1/C2 UFCS": "5-11V/5A、5-20V/3A",
      "A口输出": "5V/3A、9V/2A、12V/1.5A、11V/3A（33W Max）",
      "A口 UFCS": "5-11V/3A",
      "私有协议": "小米：100W（向下兼容，仅220V输入）",
      "多口功率分配": "输入1：C1+C2: 45W+22W / C+A: 45W+22W / 三口: 45W+15W；输入2：C1+C2: 67W+22W / C+A: 67W+22W / 三口: 67W+15W",
      "尺寸": "64.14 × 47.61 × 36.51 mm",
      "重量": "约 165 g",
      "快充协议": "PD 3.2（AVS）、UFCS、QC3.0",
      "特色功能": "氮化镓、折叠插脚（新国标）、TFT万象屏（700nit/160°可视角度）、触控键、放心充模式、小电流模式、趣味表情",
      "附赠线材": "1.005m 编织线 6A C to C（支持240W EPR）",
      "配色": "钛灰"
    },
    "price": "参考价 139 元（单体）/ 159 元（套装）",
    "release_date": "2026-03",
    "notes": "6号系列旗舰，必易微KP2208XH+KP4060合封氮化镓方案；天德钰JD6628协议芯片控制2C1A智能分配；TFT屏支持功率/电压/电流可视化及放心充等模式",
    "reviews": [
      {
        "title": "149元值不值？评测拆解酷态科6号屏显充Ultra",
        "url": "https://www.bilibili.com/video/BV1C7PvzaE3A/",
        "cover": "https://i1.hdslb.com/bfs/archive/072eadfe99f9894baaa3f3083cbe5739a4bb857b.jpg",
        "platform": "哔哩哔哩",
        "author": "阿甘体验",
        "publishedAt": "2026-03-05",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "149元值不值？开箱评测酷态科6号屏显充Ultra",
        "url": "https://www.bilibili.com/video/BV1bYPKzfEuH/",
        "cover": "https://i2.hdslb.com/bfs/archive/5269a0dee129d7b3db8ea38ef23c6f5a7d8d142f.jpg",
        "platform": "哔哩哔哩",
        "author": "站长巨帅",
        "publishedAt": "2026-03-05",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "酷态科6号屏显充Ultra真实体验：憋了一肚子话，只有小米用户才懂这含金量",
        "url": "https://www.bilibili.com/video/BV1RVQ2BDEcp/",
        "cover": "https://i0.hdslb.com/bfs/archive/0d88b2270f415b36bd0e783ccb96b69851fe7414.jpg",
        "platform": "哔哩哔哩",
        "author": "充电头网评测室",
        "publishedAt": "2026-03-28",
        "checkedAt": "2026-11-07"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "京东",
        "url": "https://item.jd.com/100244560795.html",
        "variant": "AD653U",
        "checkedAt": "2026-11-18"
      }
    ]
  },
  {
    "id": "cuktech-10-mini-120w",
    "reviews": [
      {
        "title": "不止于小！评测拆解酷态科10号Mini充电器",
        "url": "https://www.bilibili.com/video/BV12V8CztES2/",
        "cover": "https://i2.hdslb.com/bfs/archive/993a40e12d2532688c4b4b078c0ea72b310084a8.jpg",
        "platform": "哔哩哔哩",
        "author": "阿甘体验",
        "publishedAt": "2025-07-31"
      }
    ],
    "category": "充电器",
    "name": "酷态科10号超级电能充mini",
    "brand": "酷态科 CUKTECH",
    "tags": [
      "氮化镓",
      "120W",
      "2C1A",
      "小米快充",
      "迷你"
    ],
    "specs": {
      "最大功率": "120W MAX",
      "接口配置": "2C1A",
      "输入电压": "输入1：100-240V~ 50/60Hz 1.7A；输入2：200-240V~ 50/60Hz 1.7A（输出档位不同）",
      "C1/C2输出": "5V/3A、9V/3A、11V/6.1A、12V/3A、15V/3A、20V/5A（100W Max）；20V/6A（120W Max，仅220V输入）",
      "A口输出": "5V/3A、9V/2A、12V/1.5A、11V/3A（33W Max）",
      "A口 UFCS": "5-11V/3A",
      "私有协议": "小米：120W（向下兼容，仅220V输入）",
      "多口功率分配": "输入1：C1+C2: 67W+33W / C+A: 67W+22.5W / 三口: 45W+33W+18W；输入2：C1+C2: 67W+55W / C+A: 90W+22.5W / 三口: 45W+45W+22.5W",
      "尺寸": "60.06 × 39.33 × 44.88 mm",
      "体积": "约 106 cm³",
      "重量": "约 182 g",
      "快充协议": "PD 3.0、PPS、UFCS、QC3.0、FCP、SCP、AFC",
      "特色功能": "氮化镓、折叠插脚（新国标）、定制TOB高集成平面变压器、灌胶工艺",
      "附赠线材": "1.01m 编织线 6A C to C（支持240W EPR）",
      "C1/C2 PPS": "ChargeDB样品记录上限11V/5A、20V/5A（公版最高100W）；小米私有MiPPS需匹配线材与设备",
      "C1 UFCS": "不支持（充电头网样品协议实测）",
      "C2 UFCS": "5-11V/4A、5-20V/3A（最高60W）"
    },
    "purchaseLinks": [
      {
        "platform": "京东",
        "url": "https://item.jd.com/100280149890.html",
        "variant": "AD1203P",
        "checkedAt": "2026-11-18"
      }
    ],
    "model": "AD1203P",
    "price": "参考价 159 元",
    "release_date": "2025-07",
    "notes": "采用PFC+AHB电源架构；德州仪器UCC28056+LMG3624+LMG2640氮化镓方案；英集芯IP6550二次降压；平面变压器设计；PCBA灌胶工艺；UFCS仅C2支持60W，C1不支持，A口33W；输入1/2按铭牌定义，不能将输入1简写为110V。"
  },
  {
    "id": "cuktech-cp6-67w",
    "reviews": [
      {
        "title": "149元值不值得买？评测拆解酷态科CP6伸缩线充电器",
        "url": "https://www.bilibili.com/video/BV1dAKHzHEW1/",
        "cover": "https://i1.hdslb.com/bfs/archive/63aaf6e7a5ed4870b1feff11ced05e30fd511aa7.jpg",
        "platform": "哔哩哔哩",
        "author": "阿甘体验",
        "publishedAt": "2025-06-26"
      }
    ],
    "category": "充电器",
    "name": "酷态科CP6电能充（伸缩线）",
    "brand": "酷态科 CUKTECH",
    "model": "AD653W",
    "tags": [
      "氮化镓",
      "67W",
      "2C1A",
      "小米快充",
      "伸缩线"
    ],
    "specs": {
      "最大功率": "67W MAX",
      "接口配置": "2C1A",
      "输入电压": "100-240V~50/60Hz 1.8A",
      "C1伸缩线输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/3.25A（65W Max）",
      "C1伸缩线PPS": "5-11V/5A",
      "C2输出": "5V/3A、9V/3A、11V/6.1A、12V/3A、15V/3A、20V/3.25A（67W Max）",
      "A口输出": "5V/3A、9V/2A、10V/2.25A、12V/1.5A（22.5W Max）",
      "私有协议": "小米：67W（C2）/ 65W（C1伸缩线）",
      "多口功率分配": "C1+C2: 45W+20W（65W Total）/ C1+A: 45W+18W（63W Total）/ C2+A: 5V/4A（20W Total）/ 三口: 45W+15W（60W Total）",
      "尺寸": "51.07 × 51.01 × 53.63 mm",
      "伸缩线长度": "约 0.68m（磁吸收纳）",
      "重量": "约 166 g",
      "快充协议": "PD 3.0（PPS）、QC3+、FCP、SCP、AFC",
      "特色功能": "氮化镓、折叠插脚（新国标半包胶）、0.7m磁吸伸缩线、高精密合金转轴、珠光喷面工艺",
      "配色": "黑色、白色"
    },
    "price": "参考价 119 元",
    "release_date": "2025-06",
    "notes": "自带USB-C磁吸伸缩线，一拉即充；必易微KP2202+KP4060+纳微NV6144C氮化镓方案；英集芯IP6550二次降压；伸缩线通过10000+次弯折和20000+次拉伸测试",
    "purchaseLinks": [
      {
        "platform": "京东",
        "url": "https://item.jd.com/100246243052.html",
        "variant": "AD653W",
        "checkedAt": "2026-11-18"
      }
    ]
  },
  {
    "id": "cuktech-15-station-140w",
    "reviews": [
      {
        "title": "399元值不值？评测拆解酷态科15号超级电能站",
        "url": "https://www.bilibili.com/video/BV1wjW1zkEWx/",
        "cover": "https://i2.hdslb.com/bfs/archive/de03dff18c1096b1bc59feb6900e5c54636f1906.jpg",
        "platform": "哔哩哔哩",
        "author": "阿甘体验",
        "publishedAt": "2025-10-20"
      }
    ],
    "category": "充电器",
    "name": "酷态科15号超级电能站",
    "brand": "酷态科 CUKTECH",
    "model": "TA1406U",
    "tags": [
      "氮化镓",
      "140W",
      "3C1A+无线充",
      "小米快充",
      "PD3.1",
      "TFT屏显",
      "磁吸无线充"
    ],
    "specs": {
      "最大功率": "140W MAX",
      "接口配置": "3C1A2无线",
      "输入电压": "100-240V~50/60Hz 2A",
      "C1自带线输出": "9V/3A、12V/3A、15V/3A、20V/5A、20V/6A（120W Max）",
      "C2输出": "9V/3A、12V/3A、15V/3A、20V/5A、28V/5A（140W Max）",
      "C2 PPS": "5-11V/5A、5-20V/6A",
      "C3输出": "5V/3A、9V/3A、11V/3A、12V/2.5A（33W Max）",
      "A口输出": "5V/2.4A、9V/2A、10V/2.25A、12V/1.5A（22.5W Max）",
      "磁吸无线充": "15W Max（iPhone 7.5W）",
      "无线充": "5W Max（TWS耳机）",
      "私有协议": "小米：120W（C1自带线）/ 100W（C2）",
      "多口功率分配": "总输出140W Max",
      "尺寸": "130.5 × 90.3 × 68.3 mm",
      "自带线长度": "约 76cm",
      "重量": "约 510.5 g",
      "快充协议": "PD 3.1（PPS）、UFCS、QC3+",
      "特色功能": "氮化镓、1.83英寸TFT万象屏、磁吸无线充电（Qi2）、无线充电、脉冲星轨灯带、自带C线",
      "配色": "钛灰"
    },
    "price": "参考价 319 元",
    "release_date": "2025-11",
    "notes": "桌面充电站形态，集有线+无线充电于一体；PFC+LLC+同步整流架构；芯源系统CD1271+MP6925方案；英诺赛科INN700D190B PFC开关管；磁吸无线充采用英集芯IP6802，TWS无线充采用IP6823",
    "purchaseLinks": [
      {
        "platform": "京东",
        "url": "https://item.jd.com/100288586810.html",
        "variant": "TA1406U",
        "checkedAt": "2026-11-18"
      }
    ]
  },
  {
    "id": "cuktech-car-100w",
    "category": "充电器",
    "name": "酷态科10号超级车充（拉拉线数显）",
    "brand": "酷态科 CUKTECH",
    "model": "CC903P",
    "tags": [
      "车充",
      "100W",
      "2C1A",
      "小米快充",
      "拉拉线",
      "数显屏"
    ],
    "specs": {
      "最大功率": "100W MAX",
      "接口配置": "2C1A",
      "输入电压": "12-24V DC（车载）",
      "C1拉拉线输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/3.25A（65W Max）；5-20V/4.5A（90W Max，小米）",
      "C1拉拉线PPS": "5-11V/5A",
      "C2输出": "5V/3A、9V/3A、5-11V/3A（33W Max）",
      "A口输出": "5V/3A、9V/2A、5-11V/3A（33W Max）",
      "私有协议": "小米：90W（C1拉拉线）",
      "多口功率分配": "拉拉线+接口: 80W+20W / 65W+33W，三口总输出100W",
      "尺寸": "96.11 × 48.62 × 30.24 mm",
      "拉拉线长度": "约 0.68m（磁吸收纳）",
      "重量": "约 77 g",
      "快充协议": "PD 3.0（PPS）、QC3.0/4+、UFCS、FCP、SCP、AFC",
      "特色功能": "数显屏（显示输出功率+车辆电瓶电压）、磁吸拉拉线、12-24V通用"
    },
    "price": "参考价 89 元",
    "release_date": "2025-11",
    "notes": "车载充电器形态；宝砾微PL5501同步升降压方案用于拉拉线；南芯科技SC8110降压方案用于1A1C接口；华源智信HYC5323UB协议芯片控制1A1C输出",
    "reviews": [
      {
        "title": "90W真能长时间跑吗？酷态科10号超级车充深度测试，结果很真实！",
        "url": "https://www.bilibili.com/video/BV15Gjh6WEJU/",
        "cover": "https://i1.hdslb.com/bfs/archive/6cd26734038ad77a4ffb1d5fae4b8da5e01c2479.jpg",
        "platform": "哔哩哔哩",
        "author": "离火测拆",
        "publishedAt": "2026-06-21",
        "checkedAt": "2026-11-07"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "京东",
        "url": "https://item.jd.com/100214415483.html",
        "variant": "CC903P",
        "checkedAt": "2026-11-18"
      }
    ]
  },
  {
    "id": "cuktech-cp3-40w",
    "category": "充电器",
    "name": "酷态科CP3氮化镓电能充",
    "brand": "酷态科 CUKTECH",
    "model": "AC301",
    "tags": [
      "氮化镓",
      "40W",
      "1C",
      "折叠插脚"
    ],
    "specs": {
      "最大功率": "40W MAX",
      "接口配置": "1C",
      "输入电压": "100-240V~50/60Hz 1A",
      "C口输出": "PD固定电压5V、9V、12V、15V、20V；最高40W（ChargeDB样品，完整电流档位待核实）",
      "快充协议": "PD3.0、PPS、QC3.0、AFC、SCP",
      "特色功能": "氮化镓、折叠插脚",
      "附赠线材": "C to C 编织数据线（套装版）",
      "尺寸": "32 × 32 × 39 mm",
      "C口PPS": "已记录上限11V/3A、20V/1.9A（最高38W，ChargeDB样品）",
      "重量": "约49g（ChargeDB样品）"
    },
    "price": "参考价 49 元",
    "release_date": "2025-05",
    "notes": "入门级迷你单C口充电器，主打性价比；30分钟可为iPhone 16 Pro Max充至58%；PPS上限及样品重量补自ChargeDB，完整PDO电流待核实；上市月份按2025年5月27日单体版首销公告修正。",
    "purchaseLinks": [
      {
        "platform": "京东",
        "url": "https://item.jd.com/10156875935028.html",
        "variant": "AC301",
        "checkedAt": "2026-11-18"
      }
    ]
  },
  {
    "id": "cuktech-30w-gan",
    "category": "充电器",
    "name": "酷态科30W氮化镓充电器",
    "brand": "酷态科 CUKTECH",
    "model": "A18C",
    "tags": [
      "氮化镓",
      "30W",
      "1C",
      "入门"
    ],
    "specs": {
      "最大功率": "30W MAX",
      "接口配置": "1C",
      "输入电压": "100-240V~50/60Hz 0.8A",
      "C口输出": "5V/3A、9V/3A、12V/2.5A",
      "C口PPS": "5-11V/3A",
      "快充协议": "PD 3.0（PPS）、QC3.0/4+、FCP、SCP、AFC",
      "尺寸": "47.19 × 39.92 × 25.86 mm",
      "重量": "约 53 g",
      "特色功能": "氮化镓"
    },
    "price": "参考价 24 元",
    "release_date": "2023-06",
    "notes": "入门级单C口充电器，固定插脚；南芯科技SC3055+SC3512+SC2151A全套方案，SC3055内置650V氮化镓；主打极致性价比",
    "reviews": [
      {
        "title": "iPhone用户的最爱！酷态科30W氮化镓充电器开箱",
        "url": "https://www.bilibili.com/video/BV16pRcYEEbB/",
        "cover": "https://i0.hdslb.com/bfs/archive/9265accd3ccfa40d561e1d0bc97e939de9028a27.jpg",
        "platform": "哔哩哔哩",
        "author": "站长巨帅",
        "publishedAt": "2025-03-06",
        "checkedAt": "2026-11-07"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "京东",
        "url": "https://item.jd.com/100102757196.html",
        "variant": "A18C",
        "checkedAt": "2026-11-18"
      }
    ]
  },
  {
    "id": "anker-prime-160w",
    "reviews": [
      {
        "title": "新标杆！安克智显充Pro 160W首发评测",
        "url": "https://www.bilibili.com/video/BV1yCikBSEEk/",
        "cover": "https://i1.hdslb.com/bfs/archive/8c16597ae15aa7466611d0f522934e2b9b0798f4.jpg",
        "platform": "哔哩哔哩",
        "author": "阿甘体验",
        "publishedAt": "2026-01-04"
      }
    ],
    "category": "充电器",
    "name": "安克Prime智显充Pro 160W",
    "brand": "安克 Anker",
    "model": "A2687",
    "tags": [
      "氮化镓",
      "160W",
      "3C1A",
      "PD3.1",
      "屏显",
      "蓝牙"
    ],
    "specs": {
      "最大功率": "160W MAX",
      "接口配置": "3C1A",
      "输入电压": "100-240V~50/60Hz 2A",
      "C1/C2/C3输出": "5V/3A、9V/3A、15V/3A、20V/5A、28V/5A、28V/5.36A（150W Max）",
      "C口PPS": "5-11V/5A",
      "C口AVS": "15-28V 140W",
      "C口 UFCS": "5-11V/3A",
      "私有协议": "无",
      "多口功率分配": "双口: 160W Max / 三口: 160W Max，支持AI模式2.0和标准模式",
      "尺寸": "65.3 × 52.16 × 35.67 mm",
      "重量": "约 206 g",
      "快充协议": "PD 3.1 EPR（PPS、AVS）、UFCS、QC3+/4+、FCP、SCP、AFC",
      "特色功能": "氮化镓、折叠插脚、1.3英寸彩色智能显示屏、360°重力感应自动旋转、蓝牙连接APP控制、OTA升级、线缆规格识别、三口均支持140W 24h不降档输出",
      "配色": "银灰"
    },
    "price": "参考价 569 元",
    "release_date": "2026-01",
    "notes": "安克旗舰充电器；PFC+HFB拓扑；英飞凌XDPS2BF11主控+GSD1623-N1 PFC开关管+IGI65D1414A3MS半桥芯片；智融科技SW2335H协议芯片×3；德州仪器UCC33420隔离电源+ISO6520数字隔离器"
  },
  {
    "id": "anker-nano-70w",
    "category": "充电器",
    "name": "安克Nano 70W氮化镓",
    "brand": "安克 Anker",
    "tags": [
      "氮化镓",
      "70W",
      "2C1A",
      "PD3.0"
    ],
    "specs": {
      "最大功率": "70W MAX",
      "接口配置": "2C1A",
      "输入电压": "100-240V~50/60Hz 1.8A",
      "C1输出": "5V/3A、9V/3A、15V/3A、20V/3.5A（70W Max）",
      "C2输出": "5V/3A、9V/3A、10V/2.25A、15V/3A、20V/3.5A（70W Max）",
      "C口PPS": "5-11V/5A、5-16V/3A、4.5-21V/3.5A",
      "A口输出": "5V/3A、9V/2A、12V/1.5A、10V/2.25A、11V/3A（33W Max）",
      "A口 UFCS": "5-11V/3A",
      "多口功率分配": "C1+C2: 45W+22.5W 或 60W+5W / C+A: 45W+22.5W 或 60W+5W / 三口: 45W+7.5W+7.5W",
      "尺寸": "42.7 × 53.22 × 31.64 mm",
      "重量": "约 119 g",
      "快充协议": "PD 3.0（PPS）、QC3.0/5、FCP、SCP、AFC、UFCS（A口）",
      "特色功能": "氮化镓、折叠插脚（新国标半包胶）、麦穗雕花纹理、金属质感边框、灵动微光面板",
      "配色": "黑、白、蓝、粉"
    },
    "reviews": [
      {
        "title": "安克新品70W氮化镓充电器测评，到底值不值168？",
        "url": "https://www.bilibili.com/video/BV1RNJBzwEpK/",
        "cover": "https://i1.hdslb.com/bfs/archive/ece708eef756c2a68ce1b4002b789822fedf0f3e.jpg",
        "platform": "哔哩哔哩",
        "author": "站长巨帅",
        "publishedAt": "2025-05-21",
        "checkedAt": "2026-11-07"
      }
    ],
    "model": "A121A",
    "price": "参考价 119 元",
    "release_date": "2025-07",
    "notes": "两路开关电源设计；智融科技SW1121P+SW1608（A口）+必易微KP2208X+KP4060（C口）双方案；拓尔微IM2423P+TMI9431协议芯片"
  },
  {
    "id": "anker-nano-30w",
    "category": "充电器",
    "name": "安克 安芯充Pro 30W氮化镓",
    "brand": "安克 Anker",
    "tags": [
      "氮化镓",
      "30W",
      "1C",
      "迷你"
    ],
    "specs": {
      "最大功率": "30W MAX",
      "接口配置": "1C",
      "输入电压": "100-240V~50/60Hz 1A",
      "C口输出": "5V/3A、9V/3A、15V/2A、20V/1.5A（30W Max）",
      "C口PPS": "3.3-11V/3A、3.3-16V/2A（30W Max）",
      "快充协议": "PD 3.0（PPS）、QC3+/4+、FCP、SCP、AFC",
      "尺寸": "35.48 × 28.47 × 28.57 mm",
      "重量": "约 31 g",
      "特色功能": "氮化镓、折叠插脚、五种莫兰迪配色、智能控温技术",
      "配色": "幻影黑、极光白、自然青、丁香紫、晨雾蓝"
    },
    "reviews": [
      {
        "title": "Anker安克安芯充Pro快充套装上手体验：iPhone14系列的专属充电器",
        "url": "https://www.bilibili.com/video/BV1mN4y1N7KR/",
        "cover": "https://i2.hdslb.com/bfs/archive/6af4e5ee6d342dfe32878fde1f7e05bd7548619e.jpg",
        "platform": "哔哩哔哩",
        "author": "极果AI评测室",
        "publishedAt": "2022-09-21",
        "checkedAt": "2026-11-07"
      }
    ],
    "model": "A2147",
    "price": "参考价 65 元",
    "release_date": "2022-09",
    "notes": "智融科技SW1121P合封氮化镓+华源智信HYC935同步整流协议一体芯片，两颗芯片完成传统五颗芯片功能"
  },
  {
    "id": "anker-zhixian-140w",
    "category": "充电器",
    "name": "安克智显充 140W",
    "brand": "安克 Anker",
    "tags": [
      "氮化镓",
      "140W",
      "3C1A",
      "PD3.1",
      "屏显"
    ],
    "specs": {
      "最大功率": "140W MAX",
      "接口配置": "3C1A",
      "输入电压": "100-240V~50/60Hz 2.6A",
      "C1/C2输出": "9V/3A、15V/3A、20V/5A、28V/5A（140W Max）",
      "C3输出": "5V/3A、9V/3A、15V/2.65A、20V/2A（40W Max）",
      "A口输出": "5V/3A、9V/2A、12V/1.5A、10V/2.25A、11V/3A（33W Max）",
      "C1/C2 PPS": "5-11V/5A、4.5-20V/5A",
      "C1/C2 AVS": "15-28V 140W",
      "C3 UFCS": "5-11V/3A",
      "A口 UFCS": "5-11V/3A",
      "多口功率分配": "C1+C2: 70W+70W / C+C3: 100W+40W / C+A: 100W+33W / 三口: 65W+45W+30W / 四口: 65W+45W+24W",
      "尺寸": "69.05 × 69.3 × 36.37 mm",
      "重量": "约 273 g",
      "快充协议": "PD 3.1 EPR（PPS、AVS）、UFCS、QC3+/4+、QC5、FCP、SCP、AFC",
      "特色功能": "氮化镓、折叠插脚、智控显示屏（功率/温度实时显示）、触控键、长按翻转屏幕",
      "配色": "银灰"
    },
    "reviews": [
      {
        "title": "评测拆解安克140W屏显充电器，有点意思！",
        "url": "https://www.bilibili.com/video/BV1qHyhYNEcR/",
        "cover": "https://i2.hdslb.com/bfs/archive/4cb8f74551cd9acc75f5a839ac805c439683c396.jpg",
        "platform": "哔哩哔哩",
        "author": "阿甘体验",
        "publishedAt": "2024-10-20",
        "checkedAt": "2026-11-07"
      }
    ],
    "model": "A2697",
    "price": "参考价 259 元",
    "release_date": "2024-10",
    "notes": "奥海科技代工；PFC+AHB架构；杰华特JW1572+JW1556电源方案+JW1568K氮化镓半桥芯片；英诺赛科INN700D140C PFC开关管；MPS MP6951同步整流；三颗智融科技SW3566H二次降压控制四口输出"
  },
  {
    "id": "oppo-100w-xiaofangping",
    "category": "充电器",
    "name": "OPPO 100W小方瓶超级闪充",
    "brand": "OPPO",
    "tags": [
      "氮化镓",
      "100W",
      "1C",
      "SUPERVOOC",
      "UFCS"
    ],
    "specs": {
      "最大功率": "100W MAX",
      "接口配置": "1C",
      "输入电压": "100-130V~50/60Hz 2.5A / 200-240V~50/60Hz 2.5A",
      "C口输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/3.25A（65W Max）；11V/9.1A（100W Max，SUPERVOOC）",
      "C口PPS": "5-11V/5A",
      "C口 UFCS": "5-11V/4A（44W Max）",
      "私有协议": "SUPERVOOC 100W（向下兼容）",
      "快充协议": "PD 3.0（PPS）、UFCS、QC4+/3.0、SUPERVOOC",
      "尺寸": "33.48 × 33.46 × 56.03 mm",
      "体积": "约 62.77 cm³",
      "重量": "约 87.9 g",
      "特色功能": "氮化镓、折叠插脚（新国标绝缘护套）、1.59W/cm³超高功率密度、磁力集结线（自卷磁吸收纳）",
      "配色": "白色（另有线条小狗联名款）"
    },
    "reviews": [
      {
        "title": "不只看个皮毛，必须测详细！OPPO新款100W小方瓶氮化镓充电器详细测试",
        "url": "https://www.bilibili.com/video/BV1PVj1zFEsP/",
        "cover": "https://i1.hdslb.com/bfs/archive/e5b91a80ed8b75707d65d57af32686cc13f66c80.jpg",
        "platform": "哔哩哔哩",
        "author": "离火测拆",
        "publishedAt": "2025-05-26",
        "checkedAt": "2026-11-07"
      }
    ],
    "model": "OSA00CB9AC",
    "price": "参考价 189 元",
    "release_date": "2025-04",
    "notes": "OPPO/一加/realme系手机可握手SUPERVOOC满速充电；配套磁力集结线支持10A大电流；新国标首批绝缘护套充电器"
  },
  {
    "id": "ugreen-xianxian-160w",
    "category": "充电器",
    "name": "绿联速显充160W",
    "brand": "绿联 UGREEN",
    "tags": [
      "氮化镓",
      "160W",
      "4C1A",
      "PD3.1",
      "LCD屏显"
    ],
    "specs": {
      "最大功率": "160W MAX",
      "接口配置": "4C1A",
      "输入电压": "100-240V~50/60Hz 2.3A",
      "C1/C2输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/5A、28V/5A（140W Max）",
      "C1/C2 PPS": "5-21V/5A",
      "C1/C2 AVS": "15-28V/5A",
      "C1/C2 UFCS": "5-11V/3A",
      "C3/C4输出": "5V/3A、9V/3A、12V/2.5A（30W Max）",
      "A口输出": "5V/3A、9V/2A、12V/1.5A、10V/2.25A（22.5W Max）",
      "多口功率分配": "总输出160W Max，支持功率自动分配",
      "尺寸": "75.9 × 75.7 × 35.8 mm",
      "重量": "约 360 g",
      "快充协议": "PD 3.1 EPR（PPS、AVS）、UFCS、QC3.0/5、FCP、SCP、AFC",
      "特色功能": "氮化镓、折叠插脚（新国标半包胶）、LCD屏幕（总功率/各口功率/充电协议/温度显示）、触摸按键、屏幕旋转",
      "配色": "银灰"
    },
    "reviews": [
      {
        "title": "稳定性比参数更重要！绿联速显充160W五口氮化镓充电器深度测试",
        "url": "https://www.bilibili.com/video/BV16ZiWBtEjF/",
        "cover": "https://i2.hdslb.com/bfs/archive/25dbb638c7ee275b57a1cc248e518f61e0dabf20.jpg",
        "platform": "哔哩哔哩",
        "author": "离火测拆",
        "publishedAt": "2026-01-06",
        "checkedAt": "2026-11-07"
      }
    ],
    "model": "X774",
    "price": "参考价 229 元",
    "release_date": "2025-11",
    "notes": "PFC+AHB+同步整流架构；立锜科技RT7333+RT7795M+RT7220E电源方案；英诺赛科ISG6106QA PFC开关管+INN700DA190B AHB开关管；至信微碳化硅二极管；智融SW3566H二次降压（C1/C2）；慧能泰HUSB392协议芯片（C3/C4/A）；PCBA灌胶工艺"
  },
  {
    "id": "sharge-pixel-140w",
    "category": "充电器",
    "name": "闪极点阵屏140W",
    "brand": "闪极 SHARGE",
    "tags": [
      "氮化镓",
      "140W",
      "3C",
      "PD3.1",
      "点阵屏"
    ],
    "specs": {
      "最大功率": "140W MAX",
      "接口配置": "3C",
      "输入电压": "100-240V~50/60Hz 2A",
      "C1/C2/C3输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/5A、28V/5A（140W Max）",
      "C口PPS": "5-21V/5A",
      "C口AVS": "15-28V 140W",
      "多口功率分配": "双口: 100W+30W 或 67W+67W / 三口: 67W+30W+30W 或 45W+45W+30W",
      "尺寸": "64 × 58 × 37.2 mm",
      "重量": "约 225 g",
      "快充协议": "PD 3.1 EPR（PPS、AVS）、QC3+/5、FCP、SCP、AFC",
      "特色功能": "氮化镓、折叠插脚、可控像素点阵数显（总功率/单口功率/接口占用）、物理按键（亮度+角度调节）",
      "配色": "双色可选"
    },
    "reviews": [
      {
        "title": "亮点缺点都很突出！评测拆解闪极140W点阵屏充电器",
        "url": "https://www.bilibili.com/video/BV1u3jBz7EJJ/",
        "cover": "https://i1.hdslb.com/bfs/archive/17bac6e99b6b84faeac63da1756fc337de1a3945.jpg",
        "platform": "哔哩哔哩",
        "author": "阿甘体验",
        "publishedAt": "2025-05-28",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "SHARGE闪极点阵屏140W氮化镓充电器拆解：可控像素点阵，支持接口和充电功率显示",
        "url": "https://www.bilibili.com/video/BV1U5g2zRECn/",
        "cover": "https://i2.hdslb.com/bfs/archive/ded84b33e01d8d544111024d4e658519588d5262.jpg",
        "platform": "哔哩哔哩",
        "author": "充电头网",
        "publishedAt": "2025-07-01",
        "checkedAt": "2026-11-07"
      }
    ],
    "model": "S2",
    "price": "参考价 179 元",
    "release_date": "2025-05",
    "notes": "PFC+AHB架构；芯格诺XP3323 PFC控制器+纳微NV6146C PFC开关管；东科DK8715AD AHB氮化镓合封芯片；MPS MP6951同步整流；三颗智融SW3566H二次降压；2026年红点设计奖获奖产品"
  },
  {
    "id": "sharge-pixel-100w",
    "category": "充电器",
    "name": "闪极点阵屏100W",
    "brand": "闪极 SHARGE",
    "tags": [
      "氮化镓",
      "100W",
      "3C1A",
      "PD3.0",
      "点阵屏"
    ],
    "specs": {
      "最大功率": "100W MAX",
      "接口配置": "3C1A",
      "输入电压": "100-240V~50/60Hz 2.5A Max",
      "C1/C2/C3输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/5A（100W Max）",
      "A口输出": "5V/3A、9V/2A、12V/1.5A",
      "多口功率分配": "C1+C2: 67W+30W 或 45W+45W / C+A: 67W+18W / 三口: 45W+30W+20W / 四口: 45W+35W+15W",
      "尺寸": "60 × 54 × 37.2 mm",
      "重量": "约 210 g",
      "快充协议": "PD 3.0（PPS）、QC、AFC、FCP、SCP",
      "特色功能": "氮化镓、折叠插脚、可控像素点阵数显（总功率/单口功率/接口占用）、物理按键（亮度+角度调节）"
    },
    "reviews": [
      {
        "title": "89元值不值？闪极100W点阵屏充电器体验评测",
        "url": "https://www.bilibili.com/video/BV1soR3BLE6k/",
        "cover": "https://i0.hdslb.com/bfs/archive/54532e109e9b9d11032b6c7a5863793b464d5f49.jpg",
        "platform": "哔哩哔哩",
        "author": "充电行者",
        "publishedAt": "2026-05-02",
        "checkedAt": "2026-11-07"
      }
    ],
    "model": "S1",
    "price": "参考价 149 元",
    "release_date": "2025-05",
    "notes": "140W版本的3C1A低功率版；像素点阵屏灵感源自1958年博朗收音机"
  },
  {
    "id": "vivo-120w-2c1a",
    "category": "充电器",
    "name": "vivo 120W多口闪充",
    "brand": "vivo",
    "tags": [
      "氮化镓",
      "120W",
      "2C1A",
      "VFCP"
    ],
    "specs": {
      "最大功率": "120W MAX",
      "接口配置": "2C1A",
      "输入电压": "200-240V~50/60Hz 3A",
      "C口输出": "5V/3A、9V/3A、11V/8.2A、12V/3A、15V/3A、20V/6A（120W Max）",
      "A口输出": "5V/3A、9V/3A、11V/8.2A",
      "快充协议": "VFCP（120W）、PPS、PD3.0、QC2.0",
      "尺寸": "61 × 61 × 30 mm",
      "附赠线材": "定制9.2A双Type-C数据线（约1m，含信号屏蔽层）",
      "特色功能": "氮化镓、智能多设备快充分配机制"
    },
    "reviews": [
      {
        "title": "149元有惊喜！评测拆解vivo iQOO 120W三口氮化镓",
        "url": "https://www.bilibili.com/video/BV1PV1MB1Eos/",
        "platform": "B站",
        "author": "阿甘体验",
        "publishedAt": "2025-10-31",
        "cover": "https://i2.hdslb.com/bfs/archive/77675084b4ad1472628324fb0d0241a6cbdb76dc.jpg",
        "checkedAt": "2026-11-06"
      }
    ],
    "model": "V12060L0C0-CN",
    "price": "参考价 179 元",
    "release_date": "2025-10",
    "notes": "南芯科技SC3004+SC1856高频QR电源方案；纳微NV6144C氮化镓器件；平伟同步整流管；南芯科技SC9712B三路DC-DC二次降压；vivo/iQOO系手机可握手VFCP满速充电"
  },
  {
    "id": "aohi-140w-2c1a",
    "category": "充电器",
    "name": "奥海140W",
    "brand": "奥海 AOHI",
    "tags": [
      "氮化镓",
      "140W",
      "2C1A",
      "PD3.1"
    ],
    "specs": {
      "最大功率": "140W MAX",
      "接口配置": "2C1A",
      "输入电压": "100-240V~50/60Hz",
      "C1/C2输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/5A、28V/5A（140W Max）",
      "C1/C2 PPS": "3.3-11V/5A、3.3-21V/5A",
      "A口输出": "5V/3A、9V/2A、12V/1.5A、10V/2.25A、11V/3A（33W Max）",
      "A口 UFCS": "5-11V/3A、11-21V/1.55A",
      "多口功率分配": "总输出140W Max，双C口支持140W盲插",
      "尺寸": "68.79 × 73.07 × 31.7 mm",
      "体积": "约 159.34 cm³",
      "重量": "约 319.6 g",
      "快充协议": "PD 3.1 EPR（PPS）、UFCS（A口）、QC3.0/5、FCP、SCP、AFC",
      "特色功能": "氮化镓、MM堆叠技术、三色柔光呼吸灯指示充电状态"
    },
    "reviews": [
      {
        "title": "AOHi奥海140W三口旗舰版氮化镓充电器详细评测",
        "url": "https://www.bilibili.com/video/BV1zx4y1z7dG/",
        "cover": "https://i2.hdslb.com/bfs/archive/b22a59bf7e49c6ee8f9b841a0b43216e7d33d2ca.jpg",
        "platform": "哔哩哔哩",
        "author": "离火测拆",
        "publishedAt": "2024-04-29",
        "checkedAt": "2026-11-07"
      }
    ],
    "model": "A0C-C012",
    "price": "参考价 199 元",
    "release_date": "2023-10",
    "notes": "奥海为全球知名ODM充电器厂商，自有品牌AOHI；PFC+三路独立QR反激架构"
  },
  {
    "id": "huawei-mate80-66w",
    "category": "充电器",
    "name": "华为冰糖全能充电器（Max 66W）",
    "brand": "华为 HUAWEI",
    "model": "HW-110600C05",
    "tags": [
      "氮化镓",
      "66W",
      "1C",
      "UFCS",
      "华为超级快充"
    ],
    "specs": {
      "最大功率": "66W MAX",
      "接口配置": "1C",
      "输入电压": "100-130V~50/60Hz 1.8A / 200-240V~50/60Hz 1.8A",
      "C口输出": "5V/3A、9V/3A、10V/4A、11V/6A、12V/3A、15V/3A、20V/3.25A（66W Max）",
      "C口PPS": "3.4-21V/3.25A",
      "C口 UFCS": "3.4-5.5V/5A、5.5-10V/6.6A、10-11V/6A、11-20V/3.25A、20-21V/3.1A（66W Max）",
      "私有协议": "华为超级快充 66W",
      "快充协议": "PD 3.0（PPS）、UFCS 66W、QC2.0/5、FCP、SCP",
      "尺寸": "48.11 × 31.01 × 31.03 mm",
      "重量": "约 70 g",
      "特色功能": "氮化镓、平面变压器、115℃耐高温高压滤波电容、堆叠架构设计、固定国标插脚",
      "配色": "白色"
    },
    "price": "参考价 109 元",
    "release_date": "2025-11",
    "notes": "华为Mate80随机附送；英诺赛科氮化镓器件；平面变压器设计；PCBA多块小板堆叠；兼容UFCS和PD协议可为第三方设备充电",
    "reviews": [
      {
        "title": "HUAWEI华为66W全能充评测：88W小弟版来袭，自带66W UFCS与65W PD",
        "url": "https://www.bilibili.com/video/BV1Dq421F7jy/",
        "cover": "https://i1.hdslb.com/bfs/archive/8ccfa6d04845831a8daef54ae1ffe2b166f5fd8b.jpg",
        "platform": "哔哩哔哩",
        "author": "充电头网评测室",
        "publishedAt": "2024-04-12",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "HUAWEI华为66W冰糖全能充开箱：Pura X机型原装快充，通过UFCS协会认证",
        "url": "https://www.bilibili.com/video/BV1sGfAYBEB1/",
        "cover": "https://i0.hdslb.com/bfs/archive/4c9942db0511af2fea35c8aa791b6c0d8bbdc230.jpg",
        "platform": "哔哩哔哩",
        "author": "充电头网评测室",
        "publishedAt": "2025-04-02",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "miiiw-140w-ca514pro",
    "category": "充电器",
    "name": "米物140W智显秒充",
    "brand": "米物 MIIIW",
    "tags": [
      "氮化镓",
      "140W",
      "3C1A",
      "PD3.1",
      "小米快充",
      "TFT屏显"
    ],
    "specs": {
      "最大功率": "140W MAX",
      "接口配置": "3C1A",
      "输入电压": "110-240V~50/60Hz 2.5A",
      "C1/C2输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/5A、28V/5A（140W Max）",
      "C1/C2 PPS": "5-11V/6.1A、5-20V/6A",
      "C3输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/2.25A（45W Max）",
      "C3 PPS": "5-11V/4.05A",
      "A口输出": "5V/3A、9V/2A、12V/1.5A、10V/2.25A（22.5W Max）",
      "私有协议": "小米：120W（C1/C2，向下兼容）",
      "多口功率分配": "总输出140W Max",
      "尺寸": "63.64 × 62.84 × 34.45 mm",
      "重量": "约 225 g",
      "快充协议": "PD 3.1（PPS）、UFCS、QC3.0/5、FCP、SCP、AFC",
      "特色功能": "氮化镓、折叠插脚、1.3英寸TFT臻彩高清屏（无边框设计）、触控键、横竖屏切换、温度可视化、最佳接口推荐提示",
      "附赠线材": "6A编织线（支持小米120W澎湃秒充，约154.5cm）",
      "配色": "银灰"
    },
    "reviews": [
      {
        "title": "高速全能充，智显随身行！米物140W智显充充电器体验评测",
        "url": "https://www.bilibili.com/video/BV1F2keBMEbb/",
        "cover": "https://i1.hdslb.com/bfs/archive/9fc35cc3e58021345ab60e76a016ed10429726dd.jpg",
        "platform": "哔哩哔哩",
        "author": "充电行者",
        "publishedAt": "2026-01-19",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "支持澎湃闪充！MIIIW米物140W智显充电器米系设备充电兼容性测试",
        "url": "https://www.bilibili.com/video/BV1CmfXBTEdR/",
        "cover": "https://i2.hdslb.com/bfs/archive/60589d68bb24f01f386d8e95e724b6df738c55d6.jpg",
        "platform": "哔哩哔哩",
        "author": "充电头网评测室",
        "publishedAt": "2026-02-10",
        "checkedAt": "2026-11-07"
      }
    ],
    "model": "iCA1404",
    "price": "参考价 229 元",
    "release_date": "2025-12",
    "notes": "必易微KP2815+KP4060单级高PF电源方案；英诺赛科INN700D105C氮化镓开关管；三路硅动力SP1250HN二次降压；华源智信HY5515E+HY5324协议芯片；小米生态链企业米物科技出品"
  },
  {
    "id": "anker-a121d",
    "category": "充电器",
    "name": "Anker Nano 安心充 Smart 45W",
    "brand": "安克 Anker",
    "model": "A121D",
    "tags": [
      "氮化镓",
      "45W",
      "1C",
      "迷你",
      "PPS",
      "屏显",
      "折叠插脚"
    ],
    "specs": {
      "最大功率": "45W MAX",
      "接口配置": "1C",
      "输入电压": "100-240V~ 50/60Hz 1.5A MAX",
      "C口输出": "5V/3A、9V/3A、15V/3A、20V/2.25A（45W Max）",
      "尺寸": "34 × 35.5 × 40 mm",
      "重量": "约 75 g",
      "快充协议": "PD3.0、PPS、QC3.0/4+、FCP、SCP、AFC、DCP、Apple 2.4A（充电头网实测）",
      "配色": "安克黑、极光白、晨雾蓝、星宇橙",
      "C口PPS": "5-11V/3A、5-16V/3A（实测广播上限；整机额定45W）",
      "特色功能": "0.96英寸屏幕、90°/180°双角度折叠插脚、Care模式"
    },
    "price": "参考价 130 元",
    "release_date": "2025-10",
    "notes": "Nano系列屏显单C口充电器。协议与屏幕功能参考充电头网2025年10月28日拆解；上市月份参考安克2025年度报告。重量保留约75g，拆解样品约73g，ChargeDB所列60g未获支持；不同地区插脚版本可能不同。",
    "reviews": [
      {
        "title": "5A PPS+可OTA升级！安克45W新款Smart+屏显充电器深度体验，居然能跑55W？",
        "url": "https://www.bilibili.com/video/BV16Tbs61EbV/",
        "cover": "https://i1.hdslb.com/bfs/archive/83a98efc6cf71ec7300a6648ab95fa68e57d21cc.jpg",
        "platform": "哔哩哔哩",
        "author": "充电行者",
        "publishedAt": "2026-09-06",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "baseus-e01258-jufeng3",
    "category": "充电器",
    "name": "倍思飓风3号",
    "brand": "倍思 Baseus",
    "tags": [
      "氮化镓",
      "160W",
      "3C",
      "主动散热",
      "TFT屏显",
      "PD3.2"
    ],
    "specs": {
      "最大功率": "160W MAX",
      "接口配置": "3C",
      "输入电压": "100-240V~ 50/60Hz 2.5A MAX",
      "单口最大输出": "140W Max（任意单口，28V⎓5A）",
      "C口输出": "C1/C2/C3相同：5V⎓3A、9V⎓3A、12V⎓3A、15V⎓3A、20V⎓5A、28V⎓5A（140W Max）",
      "多口功率分配": "双口/三口合计 160W Max",
      "私有协议": "小米：120W澎湃秒充（C3）",
      "尺寸": "45 × 47 × 77.4 mm",
      "重量": "约 230 g",
      "快充协议": "PD 3.2、PPS、QC 3.0、PD AVS（60W动态）、小米澎湃秒充",
      "特色功能": "氮化镓、主动风冷散热（磁悬浮马达12500RPM、风量0.96CFM、散热效率+35%）、1.8英寸TFT智慧屏（BaseusView 2.0：实时功率/温度/充电报告）、PowerTune 3.0动态功率分配（3秒巡检）、AI自适应控温（2584mm²石墨烯）、智能断电、睡眠模式",
      "配色": "星际黑"
    },
    "reviews": [
      {
        "title": "自带风扇降温的充电器！倍思飓风3号160W屏显充电器体验，支持AVS协议+140W持续",
        "url": "https://www.bilibili.com/video/BV1ksxj6nEAT/",
        "platform": "哔哩哔哩",
        "author": "充电行者",
        "publishedAt": "2026-10-28",
        "cover": "http://i0.hdslb.com/bfs/archive/e71a905d249f705ea88f17eaae90afdc7851f6a0.jpg"
      },
      {
        "title": "倍思飓风3号 160w屏显风冷充电器详细测评!!",
        "url": "https://www.bilibili.com/video/BV1YNHc65E7S/",
        "platform": "哔哩哔哩",
        "author": "依晟の小电站",
        "cover": "https://i0.hdslb.com/bfs/archive/71cf016b16ddd0f140adfd4c3ed441b2d8de4772.jpg",
        "publishedAt": "2026-10-27"
      }
    ],
    "model": "E01258",
    "price": "参考价 399 元（首发价）",
    "release_date": "2026-10",
    "notes": "官方全名「倍思 EnerGeek GH21 满速充主动散热屏显快充充电器 3C 160W」；产品图片以京东新品主图为参考；附赠线材官方未公开（京东首发赠线属促销活动）；PPS/AVS电压范围及UFCS支持未公开，需实测确认；单口140W是否在100V低压输入下成立官方未说明"
  },
  {
    "id": "cuktech-10-ta1208",
    "reviews": [
      {
        "title": "329元值不值？评测拆解酷态科10号电能基站",
        "url": "https://www.bilibili.com/video/BV1UhVU6pEJU/",
        "cover": "https://i0.hdslb.com/bfs/archive/27aa00dd03484c1fd7ffc5812aee2b3269f1e458.jpg",
        "platform": "哔哩哔哩",
        "author": "阿甘体验",
        "publishedAt": "2026-06-01"
      }
    ],
    "category": "充电器",
    "name": "酷态科10号电能基站",
    "brand": "酷态科 CUKTECH",
    "tags": [
      "氮化镓",
      "120W",
      "3C1A",
      "AC插座",
      "桌面充电站",
      "小米快充"
    ],
    "specs": {
      "最大功率": "120W",
      "接口配置": "3C1A4AC",
      "AC插座": "4×AC新国标插座（双5孔+双2孔）",
      "输入电压": "200-240V~ 50/60Hz 2A（USB模块）；整机250V~/10A MAX",
      "AC供电": "2500W MAX（250V~/10A，四口AC插座额定）",
      "C1/C2输出": "5V⎓3A、9V⎓3A、11V⎓6A、12V⎓3A、15V⎓3A、20V⎓6A（120W Max）",
      "C1/C2 PPS": "5-11V⎓6A、5-20V⎓6A",
      "C1/C2 UFCS": "60W",
      "C3/A口输出": "5V⎓3A（15W，仅DCP）",
      "多口功率分配": "仅底座：C1+C2=65W+45W、C1/C2+C3/A=80W+15W、C3+A=5V3A、三口=65W+20W+15W；搭配万象屏AP01：C1+C2=65W+33W、四口合计100W Max",
      "PogoPin输出": "21.5V⎓5.58A 120W MAX（模块供电能力，非万象屏实时功耗）",
      "私有协议": "小米：120W Mipps（C1/C2）",
      "尺寸": "底座 95 × 119.1 × 36.5 mm；万象屏 84 × 55.7 × 66.5 mm",
      "重量": "未公开（实测底座约506g、万象屏约616g）",
      "快充协议": "PD 3.0（PPS）、UFCS、QC3+、FCP、SCP、AFC",
      "特色功能": "氮化镓、万象屏磁吸模块（1.77英寸IPS触屏、米家APP连接、OTA升级）、Pogo Pin磁吸供电、AC四口插座2500W、新国标插孔安全门",
      "附赠线材": "1.5m 6A C to C 编织线",
      "配色": "未公开（实拍深灰黑）"
    },
    "purchaseLinks": [
      {
        "platform": "京东",
        "url": "https://item.jd.com/100271388035.html",
        "variant": "TA1208",
        "checkedAt": "2026-11-18"
      }
    ],
    "model": "TA1208",
    "price": "参考价 299 元（套装首发价）",
    "release_date": "2026-06",
    "notes": "铭牌名「延长线插座（带电源适配器）」；AC插座2500W为市电口径，不计入USB快充排序；万象屏AP01为套装内磁吸模块，屏幕显示/米家/OTA等功能需搭配万象屏使用（官网脚注）；搭配万象屏时四口合计100W低于仅底座110W；AVS支持未公开（实测PD3.0）；重量官方未公开，实测值仅供参考"
  },
  {
    "id": "cuktech-6-card-ad902s",
    "category": "充电器",
    "name": "酷态科6号氮化镓电能卡片Air",
    "brand": "酷态科 CUKTECH",
    "model": "AD902S",
    "tags": [
      "氮化镓",
      "90W",
      "2C",
      "卡片充",
      "小米快充",
      "UFCS"
    ],
    "specs": {
      "最大功率": "90W MAX",
      "接口配置": "2C",
      "输入电压": "200-240V~ 50/60Hz 1.8A / 100-130V~ 50/60Hz 1.8A",
      "单口最大输出": "90W Max（C1单口，220V输入，PPS/小米路径；PD固定档65W）",
      "C1输出": "5V⎓3A、9V⎓3A、15V⎓3A、20V⎓3.25A（65W Max PD固定档）；PPS 5-11V⎓5A、5-20V⎓4.5A（90W Max）；110V输入时20V⎓2.25A（45W）+PPS 5-11V/4.1A",
      "C1 PPS": "5-11V⎓5A、5-20V⎓4.5A（90W Max，220V输入）",
      "C1 UFCS": "UFCS 2.0 60W",
      "C2输出": "5V⎓3A、9V⎓2.22A、10V⎓2.25A（22.5W Max，无PPS/UFCS）",
      "多口功率分配": "C1+C2：45W+20W（220V）/ 25W+20W（110V）",
      "私有协议": "小米：90W澎湃秒充（C1）",
      "尺寸": "77.3 × 42 × 14.3 mm",
      "体积": "约 46.4 cm3",
      "重量": "未公开（实测约 81.1 g）",
      "快充协议": "PD 3.0（PPS）、UFCS 2.0、QC3+、FCP、SCP、AFC",
      "特色功能": "氮化镓、卡片超薄机身、折叠插脚、与6号卡片AD652S同尺寸",
      "配色": "皓月白、星空灰"
    },
    "price": "参考价 119 元（首发价）",
    "release_date": "2026-07",
    "notes": "90W需PPS或小米私有路径达成，PD3.0固定档最高65W；C2口仅22.5W且无PPS/UFCS；110V输入下C1仅45W；AVS支持存疑（三体联名版宣传60W AVS，普通版未公开）；重量官方未公开，实测值仅供参考；无附赠线材",
    "reviews": [
      {
        "title": "加20块值不值？开箱实测酷态科新版6号卡片Air充电器",
        "url": "https://www.bilibili.com/video/BV1NDuE6WEDz/",
        "platform": "哔哩哔哩",
        "author": "站长巨帅",
        "publishedAt": "2026-08-06",
        "cover": "http://i2.hdslb.com/bfs/archive/7778303504e9ec650f76e419496a9ff007e4bf8b.jpg"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "京东",
        "url": "https://item.jd.com/100301321393.html",
        "variant": "AD902S",
        "checkedAt": "2026-11-18"
      }
    ]
  },
  {
    "id": "cuktech-cp6-mini-ac452",
    "category": "充电器",
    "name": "酷态科CP6电能充Mini",
    "brand": "酷态科 CUKTECH",
    "model": "AC452",
    "tags": [
      "氮化镓",
      "67W",
      "2C",
      "迷你",
      "小米快充"
    ],
    "specs": {
      "最大功率": "67W MAX",
      "接口配置": "2C",
      "输入电压": "输入1：100-240V~ 50/60Hz 1.7A；输入2：200-240V~ 50/60Hz 1.7A",
      "C口输出": "单口：5V⎓3A、9V⎓3A、11V⎓4.1A、12V⎓3A、15V⎓3A、20V⎓3A（60W Max）；11V⎓6.1A、20V⎓3.25A（67W Max，仅输入2）",
      "多口功率分配": "双口档：5V⎓3A、9V⎓3A、11V⎓3A、12V⎓2.5A、15V⎓2A、20V⎓1.5A + 5V⎓2A（33W+10W Max）",
      "私有协议": "小米：67W MIpps",
      "尺寸": "36 × 36 × 50.5 mm",
      "体积": "约 65.45 cm3",
      "重量": "未公开",
      "快充协议": "PD 3.0、UFCS（档位未公开）、QC3+、AVS（档位未公开）、FCP、SCP、AFC",
      "特色功能": "氮化镓、迷你方块机身、折叠插脚、TÜV莱茵认证（CH 50735952 0001）",
      "附赠线材": "套装版含240W 6A编织线约1m（单体不含线）",
      "配色": "白、黑"
    },
    "price": "参考价 79 元（单体首发价）/ 99 元（套装首发价）",
    "release_date": "2026-08",
    "notes": "67W档位仅在输入2（200-240V）下达成，100-240V宽幅输入下最高60W；双口时C2降至5V⎓2A 10W；PPS档位未公开；套装版含1m编织线，单体不含线；重量未公开",
    "reviews": [
      {
        "title": "79元值不值？体验拆解酷态科CP6 Mini双口",
        "url": "https://www.bilibili.com/video/BV1cctq6LEvv/",
        "platform": "哔哩哔哩",
        "author": "阿甘体验",
        "publishedAt": "2026-09-04",
        "cover": "http://i0.hdslb.com/bfs/archive/b9f7f41f31d7d391716c5baab28f00ca64818454.jpg"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "京东",
        "url": "https://item.jd.com/100397263796.html",
        "variant": "AC452",
        "checkedAt": "2026-11-18"
      }
    ]
  },
  {
    "id": "cuktech-30-ad330d",
    "category": "充电器",
    "name": "酷态科30号笔记本适配器",
    "brand": "酷态科 CUKTECH",
    "tags": [
      "氮化镓",
      "360W",
      "DC单口",
      "笔记本适配器",
      "主动风冷"
    ],
    "specs": {
      "最大功率": "360W MAX",
      "接口配置": "1DC",
      "输入电压": "输入1：200-240V~ 50Hz 3.8A MAX；输入2：100-130V~ 60Hz 3.8A MAX（双分段输入）",
      "单口最大输出": "360W Max（DC口20V⎓18A，输出1档）",
      "DC口输出": "20V⎓18A 360W MAX（输出1）、20V⎓12A 240W MAX（输出2），固定20V不可调",
      "尺寸": "84.5 × 85.5 × 36.6 mm",
      "体积": "约 264.5 cm3",
      "重量": "未公开（官方仅称较300W常规适配器减轻约48%）",
      "快充协议": "不适用（纯DC直流输出，无USB快充协议）",
      "特色功能": "氮化镓、MPS图腾柱无桥PFC架构、整机满载效率约96%、功率密度约1360W/L（约1.36W/cm3）、主动风冷（最高约13300RPM超薄PWM自适应风扇）、隐藏式可拆卸防尘罩、三脚新国标半包胶插脚、20余款笔记本转接头（联想/ROG/惠普/戴尔/宏碁/微星/雷蛇/索尼/红米/机械革命等，部分需客服确认）",
      "附赠线材": "编织DC线约0.5m×1、编织DC线约1.5m×1、收纳袋×1",
      "配色": "未公开（实拍银灰金属质感）"
    },
    "reviews": [
      {
        "title": "带风扇的360W！酷态科30号笔记本适配器首发评测拆解",
        "url": "https://www.bilibili.com/video/BV1kvxF6zEyz/",
        "platform": "哔哩哔哩",
        "author": "阿甘体验",
        "publishedAt": "2026-10-30",
        "cover": "http://i2.hdslb.com/bfs/archive/c8de685dc8de8872e070bbf834145ff862f6eaa5.jpg"
      },
      {
        "title": "不鸣则已，一鸣惊人！开箱实测酷态科30号笔记本充电器",
        "url": "https://www.bilibili.com/video/BV18Hxe6jEq6/",
        "platform": "哔哩哔哩",
        "author": "站长巨帅",
        "publishedAt": "2026-10-30",
        "cover": "http://i0.hdslb.com/bfs/archive/871dd710411a267963383d86f6a89e4445db012b.jpg"
      },
      {
        "title": "360W强劲输出！酷态科30号笔记本电源适配器体验",
        "url": "https://www.bilibili.com/video/BV1Jxxx6rEdh/",
        "platform": "哔哩哔哩",
        "author": "充电行者",
        "publishedAt": "2026-11-01",
        "cover": "http://i1.hdslb.com/bfs/archive/a96eef35bada2ac7303b0e55b96cce1c069bb7c3.jpg"
      }
    ],
    "model": "AD330D",
    "price": "参考价 499 元（首销价）",
    "release_date": "2026-09",
    "notes": "纯DC单口笔记本适配器，与桌面充电站TA3005U（30号超级电能站Ultra）为不同产品；360W为单一DC口20V/18A档位，非多口组合，需20V直流输入的笔记本并搭配对应转接头；两档输出（360W/240W）与两段输入电压的对应关系官方未明示；无USB口故无PD等协议；100-130V段仅标60Hz；9月4日官宣、10月23日上架、10月30日首销，官网暂无产品页；重量与配色未公开"
  },
  {
    "id": "huntkey-s67-mini",
    "category": "充电器",
    "name": "航嘉高能S67 Mini",
    "brand": "航嘉 Huntkey",
    "model": "HKC06711061-0E1",
    "tags": [
      "氮化镓",
      "67W",
      "2C1A",
      "小米快充",
      "折叠插脚"
    ],
    "specs": {
      "最大功率": "67W MAX",
      "接口配置": "2C1A",
      "输入电压": "100-240V~ 50/60Hz 2A",
      "单口最大输出": "67W",
      "C1/C2输出": "5V/3A、9V/3A、15V/3A、20V/3.35A（67W）",
      "C1/C2 PPS": "3.6-11V/5A（55W，充电头网实测）",
      "C1/C2 AVS": "9-20V，3A/3.35A档（充电头网实测）",
      "C1/C2 UFCS": "UFCS 2.0（具体档位待核实）",
      "A口输出": "5V/3A、9V/3A、12V/2.25A、11V/3A（33W）",
      "多口功率分配": "C1+C2：45W+20W；C1+A：45W+20W；C2+A：15W+15W；三口：C1 45W + C2/A合计15W",
      "私有协议": "小米：67W（C1/C2，Mi PPS 3.6-20V/3.35A）",
      "尺寸": "52 × 30.5 × 51.2 mm",
      "重量": "约107g（充电头网实测）",
      "快充协议": "PD 3.2、PPS、AVS、UFCS 2.0、QC3.0、AFC；C2实测支持SCP",
      "特色功能": "氮化镓、QR反激+降压架构、新国标折叠插脚",
      "附赠线材": "套装配1.5m 240W 5A C to C线（单体配置以销售页面为准）",
      "配色": "钛空银、苍穹灰"
    },
    "price": "参考价109元（单体上市定价）",
    "release_date": "2026-09",
    "notes": "9月官方展会介绍及上市报道，10月发售报道；协议档位来自充电头网实测，三口同时输出合计60W。",
    "reviews": [
      {
        "title": "前方……高能？航嘉S67Mini充电器评析",
        "url": "https://www.bilibili.com/video/BV1qJHm6nEzM/",
        "platform": "哔哩哔哩",
        "author": "北昇充电站",
        "publishedAt": "2026-10-08",
        "cover": "http://i0.hdslb.com/bfs/archive/8f79d47318a3fffb2938e08f4bb0073c451b11e4.jpg"
      }
    ]
  },
  {
    "id": "huntkey-s140-pro",
    "category": "充电器",
    "name": "航嘉高能S140 Pro",
    "brand": "航嘉 Huntkey",
    "model": "HKC14028050-0B1",
    "tags": [
      "氮化镓",
      "140W",
      "2C1A",
      "PD3.1",
      "小米快充"
    ],
    "specs": {
      "最大功率": "140W MAX",
      "接口配置": "2C1A",
      "输入电压": "200-240V~或100-120V~，50/60Hz 2A（分段输入）",
      "单口最大输出": "140W（高压输入）/ 100W（低压输入）",
      "C1/C2输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/5A；200-240V输入另支持28V/5A（140W）",
      "C1/C2 PPS": "5-11V/5A、5-20V/5A（100W，充电头网实测）",
      "C1/C2 AVS": "15-28V，140W（充电头网实测）",
      "A口输出": "5V/3A、9V/3A、12V/2.5A、5-11V/3A（33W）",
      "A口 UFCS": "3.4-11V/3A（33W，充电头网实测）",
      "多口功率分配": "200-240V：C1+C2 65W+65W；C+A 100W+30W；三口65W+45W+27W。100-120V：C1+C2 45W+45W；C+A 65W+30W；三口60W+30W+10W",
      "私有协议": "小米：90W（C1/C2）",
      "尺寸": "67 × 65.2 × 33 mm",
      "重量": "约216g（充电头网实测）",
      "快充协议": "PD 3.1、PPS、AVS、UFCS、QC、FCP、SCP、AFC",
      "特色功能": "氮化镓、PFC架构、石墨烯复合导热铜箔、新国标绝缘包胶折叠插脚",
      "附赠线材": "套装配1.5m 240W 5A C to C编织线（480Mbps）",
      "配色": "钛空银"
    },
    "price": "参考价 129",
    "release_date": "2025-12",
    "notes": "低压输入下单口最高100W；高压三口合计137W。上市年月及可靠参考价待核实，留空。协议实测数据来自充电头网；套装线材以实际购买配置为准。",
    "reviews": [
      {
        "title": "Huntkey航嘉高能S140 Pro氮化镓评测：适配小米90W澎湃协议，140W三口独立输出",
        "url": "https://www.bilibili.com/video/BV14ovWBNEMD/",
        "cover": "https://i0.hdslb.com/bfs/archive/4e1b4be8b06e1c27fb118476abdfe58cc1edc853.jpg",
        "platform": "哔哩哔哩",
        "author": "充电头网评测室",
        "publishedAt": "2025-12-31",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "140W PD3.1 硬核输出！航嘉高能S140 Pro充电全程",
        "url": "https://www.bilibili.com/video/BV1cEfoBCEmm/",
        "cover": "https://i1.hdslb.com/bfs/archive/adabf326f3ee1b6a7b67a29ec994e766c36a4328.jpg",
        "platform": "哔哩哔哩",
        "author": "充电头网评测室",
        "publishedAt": "2026-02-18",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "同时兼顾小米私有协议！航嘉S140Pro氮化镓充电器评测",
        "url": "https://www.bilibili.com/video/BV1NoPWzTEEx/",
        "cover": "https://i0.hdslb.com/bfs/archive/a86d792f72ea5115093d20b502bc7551beec3016.jpg",
        "platform": "哔哩哔哩",
        "author": "北昇充电站",
        "publishedAt": "2026-03-06",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "apple-40w-dynamic-a3365",
    "category": "充电器",
    "name": "苹果40W动态电源适配器",
    "brand": "苹果 Apple",
    "tags": [
      "40W",
      "动态60W",
      "1C",
      "AVS",
      "折叠插脚"
    ],
    "specs": {
      "最大功率": "60W MAX",
      "接口配置": "1C",
      "输入电压": "100-240V~ 50/60Hz 1.5A",
      "单口最大输出": "60W（动态输出）",
      "C口输出": "5V/3A、9V/3A、15V/2.67A、20V/2A（固定档位最高40W）",
      "C口 AVS": "9-15V/2.67A、15-20V/2A；DPS动态状态最高3A / 60W（铭牌）",
      "尺寸": "约45.72 × 45.73 × 28.11 mm（实测）",
      "重量": "约80g（实测）",
      "快充协议": "USB PD、AVS、DPS动态功率调节、DCP",
      "特色功能": "折叠插脚、动态功率调节",
      "附赠线材": "不含充电线，需单独购买",
      "配色": "白色"
    },
    "reviews": [
      {
        "title": "苹果40W动态电源适配器评测：体积接近20W，可持续29分钟60W输出！",
        "url": "https://www.bilibili.com/video/BV1Zrpiz6EGh/",
        "cover": "https://i2.hdslb.com/bfs/archive/10f2d9740463dd21ae018461638e18a98084c967.jpg",
        "platform": "哔哩哔哩",
        "author": "充电头网评测室",
        "publishedAt": "2025-09-18",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "苹果40W动态电源适配器兼容性测试：完美兼容苹果全家桶，支持MacBook 60W快充，专为iPhone 17系列打造",
        "url": "https://www.bilibili.com/video/BV1cbp1z6Erv/",
        "cover": "https://i0.hdslb.com/bfs/archive/d3fb2e191c9200c195f9475cc23b02af721cefce.jpg",
        "platform": "哔哩哔哩",
        "author": "充电头网评测室",
        "publishedAt": "2025-09-16",
        "checkedAt": "2026-11-07"
      }
    ],
    "model": "A3365",
    "price": "参考价 219",
    "release_date": "2025-09",
    "notes": "录入国行A3365版本。动态60W需设备协商，实际功率会随负载与温度变化；固定PDO不等于动态峰值。规格来自苹果官网及充电头网铭牌/协议实测。参考价缺少90天统计，留空。"
  },
  {
    "id": "hagibis-pd380",
    "category": "充电器",
    "name": "海备思380W桌面充电站",
    "brand": "海备思 HAGiBiS",
    "tags": [
      "氮化镓",
      "380W",
      "6C2A",
      "PD3.1",
      "主动散热"
    ],
    "specs": {
      "最大功率": "380W MAX",
      "接口配置": "6C2A",
      "单口最大输出": "140W（C1/C2）",
      "C1/C2输出": "单口最高140W；完整电压电流档位待核实",
      "多口功率分配": "官方支持双140W快充及四台电脑同时充电；完整组合分配表待核实",
      "快充协议": "PD 3.1",
      "特色功能": "氮化镓、内置散热风扇、底部及侧面散热孔、三孔接地电源接口",
      "配色": "黑色、白色"
    },
    "reviews": [
      {
        "title": "380w一小时不降档，海备思380w桌面充电站",
        "url": "https://www.bilibili.com/video/BV1yDYH6WE9Y/",
        "platform": "哔哩哔哩",
        "author": "北昇充电站",
        "publishedAt": "2026-09-09",
        "cover": "http://i1.hdslb.com/bfs/archive/4a8da2d8b3aadd9e45edc764b89da496e803e31b.jpg"
      }
    ],
    "model": "PD380",
    "release_date": "2024-09",
    "notes": "型号PD380，380W是整机总功率，单口最高140W。官方未提供可核实的完整铭牌、PPS档位、尺寸重量及功率分配表，暂不填入；参考价留空。官网部分渲染图顶部印字与380W名称不一致，图片仅作外观示意。"
  },
  {
    "id": "meizu-pandaer-80w-ptc16",
    "category": "充电器",
    "name": "魅族PANDAER 80W GaN超薄三口潮充",
    "brand": "魅族 PANDAER",
    "tags": [
      "氮化镓",
      "80W",
      "3C",
      "超薄",
      "AVS"
    ],
    "specs": {
      "最大功率": "80W MAX",
      "接口配置": "3C",
      "单口最大输出": "80W",
      "尺寸": "厚约13.9 mm",
      "重量": "约99g",
      "快充协议": "PD、PPS、AVS（完整电压电流档位待核）",
      "特色功能": "超薄卡片机身、双料注塑、半透面板",
      "配色": "白金独角兽"
    },
    "reviews": [
      {
        "title": "有惊喜，也有“惊喜”！魅族80W三口超薄充电器首发体验拆解",
        "url": "https://www.bilibili.com/video/BV15Lug6LE8n/",
        "platform": "哔哩哔哩",
        "author": "阿甘体验",
        "cover": "https://i1.hdslb.com/bfs/archive/5b0cbd6375062911bd51f07f31571bd051cc5c1b.jpg",
        "publishedAt": "2026-08-08"
      }
    ],
    "model": "PTC16",
    "price": "上新价 169 元",
    "release_date": "2026-08",
    "notes": "用户确认的80W超薄三口款PTC16，3个接口均为USB-C。此前误录为PTC05单口款，本次整体纠正；不沿用旧款的UFCS、输入电压、PD65W限制和PPS档位。型号由产品实拍资料交叉确认；3C、功率、厚度、重量及上新价据2026年8月PANDAER发布会资料。输入电压、各口完整PDO/PPS/AVS档位及多口分配表尚未取得可核实铭牌，暂留空。"
  },
  {
    "id": "baseus-fh22-e01243",
    "category": "充电器",
    "name": "倍思100W小冰充（单口版）",
    "brand": "倍思 Baseus",
    "model": "E01243",
    "tags": [
      "氮化镓",
      "100W",
      "1C",
      "PD3.2",
      "UFCS2.0"
    ],
    "specs": {
      "最大功率": "100W MAX",
      "接口配置": "1C",
      "输入电压": "200-240V~ 50/60Hz 1.5A MAX（非宽幅输入）",
      "单口最大输出": "100W（额定）",
      "C口输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/5A（100W）",
      "C口PPS": "5-21V/5A（协议广播最高105W；整机额定100W）",
      "C口 AVS": "9-20V，3A/5A档（最高100W；分段边界待核实）",
      "C口 UFCS": "3.4-5.5V/3A、5.5-11V/4A（44W，实测）",
      "尺寸": "约48.22 × 36.25 × 36.32 mm（实测）",
      "重量": "约107.7g（实测）",
      "快充协议": "PD3.2、PPS、AVS、UFCS2.0、QC3.0、QC5、AFC、DCP、Apple 2.4A（实测）",
      "特色功能": "折叠插脚、3D堆叠布局、导热灌封",
      "配色": "白色、星际黑"
    },
    "price": "",
    "release_date": "2026-04",
    "notes": "EnerFill FH22，单USB-C口E01243；不可与FE22三口版混用参数。105W为PPS报文上限，不作为额定功率。参考价待核实。",
    "reviews": [
      {
        "title": "倍思89元超小体积100W充电器实测：真百瓦，还是超频头？",
        "url": "https://www.bilibili.com/video/BV1mt9fB2EBg/",
        "cover": "https://i2.hdslb.com/bfs/archive/5535a1ac76126a591acb341f1d871a03fe0c1aa8.jpg",
        "platform": "哔哩哔哩",
        "author": "离火测拆",
        "publishedAt": "2026-05-04",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "baseus-fe22-e01239-100w",
    "category": "充电器",
    "name": "倍思100W小冰充（三口版）",
    "brand": "倍思 Baseus",
    "model": "E01239",
    "tags": [
      "氮化镓",
      "100W",
      "2C1A",
      "小米快充",
      "折叠插脚"
    ],
    "specs": {
      "最大功率": "100W MAX",
      "接口配置": "2C1A",
      "输入电压": "100-240V~ 50/60Hz 2A MAX",
      "单口最大输出": "100W（C1/C2）",
      "C1/C2输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/5A（100W）",
      "C1/C2 PPS": "支持，具体档位与最大功率待核实",
      "A口输出": "5V/3A、9V/2A、12V/1.5A、10V/2.25A、11V/3A（33W）",
      "多口功率分配": "C1+C2：65W+35W或45W+45W；C1+A：65W+33W；C2+A：合计15W；三口：C1 65W + C2/A合计15W",
      "私有协议": "小米100W Max闪充",
      "尺寸": "约63 × 54 × 33 mm（厂商图示，标注手工测量误差3-5mm）",
      "重量": "约205g（不含包装）",
      "快充协议": "PD、PPS、UFCS、SCP（协议档位待核实）",
      "特色功能": "氮化镓、折叠插脚、智能功率分配",
      "配色": "皓月白、星际黑、星海蓝"
    },
    "price": "",
    "release_date": "2026-02",
    "notes": "EnerFill FE22的100W版。官方商城混列70W/100W，70W图亦出现E01239，因此以100W铭牌及端口规格识别；本条使用100W专用厂商参数图。参考价缺少90天统计，留空。",
    "reviews": [
      {
        "title": "63性价比还不错！倍思100W三口小米澎湃闪充氮化镓充电器体验，协议和功率分配都合理！",
        "url": "https://www.bilibili.com/video/BV1JiLF6kESM/",
        "cover": "https://i0.hdslb.com/bfs/archive/1afd6e30d489acf3e2acf83c0b4404f78f09676b.jpg",
        "platform": "哔哩哔哩",
        "author": "充电行者",
        "publishedAt": "2026-05-18",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "candysign-cp02-160w",
    "category": "充电器",
    "name": "制糖工厂AI小电拼160W",
    "brand": "制糖工厂 CANDYSIGN",
    "tags": [
      "160W",
      "4C1A",
      "PD3.1",
      "PPS",
      "UFCS",
      "智能分配"
    ],
    "specs": {
      "最大功率": "160W MAX",
      "接口配置": "4C1A",
      "单口最大输出": "140W",
      "尺寸": "106 × 41 × 39 mm（ChargeDB样品）",
      "重量": "约279g（ChargeDB样品）",
      "C1/C2/C3输出": "C1/C2/C3/C4均支持PD固定电压5V、9V、12V、15V、20V、28V，单C口最高140W；各档电流以铭牌及固件为准",
      "C1/C2 PPS": "C1/C2/C3/C4：已记录上限11V/5A、16V/5A、20V/5A（最高100W）",
      "C1/C2 UFCS": "C1/C2/C3/C4：最高100W（ChargeDB记录）",
      "多口功率分配": "总计160W，支持动态功率分配及分配策略自定义；各口不能同时满额输出",
      "快充协议": "PD3.1、PPS、SPR AVS、UFCS（取决于固件和协议设置）",
      "特色功能": "折叠插脚、Wi-Fi与蓝牙连接、App功率曲线、协议及分配策略自定义、固件升级、第三方数据接口"
    },
    "model": "CP-02",
    "release_date": "2025-01",
    "notes": "基础参数及协议上限来自ChargeDB样品记录；PPS仅列已记录的上限点，不推断完整区间。仅录入279g充电模块，不含AC延长插座；CP-02为机身标记，Ultra套装铭牌另标CP-02 Ultra，不将整套547g及AC插座计入。可靠参考价未核实，留空。"
  },
  {
    "id": "anker-747-a2340",
    "category": "充电器",
    "name": "安克747 GaNPrime 150W充电器",
    "brand": "安克 Anker",
    "model": "A2340",
    "tags": [
      "氮化镓",
      "150W",
      "3C1A",
      "PPS",
      "动态分配"
    ],
    "specs": {
      "最大功率": "150W MAX",
      "接口配置": "3C1A",
      "单口最大输出": "100W",
      "尺寸": "61 × 68 × 31 mm（ChargeDB样品）",
      "重量": "约230g（ChargeDB样品）",
      "C1/C2/C3输出": "单口最高100W；PD固定电压5V、9V、15V、20V（ChargeDB记录）",
      "C1/C2 PPS": "C1/C2/C3：已记录上限11V/5A（55W）",
      "多口功率分配": "整机总计150W，支持动态功率分配，非每口同时100W",
      "快充协议": "USB PD、PPS",
      "特色功能": "GaNPrime氮化镓、全时动态功率分配；ChargeDB样品记录插拔不断联"
    },
    "price": "",
    "release_date": "2022-07",
    "notes": "基础参数及协议上限来自ChargeDB样品记录；PPS仅列已记录的上限点，不推断完整区间。不支持UFCS；不得与140W的737或其他Prime充电器混用参数。可靠参考价未核实，留空。",
    "reviews": [
      {
        "title": "Anker安克3C1A氮化镓充电器拆解：总输出最高为150W，支持全时功率分配",
        "url": "https://www.bilibili.com/video/BV1BN411U78b/",
        "cover": "https://i1.hdslb.com/bfs/archive/13da69f21680534ad170e1dca62c56f68ea360a7.jpg",
        "platform": "哔哩哔哩",
        "author": "充电头网",
        "publishedAt": "2023-07-01",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "xiaomi-67w-mdy16ej",
    "category": "充电器",
    "name": "小米67W GaN小布丁充电器",
    "brand": "小米 Xiaomi",
    "model": "MDY-16-EJ",
    "tags": [
      "氮化镓",
      "67W",
      "1C",
      "小米快充",
      "PPS",
      "UFCS"
    ],
    "specs": {
      "最大功率": "67W MAX",
      "接口配置": "1C",
      "单口最大输出": "67W",
      "尺寸": "32 × 32 × 50 mm（ChargeDB样品）",
      "重量": "约88g（ChargeDB样品）",
      "输入电压": "100-240V~ 50/60Hz 1.7A",
      "C口输出": "5V/3A、9V/3A、15V/3A、20V/3.25A（PD最高65W）",
      "C口PPS": "ChargeDB记录上限11V/5A、20V/3.25A（通用最高65W）；小米私有MiPPS需匹配设备及线材",
      "C口 UFCS": "5-11V/3A、11-21V/1.55A（最高33W，实测）",
      "私有协议": "小米67W，11V/6.1A；需匹配小米6A线材",
      "快充协议": "PD3.0、PPS、UFCS、QC、FCP、AFC、SCP（样品实测）"
    },
    "price": "",
    "release_date": "2023-09",
    "notes": "录入MDY-16-EJ单C口版本，不与早期小布丁型号混用。固定PD及UFCS档位参考wolflsi原始协议测试；尺寸重量参考ChargeDB样品。可靠参考价未核实，留空。",
    "reviews": [
      {
        "title": "【评测拆解】小米67W小布丁二代，升级UFCS，169元值不值得买？",
        "url": "https://www.bilibili.com/video/BV1GH4y1X7gd/",
        "cover": "https://i0.hdslb.com/bfs/archive/1e5e6b8cb494a2575b2433aaf4053a301a4addc4.jpg",
        "platform": "哔哩哔哩",
        "author": "阿甘体验",
        "publishedAt": "2023-09-07",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "candysign-pa768-68w",
    "category": "充电器",
    "name": "制糖工厂硬糖C³ 68W充电器",
    "brand": "制糖工厂 CANDYSIGN",
    "tags": [
      "68W",
      "3C",
      "PPS",
      "动态分配"
    ],
    "specs": {
      "最大功率": "68W MAX",
      "接口配置": "3C",
      "单口最大输出": "68W",
      "尺寸": "51 × 29 × 51 mm（ChargeDB样品）",
      "重量": "约117g（ChargeDB样品）",
      "C1/C2/C3输出": "各C口单口最高68W；PD固定电压5V、9V、12V、15V、20V（ChargeDB记录）",
      "C1/C2 PPS": "C1/C2/C3：已记录上限11V/5A、20V/3A（最高60W）",
      "多口功率分配": "三口合计最高68W；TimiC时序动态调度，不是三口同时68W",
      "快充协议": "USB PD、PPS（所采样品记录）",
      "特色功能": "三个USB-C口、TimiC动态功率调度；ChargeDB样品记录插拔不断联"
    },
    "reviews": [
      {
        "title": "过度营销还是物有所值？硬糖68W充电器开箱评测",
        "url": "https://www.bilibili.com/video/BV1fe6oBoEj3/",
        "cover": "https://i0.hdslb.com/bfs/archive/501ef60c558c8dc5075cf915be2c2bb0293f6e56.jpg",
        "platform": "哔哩哔哩",
        "author": "站长巨帅",
        "publishedAt": "2026-01-12",
        "checkedAt": "2026-11-07"
      }
    ],
    "model": "PA768",
    "release_date": "2025-06",
    "notes": "基础参数及协议上限来自ChargeDB样品记录；PPS仅列已记录的上限点，不推断完整区间。2025年6月18日品牌发布稿确认上市。仅按所采样品记录协议，不混入后续AVS版或其他固件参数；可靠参考价未核实，留空。"
  },
  {
    "id": "anker-nano-a2692-45w",
    "category": "充电器",
    "name": "安克Nano 45W充电器",
    "brand": "安克 Anker",
    "model": "A2692",
    "tags": [
      "氮化镓",
      "45W",
      "1C",
      "PPS"
    ],
    "specs": {
      "最大功率": "45W MAX",
      "接口配置": "1C",
      "单口最大输出": "45W",
      "尺寸": "32 × 32 × 37 mm（ChargeDB样品）",
      "重量": "约62g（ChargeDB样品）",
      "C口输出": "5V/3A、9V/3A、15V/3A、20V/2.25A（最高45W）",
      "C口PPS": "已记录上限11V/5A、16V/3A、20V/2.25A；整机额定45W，端点乘积不作为额定功率",
      "快充协议": "USB PD、PPS",
      "特色功能": "氮化镓、紧凑机身"
    },
    "price": "",
    "release_date": "",
    "notes": "基础参数及协议上限来自ChargeDB样品记录；PPS仅列已记录的上限点，不推断完整区间。固定档参考Anker官方A2692产品说明。不同地区插脚及重量可能不同，本条尺寸重量采用ChargeDB样品，不能与其他地区规格直接合并。准确上市年月和可靠参考价未核实，留空。",
    "reviews": [
      {
        "title": "卖的贵就一定好？安克新品45W氮化镓充电器测评",
        "url": "https://www.bilibili.com/video/BV1gCEqzWE6f/",
        "cover": "https://i2.hdslb.com/bfs/archive/9ec54d9437cc24382832b9839d42c1116ba48b53.jpg",
        "platform": "哔哩哔哩",
        "author": "站长巨帅",
        "publishedAt": "2025-05-15",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "anker-zolo-a2698-30w",
    "category": "充电器",
    "name": "安克Zolo 30W充电器",
    "brand": "安克 Anker",
    "model": "A2698",
    "tags": [
      "氮化镓",
      "30W",
      "1C",
      "PPS"
    ],
    "specs": {
      "最大功率": "30W MAX",
      "接口配置": "1C",
      "单口最大输出": "30W",
      "尺寸": "32 × 31 × 36 mm（ChargeDB样品）",
      "重量": "约36g（ChargeDB样品）",
      "C口输出": "5V/3A、9V/3A、15V/2A、20V/1.5A（最高30W）",
      "C口PPS": "支持；完整电压电流档位待核实",
      "快充协议": "USB PD3.0、PPS",
      "特色功能": "氮化镓、紧凑机身"
    },
    "price": "",
    "release_date": "2024-05",
    "notes": "固定PD档位来自Anker官方A2698说明书，PPS支持由Anker官方店产品页确认；ChargeDB顶层列PPS但档位为空，不据此写为不支持。尺寸重量为ChargeDB样品，不混入欧规重量。可靠参考价未核实，留空。",
    "reviews": [
      {
        "title": "评测拆解安克30W冰点充氮化镓，59.9元值不值？",
        "url": "https://www.bilibili.com/video/BV1R7421R7Dj/",
        "cover": "https://i0.hdslb.com/bfs/archive/b7ed15269a2ea46efc778c8cebfd903d7e05913a.jpg",
        "platform": "哔哩哔哩",
        "author": "阿甘体验",
        "publishedAt": "2024-06-08",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "huawei-p0013-40w",
    "category": "充电器",
    "name": "华为冰糖全能充40W",
    "brand": "华为 HUAWEI",
    "tags": [
      "氮化镓",
      "40W",
      "融合口",
      "PPS",
      "UFCS",
      "华为快充"
    ],
    "specs": {
      "最大功率": "40W MAX",
      "接口配置": "1A/C",
      "单口最大输出": "40W（高压输入）；22.5W（低压输入）",
      "尺寸": "31 × 31 × 35 mm（不含AC插头）",
      "重量": "约52g",
      "输入电压": "200-240V~或100-130V~，50/60Hz 1.2A（分段输入）",
      "C口输出": "200-240V：5V/3A、9V/3A、10V/4A、15V/2.66A、20V/2A；100-130V：5V/3A、9V/2A、10V/2.25A、15V/1.5A、20V/1A（含私有档）",
      "C口PPS": "支持PD3.0/PPS；ChargeDB记录上限20V/2A（40W），完整区间待核实",
      "C口 UFCS": "最高40W（ChargeDB样品，高压输入）",
      "A口输出": "200-240V：5V/3A、10V/4A、20V/2A；100-130V：5V/3A、10V/2.25A、20V/1A（含私有档）",
      "A口 UFCS": "最高40W（ChargeDB样品，高压输入）",
      "多口功率分配": "融合口仅支持单设备输出，USB-A和USB-C不可同时使用",
      "私有协议": "华为SuperCharge SCP，最高40W",
      "快充协议": "C口：SCP、UFCS、QC2.0、PD3.0/PPS；A口：SCP、UFCS、QC2.0",
      "特色功能": "氮化镓、USB-A/C融合端口、固定插脚",
      "配色": "白色"
    },
    "reviews": [
      {
        "title": "确实很不错！开箱评测华为40W冰糖充电器",
        "url": "https://www.bilibili.com/video/BV1ep2QBHEo3/",
        "cover": "https://i1.hdslb.com/bfs/archive/0f50da8f92ea351d002bb48cb211da291ad1c40a.jpg",
        "platform": "哔哩哔哩",
        "author": "站长巨帅",
        "publishedAt": "2025-12-09",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "「Charlie」华为冰糖40W全能充电器型号P0013｜全国产方案+纹波低又稳｜iPhone17/18系列请谨慎使用｜小体积华为充电器｜目前性价比拉满",
        "url": "https://www.bilibili.com/video/BV1rhad63Ehx/",
        "cover": "https://i2.hdslb.com/bfs/archive/a9a90f139c3c80e4ba718ea3cda6f8135742ddea.jpg",
        "platform": "哔哩哔哩",
        "author": "Charlie执行日日不断",
        "publishedAt": "2026-09-30",
        "checkedAt": "2026-11-07"
      }
    ],
    "model": "P0013",
    "release_date": "2022-11",
    "notes": "输入、输出及接口定义以华为官网为准；铭牌输出包含华为私有档，不等同于固定PDO列表。只有1个融合口，不能当作2口并充。UFCS上限参考ChargeDB样品；参考价留空。"
  },
  {
    "id": "candysign-pa503-40w",
    "category": "充电器",
    "name": "制糖工厂硬糖40W充电器",
    "brand": "制糖工厂 CANDYSIGN",
    "tags": [
      "40W",
      "1C",
      "PPS",
      "SPR AVS"
    ],
    "specs": {
      "最大功率": "40W MAX",
      "接口配置": "1C",
      "单口最大输出": "40W",
      "输入电压": "100-240V~ 50-60Hz 0.9A",
      "C口输出": "5V/3A、9V/3A、12V/3A、15V/2.66A、20V/2A（最高40W）",
      "C口PPS": "已记录上限11V/3A、16V/2.5A（最高40W）",
      "C口 AVS": "支持SPR AVS；具体区间与功率待核实",
      "尺寸": "32 × 32 × 33 mm",
      "重量": "47g",
      "快充协议": "PD 3.2（AVS/PPS）、QC 3/4/4+、UFCS、SCP、FCP、AFC、MTK PE+/PE+ 2.0、DCP、Apple 2.4（UFCS与样品记录不一致）",
      "特色功能": "折叠插脚；防火PC材质",
      "执行标准": "GB 17625.1-2022、GB 4943.1-2022"
    },
    "reviews": [
      {
        "title": "喜恶同因，瑕瑜互见！硬糖40W氮化镓充电器评测",
        "url": "https://www.bilibili.com/video/BV1s3xUz8EfU/",
        "cover": "https://i0.hdslb.com/bfs/archive/5f1c07ce04299b9a3c16f4c195341c6f3d00ed6c.jpg",
        "platform": "哔哩哔哩",
        "author": "站长巨帅",
        "publishedAt": "2025-10-07",
        "checkedAt": "2026-11-07"
      }
    ],
    "model": "PA503",
    "release_date": "2025-09",
    "notes": "用户提供的品牌参数图标注PA503及40W，适用于硬糖A充40W，不能推及45W版。参数表厚度33mm、重量47g，图中选购表厚度为33.5mm；ChargeDB样品厚度32mm、重量约46g。参数图标称支持UFCS，ChargeDB所采样品记录为不支持，版本或配置差异待核实。PPS仅列样品记录的上限点，不推断完整区间，也不与SPR AVS区间混用。可靠参考价未核实，留空。"
  },
  {
    "id": "belkin-wca013yz-45w",
    "category": "充电器",
    "name": "贝尔金BoostCharge 45W充电器",
    "brand": "贝尔金 Belkin",
    "model": "WCA013yz",
    "tags": [
      "45W",
      "1C",
      "PPS"
    ],
    "specs": {
      "最大功率": "45W MAX",
      "接口配置": "1C",
      "单口最大输出": "45W",
      "尺寸": "34 × 34 × 39 mm（ChargeDB样品）",
      "重量": "约56g（ChargeDB样品）",
      "输入电压": "100-240V~ 50/60Hz 1.2A",
      "C口输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/2.25A（最高45W）",
      "C口PPS": "5-16V/2.8A；具体国行样品档位待核实",
      "快充协议": "USB PD3.1、PPS"
    },
    "price": "",
    "release_date": "2025-09",
    "notes": "ChargeDB型号WCA03yz疑为漏字，按实际产品系列及国行型号录为WCA013yz，避免建立错误型号。固定档与PPS采用贝尔金WCA013官方FAQ；ChargeDB上限16V/3A与官方2.8A有差异，保留国行批次待核实说明。尺寸重量为ChargeDB样品；插脚形态随地区变化，不合并其他地区规格。可靠参考价未核实，留空。",
    "reviews": [
      {
        "title": "凭什么卖这么贵？贝尔金45W苹果充电头测评",
        "url": "https://www.bilibili.com/video/BV1YZVqzLEAv/",
        "cover": "https://i1.hdslb.com/bfs/archive/8e4b64988062bb42404aed2efa2000e61934fcb2.jpg",
        "platform": "哔哩哔哩",
        "author": "站长巨帅",
        "publishedAt": "2025-05-05",
        "checkedAt": "2026-11-07"
      },
      {
        "title": "贝尔金45W USB-C快充详细实测：温升效率兼容性一次讲清",
        "url": "https://www.bilibili.com/video/BV1QJ3izvEGz/",
        "cover": "https://i2.hdslb.com/bfs/archive/3906e9d20f214e0b0b6440bb80d6a79b49bb77df.jpg",
        "platform": "哔哩哔哩",
        "author": "离火测拆",
        "publishedAt": "2025-07-06",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "cuktech-ac45b-45w",
    "category": "充电器",
    "name": "酷态科Lighter 45W超薄充电器",
    "brand": "酷态科 CUKTECH",
    "model": "AC45B",
    "tags": [
      "氮化镓",
      "45W",
      "1C",
      "超薄",
      "PPS",
      "折叠插脚"
    ],
    "specs": {
      "最大功率": "45W MAX",
      "接口配置": "1C",
      "单口最大输出": "45W（高压输入）/ 20W（低压输入）",
      "尺寸": "约61.61 × 38.07 × 10.68 mm（充电头网实测）",
      "重量": "约39g（ChargeDB样品）",
      "输入电压": "220-240V~或100-130V~，50/60Hz 0.8A（分段输入）",
      "C口输出": "高压：5V/3A、9V/3A、12V/2.5A、15V/2A、20V/2.25A；低压：5V/2.4A、9V/2A、12V/1.67A、15V/1.33A、20V/1A",
      "C口PPS": "5-11V/2.5A（27.5W，充电头网样品实测）",
      "快充协议": "PD3.0、PPS、QC2.0/3.0、AFC、FCP、Apple 2.4A",
      "特色功能": "氮化镓、平面变压器、折叠国标插脚、超薄机身"
    },
    "price": "",
    "release_date": "2022-09",
    "notes": "采用充电头网同型号铭牌与协议测试：支持20V固定档，PPS实测2.5A；ChargeDB漏列20V且写2.75A，不直接照录。仅支持两段输入，不等于连续100-240V宽幅输入；可靠参考价留空。"
  },
  {
    "id": "anker-prime-a2345-250w",
    "category": "充电器",
    "name": "安克Prime 250W桌面充电器",
    "brand": "安克 Anker",
    "model": "A2345",
    "tags": [
      "氮化镓",
      "250W",
      "4C2A",
      "PD3.1",
      "PPS",
      "UFCS",
      "屏显"
    ],
    "specs": {
      "最大功率": "250W MAX",
      "接口配置": "4C2A",
      "单口最大输出": "140W",
      "尺寸": "106.2 × 40.2 × 92.5 mm",
      "重量": "约640g",
      "输入电压": "100-240V~ 50/60Hz 3.5A",
      "C1输出": "最高140W；PD固定电压5V、9V、15V、20V、28V（ChargeDB记录）",
      "C1 PPS": "已记录上限11V/5A、20V/5A（100W）",
      "C1 UFCS": "最高33W（ChargeDB样品及UFCS协会认证记录）",
      "C2输出": "C2/C3/C4各最高100W；PD固定电压5V、9V、15V、20V（ChargeDB记录）",
      "C2 PPS": "C2/C3/C4：已记录上限11V/5A、20V/5A（100W）",
      "C2 UFCS": "C2/C3/C4：最高33W（ChargeDB样品）",
      "A口输出": "A1/A2各最高22.5W；完整固定电压电流以铭牌为准",
      "多口功率分配": "双口最高240W；三至六口最高250W，支持分配策略自定义（实际分配随模式及固件变化）",
      "快充协议": "PD3.1、PPS、UFCS",
      "特色功能": "GaNPrime氮化镓、2.26英寸LCD屏、旋钮操控、Wi-Fi连接App、蓝牙辅助配网、自定义功率分配及固件升级"
    },
    "release_date": "2024-12",
    "notes": "PPS/UFCS上限来自ChargeDB样品记录，PPS不推断完整区间。输入、尺寸、重量及多口上限采用Anker官方参数；ChargeDB样品约642g不替代官方640g。UFCS 33W不等于其他协议的输出上限；准确上市年月和可靠参考价未核实，留空。",
    "reviews": [
      {
        "title": "老款的遗憾，这次全补上了？安克Prime桌面充Pro+深度测试：兼容性、调度、烤机全看透！",
        "url": "https://www.bilibili.com/video/BV1bbPfzGE79/",
        "cover": "https://i2.hdslb.com/bfs/archive/1d999c796197c03a9dcfd0811d0ac48dfed907aa.jpg",
        "platform": "哔哩哔哩",
        "author": "离火测拆",
        "publishedAt": "2026-03-10",
        "checkedAt": "2026-11-07"
      }
    ]
  },
  {
    "id": "candysign-k30-30w",
    "category": "充电器",
    "name": "制糖工厂硬糖30W快充头",
    "brand": "制糖工厂 CANDYSIGN",
    "model": "K30",
    "tags": [
      "氮化镓",
      "30W",
      "1C",
      "联名款"
    ],
    "specs": {
      "最大功率": "30W MAX",
      "接口配置": "1C",
      "输入电压": "100-240V~ 50/60Hz 0.8A",
      "单口最大输出": "30W",
      "C口输出": "5V/3A、9V/3A、12V/2.5A、15V/2A、20V/1.5A",
      "C口PPS": "3.1–11V/3A，最高 30W",
      "尺寸": "30 × 30 × 30 mm",
      "快充协议": "PD 2.0、PD 3.0、PPS、QC 3.0",
      "特色功能": "糖纸 × TEGIC 联名，固定插脚"
    },
    "release_date": "2021-10",
    "sources": [
      {
        "name": "硬糖 K30 实物与协议测试",
        "url": "https://zhongce.sina.com.cn/interface/report/view/10129/",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/chargers/K30.webp",
    "valueInputs": {
      "singlePortPowerW": 30,
      "powerConditions": "USB-C 单口",
      "sourceUrl": "https://zhongce.sina.com.cn/interface/report/view/10129/"
    }
  },
  {
    "id": "candysign-pa502-35w",
    "category": "充电器",
    "name": "制糖工厂硬糖35W氮化镓充电器",
    "brand": "制糖工厂 CANDYSIGN",
    "tags": [
      "氮化镓",
      "35W",
      "1C",
      "折叠插脚"
    ],
    "specs": {
      "最大功率": "35W MAX",
      "接口配置": "1C",
      "输入电压": "100-240V~ 50/60Hz 0.8A",
      "单口最大输出": "35W",
      "C口输出": "5V/3A、9V/3A、12V/2.5A、15V/2.33A、20V/1.75A",
      "C口PPS": "3.3–11V/3A、3.3–16V/2A，最高 33W",
      "尺寸": "约 32.99 × 31.73 × 31.58 mm",
      "重量": "约 43g",
      "快充协议": "PD 3.0、PPS、QC 3.0、QC 4+、FCP、SCP、AFC、Apple 2.4A",
      "特色功能": "折叠插脚，红色充电呼吸灯"
    },
    "sources": [
      {
        "name": "充电头网 PA502 拆解与测试",
        "url": "https://www.chongdiantou.com/archives/180720.html",
        "checkedAt": "2026-12-20"
      }
    ],
    "model": "PA502",
    "release_date": "2022-09",
    "image": "db/images/chargers/PA502.webp",
    "valueInputs": {
      "singlePortPowerW": 35,
      "powerConditions": "USB-C 单口，20V/1.75A",
      "sourceUrl": "https://www.chongdiantou.com/archives/180720.html"
    }
  },
  {
    "id": "candysign-hardcandy-67w-2c1a",
    "category": "充电器",
    "name": "制糖工厂硬糖67W三口氮化镓充电器",
    "brand": "制糖工厂 CANDYSIGN",
    "tags": [
      "氮化镓",
      "67W",
      "2C1A",
      "智能分配"
    ],
    "specs": {
      "最大功率": "67W MAX",
      "接口配置": "2C1A",
      "多口功率分配": "智能分配；品牌称两C口同时使用不断连，具体组合待核实",
      "特色功能": "折叠插脚、氮化镓、三口同时充电"
    },
    "release_date": "2023-05",
    "notes": "品牌早期宣传为硬糖65W 2C1A，后来宣传为硬糖67W 2C1A；缺少两代实物铭牌对照，暂按同一产品线收录一条。PA765在第三方商品页被标作单C口，与官方2C1A冲突，型号暂留空；不臆造PDO及协议档位。",
    "sources": [
      {
        "name": "品牌 FAQ 硬糖67W",
        "url": "https://faq.thecandysign.com/252",
        "checkedAt": "2026-11-09"
      },
      {
        "name": "品牌官方微博 65/67W 2C1A 产品说明",
        "url": "https://www.sina.cn/news/detail/5200354459516955.html",
        "checkedAt": "2026-11-09"
      },
      {
        "name": "爱范儿旗下糖纸众测65W发布稿",
        "url": "https://www.sohu.com/a/681968007_602994",
        "checkedAt": "2026-11-09"
      }
    ],
    "image": "db/images/chargers/candysign-hardcandy-67w.webp"
  },
  {
    "id": "candysign-cp01-120w",
    "category": "充电器",
    "name": "制糖工厂硬糖小电拼120W",
    "brand": "制糖工厂 CANDYSIGN",
    "model": "CP-01",
    "tags": [
      "氮化镓",
      "120W",
      "4C1A",
      "可拼拆"
    ],
    "specs": {
      "最大功率": "120W",
      "接口配置": "4C1A3AC",
      "AC插座": "桌电坞 2×五孔 + 1×双孔",
      "输入电压": "200-240V~ 50/60Hz 1.5A MAX（充电模块铭牌）",
      "单口最大输出": "C1最高100W",
      "C1输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/5A",
      "C1 PPS": "3.3-20V/5A",
      "C2输出": "C2/C3/C4：5V/3A、9V/3A、12V/3A、15V/3A、20V/3A",
      "C2 PPS": "C2/C3/C4：3.3-20V/3A",
      "A口输出": "5V/3A、9V/2A、12V/1.5A（最高18W）",
      "多口功率分配": "品牌列出100W+18W、65W+35W+18W等组合；五口总预算120W",
      "快充协议": "USB PD3.0、PPS、QC3.0、QC4+、AFC、FCP、SCP、PE",
      "特色功能": "AC+DC可拼拆，充电模块可单独墙插；USB多口插拔不断连（适用设备以实测为准）"
    },
    "release_date": "2023-07",
    "notes": "CP-01为2023初代充电模块，铭牌仅标200-240V输入；勿与后续全球旅行版的低压认证混用。品牌2023发布时首发价398元，仅作历史价格，不作为当前参考价。",
    "sources": [
      {
        "name": "充电头网 CP-01 实物铭牌评测",
        "url": "https://www.chongdiantou.com/archives/251194.html",
        "checkedAt": "2026-11-09"
      },
      {
        "name": "爱范儿初代发布稿",
        "url": "https://www.ifanr.com/1559527",
        "checkedAt": "2026-11-09"
      }
    ],
    "image": "db/images/chargers/CP-01.webp"
  },
  {
    "id": "candysign-cp01s-120w",
    "category": "充电器",
    "name": "制糖工厂硬糖小电拼120W全球旅行版",
    "brand": "制糖工厂 CANDYSIGN",
    "model": "CP-01s",
    "tags": [
      "氮化镓",
      "120W",
      "4C1A",
      "全球旅行版"
    ],
    "specs": {
      "最大功率": "120W",
      "接口配置": "4C1A3AC",
      "AC插座": "桌电坞 2×五孔 + 1×双孔",
      "输入电压": "支持120V低压地区；完整铭牌额定范围待核实",
      "单口最大输出": "C1最高100W",
      "C1输出": "最高100W；PPS 3.3-20V/5A",
      "C2输出": "C2/C3/C4各最高60W；PPS 3.3-20V/3A",
      "A口输出": "最高18W",
      "多口功率分配": "品牌列出100W+18W、65W+35W+18W等组合；五口总预算120W",
      "快充协议": "USB PD、PPS、QC2.0/QC3.0、Apple 2.4A、BC1.2",
      "特色功能": "AC+DC模块化可拼拆、低压旅行认证、升级快充平台芯片及智能温控"
    },
    "release_date": "2024-10",
    "notes": "相较2023年CP-01初代新增120V低压认证，并减重14g；官网FAQ对输入下限存在90V与新闻稿120V表述差异，故仅记录已明确的120V适用性，不猜完整输入范围。2024发布时首发价429元，仅作历史价格。",
    "sources": [
      {
        "name": "爱范儿全球旅行版发布稿",
        "url": "https://www.ifanr.com/1603342",
        "checkedAt": "2026-11-09"
      },
      {
        "name": "品牌 FAQ 全球旅行版",
        "url": "https://faq.thecandysign.com/254",
        "checkedAt": "2026-11-09"
      },
      {
        "name": "小电拼01s实物型号记录",
        "url": "https://www.sohu.com/a/821794690_121124359",
        "checkedAt": "2026-11-09"
      }
    ]
  },
  {
    "id": "candysign-c3-2026-68w",
    "category": "充电器",
    "name": "制糖工厂2026款硬糖C³ 68W充电器",
    "brand": "制糖工厂 CANDYSIGN",
    "tags": [
      "氮化镓",
      "68W",
      "3C",
      "AVS",
      "OTW"
    ],
    "specs": {
      "最大功率": "68W MAX",
      "接口配置": "3C",
      "单口最大输出": "68W",
      "C1/C2/C3输出": "任一口单用 68W",
      "多口功率分配": "双口 45W+20W 或 30W+30W，三口 30W+18W+18W 或 20W+20W+20W",
      "快充协议": "PD 3.2、PPS，C2 支持 AVS、UFCS",
      "特色功能": "三路独立输出，TimiC 2.0 动态分配，C2 支持 OTW 配置，折叠插脚"
    },
    "release_date": "2025-12",
    "sources": [
      {
        "name": "2026 款 C³ 发布资料",
        "url": "https://www.ifanr.com/1649710",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "C³ 与 C³ Pro 协议对照",
        "url": "https://www.ifanr.com/1660206",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "卖199还要再花99？制糖工厂硬糖C³68W充电器到底在卖什么！实测见真章！",
        "url": "https://www.bilibili.com/video/BV1CKoQBbEo4/",
        "platform": "哔哩哔哩",
        "author": "离火测拆",
        "publishedAt": "2026-04-25",
        "cover": "https://i2.hdslb.com/bfs/archive/4e2b3baf00a6c1627ab69b02ded64ede70a7586d.jpg",
        "scope": "三口输出与兼容性测试",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "68W卖199还要再买99配件？硬糖C³68W充电器拆开后，争议更大了！",
        "url": "https://www.bilibili.com/video/BV1cnRuBAELD/",
        "platform": "哔哩哔哩",
        "author": "离火测拆",
        "publishedAt": "2026-05-01",
        "cover": "https://i1.hdslb.com/bfs/archive/e0feccde90173de621d1b8f933d3fc7e525f4056.jpg",
        "scope": "支持 OTW 的 C³ 拆解",
        "checkedAt": "2026-12-20"
      }
    ],
    "price": "199 元",
    "referencePrice": {
      "amount": 199,
      "currency": "CNY",
      "kind": "首发价",
      "observedAt": "2025-12-23",
      "sourceUrl": "https://www.ifanr.com/1649710"
    },
    "image": "db/images/chargers/candysign-c3-2026-68w.webp",
    "valueInputs": {
      "singlePortPowerW": 68,
      "powerConditions": "任一 USB-C 单口",
      "sourceUrl": "https://www.ifanr.com/1649710"
    }
  },
  {
    "id": "candysign-c3-pro-2026-68w",
    "category": "充电器",
    "name": "制糖工厂2026款硬糖C³ Pro 68W充电器",
    "brand": "制糖工厂 CANDYSIGN",
    "tags": [
      "氮化镓",
      "68W",
      "3C",
      "小米67W",
      "OTW"
    ],
    "specs": {
      "最大功率": "68W MAX",
      "接口配置": "3C",
      "单口最大输出": "68W",
      "C口PPS": "67W、55W",
      "私有协议": "C2 支持小米澎湃秒充 67W",
      "快充协议": "PD、PPS，C2 可通过 OTW 切换至 AVS",
      "特色功能": "三路独立输出，TimiC 2.0 动态分配，折叠插脚"
    },
    "release_date": "2026-03",
    "sources": [
      {
        "name": "2026 款 C³ Pro 发布资料",
        "url": "https://www.ifanr.com/1660206",
        "checkedAt": "2026-12-20"
      }
    ],
    "price": "229 元",
    "referencePrice": {
      "amount": 229,
      "currency": "CNY",
      "kind": "首发价",
      "observedAt": "2026-03-30",
      "sourceUrl": "https://www.ifanr.com/1660206"
    },
    "image": "db/images/chargers/candysign-c3-pro-2026-68w.webp"
  },
  {
    "id": "candysign-hardcandy-a-45w",
    "category": "充电器",
    "name": "制糖工厂硬糖A充45W",
    "brand": "制糖工厂 CANDYSIGN",
    "tags": [
      "氮化镓",
      "45W",
      "1C",
      "AVS",
      "OTW"
    ],
    "specs": {
      "最大功率": "45W MAX",
      "接口配置": "1C",
      "单口最大输出": "45W",
      "快充协议": "USB PD、PPS、AVS（完整档位待核）",
      "特色功能": "糖果大小、全球宽压、支持OTW后续配置升级"
    },
    "sources": [
      {
        "name": "制糖工厂官方微博45W发布",
        "url": "https://weibo.com/2/detail/5343789325488678",
        "checkedAt": "2026-11-09"
      }
    ],
    "release_date": "2026-09",
    "notes": "品牌2026年9月官宣为新45W单品，不与库内PA503 40W混同；型号、尺寸重量及完整协议档位未见可靠铭牌，留空。",
    "image": "db/images/chargers/candysign-hardcandy-a-45w.webp"
  },
  {
    "id": "candysign-max60-60w",
    "category": "充电器",
    "name": "制糖工厂硬糖小魔头Max60动态充电器",
    "brand": "制糖工厂 CANDYSIGN",
    "tags": [
      "氮化镓",
      "60W动态",
      "1C",
      "AVS",
      "OTW"
    ],
    "specs": {
      "最大功率": "60W MAX",
      "接口配置": "1C",
      "单口最大输出": "60W动态；充手机可持续45W",
      "快充协议": "USB PD3.2（AVS、PPS）；完整电压电流档位待核实",
      "尺寸": "32 × 32 × 33 mm",
      "体积": "约33.8 cm³",
      "重量": "约60g",
      "特色功能": "可折叠包胶插脚、OTW云配置、一体灌胶及温控",
      "配色": "醇红、沁蓝、闪银、复古白"
    },
    "release_date": "2026-09",
    "notes": "60W属于官方描述的动态输出功率，不应写成无限时持续输出；品牌称电脑充电时可保持约20分钟60W，手机充电可持续45W。机身型号尚未核实。",
    "sources": [
      {
        "name": "爱范儿硬糖小魔头Max60发布稿",
        "url": "https://www.ifanr.com/1679798",
        "checkedAt": "2026-11-09"
      }
    ],
    "image": "db/images/chargers/candysign-max60.webp"
  },
  {
    "id": "candysign-cp02s-mirror-160w",
    "category": "充电器",
    "name": "制糖工厂AI小电拼 Mirror",
    "brand": "制糖工厂 CANDYSIGN",
    "model": "CP-02s",
    "tags": [
      "氮化镓",
      "160W",
      "4C1A",
      "PD3.2",
      "AVS",
      "琥珀屏"
    ],
    "specs": {
      "最大功率": "160W",
      "接口配置": "4C1A2AC",
      "AC插座": "桌电坞 2×五孔",
      "输入电压": "100-240V~（CQC认证信息）",
      "单口最大输出": "四个USB-C口各最高140W（非同时）",
      "C1/C2/C3输出": "C1/C2/C3/C4：5V/3A、5V/5A、9V/3A、12V/3A、15V/3A、20V/5A、28V/5A",
      "C1/C2 PPS": "C1/C2/C3/C4：5-21V/5A",
      "A口输出": "5-20V/3A，最高60W",
      "多口功率分配": "160W总预算，FluxAI自由流动态分配；双笔电模式可达80W+80W",
      "快充协议": "USB PD3.2（AVS、PPS、EPR）、小米120W澎湃秒充、UFCS2.0等",
      "特色功能": "可拼拆、0.5英寸ingBar OLED琥珀屏、CanOS 2.0、全模OTA及OTW跨设备升级"
    },
    "release_date": "2026-06",
    "notes": "CP-02s为Mirror实物充电模块铭牌型号，与现有CP-02旧代分开；官网主页图片文字另写CP-03，整机型号口径待核。品牌说明Core是Mirror前半充电器模块，Mirror可与桌电坞拼接；Pro可通过软件许可升级Ultra。Mirror套装的AC插座不计入USB 160W总输出。Core于2026-09作为单模块销售。",
    "sources": [
      {
        "name": "小电拼Mirror官网完整规格",
        "url": "https://thecandysign.com/cocan/zh/specs/",
        "checkedAt": "2026-11-09"
      },
      {
        "name": "CQC型号与充电头网核查",
        "url": "https://www.chongdiantou.com/archives/1784357279797.html",
        "checkedAt": "2026-11-09"
      },
      {
        "name": "制糖工厂官方微博Core/Mirror关系",
        "url": "https://weibo.com/2/detail/5346721887423088",
        "checkedAt": "2026-11-09"
      }
    ]
  },
  {
    "id": "cuktech-65w-ad653c",
    "category": "充电器",
    "name": "酷态科氮化镓充电器65W",
    "brand": "酷态科 CUKTECH",
    "model": "AD653C",
    "tags": [
      "氮化镓",
      "65W",
      "2C1A",
      "小米快充",
      "折叠插脚"
    ],
    "specs": {
      "最大功率": "65W MAX",
      "接口配置": "2C1A",
      "输入电压": "输入1：200-240V~50/60Hz 1.8A；输入2：110-130V~50/60Hz 1.8A",
      "C1输出": "5V/3A、9V/3A、11V/5A、12V/3A、15V/3A、20V/3.25A（65W Max）",
      "C2输出": "5V/3A、9V/3A、11V/3A、12V/2.5A（33W Max）",
      "A口输出": "5V/3A、9V/2A、10V/2.25A、12V/1.5A（22.5W Max）",
      "多口功率分配": "C1+C2：5V/2A、9V/3A、12V/3A、15V/2.6A、20V/2.25A + 5V/3A、9V/2.22A；C1+A：5V/2A、9V/3A、12V/3A、15V/2.6A、20V/2.25A + 5V/3A、9V/2A；C2+A：5V/4A；三口：5V/2A、9V/3A、12V/3A、15V/2.6A、20V/2.25A + 5V/3A",
      "私有协议": "小米：65W 澎湃秒充（C1）",
      "尺寸": "53 × 28 × 53.9 mm（不含折叠插脚）",
      "快充协议": "PD、QC、AFC、FCP、SCP、PPS、小米澎湃秒充",
      "特色功能": "氮化镓、折叠插脚、2C1A三口同充、每小时36000次温度监测",
      "配色": "灰色"
    },
    "valueInputs": {
      "singlePortPowerW": 65,
      "powerConditions": "C1单口，200-240V输入",
      "sourceUrl": "https://cuktech.com.cn/products/ad653c.html"
    },
    "release_date": "2023-11",
    "notes": "与6号超级电能充mini（AD653）、6号屏显充Ultra（AD653U）为不同型号；官网规格表未列重量。",
    "sources": [
      {
        "name": "酷态科官网 氮化镓充电器65W 产品详情",
        "url": "https://cuktech.com.cn/products/ad653c.html",
        "checkedAt": "2026-11-18"
      },
      {
        "name": "酷态科官网 充电器产品列表",
        "url": "https://cuktech.com.cn/products-lists/charger.html",
        "checkedAt": "2026-11-18"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "京东",
        "url": "https://item.jd.com/100163943092.html",
        "variant": "AD653C",
        "checkedAt": "2026-11-18"
      }
    ]
  },
  {
    "id": "cuktech-6-car-cc652",
    "category": "充电器",
    "name": "酷态科6号车充（伸缩线）",
    "brand": "酷态科 CUKTECH",
    "tags": [
      "车载",
      "77W",
      "伸缩线",
      "小米快充",
      "数显"
    ],
    "specs": {
      "最大功率": "77W MAX",
      "接口配置": "1C1A",
      "输入电压": "12-24V/9.5A（车载）",
      "C1伸缩线输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/3.25A、5-11V/5A、5-20V/3.25A（65W Max）",
      "A口输出": "5V/2.4A（12W Max）",
      "多口功率分配": "双口同时：20V/3.25A + 5V/2.4A（77W Max）",
      "伸缩线长度": "约 70 cm（磁吸收纳）",
      "尺寸": "96.5 × 54.5 × 30 mm",
      "快充协议": "PD3.0、AVS、QC3.0、AFC、FCP、SCP、PPS、小米澎湃秒充、DCP",
      "特色功能": "0.77英寸数显屏（电压/功率）、磁吸伸缩线、车辆电压监测",
      "配色": "黑色"
    },
    "valueInputs": {
      "singlePortPowerW": 65,
      "powerConditions": "Type-C伸缩线单口最大输出",
      "sourceUrl": "https://cuktech.com.cn/products/cc652.html"
    },
    "sources": [
      {
        "name": "酷态科官网 6号车充「伸缩线」产品详情",
        "url": "https://cuktech.com.cn/products/cc652.html",
        "checkedAt": "2026-11-18"
      },
      {
        "name": "酷态科官网 充电器产品列表",
        "url": "https://cuktech.com.cn/products-lists/charger.html",
        "checkedAt": "2026-11-18"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "京东",
        "url": "https://item.jd.com/10232477347232.html",
        "variant": "CC652",
        "checkedAt": "2026-11-18"
      }
    ],
    "model": "CC652",
    "release_date": "2026-09",
    "notes": "与10号超级车充（CC903P）为不同型号；6号车充为双口77W。官网规格表未列重量。"
  },
  {
    "id": "cuktech-10-car-wcj153",
    "category": "充电器",
    "name": "酷态科10号车载磁吸无线充（伸缩线）",
    "brand": "酷态科 CUKTECH",
    "tags": [
      "车载",
      "90W",
      "磁吸无线充",
      "伸缩线",
      "小米快充"
    ],
    "specs": {
      "最大功率": "90W MAX",
      "接口配置": "1C1A1无线",
      "输入电压": "12-24V/9.5A（车载）",
      "C1伸缩线输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/3.25A、5-11V/5A、5-20V/4.5A（90W Max）",
      "磁吸无线充": "15W Max",
      "A口输出": "5V/2A（配套车载充电器配件）",
      "多口功率分配": "双口同时输出：90W Max",
      "伸缩线长度": "约 0.7 m（磁吸收纳）",
      "尺寸": "80 × 59 × 42 mm",
      "快充协议": "PD、PPS、UFCS、QC、FCP、SCP、小米澎湃秒充",
      "特色功能": "磁吸无线充（N52H强磁）、约0.7m伸缩线、车辆电压监测/功率显示、360°调节",
      "配色": "钛灰色"
    },
    "valueInputs": {
      "singlePortPowerW": 90,
      "powerConditions": "Type-C伸缩线单口最大输出",
      "sourceUrl": "https://cuktech.com.cn/products/wcj153.html"
    },
    "sources": [
      {
        "name": "酷态科官网 10号车载磁吸无线充「伸缩线」产品详情",
        "url": "https://cuktech.com.cn/products/wcj153.html",
        "checkedAt": "2026-11-18"
      },
      {
        "name": "酷态科官网 充电器产品列表",
        "url": "https://cuktech.com.cn/products-lists/charger.html",
        "checkedAt": "2026-11-18"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "京东",
        "url": "https://item.jd.com/100380287460.html",
        "variant": "WCJ153",
        "checkedAt": "2026-11-18"
      }
    ],
    "model": "WCJ153",
    "release_date": "2026-07",
    "notes": "与10号超级车充（CC903P）为不同型号；配套点烟器车载充电器配件另带USB-A 5V/2A输出。官网规格表未列重量。"
  },
  {
    "id": "cuktech-30w-ac30s",
    "category": "充电器",
    "name": "酷态科氮化镓充电器30W",
    "brand": "酷态科 CUKTECH",
    "model": "AC30S",
    "tags": [
      "氮化镓",
      "30W",
      "1C",
      "小米快充",
      "折叠插脚"
    ],
    "specs": {
      "最大功率": "30W MAX",
      "接口配置": "1C",
      "输入电压": "100-240V~",
      "尺寸": "31 × 31 × 38 mm",
      "快充协议": "PD3.0、QC3.0、AFC、FCP、SCP、PPS、小米澎湃秒充",
      "特色功能": "氮化镓、90°可折叠插脚、全天候智能温控",
      "配色": "透白、粉色"
    },
    "valueInputs": {
      "singlePortPowerW": 30,
      "powerConditions": "单C口最大输出",
      "sourceUrl": "https://cuktech.com.cn/products/ac30s.html"
    },
    "release_date": "2024-09",
    "notes": "90°折叠插脚版本；与固定插脚的酷态科30W氮化镓充电器（A18C）为不同型号。官网规格表未列完整输出档位与重量。",
    "sources": [
      {
        "name": "酷态科官网 氮化镓充电器30W（AC30S）产品详情",
        "url": "https://cuktech.com.cn/products/ac30s.html",
        "checkedAt": "2026-11-18"
      },
      {
        "name": "酷态科官网 充电器产品列表",
        "url": "https://cuktech.com.cn/products-lists/charger.html",
        "checkedAt": "2026-11-18"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "京东",
        "url": "https://item.jd.com/10196874632576.html",
        "variant": "AC30S",
        "checkedAt": "2026-11-18"
      }
    ]
  },
  {
    "id": "anker-prime-a2683-200w",
    "category": "充电器",
    "name": "安克Prime 200W氮化镓桌面充电器",
    "brand": "安克 Anker",
    "model": "A2683",
    "tags": [
      "氮化镓",
      "200W",
      "4C2A",
      "桌面充电器",
      "动态分配",
      "UFCS"
    ],
    "specs": {
      "最大功率": "200W MAX",
      "接口配置": "4C2A",
      "输入电压": "100-240V~ 50/60Hz 3.2A",
      "单口最大输出": "100W（USB-C口）",
      "C口输出": "5V/3A、9V/3A、10V/2.25A、15V/3A、20V/5A（100W Max）",
      "C口PPS": "5-16V/5A（80W Max）",
      "C口 UFCS": "5-11V/3A（33W Max）",
      "A口输出": "5V/3A、9V/2A、10V/2.25A、12V/1.5A（22.5W Max）",
      "A口 UFCS": "5-11V/2A（22W Max）",
      "多口功率分配": "2、3、4口同时使用最大200W / 5、6口同时使用最大100W / 总输出200W",
      "尺寸": "112 × 76 × 35 mm",
      "重量": "约 563 g",
      "快充协议": "PD3.0（PPS）、UFCS、QC3+/5、FCP、SCP、AFC",
      "特色功能": "氮化镓、ActiveShield 3.0 温度监控、功率盲插、功率自动分配、桌面式六口设计、附 1.5m 电源线",
      "配色": "银色"
    },
    "price": "",
    "release_date": "2024-08",
    "notes": "充电头网拆解实测机身长约112mm、宽约75.7mm、厚约35.1mm，重量约612g，与官网标注的112×76×35mm、563g存在差异，本条尺寸重量采用官网值。PFC+AHB架构：南芯科技SC3202 PFC控制器搭配英诺赛科INN700D140C氮化镓开关管，AHB电源采用东科半导体DK3718AD氮化镓合封芯片，同步整流采用华源智信HY923控制器搭配华瑞微HRG100N045G同步整流管，六口输出使用五颗智融科技SW3561S降压协议芯片，内置芯海科技CS32L015K8V6 MCU用于温度检测和功率自动分配。国内参考价未核实，留空。",
    "reviews": [
      {
        "title": "安克氮化镓200W桌面充电器拆解：具备4C2A六个接口，可为多个设备同时快充",
        "url": "https://www.bilibili.com/video/BV1i14reqE5o/",
        "platform": "哔哩哔哩",
        "author": "充电头网",
        "publishedAt": "2024-09-12",
        "cover": "https://i2.hdslb.com/bfs/archive/afcafc2006521441648b52a520c8f0564f6d544e.jpg"
      },
      {
        "title": "【直插充电器推荐】影视飓风Tim推荐！ANKER安克Prime200W桌面充电站，氮化镓快充多口兼容苹果，到手仅494.1元 安克200W充电器",
        "url": "https://www.bilibili.com/video/BV161srzFE7D/",
        "platform": "哔哩哔哩",
        "author": "开箱判官",
        "publishedAt": "2025-10-27",
        "cover": "https://i1.hdslb.com/bfs/archive/a16ff654bde2ef6e091a7951c56be51292690217.png"
      }
    ],
    "sources": [
      {
        "name": "充电头网",
        "url": "https://www.chongdiantou.com/archives/372844.html",
        "checkedAt": "2026-11-20"
      },
      {
        "name": "Anker官网",
        "url": "https://www.anker.com/products/a2683-anker-prime-charger-200w-6-ports-gan",
        "checkedAt": "2026-11-20"
      },
      {
        "name": "Anker Japan",
        "url": "https://www.ankerjapan.com/products/a2683",
        "checkedAt": "2026-11-20"
      }
    ]
  },
  {
    "id": "anker-737-a2148-120w",
    "category": "充电器",
    "name": "安克737 GaNPrime 120W氮化镓充电器",
    "brand": "安克 Anker",
    "model": "A2148",
    "tags": [
      "氮化镓",
      "120W",
      "2C1A",
      "GaNPrime",
      "PD3.0",
      "PPS"
    ],
    "specs": {
      "最大功率": "120W MAX",
      "接口配置": "2C1A",
      "输入电压": "100-240V~ 50/60Hz 1.9A",
      "单口最大输出": "100W（USB-C口）",
      "C1/C2输出": "5V/3A、9V/3A、15V/3A、20V/5A（100W Max）",
      "C口PPS": "3.3-11V/5A（55W Max）",
      "A口输出": "4.5V/5A、5V/4.5A、5V/3A、9V/2A、12V/1.5A（22.5W Max）",
      "多口功率分配": "C1+C2: 120W Max / C1+A: 120W Max / C2+A: 24W Max / 三口: 120W Max",
      "尺寸": "80 × 43 × 32 mm",
      "重量": "约 193 g",
      "快充协议": "PD3.0（PPS）、QC3.0/4+、FCP、SCP、AFC",
      "特色功能": "GaNPrime 全氮化镓、HFB 架构、折叠插脚、PowerIQ 4.0 动态功率分配、ActiveShield 2.0 温度监控"
    },
    "price": "",
    "release_date": "2022-06",
    "notes": "充电头网实测机身长约80.53mm、高约43.08mm、厚约32.44mm，重量约195.1g；官网标注43×32×80mm、187g，本条尺寸重量采用官网值。官网标注折叠插脚仅美规版， UK/DE版为固定插脚，国内在售为国行折叠插脚版本。PFC+HFB架构，英飞凌氮化镓器件配安克自研迷你变压器。国内参考价未核实，留空。",
    "reviews": [
      {
        "title": "Anker 737 120瓦氮化镓充电器开箱上手！小体积+高功率？",
        "url": "https://www.bilibili.com/video/BV1at4y1G7og/",
        "platform": "哔哩哔哩",
        "author": "奥杰同学",
        "publishedAt": "2022-08-07",
        "cover": "https://i1.hdslb.com/bfs/archive/ca18a289da54f384d1d598aa51efa383d7b19646.jpg"
      },
      {
        "title": "安克 120w anker 120w 737 GaN prime充电头入手让人失望了",
        "url": "https://www.bilibili.com/video/BV1rG4y1a7Js/",
        "platform": "哔哩哔哩",
        "author": "老袁Craig",
        "publishedAt": "2022-08-15",
        "cover": "https://i1.hdslb.com/bfs/archive/e18731cd466f2e444b71e11d448df4307b161ef7.jpg"
      }
    ],
    "sources": [
      {
        "name": "充电头网",
        "url": "https://www.chongdiantou.com/archives/191601.html",
        "checkedAt": "2026-11-20"
      },
      {
        "name": "Anker官网",
        "url": "https://service.anker.com/product-description/a085g000004xGpZAAU",
        "checkedAt": "2026-11-20"
      },
      {
        "name": "Anker官网",
        "url": "https://www.anker.com/eu-en/products/a2148",
        "checkedAt": "2026-11-20"
      }
    ]
  },
  {
    "id": "anker-prime-a2688-100w",
    "category": "充电器",
    "name": "安克Prime 100W氮化镓三口充电器",
    "brand": "安克 Anker",
    "model": "A2688",
    "tags": [
      "氮化镓",
      "100W",
      "2C1A",
      "PD3.0",
      "PPS",
      "动态分配"
    ],
    "specs": {
      "最大功率": "100W MAX",
      "接口配置": "2C1A",
      "输入电压": "100-240V~ 50/60Hz 2.1A",
      "单口最大输出": "100W（USB-C口）",
      "C1/C2输出": "5V/3A、9V/3A、15V/3A、20V/5A（100W Max）",
      "C口PPS": "3.3-21V/5A（100W Max）",
      "A口输出": "5V/3A、9V/2A、10V/2.25A、12V/1.5A（22.5W Max）",
      "多口功率分配": "C1+C2: 100W Max / C1+A: 100W Max / 三口: 89W Max",
      "尺寸": "43.5 × 29 × 68.7 mm",
      "重量": "约 170 g",
      "快充协议": "PD3.0（PPS）、QC3.0/4+、FCP、SCP、AFC",
      "特色功能": "第五代氮化镓、折叠插脚、重心前移防松动插脚设计、ActiveShield 2.0 温度监控、PowerIQ 3.0 动态功率分配"
    },
    "price": "",
    "release_date": "2024-09",
    "notes": "存在多个硬件版本。初版三口总输出仅89W且PPS上限较低，2025年年中改版后三口总输出提升至100W、PPS提升至100W，本条按改版后参数记录。官网标注尺寸43.5×29×67.8mm、重量170g，与实测样机略有差异。国内参考价未核实，留空。",
    "reviews": [
      {
        "title": "329元到底好在哪？安克Prime100W充电器评测",
        "url": "https://www.bilibili.com/video/BV1582cByEfK/",
        "platform": "哔哩哔哩",
        "author": "站长巨帅",
        "publishedAt": "2025-11-06",
        "cover": "https://i2.hdslb.com/bfs/archive/91316cefe7f6a399b4b94c6d1a4f2ade30dd0781.jpg"
      },
      {
        "title": "值得购买的安克100W三口充电器，Prime A2688 V3对比智显充 A121B",
        "url": "https://www.bilibili.com/video/BV15tjt61E9c/",
        "platform": "哔哩哔哩",
        "author": "尘意CYi",
        "publishedAt": "2026-06-21",
        "cover": "https://i0.hdslb.com/bfs/archive/3be54fdfd86a137c5ee134555f371d21c48ff9f5.jpg"
      }
    ],
    "sources": [
      {
        "name": "Anker官网",
        "url": "https://www.anker.com/products/a2688-anker-prime-charger-100w-3-ports-gan",
        "checkedAt": "2026-11-20"
      },
      {
        "name": "Anker官网",
        "url": "https://www.anker.com/au/products/a2688-anker-prime-charger-100w-3-ports-gan",
        "checkedAt": "2026-11-20"
      }
    ]
  },
  {
    "id": "anker-736-a2145-100w",
    "category": "充电器",
    "name": "安克 氮化镓三口快充 100W",
    "brand": "安克 Anker",
    "tags": [
      "氮化镓",
      "100W",
      "2C1A",
      "PD3.0",
      "PPS",
      "动态分配"
    ],
    "specs": {
      "最大功率": "100W MAX",
      "接口配置": "2C1A",
      "输入电压": "100-240V~ 50/60Hz 2.1A",
      "单口最大输出": "100W（USB-C口）",
      "C1/C2输出": "5V/3A、9V/3A、15V/3A、20V/5A（100W Max）",
      "C口PPS": "3.3-16V/5A（80W Max）",
      "A口输出": "4.5V/5A、5V/4.5A、5V/3A、9V/2A、12V/1.5A（22.5W Max）",
      "多口功率分配": "C1+C2: 60W+40W / C1+A: 80W+18W 或 60W+22.5W / 三口: 45W+30W+18W",
      "尺寸": "67 × 31.5 × 56.97 mm",
      "重量": "约 206 g",
      "快充协议": "PD3.0（PPS）、QC3.0/5、FCP、SCP、AFC",
      "特色功能": "氮化镓、折叠插脚、PowerIQ 3.0 动态功率分配、双C口功率盲插、CCC 认证"
    },
    "reviews": [
      {
        "title": "支持3.3-16V5A一组PPS电压，ANKER 100W氮化镓超能充充电兼容性测试",
        "url": "https://www.bilibili.com/video/BV1BZ4y1h7Ur/",
        "platform": "哔哩哔哩",
        "author": "充电头网",
        "publishedAt": "2022-05-07",
        "cover": "https://i0.hdslb.com/bfs/archive/e0d9d5c2aabc14c7a07aab353275c2f27346090b.jpg"
      },
      {
        "title": "安克 Anker 736 Charger(Nano II 100W) 充电器 A2145 氮化镓二代 GaN2 白色",
        "url": "https://www.bilibili.com/video/BV1St4y1u7Hn/",
        "platform": "哔哩哔哩",
        "author": "点点大馒头",
        "publishedAt": "2022-10-26",
        "cover": "https://i0.hdslb.com/bfs/archive/d41544d3a7a76f67b352db3dd06f7a83d2b16207.jpg"
      }
    ],
    "sources": [
      {
        "name": "充电头网",
        "url": "https://www.chongdiantou.com/archives/250767.html",
        "checkedAt": "2026-11-20"
      },
      {
        "name": "Anker官网",
        "url": "https://www.anker.com/ca/products/a2145",
        "checkedAt": "2026-11-20"
      }
    ],
    "model": "A2145",
    "release_date": "2022-04",
    "notes": "充电头网国行拆解实测机身高约57.78mm、宽约66.99mm、厚约31.36mm，官网标注67×31.5×56.97mm、206g，本条尺寸重量采用官网值。美规版与国行版内部方案不同（美规版为南芯SC3022D+东科DK065G，国行为意法L6562A+东科DK065G），输出规格一致。国内参考价未核实，留空。"
  },
  {
    "id": "anker-prime-a1902-100w-base",
    "category": "充电器",
    "name": "安克Prime 100W充电宝底座",
    "brand": "安克 Anker",
    "model": "A1902",
    "tags": [
      "氮化镓",
      "100W",
      "2C1A",
      "充电底座",
      "Pogo Pin",
      "动态分配"
    ],
    "specs": {
      "最大功率": "100W MAX",
      "接口配置": "2C1A1Pogo",
      "输入电压": "100-240V~ 50/60Hz",
      "单口最大输出": "100W（USB-C1口与Pogo Pin口）",
      "C1输出": "5V/3A、9V/3A、12V/1.5A、15V/3A、20V/5A（100W Max）",
      "C2输出": "5V/3A、9V/3A、12V/1.5A、15V/2A、20V/1.5A（30W Max）",
      "C口PPS": "3.3-16V/5A（80W Max）",
      "A口输出": "5V/3A、9V/2A、12V/1.5A（22.5W Max）",
      "PogoPin输出": "100W Max",
      "多口功率分配": "Pogo Pin+C1: 55W+45W / Pogo Pin+C2: 70W+30W / Pogo Pin+A: 82W+18W / C1+C2: 65W+30W / C1+A: 65W+22.5W / C2+A: 15W / Pogo Pin+C1+C2: 37W+45W+18W / Pogo Pin+C1+A: 37W+45W+18W / Pogo Pin+C2+A: 85W+15W / C1+C2+A: 65W+15W / 四口: 40W+45W+15W",
      "尺寸": "85 × 78 × 27.4 mm",
      "重量": "约 324 g",
      "快充协议": "PD3.0（PPS）、BC1.2、Apple 2.4A、QC3.0、FCP、SCP、AFC",
      "特色功能": "氮化镓、Pogo Pin 磁吸对充安克Prime充电宝、LED 充电状态指示、桌面底座式设计"
    },
    "price": "",
    "release_date": "2023-07",
    "notes": "接口含一组 Pogo Pin 磁吸触点，专为安克Prime充电宝设计，可脱离线缆为充电宝补充电量。不同地区版本重量差异较大（日韩渠道标注320g），本条采用85×78×27.4mm、324g的规格。国内参考价未核实，留空。",
    "reviews": [
      {
        "title": "安克 Anker 100W Charging Base for Anker Prime Power Bank移动电源充电底座A1902，2C1A1磁吸大功率快充",
        "url": "https://www.bilibili.com/video/BV1zM411D755/",
        "platform": "哔哩哔哩",
        "author": "点点大馒头",
        "publishedAt": "2023-10-31",
        "cover": "https://i0.hdslb.com/bfs/archive/5db88bb414c4de0e0c1f38998927e1ccdcc6ba66.jpg"
      },
      {
        "title": "拆解安克200W大功率磁吸充电宝，还带个100W底座，做工一流用料够狠",
        "url": "https://www.bilibili.com/video/BV14u4y1c79Y/",
        "platform": "哔哩哔哩",
        "author": "避坑拆解",
        "publishedAt": "2023-11-30",
        "cover": "https://i1.hdslb.com/bfs/archive/7abf3183e68f423b46425346d21903d25527f1e7.jpg"
      }
    ],
    "sources": [
      {
        "name": "Anker官网",
        "url": "https://www.anker.com/products/a1902-100w-power-bank-charging-station",
        "checkedAt": "2026-11-20"
      },
      {
        "name": "Anker Japan",
        "url": "https://www.ankerjapan.com/products/a1902",
        "checkedAt": "2026-11-20"
      },
      {
        "name": "iOPEN Mall 规格页",
        "url": "https://mall.iopenmall.tw/015505/index.php?action=product_detail&prod_no=P1550505758940",
        "checkedAt": "2026-11-20"
      }
    ]
  },
  {
    "id": "anker-prime-a2669-67w",
    "category": "充电器",
    "name": "安克Prime 67W氮化镓三口快充",
    "brand": "安克 Anker",
    "model": "A2669",
    "tags": [
      "氮化镓",
      "67W",
      "2C1A",
      "GaNPrime",
      "PPS",
      "动态分配"
    ],
    "specs": {
      "最大功率": "67W MAX",
      "接口配置": "2C1A",
      "输入电压": "100-240V~ 50/60Hz 1.8A",
      "单口最大输出": "67W（USB-C口）",
      "C1/C2输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/3.35A（67W Max）",
      "C口PPS": "3.3-21V/3.25A（67W Max）",
      "A口输出": "4.5V/5A、5V/4.5A、5V/3A、9V/2A、12V/1.5A、10V/2.25A（22.5W Max）",
      "多口功率分配": "双口: 65W Max / 三口: 64.5W Max",
      "尺寸": "38 × 38 × 29.12 mm",
      "重量": "约 110 g",
      "快充协议": "PD3.0（PPS）、QC3.0、FCP、SCP、AFC",
      "特色功能": "GaNPrime 氮化镓、折叠插脚、PowerIQ 4.0 全时动态功率分配、ActiveShield 2.0 温度监控、插拔设备不断连"
    },
    "price": "",
    "release_date": "2023-08",
    "notes": "官网仅给出多口合计上限（双口65W、三口64.5W），未公布逐口分配明细；实测多口同时输出时总功率低于单口标称。白色款为日本市场独占，国内在售为黑色款。尺寸重量采用ChargeDB样品记录。",
    "reviews": [
      {
        "title": "安克Anker A2669 氮化镓67W充电头——至今用过最好的充电头",
        "url": "https://www.bilibili.com/video/BV12K4y117QZ/",
        "platform": "哔哩哔哩",
        "author": "糖水店不浪漫",
        "publishedAt": "2024-01-29",
        "cover": "https://i0.hdslb.com/bfs/archive/1fa886f1700f73c109b142fbd15235e194b5cd36.jpg"
      },
      {
        "title": "各有千秋，安克Prime67W对比Nano70W三口氮化镓充电器，A2669对比A121A",
        "url": "https://www.bilibili.com/video/BV1Xxnt6DEj8/",
        "platform": "哔哩哔哩",
        "author": "尘意CYi",
        "publishedAt": "2026-10-23",
        "cover": "https://i0.hdslb.com/bfs/archive/8304ff8dc5dcbcdc98e7e1844231622880b3d88b.jpg"
      }
    ],
    "sources": [
      {
        "name": "Anker官网",
        "url": "https://www.anker.com/products/a2669-3-port-wall-charger",
        "checkedAt": "2026-11-20"
      },
      {
        "name": "Anker Japan",
        "url": "https://www.ankerjapan.com/products/a2669",
        "checkedAt": "2026-11-20"
      }
    ]
  },
  {
    "id": "anker-735-a2667-65w",
    "category": "充电器",
    "name": "安克 Nanoll 65W三口充电器",
    "brand": "安克 Anker",
    "tags": [
      "氮化镓",
      "65W",
      "2C1A",
      "PD3.0",
      "PPS",
      "动态分配"
    ],
    "specs": {
      "最大功率": "65W MAX",
      "接口配置": "2C1A",
      "输入电压": "200-240V~ 50/60Hz 1A",
      "单口最大输出": "65W（USB-C口）",
      "C1/C2输出": "5V/3A、9V/3A、15V/3A、20V/3.25A（65W Max）",
      "C口PPS": "3.3-16V/3.25A（52W Max）",
      "A口输出": "4.5V/5A、5V/4A、5V/4.5A、5V/3A、9V/2A、12V/1.5A（22.5W Max）",
      "多口功率分配": "C1+C2: 45W+20W / C1+A: 40W+22.5W / C2+A: 12W+12W / 三口: 40W+12W+12W",
      "尺寸": "66 × 29 × 38 mm",
      "重量": "约 108 g",
      "快充协议": "PD3.0（PPS）、QC2.0/3.0、AFC、FCP、SCP、PE2.0",
      "特色功能": "氮化镓、柱状造型、折叠国标插脚、双C口功率盲插、MCU 智能功率分配、CCC 认证"
    },
    "reviews": [
      {
        "title": "一个充电器内部为何要用7块PCB组合焊接？拆解ANKER 65W 2C1A超能充揭秘",
        "url": "https://www.bilibili.com/video/BV1DP4y1T73o/",
        "platform": "哔哩哔哩",
        "author": "充电头网",
        "publishedAt": "2022-03-25",
        "cover": "https://i1.hdslb.com/bfs/archive/1219694ac904da26f37e72f0209ca1a99f9e5a25.jpg"
      },
      {
        "title": "依旧能打的安克65W氮化镓充电器对比测试A2663和A2667",
        "url": "https://www.bilibili.com/video/BV17ghy6AENW/",
        "platform": "哔哩哔哩",
        "author": "尘意CYi",
        "publishedAt": "2026-09-25",
        "cover": "https://i1.hdslb.com/bfs/archive/690b2e9e4873912571c39149ec1024558c67abdd.jpg"
      }
    ],
    "sources": [
      {
        "name": "充电头网",
        "url": "https://www.chongdiantou.com/archives/120892.html",
        "checkedAt": "2026-11-20"
      },
      {
        "name": "Anker官网",
        "url": "https://www.anker.com/uk/products/a2667",
        "checkedAt": "2026-11-20"
      }
    ],
    "model": "A2667",
    "release_date": "2022-01",
    "notes": "输入标注为 200-240V 1A（国行版仅支持 220V 窄电压输入），与同为 A2667 的美规版本规格不同，录入口径为国行版。充电头网实测机身长约66.26mm、宽约29.04mm、厚约38.08mm，净重约108g。高频QR开关电源方案：安森美NCP1342主控搭配英诺赛科INN650DA260A氮化镓开关管，MPS MP6908A同步整流，两路DC-DC采用智融SW3516H与SW3518S。国内参考价未核实，留空。"
  },
  {
    "id": "anker-nano-a2339-35w",
    "category": "充电器",
    "name": "安克 安心充Pro 35W",
    "brand": "安克 Anker",
    "tags": [
      "氮化镓",
      "35W",
      "1C",
      "PD3.0",
      "PPS",
      "安心充"
    ],
    "specs": {
      "最大功率": "35W MAX",
      "接口配置": "1C",
      "输入电压": "100-240V~ 50/60Hz 1A",
      "单口最大输出": "35W",
      "C口输出": "5V/3A、9V/3A、15V/2.33A、20V/1.75A（35W Max）",
      "C口PPS": "3.3-11V/3A（33W Max）",
      "尺寸": "32 × 32 × 36.9 mm",
      "重量": "约 60 g",
      "快充协议": "PD3.0（PPS）、QC3.0、FCP、AFC",
      "特色功能": "氮化镓、360° 超鳞岛四面散热、可折叠插脚、ActiveShield 控温技术"
    },
    "reviews": [
      {
        "title": "安克35W氮化镓安心充系列充电器开箱体验",
        "url": "https://www.bilibili.com/video/BV1QyC9Y9Euq/",
        "platform": "哔哩哔哩",
        "author": "新手玩数码",
        "publishedAt": "2024-10-20",
        "cover": "https://i0.hdslb.com/bfs/archive/3e5bc109e19380d87ba4f9c6ca82b9d201e81bfb.jpg"
      }
    ],
    "sources": [
      {
        "name": "充电头网",
        "url": "https://www.chongdiantou.com/archives/383020.html",
        "checkedAt": "2026-11-20"
      }
    ],
    "model": "A2339",
    "release_date": "2024-09",
    "notes": "充电头网实测为 iPhone 16 全系握手 15V 档位，输入功率 23-31W。PPS 上限档位依第三方规格页记录，不同市场版本区间可能不同。国内参考价未核实，留空。"
  },
  {
    "id": "anker-323-a2331-33w",
    "category": "充电器",
    "name": "安克323 33W双口充电器",
    "brand": "安克 Anker",
    "model": "A2331",
    "tags": [
      "33W",
      "1C1A",
      "UFCS",
      "PPS",
      "折叠插脚"
    ],
    "specs": {
      "最大功率": "33W MAX",
      "接口配置": "1C1A",
      "输入电压": "100-240V~ 50/60Hz 1.8A",
      "单口最大输出": "33W",
      "C口输出": "5V/3A、9V/3A、11V/3A、15V/2.2A、20V/1.65A（33W Max）",
      "C口PPS": "3.3-11V/3A、3.3-16V/2A（33W Max）",
      "C口 UFCS": "3.4-5.5V/3A、5.5-11V/3A（33W Max）",
      "A口输出": "4.5V/5A、5V/4.5A、5V/3A、9V/3A、11V/3A、12V/2.5A、20V/1.5A（33W Max）",
      "A口 UFCS": "3.4-5.5V/3A、5.5-11V/3A（33W Max）",
      "多口功率分配": "C口+A口: 20W+12W（32W Max）",
      "尺寸": "35 × 35 × 40 mm",
      "重量": "约 62 g",
      "快充协议": "PD3.0（PPS）、UFCS 2.0、QC2.0/3.0/4+、FCP、SCP、AFC",
      "特色功能": "ActiveShield 温度监控、可折叠插脚、PowerIQ 3.0、超小型双口设计"
    },
    "price": "",
    "release_date": "2023-03",
    "notes": "非氮化镓机型，采用传统方案，体积小于苹果同功率充电器45%。官网标注折叠插脚仅美规/英规版，德规版为固定插脚。国内在售版本为国行折叠插脚。V02 版本起支持 UFCS 融合快充，PPS 上限与 UFCS 档位依实测样机记录。国内参考价未核实，留空。",
    "reviews": [
      {
        "title": "安克33W双口UFCS充电器开箱评测Anker 323 Charger（33W）",
        "url": "https://www.bilibili.com/video/BV1dPd1YAEYf/",
        "platform": "哔哩哔哩",
        "author": "尘意CYi",
        "publishedAt": "2025-04-11",
        "cover": "https://i0.hdslb.com/bfs/archive/ad756d030541542f9ba02a247f9befd91446469d.jpg"
      },
      {
        "title": "安克 Anker 323 Charger 33W 充电器A2331，1A1C可折叠双口快充",
        "url": "https://www.bilibili.com/video/BV1p8411m7G2/",
        "platform": "哔哩哔哩",
        "author": "点点大馒头",
        "publishedAt": "2023-07-20",
        "cover": "https://i1.hdslb.com/bfs/archive/097ed78f5170e7ecf5db5a894d8daff0df0ef1db.jpg"
      }
    ],
    "sources": [
      {
        "name": "Anker官网",
        "url": "https://service.anker.com/product-description/a085g000004zwCLAAY",
        "checkedAt": "2026-11-20"
      },
      {
        "name": "Anker官网",
        "url": "https://www.anker.com/uk/products/a2331",
        "checkedAt": "2026-11-20"
      }
    ]
  },
  {
    "id": "anker-zolo-a2699-20w",
    "category": "充电器",
    "name": "安克20W冰点充电器",
    "brand": "安克 Anker",
    "tags": [
      "氮化镓",
      "20W",
      "1C",
      "GaN II",
      "PD3.0",
      "低温控温"
    ],
    "specs": {
      "最大功率": "20W MAX",
      "接口配置": "1C",
      "输入电压": "100-240V~ 50/60Hz 0.6A",
      "单口最大输出": "20W",
      "C口输出": "5V/3A、9V/2.22A、12V/1.66A（20W Max）",
      "尺寸": "32 × 31.5 × 36 mm",
      "重量": "约 40 g",
      "快充协议": "PD3.0、QC3.0、FCP、AFC",
      "特色功能": "氮化镓、GaN II、可折叠国标插脚、ActiveShield 2.0 温控、3D 透明外壳、25% 体积压缩、双温感散热"
    },
    "reviews": [
      {
        "title": "安克氮化镓冰点快充，20/30瓦低温护机充电神器！",
        "url": "https://www.bilibili.com/video/BV16hkvBTEbz/",
        "platform": "哔哩哔哩",
        "author": "小诺好物推荐",
        "publishedAt": "2025-11-11",
        "cover": "https://i0.hdslb.com/bfs/archive/a17f58dc166d2ab7f8d0f93539f58ea89e2d2e85.jpg"
      },
      {
        "title": "安克冰点充电器体验",
        "url": "https://www.bilibili.com/video/BV1FfEM66EUC/",
        "platform": "哔哩哔哩",
        "author": "吃碗饼子",
        "publishedAt": "2026-06-08",
        "cover": "https://i2.hdslb.com/bfs/archive/cce93a8e7dcdef8ace6da02a818a4e93ea08553e.jpg"
      }
    ],
    "sources": [
      {
        "name": "充电头网",
        "url": "https://www.chongdiantou.com/archives/1739757597310.html",
        "checkedAt": "2026-11-20"
      },
      {
        "name": "Anker官网",
        "url": "https://service.anker.com/product-description/a08J1000000YeTgIAK",
        "checkedAt": "2026-11-20"
      }
    ],
    "model": "A2699",
    "release_date": "2024-10",
    "notes": "充电头网国行拆解实测机身长约36.11mm、宽约32.1mm、厚约31.62mm，重量约42g；官网标注 32×31.5×36mm，本条尺寸重量采用官网值。充电头网协议实测未记录 PPS，官网亦未标注 PPS 支持，故不写入 PPS 档位。华源智信 HYC3601 氮化镓合封芯片 + HYC9030 同步整流 + HY920B 协议芯片，单板设计。国内参考价未核实，留空。"
  },
  {
    "id": "anker-nano-neo-a120m-65w",
    "category": "充电器",
    "name": "安克 安心充Pro+ 65W",
    "brand": "安克 Anker",
    "tags": [
      "氮化镓",
      "65W",
      "1C",
      "AVS",
      "UFCS",
      "小米澎湃",
      "PD3.2"
    ],
    "specs": {
      "最大功率": "65W MAX",
      "接口配置": "1C",
      "输入电压": "100-240V~ 50/60Hz 2A",
      "单口最大输出": "65W",
      "C口输出": "5V/3A、9V/3A、15V/3A、20V/3.25A（65W Max）",
      "C口PPS": "5-11V/5A、4.5-21V/3.25A（65W Max）",
      "C口 AVS": "9-15V/4.3A、15-20V/3.25A（65W Max）",
      "C口 UFCS": "5-11V/3A（33W Max）",
      "私有协议": "小米澎湃秒充：5-11V/5A、5-16V/3.65A、4.5-20V/2.75A（55W Max）",
      "尺寸": "34.0 × 36.5 × 43.2 mm",
      "重量": "约 80 g",
      "快充协议": "PD3.2（PPS、AVS）、UFCS 2.0、QC3+/5、FCP、SCP、AFC",
      "特色功能": "氮化镓（GaN 2.0）、ActiveShield 4.0 控温、180° 专利双折叠插脚、CCC 认证、TÜV 莱茵低温快充认证",
      "配色": "珠光白、勃艮第红、冰川蓝、玄铁灰"
    },
    "reviews": [
      {
        "title": "适配iPhone 18 Pro系列18V3A快充，安克65W安心充Pro+充电实测",
        "url": "https://www.bilibili.com/video/BV11HnJ6HEGe/",
        "platform": "哔哩哔哩",
        "author": "充电头网评测室",
        "publishedAt": "2026-10-19",
        "cover": "https://i1.hdslb.com/bfs/archive/95ff914f70925176e3374b996b6d7cbb64dba457.jpg"
      },
      {
        "title": "支持iPhone 18 Pro AVS快充了！安克安心充Pro+充电器",
        "url": "https://www.bilibili.com/video/BV1GXpC6TEXe/",
        "platform": "哔哩哔哩",
        "author": "北昇充电站",
        "publishedAt": "2026-10-14",
        "cover": "https://i2.hdslb.com/bfs/archive/88ba76242807f2ff631af2a40278dfc8086c1919.jpg"
      },
      {
        "title": "双向插脚+65W动态持续，加量不加价的安克安心充Pro+充电器体验",
        "url": "https://www.bilibili.com/video/BV1Uytm6REU6/",
        "platform": "哔哩哔哩",
        "author": "充电行者",
        "publishedAt": "2026-09-02",
        "cover": "https://i1.hdslb.com/bfs/archive/2eeb83b0bc01869e5567e7756a77fd402f9fa945.jpg"
      }
    ],
    "sources": [
      {
        "name": "充电头网",
        "url": "https://www.chongdiantou.com/archives/1791728807588.html",
        "checkedAt": "2026-11-20"
      },
      {
        "name": "Anker官网",
        "url": "https://www.anker.com/ca/products/a120m",
        "checkedAt": "2026-11-20"
      },
      {
        "name": "NotebookCheck",
        "url": "https://www.notebookcheck-cn.com/Anker-AVS.1385626.0.html",
        "checkedAt": "2026-11-20"
      }
    ],
    "model": "A120M",
    "release_date": "2026-08",
    "notes": "2026年8月30日开售，首发券后99元起。充电头网实测机身宽36.45mm、厚34.14mm、高43.35mm，重量81.3g，与官方标注34.0×36.5×43.2mm、80g略有差异，本条采用官方标注。AVS 实测 iPhone 18 Pro Max 握手 17.74V/2.97A（52.64W）。早期出厂版本与新出厂版本在 AVS 优先级上存在差异。"
  },
  {
    "id": "anker-magstand-a1504",
    "category": "充电器",
    "name": "安克MagStand磁吸无线充电站",
    "brand": "安克 Anker",
    "tags": [
      "无线充",
      "Qi2.2",
      "25W",
      "60W",
      "30W",
      "磁吸",
      "三合一"
    ],
    "specs": {
      "最大功率": "60W MAX",
      "接口配置": "2C1无线",
      "输入电压": "100-240V~ 50/60Hz 1A",
      "单口最大输出": "60W（伸缩线）",
      "C口输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/3A（60W Max）",
      "磁吸无线充": "25W Max（Qi2.2，MPP25）",
      "多口功率分配": "双口: 60W Max / 三口: 60W Max",
      "尺寸": "80 × 80 × 102 mm",
      "重量": "约 476 g",
      "快充协议": "PD3.2（AVS）、Qi2.2",
      "特色功能": "Qi2.2 25W 磁吸无线充、60W 伸缩 USB-C 线、30W USB-C 口、内置主动散热风扇、1.54 英寸智能显示屏、Wi-Fi 与蓝牙连接、APP 控制、Overnight Care Mode 夜间养护模式、ActiveShield 5.0"
    },
    "reviews": [
      {
        "title": "安克 MagStand 无线充电器开箱：Qi2.2 25w 主动降温、Wi-Fi、伸缩线、AVS 输出，这次细节全做对了吗？",
        "url": "https://www.bilibili.com/video/BV1KUs46QEPP/",
        "platform": "哔哩哔哩",
        "author": "充电仙人Privater",
        "publishedAt": "2026-11-19",
        "cover": "https://i2.hdslb.com/bfs/archive/a13fa66f15a723dfb3c86c1ff8701a2e2d3b6d2b.jpg"
      }
    ],
    "sources": [
      {
        "name": "Anker官网",
        "url": "https://www.anker.com/products/a1504-3-in-1-qi2-25w-wireless-charging-station-retractable-cable",
        "checkedAt": "2026-11-20"
      },
      {
        "name": "Anker官网",
        "url": "https://service.anker.com/product-description/a08e200000dwS02AAE",
        "checkedAt": "2026-11-20"
      },
      {
        "name": "无线电源联盟",
        "url": "https://jpsapi.wirelesspowerconsortium.com/products/qi/27350",
        "checkedAt": "2026-11-20"
      },
      {
        "name": "NotebookCheck",
        "url": "https://www.notebookcheck-cn.com/Anker-25W.1441055.0.html",
        "checkedAt": "2026-11-20"
      }
    ],
    "model": "A1504",
    "price": "（国内未开售）",
    "release_date": "2026-11",
    "notes": "2026年9月IFA 2026 发布，11月2日在美国开售，售价119.99美元；官网现价89.99美元。官方说明页标注总输出60W、2口与3口均为60W Max，与部分媒体报道的三口同时使用时合计55W存在口径差异，本条采用官方说明页数值。无线充部分经无线电源联盟 Qi 2.2 / MPP25 认证，认证日期2026年11月3日。内置 AC 电源，机身尺寸对应官网标注 3.15×3.15×4.02 in（约80×80×102 mm）、16.8 oz（约476 g）。国内售价与国行上市时间未核实，留空。"
  },
  {
    "id": "anker-capsule-160w",
    "category": "充电器",
    "name": "安克 胶囊桌面充电站 160W",
    "brand": "安克 Anker",
    "model": "A120D",
    "tags": [
      "氮化镓",
      "160W",
      "4C2A",
      "屏显",
      "伸缩线"
    ],
    "specs": {
      "最大功率": "160W MAX",
      "接口配置": "4C2A",
      "输入电压": "100–240V~ 50–60Hz 2.4A",
      "单口最大输出": "100W",
      "C1自带线输出": "100W，0.7m 伸缩线",
      "C2自带线输出": "100W，1m 伸缩线",
      "C3输出": "100W",
      "C4输出": "15W",
      "A口输出": "A1、A2 各 12W",
      "多口功率分配": "PowerIQ 5.0 动态分配，最高 160W",
      "尺寸": "含底座 128 × 102.46 × 54.26 mm",
      "重量": "653g",
      "快充协议": "PD 3.0、PPS、QC、SCP、小米澎湃秒充、AVS",
      "特色功能": "2 英寸彩屏，逐口功率、时钟、日程、昼夜充电管理",
      "配色": "黑色、白色"
    },
    "sources": [
      {
        "name": "安克胶囊发布信息",
        "url": "https://www.ithome.com/1/035/347.htm",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "首发价格与功能",
        "url": "https://www.ithome.com/1/037/388.htm",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "A120D 产品规格",
        "url": "https://img.ithome.com/newsuploadfiles/2026/12/ed817305-4ab0-4e18-b19c-d89c68d4e09b.png",
        "checkedAt": "2026-12-20"
      }
    ],
    "price": "559 元",
    "release_date": "2026-12",
    "reviews": [
      {
        "title": "559元，安克胶囊桌面充 160W自带双线，深度体验",
        "url": "https://www.bilibili.com/video/BV1bq1azTETy/",
        "platform": "哔哩哔哩",
        "author": "究物研社",
        "publishedAt": "2026-12-01",
        "cover": "https://i1.hdslb.com/bfs/archive/1a5291af9f1a39eb517a2ec80380132b14a0d5d2.jpg",
        "checkedAt": "2026-12-20"
      }
    ],
    "referencePrice": {
      "amount": 559,
      "currency": "CNY",
      "kind": "建议零售价",
      "observedAt": "2026-12-01",
      "sourceUrl": "https://www.ithome.com/1/035/347.htm"
    },
    "image": "db/images/chargers/A120D.webp",
    "valueInputs": {
      "singlePortPowerW": 100,
      "powerConditions": "C1、C2 自带线或 C3 单口",
      "sourceUrl": "https://img.ithome.com/newsuploadfiles/2026/12/ed817305-4ab0-4e18-b19c-d89c68d4e09b.png"
    }
  },
  {
    "id": "pandaer-tv-pro-60w",
    "category": "充电器",
    "name": "魅族PANDAER 小电视Pro 60W GaN无线充",
    "brand": "魅族 PANDAER",
    "tags": [
      "氮化镓",
      "60W",
      "2C",
      "无线充",
      "手表无线充"
    ],
    "specs": {
      "最大功率": "60W MAX",
      "接口配置": "2C1无线",
      "C口输出": "最高 60W",
      "无线充": "Apple Watch 磁吸充电",
      "快充协议": "PD、AVS，最高 60W",
      "特色功能": "复古电视机造型、包胶外壳、折叠插脚",
      "配色": "谷夜艺术限定款"
    },
    "sources": [
      {
        "name": "PANDAER 上市信息",
        "url": "https://finance.sina.com.cn/tech/mobile/n/n/2026-11-30/doc-inkappxc3242902.shtml",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "小电视 Pro 谷夜款",
        "url": "https://www.jd.com/brand/9987b714c37436e3db91.html",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "手表磁吸充电体验",
        "url": "https://www.sina.cn/news/detail/5364016349450776.html",
        "checkedAt": "2026-12-20"
      }
    ],
    "price": "219 元",
    "release_date": "2026-11",
    "reviews": [
      {
        "title": "半分钟开箱-PANDAER 小电视 Pro 一机三用",
        "url": "https://www.bilibili.com/video/BV1s7sM6cEbk/",
        "platform": "哔哩哔哩",
        "author": "可以叫我老缺",
        "publishedAt": "2026-11-17",
        "cover": "https://i1.hdslb.com/bfs/archive/9f67e57b8725942542c5b3e014cbe250634777db.jpg",
        "scope": "小电视 Pro 开箱",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/chargers/pandaer-tv-pro-60w.webp"
  },
  {
    "id": "lenovo-xiaoxin-105w-gan",
    "category": "充电器",
    "name": "联想小新 105W GaN 三口适配器",
    "brand": "联想 Lenovo",
    "model": "XX105G1",
    "tags": [
      "氮化镓",
      "105W",
      "2C1A",
      "笔记本PD",
      "PPS"
    ],
    "specs": {
      "最大功率": "105W MAX",
      "接口配置": "2C1A",
      "输入电压": "200–240V~ 50/60Hz 1.2A",
      "单口最大输出": "100W",
      "C1输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/5A，最高 100W",
      "C1 PPS": "5–20V/5A，最高 100W",
      "C2输出": "5V/3A、9V/3A、12V/2.25A、15V/2A、20V/1.5A，最高 30W",
      "C2 PPS": "5–11V/3A，单口最高 30W",
      "A口输出": "5V/3A、9V/2.2A、10V/1.66A，最高 20W",
      "多口功率分配": "C1+C2 为 65W+30W，C1+A 为 65W+20W，C2+A 为 30W+20W，三口 65W+30W+10W",
      "尺寸": "66.07 × 65.97 × 30.48 mm",
      "重量": "约 206.7g",
      "快充协议": "PD 3.0、PPS、QC 3+、QC 4+、QC 5、SCP、FCP、AFC、SFCP",
      "特色功能": "氮化镓、折叠插脚",
      "附赠线材": "1.5m USB-C 转 USB-C，100W，USB 2.0",
      "配色": "棋盘黑、棋盘白"
    },
    "sources": [
      {
        "name": "充电头网 XX105G1 实测",
        "url": "https://www.chongdiantou.com/archives/359355.html",
        "checkedAt": "2026-12-20"
      }
    ],
    "release_date": "",
    "reviews": [
      {
        "title": "联想小新105W三口氮化镓充电器拆解：配置2C1A接口，支持100W PD快充",
        "url": "https://www.bilibili.com/video/BV1Zu4y1E7No/",
        "platform": "哔哩哔哩",
        "author": "充电头网",
        "publishedAt": "2023-11-01",
        "cover": "https://i0.hdslb.com/bfs/archive/768fd46f942be06d1a62e55eff6d37023de71245.jpg",
        "scope": "2C1A 拆解",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "清仓好价？56的联想小新105W三口氮化镓充电器值得入手吗？",
        "url": "https://www.bilibili.com/video/BV1oMqgB7Et8/",
        "platform": "哔哩哔哩",
        "author": "充电行者",
        "publishedAt": "2025-12-17",
        "cover": "https://i0.hdslb.com/bfs/archive/fac4fdf0fe11683781ef1c44860b4a69a0a734b6.jpg",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/chargers/XX105G1.webp",
    "valueInputs": {
      "singlePortPowerW": 100,
      "powerConditions": "C1 单口，20V/5A",
      "sourceUrl": "https://www.chongdiantou.com/archives/359355.html"
    }
  },
  {
    "id": "cuktech-ta1408",
    "category": "充电器",
    "name": "酷态科 15 号电能基站万象屏套装",
    "brand": "酷态科 CUKTECH",
    "model": "TA1408",
    "release_date": "2026-10",
    "tags": [
      "140W",
      "3C1A",
      "4AC",
      "万象屏",
      "磁吸底座"
    ],
    "price": "399 元",
    "referencePrice": {
      "amount": 399,
      "currency": "CNY",
      "variant": "万象屏套装",
      "kind": "首发价",
      "observedAt": "2026-10-30",
      "sourceUrl": "https://www.ithome.com/1/019/957.htm"
    },
    "specs": {
      "最大功率": "140W",
      "接口配置": "3C1A4AC1Pogo",
      "AC插座": "4 个交流插座，250V/10A，最高 2500W",
      "输入电压": "USB 模块 200–240V~ 50/60Hz 2A",
      "单口最大输出": "140W",
      "C1/C2输出": "5V/3A、9V/3A、11V/6A、12V/3A、15V/3A、20V/6A、28V/5A，最高 140W",
      "C3输出": "5V/3A、9V/3A、11V/3A、12V/2.5A、15V/2A，最高 33W",
      "A口输出": "5V/2A，最高 10W",
      "Pogo Pin输出": "25–29.3V/5.6A，最高 140W",
      "多口功率分配": "C1+C2 或 C1/C2+C3 为 100W+33W，C3+A 为 10W+10W，三 C 口 80W+33W+22W",
      "底座功率分配": "C1+C2+A 为 80W+45W+10W，四口 80W+45W+7.5W+7.5W",
      "连接万象屏": "C1+C2+A 为 80W+33W+10W，四口 80W+33W+10W+10W",
      "私有协议": "小米澎湃秒充 120W、华为超级快充 66W",
      "快充协议": "AVS",
      "尺寸": "底座 95 × 119.1 × 36.5 mm，屏幕 84 × 55.7 × 66.5 mm",
      "电源线长": "约 1.5m",
      "特色功能": "2.8 英寸磁吸万象屏，显示充电数据和生活信息"
    },
    "valueInputs": {
      "singlePortPowerW": 140,
      "powerConditions": "C1 或 C2 单口，28V/5A，交流输入 200–240V",
      "sourceUrl": "https://cuktech.com.cn/uploads/image/20261124/fc65cc73d81133e6dc669445f41e9f60.webp"
    },
    "sources": [
      {
        "name": "酷态科产品介绍",
        "url": "https://cuktech.com.cn/products/ta1408.html",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "底座与屏幕规格",
        "url": "https://cuktech.com.cn/uploads/image/20261124/fc65cc73d81133e6dc669445f41e9f60.webp",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "磁吸供电与包装清单",
        "url": "https://cuktech.com.cn/uploads/image/20261124/4c58bbdce71dda93cb587022ac13d8b7.webp",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "单口与双口分配",
        "url": "https://cuktech.com.cn/uploads/image/20261124/07a48291c51f83b84497fe61e1f95630.webp",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "三口与四口分配",
        "url": "https://cuktech.com.cn/uploads/image/20261124/1c00c32d02f28adc98cab69544a85a15.webp",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "屏幕模式功率分配",
        "url": "https://cuktech.com.cn/uploads/image/20261124/f3cfbc903be398e0f17afa2514222920.webp",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "上市信息与套装价格",
        "url": "https://www.ithome.com/1/019/957.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "华为快充也拿下了！开箱评测酷态科15号电能基站",
        "url": "https://www.bilibili.com/video/BV1ACxS67EM1/",
        "platform": "哔哩哔哩",
        "author": "站长巨帅",
        "publishedAt": "2026-11-04",
        "cover": "https://i1.hdslb.com/bfs/archive/20d6901dc9337ce5b657f83ee1d41873ea377bdc.jpg",
        "scope": "万象屏套装开箱与充电体验",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/chargers/TA1408.webp"
  },
  {
    "id": "igame-sigil-s103",
    "category": "充电器",
    "name": "七彩虹 iGame 灵印 Sigil S103 100W",
    "brand": "七彩虹 Colorful",
    "model": "S103",
    "release_date": "2026-11",
    "tags": [
      "氮化镓",
      "100W",
      "2C1A",
      "PD 3.2",
      "AVS",
      "折叠插脚"
    ],
    "price": "129 元 首销",
    "referencePrice": {
      "amount": 129,
      "currency": "CNY",
      "kind": "首销价",
      "observedAt": "2026-11-09",
      "sourceUrl": "https://www.ithome.com/1/024/492.htm"
    },
    "specs": {
      "最大功率": "100W MAX",
      "接口配置": "2C1A",
      "输入电压": "100–240V~ 50/60Hz 2A",
      "单口最大输出": "100W",
      "C1/C2输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/5A，最高 100W",
      "C1/C2 PPS": "5–20V/5A，最高 100W",
      "C1/C2 AVS": "9–20V/3A，最高 60W",
      "C1/A口 UFCS": "5.5–11V/3A，最高 33W",
      "A口输出": "5V/3A、9V/2A、12V/1.5A、10V/2.25A、11V/3A，最高 33W",
      "多口功率分配": "C1+C2 为 65W+35W、45W+45W 或 35W+65W，C1+A 为 65W+33W，C2+A 共 15W，三口 65W+7.5W+7.5W",
      "尺寸": "56.38 × 65.13 × 33.40 mm",
      "重量": "约 198.9g",
      "快充协议": "PD 3.2、AVS、PPS、UFCS、SCP、QC 3.0、QC 5、DCP",
      "特色功能": "氮化镓，PFC 与高频 QR 架构，折叠插脚",
      "配色": "云白、玄胭红、冰蓝"
    },
    "valueInputs": {
      "singlePortPowerW": 100,
      "powerConditions": "C1 或 C2 单口，20V/5A",
      "sourceUrl": "https://www.chongdiantou.com/archives/1796869831476.html"
    },
    "sources": [
      {
        "name": "充电头网协议与负载测试",
        "url": "https://www.chongdiantou.com/archives/1796869831476.html",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "S103 包装参数",
        "url": "https://static.chongdiantou.com/uploads/2026/12/10/dngohpv2op9i90zdi9",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "多口分配与配色",
        "url": "https://www.chongdiantou.com/archives/1796092945712.html",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "上市信息与首销价格",
        "url": "https://www.ithome.com/1/024/492.htm",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "七彩虹灵印S103充电器评测：新一代氮化镓合封主控搭配高频QR架构，100W输出适配iPhone18系列",
        "url": "https://www.bilibili.com/video/BV1hJCiz7ESw/",
        "platform": "哔哩哔哩",
        "author": "充电头网评测室",
        "publishedAt": "2026-12-10",
        "cover": "https://i2.hdslb.com/bfs/archive/f8e3f07ec02e709dd97be4c8aedc431425e49264.jpg",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "七彩虹充电器?100W氮化镓S103充电器 评测拆解",
        "url": "https://www.bilibili.com/video/BV13MyVznE1v/",
        "platform": "哔哩哔哩",
        "author": "究物研社",
        "publishedAt": "2026-11-22",
        "cover": "https://i2.hdslb.com/bfs/archive/8de223affdb63fdd9c2ee258229431406df6c13f.jpg",
        "scope": "实测与拆解",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/chargers/S103.webp"
  },
  {
    "id": "oneplus-magic-box-140w",
    "category": "充电器",
    "name": "一加小魔盒 140W 三口超级闪充充电器",
    "brand": "一加 OnePlus",
    "release_date": "2026-12",
    "tags": [
      "氮化镓",
      "140W",
      "2C1A",
      "SUPERVOOC",
      "AVS",
      "折叠插脚"
    ],
    "price": "329 元 首销",
    "referencePrice": {
      "amount": 329,
      "currency": "CNY",
      "kind": "首销价",
      "observedAt": "2026-12-17",
      "sourceUrl": "https://www.ithome.com/1/043/746.htm"
    },
    "specs": {
      "最大功率": "140W MAX",
      "接口配置": "2C1A",
      "单口最大输出": "120W",
      "C1/C2输出": "SUPERVOOC 120W、PD 100W、AVS 60W",
      "A口输出": "SUPERVOOC 120W",
      "多口功率分配": "双口 80W+60W，双 SUPERVOOC 模式 80W+67W",
      "快充协议": "SUPERVOOC、PD 3.2、PD 3.0、AVS、PPS、QC 3.0",
      "体积": "约 130cm³",
      "重量": "约 204g",
      "特色功能": "氮化镓，双路独立供电，动态功率分配，折叠插脚",
      "附赠线材": "12A USB-C 转 USB-C 硅胶线，支持 SUPERVOOC 120W 和 PD 240W"
    },
    "valueInputs": {
      "singlePortPowerW": 120,
      "powerConditions": "任一单口使用 SUPERVOOC，双 C 口同时输出最高 140W，双 SUPERVOOC 模式最高 147W",
      "sourceUrl": "https://www.ithome.com/1/043/746.htm"
    },
    "sources": [
      {
        "name": "上市信息与功率分配",
        "url": "https://www.ithome.com/1/043/746.htm",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "单口规格与配线",
        "url": "https://img.ithome.com/newsuploadfiles/2026/12/f6eba592-09da-4716-88a2-3344e010d0e2.jpg?x-bce-process=image/format,f_auto",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "一加新品发布信息",
        "url": "https://www.chongdiantou.com/archives/1797559543924.html",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "一加小魔盒140W 三口氮化镓，多口快充 不再顾此失彼",
        "url": "https://www.bilibili.com/video/BV1kDU8z8EuT/",
        "platform": "哔哩哔哩",
        "author": "清风玩数码",
        "publishedAt": "2026-12-18",
        "cover": "https://i2.hdslb.com/bfs/archive/f074ebb0d8fe10c7148442e62b14df06b48079c6.jpg",
        "scope": "多口充电演示",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/chargers/oneplus-magic-box-140w.webp"
  },
  {
    "id": "honor-dual-120w-gan",
    "category": "充电器",
    "name": "荣耀超级快充双口充电器 GaN 120W",
    "brand": "荣耀 HONOR",
    "model": "HN-200600CP1",
    "release_date": "2026-11",
    "tags": [
      "氮化镓",
      "120W",
      "2C",
      "UFCS",
      "AVS",
      "折叠插脚"
    ],
    "price": "179 元",
    "referencePrice": {
      "amount": 179,
      "currency": "CNY",
      "kind": "商城价",
      "observedAt": "2026-12-20",
      "sourceUrl": "https://www.honor.com/cn/shop/product/10086869166451.html"
    },
    "specs": {
      "最大功率": "120W MAX",
      "接口配置": "2C",
      "输入电压": "100–130V 或 200–240V~ 50/60Hz 2.5A",
      "单口最大输出": "120W",
      "C1/C2输出": "200–240V 输入，PD 5V/3A、9V/3A、12V/3A、15V/3A、20V/3.25A，最高 65W",
      "C1/C2 PPS": "5–20V/5A，最高 100W",
      "C1/C2 AVS": "最高 60W",
      "C1/C2 SCP与UFCS": "5.5–20V/6A，最高 120W",
      "低压输入单口输出": "100–130V 输入，5V/3A、9V/3A、11V/4.1A、12V/3A、15V/3A、20V/3A，最高 60W",
      "多口功率分配": "200–240V 输入时 SCP、PPS 或 UFCS 为 100W+20W，PD 固定档为 45W+20W，100–130V 输入时 20W+20W",
      "重量": "约 103.9g",
      "快充协议": "SCP、UFCS、PD、PPS、AVS",
      "特色功能": "氮化镓，半包胶折叠插脚",
      "附赠线材": "1m USB-C 转 USB-C 数据线"
    },
    "valueInputs": {
      "singlePortPowerW": 120,
      "powerConditions": "输入 200–240V，任一 USB-C 单口使用 6A 线，SCP 或 UFCS 20V/6A，输入 100–130V 时最高 60W",
      "sourceUrl": "https://www.ithome.com/1/030/470.htm"
    },
    "sources": [
      {
        "name": "荣耀产品规格",
        "url": "https://www.honor.com/cn/accessories/honor-supercharge-dual-port-charger-gan/",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "荣耀商城",
        "url": "https://www.honor.com/cn/shop/product/10086869166451.html",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "输入输出档位与发布时间",
        "url": "https://www.ithome.com/1/030/470.htm",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "包装型号与配线要求",
        "url": "https://img.ithome.com/newsuploadfiles/2026/11/1ed362d8-500c-4351-b699-7a0d82545d4d.jpg?x-bce-process=image/format,f_auto",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "179元值不值？荣耀120W双口氮化镓首发评测评测",
        "url": "https://www.bilibili.com/video/BV1NQyrzREKV/",
        "platform": "哔哩哔哩",
        "author": "阿甘体验",
        "publishedAt": "2026-11-25",
        "cover": "https://i0.hdslb.com/bfs/archive/ed89abe3779e2392de7a6acac30bad8d8c243605.jpg",
        "checkedAt": "2026-12-20"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "荣耀商城",
        "url": "https://www.honor.com/cn/shop/product/10086869166451.html",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/chargers/HN-200600CP1.webp"
  },
  {
    "id": "huawei-66w-constant",
    "category": "充电器",
    "name": "华为超级快充多设备电源适配器 66W 恒功率版",
    "brand": "华为 HUAWEI",
    "model": "HW-200330CP0",
    "release_date": "2026-10",
    "tags": [
      "66W",
      "1C",
      "恒功率",
      "UFCS",
      "6A 线"
    ],
    "price": "129 元",
    "referencePrice": {
      "amount": 129,
      "currency": "CNY",
      "kind": "建议零售价",
      "observedAt": "2026-10-20",
      "sourceUrl": "https://www.ithome.com/1/015/432.htm"
    },
    "specs": {
      "最大功率": "66W MAX",
      "接口配置": "1C",
      "输入电压": "100–130V 或 200–240V~ 50/60Hz 1.8A",
      "单口最大输出": "66W",
      "C口输出": "200–240V 输入，5V/2A、9V/3A、10V/4A、11V/6A、12V/3A、15V/3A、20V/3.3A",
      "低压输入单口输出": "100–130V 输入，5V/2A、9V/3A、10V/4A、12V/3A、15V/2.66A、20V/2A",
      "C口PD": "5V/3A、9V/3A、12V/3A、15V/3A、20V/3.3A，最高 66W",
      "C口PPS": "3.4–21V/3.3A，最高 66W",
      "C口UFCS": "66W",
      "尺寸": "46.07 × 46.07 × 31.44 mm",
      "重量": "约 107.9g",
      "快充协议": "SCP、FCP、UFCS 1.0、PD 3.0、PPS、QC 2.0、QC 5、DCP",
      "特色功能": "20V/3.3A 恒功率输出，固定插脚",
      "附赠线材": "1.8m 6A USB-C 转 USB-C，USB 2.0",
      "配色": "白色"
    },
    "valueInputs": {
      "singlePortPowerW": 66,
      "powerConditions": "200–240V 输入，USB-C 单口 20V/3.3A 或 11V/6A，100–130V 输入时最高 40W",
      "sourceUrl": "https://www.chongdiantou.com/archives/1796778440515.html"
    },
    "sources": [
      {
        "name": "上市信息与定价",
        "url": "https://www.ithome.com/1/015/432.htm",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "充电头网协议实测与拆解",
        "url": "https://www.chongdiantou.com/archives/1796778440515.html",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "「Charlie」华为超级快充多设备电源适配器66W恒功率版｜真恒功率｜良心定价｜iPhone17/18不断充｜满血“冰糖”｜苹果充电器推荐｜性价比拉满充电器",
        "url": "https://www.bilibili.com/video/BV1NMna6SEWc/",
        "platform": "哔哩哔哩",
        "author": "Charlie执行日日不断",
        "publishedAt": "2026-10-24",
        "cover": "https://i1.hdslb.com/bfs/archive/c11794f12195b4b94fc1ef805fd920056e8b5a13.jpg",
        "scope": "恒功率输出与设备兼容性",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/chargers/HW-200330CP0.webp"
  },
  {
    "id": "apple-usb-c-70w-2026",
    "category": "充电器",
    "name": "苹果 70W USB-C 电源适配器 2026 款",
    "brand": "苹果 Apple",
    "model": "A3543",
    "release_date": "2026-10",
    "tags": [
      "70W",
      "1C",
      "PD 3.2",
      "AVS",
      "交流电源接口 2"
    ],
    "price": "449 元",
    "referencePrice": {
      "amount": 449,
      "currency": "CNY",
      "kind": "建议零售价",
      "observedAt": "2026-10-29",
      "sourceUrl": "https://www.ithome.com/1/019/252.htm"
    },
    "specs": {
      "最大功率": "70W MAX",
      "接口配置": "1C",
      "输入电压": "100–240V~ 50–60Hz 1.8A",
      "单口最大输出": "70W",
      "C口输出": "5V/3A、9V/3A、15V/3A、20.6V/3.4A",
      "C口AVS": "9–15V/3A、15–20V/3.4A",
      "尺寸": "64.98 × 64.91 × 28.49 mm",
      "重量": "约 163.4g",
      "快充协议": "PD 3.2、SPR AVS、DCP",
      "特色功能": "交流电源接口 2，可拆卸折叠插头",
      "配色": "白色"
    },
    "valueInputs": {
      "singlePortPowerW": 70,
      "powerConditions": "USB-C 单口，20.6V/3.4A",
      "sourceUrl": "https://www.chongdiantou.com/archives/1793790030809.html"
    },
    "sources": [
      {
        "name": "Apple Store 产品规格",
        "url": "https://www.apple.com.cn/shop/product/mkfp4ch/a",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "上市信息与价格",
        "url": "https://www.ithome.com/1/019/252.htm",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "充电头网协议与负载测试",
        "url": "https://www.chongdiantou.com/archives/1793790030809.html",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "苹果新款70W适配器评测：新增PD3.2 SPR AVS，为iPhone18及后续新品铺路",
        "url": "https://www.bilibili.com/video/BV1HQxQ6SEg9/",
        "platform": "哔哩哔哩",
        "author": "充电头网评测室",
        "publishedAt": "2026-11-05",
        "cover": "https://i1.hdslb.com/bfs/archive/97396a729def7ad3e87a4ea9ab5eccc372a8d6dc.jpg",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "苹果新 70W 充电头到底改了啥？不只是换接口，AVS 才是重点",
        "url": "https://www.bilibili.com/video/BV1PAWj6UEgN/",
        "platform": "哔哩哔哩",
        "author": "充电仙人Privater",
        "publishedAt": "2026-11-11",
        "cover": "https://i1.hdslb.com/bfs/archive/94c67a884dec0a79de1ad05705d9cda8fa9b5cfd.jpg",
        "scope": "接口与 AVS 协议",
        "checkedAt": "2026-12-20"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "Apple Store",
        "url": "https://www.apple.com.cn/shop/product/mkfp4ch/a",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/chargers/A3543.webp"
  },
  {
    "id": "apple-usb-c-140w-2026",
    "category": "充电器",
    "name": "苹果 140W USB-C 电源适配器 2026 款",
    "brand": "苹果 Apple",
    "model": "A3498",
    "release_date": "2026-10",
    "tags": [
      "140W",
      "1C",
      "PD 3.2",
      "AVS",
      "交流电源接口 2"
    ],
    "price": "729 元",
    "referencePrice": {
      "amount": 729,
      "currency": "CNY",
      "kind": "建议零售价",
      "observedAt": "2026-10-29",
      "sourceUrl": "https://www.ithome.com/1/019/252.htm"
    },
    "specs": {
      "最大功率": "140W MAX",
      "接口配置": "1C",
      "输入电压": "100–240V~ 50–60Hz 2A",
      "单口最大输出": "140W",
      "C口输出": "5V/3A、9V/3A、15V/3A、20V/5A、28V/5A",
      "C口AVS": "9–15V/3A、15–20V/4.7A、15–28V/5A",
      "尺寸": "74.97 × 96.03 × 28.41 mm",
      "重量": "约 319.8g",
      "快充协议": "PD 3.2、SPR AVS、EPR AVS、DCP",
      "特色功能": "交流电源接口 2，可拆卸折叠插头",
      "配色": "白色"
    },
    "valueInputs": {
      "singlePortPowerW": 140,
      "powerConditions": "USB-C 单口，PD EPR 28V/5A",
      "sourceUrl": "https://www.chongdiantou.com/archives/1795769661292.html"
    },
    "sources": [
      {
        "name": "Apple Store 产品规格",
        "url": "https://www.apple.com.cn/shop/product/mkfq4ch/a",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "上市信息与价格",
        "url": "https://www.ithome.com/1/019/252.htm",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "充电头网协议与负载测试",
        "url": "https://www.chongdiantou.com/archives/1795769661292.html",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "A3498 国行版标签",
        "url": "https://static.chongdiantou.com/uploads/2026/11/27/dn5v5cbr0p0svqzfps",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "苹果新款MacBook Pro16原装140W评测：加入9-20V AVS调压，兼容iPhone18系列",
        "url": "https://www.bilibili.com/video/BV1FfyzzGEKg/",
        "platform": "哔哩哔哩",
        "author": "充电头网评测室",
        "publishedAt": "2026-11-25",
        "cover": "https://i1.hdslb.com/bfs/archive/966811b96861227ca242121ae1346ad21a2335d5.jpg",
        "scope": "A3498 协议与兼容性测试",
        "checkedAt": "2026-12-20"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "Apple Store",
        "url": "https://www.apple.com.cn/shop/product/mkfq4ch/a",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/chargers/A3498.webp"
  },
  {
    "id": "topfeel-tfd400",
    "category": "充电器",
    "name": "极夜 400W 氮化镓电源适配器",
    "brand": "极夜 TOPFEEL",
    "model": "TFD400",
    "release_date": "2026-12",
    "tags": [
      "400W",
      "氮化镓",
      "DC 7909",
      "主动风冷"
    ],
    "price": "499 元",
    "referencePrice": {
      "amount": 499,
      "currency": "CNY",
      "kind": "首发价",
      "observedAt": "2026-12-06",
      "sourceUrl": "https://www.ithome.com/1/037/782.htm"
    },
    "specs": {
      "最大功率": "400W MAX",
      "接口配置": "1DC",
      "输入电压": "100–240V~",
      "单口最大输出": "400W",
      "DC口输出": "DC 7909，20V/20A",
      "尺寸": "112 × 85 × 50 mm",
      "散热": "8010 液态轴承风扇，最高 1500rpm，支持温控启停",
      "特色功能": "氮化镓电源，主动风冷",
      "附赠转接头": "DC 7909 转 DC 7450、DC 5525、方口"
    },
    "valueInputs": {
      "singlePortPowerW": 400,
      "powerConditions": "DC 7909 单口，20V/20A",
      "sourceUrl": "https://www.ithome.com/1/037/782.htm"
    },
    "sources": [
      {
        "name": "上市信息与转接规格",
        "url": "https://www.ithome.com/1/037/782.htm",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "充电头网散热与功率规格",
        "url": "https://www.chongdiantou.com/archives/1797573177670.html",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "这么小的电源，居然有400W？极夜TOPFEEL 400W氮化镓电源适配器实测！",
        "url": "https://www.bilibili.com/video/BV1YGUhzLEuJ/",
        "platform": "哔哩哔哩",
        "author": "极夜TOPFEEL",
        "publishedAt": "2026-12-18",
        "cover": "https://i0.hdslb.com/bfs/archive/a81f495fe49ee7b0f4aeac01cd72f55da5bffdba.jpg",
        "scope": "厂商负载测试",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/chargers/TFD400.webp"
  },
  {
    "id": "baseus-energeek-gd31",
    "category": "充电器",
    "name": "倍思飓风 8 号 200W 桌面充电站",
    "brand": "倍思 Baseus",
    "model": "E01252",
    "release_date": "2026-12",
    "tags": [
      "200W",
      "5C1A",
      "四根伸缩线",
      "主动风冷",
      "AVS",
      "屏显"
    ],
    "price": "699 元",
    "referencePrice": {
      "amount": 699,
      "currency": "CNY",
      "kind": "首发价",
      "observedAt": "2026-12-13",
      "sourceUrl": "https://www.ithome.com/1/041/185.htm"
    },
    "specs": {
      "最大功率": "200W MAX",
      "接口配置": "5C1A",
      "单口最大输出": "140W",
      "C1/C2输出": "12V/3A、15V/3A、20V/5A、28V/5A，最高 140W",
      "C3/C4/C5输出": "12V/3A、15V/3A、20V/3.25A，最高 65W",
      "A口输出": "5V/3A、9V/2A、12V/1.5A、10V/2.25A，最高 22.5W",
      "多口功率分配": "双 C 口 200W，1C1A 162.5W，三 C 口 195W，2C1A 187.5W，四或五 C 口 200W，3C1A 或 4C1A 197.5W，六口 195W",
      "私有协议": "小米澎湃秒充 90W",
      "尺寸": "120.8 × 76.5 × 66 mm",
      "重量": "约 604g",
      "快充协议": "AVS",
      "自带线": "4 根 USB-C 编织伸缩线，1.2m 1 根、0.8m 3 根",
      "特色功能": "主动风冷，交互屏幕，App 管理，PowerTune 3.0 动态功率分配",
      "配色": "星际黑"
    },
    "valueInputs": {
      "singlePortPowerW": 140,
      "powerConditions": "C1 或 C2 单口，28V/5A",
      "sourceUrl": "https://img.ithome.com/newsuploadfiles/2026/12/b1e5fbfd-64ce-4947-82d3-187c4d5b9aad.png?x-bce-process=image/format,f_auto"
    },
    "sources": [
      {
        "name": "上市信息与价格",
        "url": "https://www.ithome.com/1/041/185.htm",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "充电头网接口与充电协议",
        "url": "https://www.chongdiantou.com/archives/1796954880767.html",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "机身尺寸与散热",
        "url": "https://www.chongdiantou.com/archives/1797573177670.html",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "GD31 输出参数",
        "url": "https://img.ithome.com/newsuploadfiles/2026/12/b1e5fbfd-64ce-4947-82d3-187c4d5b9aad.png?x-bce-process=image/format,f_auto",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "多口功率分配表",
        "url": "https://img.ithome.com/newsuploadfiles/2026/12/9ddd5888-e593-46fb-9f77-59d6c431a0c8.jpg?x-bce-process=image/format,f_auto",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "内置4根伸缩线的主动散热桌面充电器？倍思飓风8号桌充评测",
        "url": "https://www.bilibili.com/video/BV18RywzJEuF/",
        "platform": "哔哩哔哩",
        "author": "北昇充电站",
        "publishedAt": "2026-12-12",
        "cover": "https://i2.hdslb.com/bfs/archive/0a9e75686282dcf1200431960e8fed0680a672ed.jpg",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "倍思飓风8号桌面充电站首发开箱测试！",
        "url": "https://www.bilibili.com/video/BV1TryNzdEf2/",
        "platform": "哔哩哔哩",
        "author": "無一先生",
        "publishedAt": "2026-12-12",
        "cover": "https://i2.hdslb.com/bfs/archive/f31e038f553df41b1b20d43f574b65fda403b140.jpg",
        "scope": "开箱与充电测试",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/chargers/E01252.webp"
  },
  {
    "id": "baseus-enerfill-fe22",
    "category": "充电器",
    "name": "倍思小冰充 FE22 60W",
    "brand": "倍思 Baseus",
    "model": "E01261",
    "release_date": "2026-11",
    "tags": [
      "60W",
      "1C",
      "AVS",
      "折叠插脚"
    ],
    "price": "89 元",
    "referencePrice": {
      "amount": 89,
      "currency": "CNY",
      "kind": "建议零售价",
      "observedAt": "2026-11-15",
      "sourceUrl": "https://www.ithome.com/1/027/374.htm"
    },
    "specs": {
      "最大功率": "60W MAX",
      "接口配置": "1C",
      "输入电压": "200–240V~ 50/60Hz 1.5A",
      "单口最大输出": "60W",
      "C口输出": "5V/3A、9V/3A、15V/3A、20V/3A",
      "C口AVS": "最高 60W",
      "尺寸": "36.5 × 36.5 × 48 mm",
      "重量": "约 102g",
      "快充协议": "AVS、UFCS、PD、QC、PPS",
      "特色功能": "折叠插脚",
      "配色": "深樱桃红、皓月白、星海蓝"
    },
    "valueInputs": {
      "singlePortPowerW": 60,
      "powerConditions": "200–240V 输入，USB-C 单口 20V/3A",
      "sourceUrl": "https://img.ithome.com/newsuploadfiles/2026/11/8daed98f-c169-4dcd-9657-f68b05707b05.png?x-bce-process=image/format,f_auto"
    },
    "sources": [
      {
        "name": "上市信息与协议",
        "url": "https://www.ithome.com/1/027/374.htm",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "FE22 电气参数与外观尺寸",
        "url": "https://img.ithome.com/newsuploadfiles/2026/11/8daed98f-c169-4dcd-9657-f68b05707b05.png?x-bce-process=image/format,f_auto",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/chargers/E01261.webp"
  },
  {
    "id": "huntkey-g140",
    "category": "充电器",
    "name": "航嘉高能 G140 屏显桌面充电站",
    "brand": "航嘉 Huntkey",
    "model": "G140",
    "release_date": "2026-12",
    "tags": [
      "140W",
      "4C2A4AC",
      "彩屏",
      "小米 120W",
      "AVS"
    ],
    "price": "499 元",
    "referencePrice": {
      "amount": 499,
      "currency": "CNY",
      "kind": "建议零售价",
      "observedAt": "2026-12-07",
      "sourceUrl": "https://www.ithome.com/1/037/944.htm"
    },
    "specs": {
      "最大功率": "140W",
      "接口配置": "4C2A4AC",
      "商品型号": "SSA408",
      "AC插座": "顶部 2 个五孔、背面 2 个双孔，250V/10A，最高 2500W",
      "输入电压": "USB 模块 200–240V~ 50/60Hz 2A",
      "单口最大输出": "140W",
      "C1/C2输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/5A、28V/5A，最高 140W",
      "C1/C2 PPS": "5–20V/5A，最高 100W",
      "C1/C2 AVS": "9–20V、15–28V，最高 140W",
      "C1/C2 UFCS": "3.4–11V/3A，最高 33W",
      "C3/C4输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/6A，最高 120W",
      "C3/C4 PPS": "5–11V/6A、5–20V/6A，最高 120W",
      "A1/A2输出": "5V/3A、9V/2A、10V/2.25A、12V/1.5A，最高 22.5W",
      "多口功率分配": "C1+C2 为 67W+67W，C1/C2 搭配 C3/C4 为 100W+30W 或 30W+100W，1C1A 为 100W+22.5W，双 A 口共享 15W",
      "三至六口分配": "3C 为 67W+45W+20W，4C 为 45W+45W+20W+20W，4C1A 为 45W+45W+20W+10W+12W，六口为四 C 口 45W+45W+20W+10W、双 A 口共享 15W",
      "私有协议": "C3、C4 支持小米澎湃秒充 120W",
      "尺寸": "114 × 112.8 × 48.1 mm",
      "重量": "625±15g",
      "快充协议": "PD 3.2、AVS、PPS、UFCS、QC 2.0、QC 3.0、QC 5、SCP、FCP、AFC、Apple 2.4A",
      "特色功能": "2.26 英寸 TFT 彩屏，旋钮控制，分口电压、电流和功率显示",
      "配色": "深灰色"
    },
    "valueInputs": {
      "singlePortPowerW": 140,
      "powerConditions": "C1 或 C2 单口，PD EPR 28V/5A，200–240V 输入",
      "sourceUrl": "https://static.chongdiantou.com/uploads/2026/12/03/dnaq6wkbsu3trkgeha"
    },
    "sources": [
      {
        "name": "上市信息与价格",
        "url": "https://www.ithome.com/1/037/944.htm",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "SSA408 商品规格表",
        "url": "https://img.ithome.com/newsuploadfiles/2026/12/045f2f8d-de01-4701-91fc-92c6b9e44b11.png",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "充电头网接口与协议实测",
        "url": "https://www.chongdiantou.com/archives/1796263491568.html",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "G140 铭牌与功率分配",
        "url": "https://static.chongdiantou.com/uploads/2026/12/03/dnaq6wkbsu3trkgeha",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "C1 与 C2 协议档位",
        "url": "https://static.chongdiantou.com/uploads/2026/12/03/dnaq7aoji29pzjgw6t",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "多口负载测试",
        "url": "https://www.chongdiantou.com/archives/1796632987968.html",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "10 个接口、最高 140W，还支持小米 120W 澎湃秒充？航嘉高能G140桌面充电站拆解实测",
        "url": "https://www.bilibili.com/video/BV1MXUPzPECV/",
        "platform": "哔哩哔哩",
        "author": "闲蛋智造",
        "publishedAt": "2026-12-15",
        "cover": "https://i2.hdslb.com/bfs/archive/d84902764d69369c95ee9aae125d5996076e8e03.jpg",
        "scope": "拆解与充电测试",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "【航嘉】桌面杂乱终结者｜航嘉高能G140屏显充电站使用体验！",
        "url": "https://www.bilibili.com/video/BV1A6CLzVE5Y/",
        "platform": "哔哩哔哩",
        "author": "陈舒舒Shushu",
        "publishedAt": "2026-12-10",
        "cover": "https://i2.hdslb.com/bfs/archive/156018dfcbe996146321dbff760c5b5db5ffd5f4.jpg",
        "scope": "功率分配与温控体验",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/chargers/G140.webp"
  },
  {
    "id": "baseus-enercore-cd11-67w",
    "category": "充电器",
    "name": "倍思 EnerCore CD11 七合一充电站 67W",
    "brand": "倍思 Baseus",
    "model": "E0307B",
    "release_date": "2026-12",
    "tags": [
      "67W",
      "2C1A",
      "2AC",
      "伸缩线",
      "华为手表无线充"
    ],
    "price": "349 元",
    "referencePrice": {
      "amount": 349,
      "currency": "CNY",
      "kind": "上市价",
      "observedAt": "2026-12-07",
      "sourceUrl": "https://www.ithome.com/1/037/946.htm"
    },
    "specs": {
      "最大功率": "67W",
      "接口配置": "2C1A1无线2AC",
      "AC插座": "2 个五孔插座，250V/10A，合计最高 2500W",
      "输入电压": "USB 模块 200–240V~ 50/60Hz 1.2A",
      "单口最大输出": "67W",
      "C1/C2输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/3.35A，最高 67W",
      "A口输出": "5V/3A、9V/3A、12V/2.5A，最高 30W",
      "无线充": "华为手表 2.5W",
      "多口功率分配": "C1+C2 为 45W+20W 或 33W+33W，C1+A 为 45W+18W，C2+A 共 15W，三口 45W+15W",
      "私有协议": "华为 SCP 66W",
      "快充协议": "UFCS、PD 3.0、PPS、QC 3.0、FCP、SCP、DCP、AFC",
      "重量": "约 407g",
      "电源线长": "1.58m",
      "特色功能": "自带 USB-C 伸缩线，折叠式手表充电座",
      "材质": "PC",
      "配色": "星际黑"
    },
    "valueInputs": {
      "singlePortPowerW": 67,
      "powerConditions": "USB-C 伸缩线或独立 USB-C 单口，20V/3.35A",
      "sourceUrl": "https://img.ithome.com/newsuploadfiles/2026/12/a3e10fa8-7e6c-4edd-a041-4250022109e3.png"
    },
    "sources": [
      {
        "name": "上市信息与快充协议",
        "url": "https://www.ithome.com/1/037/946.htm",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "E0307B 输入输出与功率分配",
        "url": "https://img.ithome.com/newsuploadfiles/2026/12/a3e10fa8-7e6c-4edd-a041-4250022109e3.png",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/chargers/E0307B.webp"
  },
  {
    "id": "aohi-170w-aoc-c024",
    "category": "充电器",
    "name": "奥海 170W 智显屏 AI 氮化镓充电器",
    "brand": "奥海 AOHI",
    "model": "AOC-C024",
    "release_date": "2026-10",
    "tags": [
      "氮化镓",
      "170W",
      "2C1A",
      "PD 3.2",
      "AVS",
      "LCD 彩屏"
    ],
    "price": "369 元",
    "referencePrice": {
      "amount": 369,
      "currency": "CNY",
      "kind": "参考价",
      "observedAt": "2026-10-26",
      "sourceUrl": "https://www.bilibili.com/video/BV1Cbn96yExV/"
    },
    "specs": {
      "最大功率": "170W MAX",
      "接口配置": "2C1A",
      "输入电压": "100–240V~ 50/60Hz 3A",
      "单口最大输出": "140W",
      "C1/C2输出": "5V/3A、9V/3A、12V/3A、15V/3A、20V/5A、28V/5A，最高 140W",
      "C1/C2 PPS": "5–21V/5A，最高 105W",
      "C1/C2 AVS": "9–20V/3A、5A，最高 100W",
      "A口输出": "5V/3A、9V/2A、10V/2.25A、12V/2.5A，最高 30W",
      "多口功率分配": "双 C 口超频模式 100W+100W 或 140W+60W",
      "尺寸": "80 × 74.5 × 36 mm",
      "重量": "约 360g",
      "快充协议": "PD 3.2、AVS、PPS、QC 3.0、QC 5、FCP、SCP、AFC、DCP、Apple 2.4A",
      "特色功能": "折叠插脚，LCD 触控彩屏，蓝牙控制，1W 步进调功，OTA 升级",
      "配色": "太空灰"
    },
    "valueInputs": {
      "singlePortPowerW": 140,
      "powerConditions": "C1 或 C2 单口，28V/5A",
      "sourceUrl": "https://www.chongdiantou.com/archives/1795776707631.html"
    },
    "sources": [
      {
        "name": "上市信息与供电模式",
        "url": "https://www.chongdiantou.com/archives/1793271862503.html",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "充电头网拆解与协议测试",
        "url": "https://www.chongdiantou.com/archives/1795776707631.html",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "AOC-C024 电气参数",
        "url": "https://static.chongdiantou.com/uploads/2026/11/27/dn5xlgia8b50rmpjfz",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "充电行者上市价格",
        "url": "https://www.bilibili.com/video/BV1Cbn96yExV/",
        "checkedAt": "2026-12-20"
      }
    ],
    "reviews": [
      {
        "title": "200W狂暴模式，OTA在线升级：AOHi奥海170W智显屏快充评测",
        "url": "https://www.bilibili.com/video/BV19A1kzgEpJ/",
        "platform": "哔哩哔哩",
        "author": "充电头网评测室",
        "publishedAt": "2026-12-02",
        "cover": "https://i1.hdslb.com/bfs/archive/0841c26e20c27de31fda459c00637d040827eb62.jpg",
        "scope": "充电性能与超频模式",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "最高200W+PD 3.2 AVS+140W持续，奥海170W屏显充电器体验",
        "url": "https://www.bilibili.com/video/BV1311QzYEzC/",
        "platform": "哔哩哔哩",
        "author": "充电行者",
        "publishedAt": "2026-11-30",
        "cover": "https://i1.hdslb.com/bfs/archive/67e080aef96a6d83767d6f759ec7a50f9e1b6c17.jpg",
        "checkedAt": "2026-12-20"
      },
      {
        "title": "最高94%转换效率背后究竟用了什么料？奥海170W氮化镓充电器深度拆解与电路解析！",
        "url": "https://www.bilibili.com/video/BV15WCJz6EYs/",
        "platform": "哔哩哔哩",
        "author": "离火测拆",
        "publishedAt": "2026-12-10",
        "cover": "https://i1.hdslb.com/bfs/archive/18b71528e1c77a4d8a449701818f412d8b4dc25b.jpg",
        "scope": "电路与用料拆解",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/chargers/AOC-C024.webp"
  },
  {
    "id": "ugreen-ec607",
    "category": "充电器",
    "name": "绿联 150W 双伸缩线车载充电器",
    "brand": "绿联 UGREEN",
    "model": "EC607",
    "release_date": "2026-12",
    "tags": [
      "150W",
      "3C1A",
      "双伸缩线",
      "车充",
      "AVS"
    ],
    "specs": {
      "最大功率": "150W MAX",
      "接口配置": "3C1A",
      "输入电压": "DC 12–24V",
      "单口最大输出": "100W",
      "C1线输出": "最高 100W，AVS 40–60W",
      "C2线输出": "最高 30W",
      "C口输出": "独立接口最高 30W",
      "A口输出": "最高 30W",
      "快充协议": "AVS、PD、PPS、UFCS",
      "自带线": "双 USB-C 伸缩线，各 70cm",
      "特色功能": "机身可左右各旋转 70°，双侧防脱弹片，智能温控",
      "表面工艺": "金属喷漆",
      "保修期": "1 年"
    },
    "valueInputs": {
      "singlePortPowerW": 100,
      "powerConditions": "C1 伸缩线单独输出，车载直流供电",
      "sourceUrl": "https://www.lulian.cn/product/2142.html"
    },
    "sources": [
      {
        "name": "绿联产品规格",
        "url": "https://www.lulian.cn/product/2142.html",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "绿联产品发布日期",
        "url": "https://www.lulian.cn/search/index.php?lang=cn&page=1&search=search&searchword=%E5%85%85%E7%94%B5%E5%99%A8",
        "checkedAt": "2026-12-20"
      },
      {
        "name": "EC607 接口位置与功率",
        "url": "https://images.lulian.cn/upload/202612/EC607/EC607-36-202610.webp",
        "checkedAt": "2026-12-20"
      }
    ],
    "purchaseLinks": [
      {
        "platform": "京东",
        "url": "https://item.jd.com/100429296022.html",
        "checkedAt": "2026-12-20"
      }
    ],
    "image": "db/images/chargers/EC607.webp"
  }
];
