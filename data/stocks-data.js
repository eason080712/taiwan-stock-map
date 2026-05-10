// 台股科技產業地圖資料（內嵌版，避免 file:// CORS 限制）
window.STOCKS_DATA = {
  "topics": [
    {
      "id": "tech-supply-chain",
      "name": "科技產業總覽",
      "icon": "🗺️",
      "layers": [
        {
          "id": "upstream",
          "name": "🔺 上游",
          "shortName": "上游",
          "color": "#1e40af",
          "textColor": "#93c5fd",
          "companies": [
            { "ticker": "6488", "name": "環球晶", "fullName": "環球晶圓", "desc": "全球第3大矽晶圓供應商，提供8吋/12吋晶圓給台積電等主要晶圓廠", "gross_margin": "35-50%", "key_driver": "台積電擴廠計畫", "risk": "晶圓廠擴產放緩時新增需求消失", "sensitivity": "高" },
            { "ticker": "3532", "name": "台勝科", "fullName": "台灣勝高科技", "desc": "矽晶圓廠，台積電持股，主要供應台積電與聯電", "gross_margin": "20-30%", "key_driver": "台積電長約需求", "risk": "客戶集中度高", "sensitivity": "極高" },
            { "ticker": "3680", "name": "家登", "fullName": "家登精密工業", "desc": "全球唯一可量產EUV光罩盒的台灣廠商，台積電每條EUV產線必用", "gross_margin": "40-55%", "key_driver": "台積電EUV先進製程滲透率", "risk": "客戶集中（台積電佔60%+），外商追趕", "sensitivity": "高" },
            { "ticker": "2404", "name": "漢唐", "fullName": "漢唐集成", "desc": "半導體廠務統包工程商，深度綁定台積電新廠建設", "gross_margin": "10-15%", "key_driver": "台積電年度資本支出(CapEx)", "risk": "台積電下修CapEx時首當其衝", "sensitivity": "極高" },
            { "ticker": "5434", "name": "崇越", "fullName": "崇越科技", "desc": "半導體特殊氣體與化學品代理商，每片晶圓生產均需耗材", "gross_margin": "10-18%", "key_driver": "台積電/聯電生產量", "risk": "代理商角色毛利有限", "sensitivity": "中" }
          ]
        },
        {
          "id": "midstream-foundry",
          "name": "🔶 中游·代工",
          "shortName": "晶圓代工",
          "color": "#92400e",
          "textColor": "#fcd34d",
          "companies": [
            { "ticker": "2330", "name": "台積電", "fullName": "台灣積體電路製造", "desc": "全球最先進晶圓代工，3nm/5nm市佔>90%，CoWoS先進封裝核心", "gross_margin": "55-60%", "key_driver": "AI GPU CoWoS需求、先進製程稼動率", "risk": "地緣政治、美國晶片管制、台幣升值", "sensitivity": "高" },
            { "ticker": "2303", "name": "聯電", "fullName": "聯華電子", "desc": "成熟製程晶圓代工龍頭，22nm~0.5μm，深耕特殊製程利基", "gross_margin": "30-40%", "key_driver": "成熟製程特殊應用（車用/射頻）", "risk": "中國廠商成熟製程產能過剩", "sensitivity": "高" },
            { "ticker": "5347", "name": "世界先進", "fullName": "世界先進積體電路", "desc": "聯電轉投資，特殊製程代工，主供PMIC/顯示驅動IC", "gross_margin": "35-45%", "key_driver": "AMOLED手機滲透率", "risk": "客戶（聯詠/瑞鼎）景氣波動", "sensitivity": "中高" }
          ]
        },
        {
          "id": "midstream-ic",
          "name": "🔶 中游·IC設計",
          "shortName": "IC設計",
          "color": "#c2410c",
          "textColor": "#fed7aa",
          "companies": [
            { "ticker": "2454", "name": "聯發科", "fullName": "聯發科技", "desc": "全球手機AP市佔第2，天璣系列，另有WiFi7/車用ADAS佈局", "gross_margin": "48-52%", "key_driver": "中國手機出貨量、WiFi7滲透", "risk": "高通競爭、中國手機市場不穩定", "sensitivity": "中高" },
            { "ticker": "2379", "name": "瑞昱", "fullName": "瑞昱半導體", "desc": "PC音訊晶片市佔>80%，乙太網路晶片前3大", "gross_margin": "52-58%", "key_driver": "AI PC普及、高速網路需求", "risk": "PC市場需求疲弱", "sensitivity": "中" },
            { "ticker": "3034", "name": "聯詠", "fullName": "聯詠科技", "desc": "LCD面板驅動IC全球前2，TDDI整合觸控驅動", "gross_margin": "40-48%", "key_driver": "面板出貨量、AMOLED轉型進度", "risk": "中國競爭者崛起（奕斯偉）", "sensitivity": "高" },
            { "ticker": "3592", "name": "瑞鼎", "fullName": "瑞鼎科技", "desc": "全球AMOLED小尺寸驅動IC前2，深耕三星Display供應鏈", "gross_margin": "38-45%", "key_driver": "AMOLED滲透率、摺疊螢幕成長", "risk": "中國IC競爭、AMOLED ASP下滑", "sensitivity": "高" },
            { "ticker": "6415", "name": "矽力杰", "fullName": "矽力杰半導體", "desc": "電源管理IC(PMIC)高毛利品種，主攻中國手機市場", "gross_margin": "50-55%", "key_driver": "中國AI手機/消費電子", "risk": "中國客戶集中，地緣政治風險高", "sensitivity": "高" }
          ]
        },
        {
          "id": "midstream-memory",
          "name": "🔶 中游·記憶體",
          "shortName": "記憶體",
          "color": "#7c2d12",
          "textColor": "#fca5a5",
          "companies": [
            { "ticker": "2408", "name": "南亞科", "fullName": "南亞科技", "desc": "台灣唯一DRAM廠，景氣敏感度極高，DDR5升級受益", "gross_margin": "15-45%", "key_driver": "DRAM現貨價(DXI)、DDR5滲透", "risk": "三星/SK海力士降價競爭", "sensitivity": "極高" },
            { "ticker": "2344", "name": "華邦電", "fullName": "華邦電子", "desc": "全球NOR Flash第2大，應用穩定（BIOS/IoT/車用）", "gross_margin": "20-35%", "key_driver": "車用電子NOR Flash需求", "risk": "旺宏同業競爭、定價能力弱", "sensitivity": "中高" }
          ]
        },
        {
          "id": "downstream-osat",
          "name": "🔽 下游·封測",
          "shortName": "封裝測試",
          "color": "#065f46",
          "textColor": "#6ee7b7",
          "companies": [
            { "ticker": "3711", "name": "日月光", "fullName": "日月光投控", "desc": "全球封測市佔第1（約30%），SiP模組技術領先，AI晶片封測受益", "gross_margin": "15-22%", "key_driver": "封測稼動率、SiP新訂單", "risk": "台積電CoWoS搶奪部分封裝市場", "sensitivity": "同步" },
            { "ticker": "2449", "name": "京元電", "fullName": "京元電子", "desc": "台灣最大獨立IC測試廠，深受聯發科/聯詠信任", "gross_margin": "25-35%", "key_driver": "IC設計大廠出貨量", "risk": "日月光垂直整合競爭", "sensitivity": "同步" }
          ]
        },
        {
          "id": "downstream-pcb",
          "name": "🔽 下游·載板",
          "shortName": "ABF載板",
          "color": "#14532d",
          "textColor": "#86efac",
          "companies": [
            { "ticker": "8046", "name": "南電", "fullName": "南亞電路板", "desc": "全球ABF載板前3，NVIDIA H100/H200/B200 GPU核心供應商", "gross_margin": "20-35%", "key_driver": "AI GPU出貨量、ABF載板報價", "risk": "資本支出龐大，擴產需2-3年", "sensitivity": "先行" },
            { "ticker": "3037", "name": "欣興", "fullName": "欣興電子", "desc": "ABF載板+HDI PCB雙引擎，客戶分散（NVIDIA/Intel/AMD）", "gross_margin": "18-30%", "key_driver": "AI GPU訂單、Intel伺服器", "risk": "良率提升是關鍵挑戰", "sensitivity": "先行" },
            { "ticker": "4958", "name": "臻鼎-KY", "fullName": "臻鼎-KY", "desc": "台灣最大PCB廠，Apple iPhone PCB最大供應商", "gross_margin": "15-22%", "key_driver": "iPhone出貨量、車用PCB", "risk": "高度依賴Apple", "sensitivity": "落後" }
          ]
        },
        {
          "id": "downstream-system",
          "name": "🔽 下游·組裝",
          "shortName": "系統組裝",
          "color": "#1c4a3a",
          "textColor": "#a7f3d0",
          "companies": [
            { "ticker": "2317", "name": "鴻海", "fullName": "鴻海精密", "desc": "全球EMS第1，Apple產品代工，布局AI伺服器GB200", "gross_margin": "3-6%", "key_driver": "iPhone出貨量、AI伺服器訂單", "risk": "高度依賴Apple，iPhone週期影響大", "sensitivity": "落後" },
            { "ticker": "2382", "name": "廣達", "fullName": "廣達電腦", "desc": "NVIDIA第一大AI伺服器ODM，GB200 NVL72機櫃主力出貨商", "gross_margin": "7-11%", "key_driver": "GB200/B300出貨量、超大規模雲端CapEx", "risk": "NVIDIA路線圖延遲、AI ROI爭議", "sensitivity": "先行" },
            { "ticker": "6669", "name": "緯穎", "fullName": "緯穎科技", "desc": "專攻Meta/MS/Google超大規模雲端直供，AI伺服器佔比>50%", "gross_margin": "9-14%", "key_driver": "Meta/MS/Google AI CapEx", "risk": "客戶集中（3家Hyperscaler）", "sensitivity": "先行" },
            { "ticker": "2324", "name": "仁寶", "fullName": "仁寶電腦", "desc": "全球NB代工第2，客戶Dell/HP/Lenovo，布局AI PC", "gross_margin": "3-5%", "key_driver": "AI PC換機潮", "risk": "NB市場成熟，成長動能有限", "sensitivity": "落後" }
          ]
        }
      ]
    },
    {
      "id": "ai-server",
      "name": "AI伺服器供應鏈",
      "icon": "🤖",
      "layers": [
        {
          "id": "ai-core",
          "name": "⚡ CoWoS核心",
          "shortName": "CoWoS",
          "color": "#4c1d95",
          "textColor": "#c4b5fd",
          "companies": [
            { "ticker": "2330", "name": "台積電", "fullName": "台灣積體電路製造", "desc": "全球唯一CoWoS先進封裝商，H100/H200/B200 GPU製造核心", "gross_margin": "55-60%", "key_driver": "CoWoS月產能（目標60,000片/月）", "risk": "CoWoS良率問題、產能擴張成本", "sensitivity": "核心" }
          ]
        },
        {
          "id": "ai-substrate",
          "name": "🔷 ABF載板",
          "shortName": "ABF載板",
          "color": "#1e3a8a",
          "textColor": "#93c5fd",
          "companies": [
            { "ticker": "8046", "name": "南電", "fullName": "南亞電路板", "desc": "NVIDIA GPU ABF載板主要供應商，AI需求爆發受益最深", "gross_margin": "20-35%", "key_driver": "NVIDIA GPU出貨量", "risk": "擴產週期長（2-3年）", "sensitivity": "極高" },
            { "ticker": "3037", "name": "欣興", "fullName": "欣興電子", "desc": "ABF載板第二供應商，客戶分散", "gross_margin": "18-30%", "key_driver": "AI GPU/Intel伺服器訂單", "risk": "良率提升挑戰", "sensitivity": "高" }
          ]
        },
        {
          "id": "ai-cooling",
          "name": "❄️ 散熱液冷",
          "shortName": "散熱液冷",
          "color": "#164e63",
          "textColor": "#67e8f9",
          "companies": [
            { "ticker": "3017", "name": "奇鋐", "fullName": "奇鋐科技", "desc": "台灣液冷散熱龍頭，冷板DLC技術，AI伺服器功耗暴增受益", "gross_margin": "35-50%", "key_driver": "AI伺服器功耗（B200達1200W）", "risk": "液冷市場競爭加劇", "sensitivity": "極高" },
            { "ticker": "2421", "name": "建準", "fullName": "建準電機", "desc": "伺服器散熱風扇全球前3，液冷幫浦新產品線", "gross_margin": "20-28%", "key_driver": "AI伺服器密度提升", "risk": "風扇市場競爭", "sensitivity": "高" },
            { "ticker": "2059", "name": "川湖", "fullName": "川湖科技", "desc": "全球伺服器機架滑軌市佔第1（>50%），AI機櫃重載規格升級", "gross_margin": "45-55%", "key_driver": "AI伺服器機架出貨量", "risk": "技術標準認證門檻已是護城河", "sensitivity": "高" }
          ]
        },
        {
          "id": "ai-system",
          "name": "🖥️ 系統組裝",
          "shortName": "系統組裝",
          "color": "#14532d",
          "textColor": "#86efac",
          "companies": [
            { "ticker": "2382", "name": "廣達", "fullName": "廣達電腦", "desc": "NVIDIA第一大AI伺服器ODM，GB200 NVL72液冷機櫃主力", "gross_margin": "7-11%", "key_driver": "GB200 NVL72出貨量", "risk": "NVIDIA路線圖變動", "sensitivity": "極高" },
            { "ticker": "6669", "name": "緯穎", "fullName": "緯穎科技", "desc": "Meta/MS/Google超大規模雲端直供，AI伺服器佔比>50%", "gross_margin": "9-14%", "key_driver": "Meta/MS/Google CapEx指引", "risk": "客戶集中度高", "sensitivity": "極高" },
            { "ticker": "2317", "name": "鴻海", "fullName": "鴻海精密", "desc": "全球EMS第1，布局GB200 NVL72與NVIDIA合作", "gross_margin": "3-6%", "key_driver": "NVIDIA AI伺服器訂單佔比提升", "risk": "Apple依賴、GB200與廣達競爭", "sensitivity": "中高" }
          ]
        }
      ]
    },
    {
      "id": "amoled",
      "name": "AMOLED供應鏈",
      "icon": "📱",
      "layers": [
        {
          "id": "amoled-foundry",
          "name": "🏭 晶圓代工",
          "shortName": "晶圓代工",
          "color": "#78350f",
          "textColor": "#fcd34d",
          "companies": [
            { "ticker": "5347", "name": "世界先進", "fullName": "世界先進積體電路", "desc": "AMOLED驅動IC晶圓代工主力，瑞鼎/聯詠主要代工廠", "gross_margin": "35-45%", "key_driver": "AMOLED滲透率提升", "risk": "瑞鼎/聯詠景氣波動", "sensitivity": "高" }
          ]
        },
        {
          "id": "amoled-ic",
          "name": "💡 驅動IC設計",
          "shortName": "驅動IC",
          "color": "#c2410c",
          "textColor": "#fed7aa",
          "companies": [
            { "ticker": "3592", "name": "瑞鼎", "fullName": "瑞鼎科技", "desc": "全球AMOLED小尺寸驅動IC前2，摺疊螢幕/車用OLED擴展", "gross_margin": "38-45%", "key_driver": "AMOLED手機滲透率、三星Display訂單", "risk": "中國IC競爭加速、ASP下滑", "sensitivity": "高" },
            { "ticker": "3034", "name": "聯詠", "fullName": "聯詠科技", "desc": "LCD驅動IC龍頭，積極轉型AMOLED", "gross_margin": "40-48%", "key_driver": "AMOLED轉型速度", "risk": "中國競爭者奕斯偉快速追趕", "sensitivity": "高" }
          ]
        },
        {
          "id": "amoled-osat",
          "name": "📦 封裝測試",
          "shortName": "封裝測試",
          "color": "#065f46",
          "textColor": "#6ee7b7",
          "companies": [
            { "ticker": "3711", "name": "日月光", "fullName": "日月光投控", "desc": "AMOLED驅動IC封測，SiP整合模組技術", "gross_margin": "15-22%", "key_driver": "AMOLED驅動IC出貨量", "risk": "稼動率波動", "sensitivity": "同步" }
          ]
        }
      ]
    },
    {
      "id": "memory",
      "name": "記憶體供應鏈",
      "icon": "💾",
      "layers": [
        {
          "id": "memory-upstream",
          "name": "🔺 矽晶圓",
          "shortName": "矽晶圓",
          "color": "#1e40af",
          "textColor": "#93c5fd",
          "companies": [
            { "ticker": "6488", "name": "環球晶", "fullName": "環球晶圓", "desc": "記憶體用矽晶圓供應商，南亞科/華邦電的晶圓來源", "gross_margin": "35-50%", "key_driver": "記憶體廠擴產", "risk": "記憶體景氣下行", "sensitivity": "先行" }
          ]
        },
        {
          "id": "memory-maker",
          "name": "💾 記憶體製造",
          "shortName": "記憶體",
          "color": "#7c2d12",
          "textColor": "#fca5a5",
          "companies": [
            { "ticker": "2408", "name": "南亞科", "fullName": "南亞科技", "desc": "台灣唯一DRAM廠，DDR4/DDR5，景氣敏感度最高的台股標的", "gross_margin": "15-45%", "key_driver": "DRAM現貨價DXI指數、AI HBM拉動", "risk": "三星/SK海力士降價競爭", "sensitivity": "極高" },
            { "ticker": "2344", "name": "華邦電", "fullName": "華邦電子", "desc": "全球NOR Flash第2大，車用/IoT/BIOS應用穩定", "gross_margin": "20-35%", "key_driver": "車用電子成長", "risk": "旺宏競爭、價格定價能力弱", "sensitivity": "中高" }
          ]
        },
        {
          "id": "memory-downstream",
          "name": "🔽 封測應用",
          "shortName": "封測應用",
          "color": "#065f46",
          "textColor": "#6ee7b7",
          "companies": [
            { "ticker": "3711", "name": "日月光", "fullName": "日月光投控", "desc": "記憶體模組封測，HBM封裝技術累積", "gross_margin": "15-22%", "key_driver": "記憶體模組需求", "risk": "HBM由SK海力士自行封裝", "sensitivity": "落後" }
          ]
        }
      ]
    }
  ]
};
