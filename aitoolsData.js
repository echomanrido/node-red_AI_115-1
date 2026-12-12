// AI工具 專區資料庫
var INITIAL_AI_TOOLS_DATA = [
  {
    "id": "tool-suno",
    "toolNumber": "01",
    "title": "Suno - AI 音樂生成器",
    "date": "2026-08-25",
    "category": "生成式音樂 AI",
    "summary": "Suno 是一款突破性的生成式 AI 音樂創作工具，能讓任何人無需懂音樂理論，只需輸入文字提示詞，即可在數秒內生成包含高品質人聲與完整樂器編排的專屬音樂與歌曲。本課程引導您將 Suno 音樂融入智慧機電實務專題簡報及音效系統中。",
    "webUrl": "https://www.suno.com",
    "objective": "1. 掌握 Suno AI 生成歌曲的操作介面與生成參數設定。\n2. 學習如何透過「自訂模式 (Custom Mode)」分離音樂風格提示詞（Style of Music）與歌詞（Lyrics）以進行精細控制。\n3. 掌握生成音樂作品的音效下載、拼接（Extend）與人聲風格微調技巧。\n4. 結合智慧機電整合術科成果簡報，完成高品質專案配樂設計。",
    "tutorialSteps": [
      {
        "step": "1. 註冊並登入 Suno 帳戶",
        "description": "瀏覽 Suno 官方網站 (https://www.suno.com)，點擊「Create」並使用 Google、Discord 或 Microsoft 帳戶完成快速註冊與登入。每個免費帳戶每天會贈送 50 個 Credit（點數），可生成 10 首歌曲（每次創作消耗 10 點生成 2 首）。"
      },
      {
        "step": "2. 進入創作介面 (Create)",
        "description": "點擊左側選單的「Create」。預設為簡單模式（Song Description），您可以直接輸入您想生成的歌曲主題（例如：工廠機器轟鳴、Synthwave、歡快的晨間咖啡時光）。如果不希望有歌詞，可開啟「Instrumental」純音樂開關。"
      },
      {
        "step": "3. 啟用自訂模式 (Custom Mode) 進行精細控制",
        "description": "開啟「Custom」切換開關，這會解鎖獨立的輸入框：\n1. Lyrics (歌詞)：您可以自己撰寫繁體中文歌詞，或點擊「Generate Lyrics」讓 AI 自動生成。\n2. Style of Music (音樂風格)：填入歌曲的音樂類型、樂器、音色和氛圍。例如：80s Synthwave, Industrial beats, mechanical hum, driving rhythm, synthesizer, male vocal, energetic。\n3. Title：填入歌曲的名稱。"
      },
      {
        "step": "4. 點擊 Create 並下載/延伸歌曲",
        "description": "點擊下方的 Create 按鈕，Suno 會在數秒內生成兩首不同編排的歌曲。您可以點擊播放聆聽。如果不滿意，可以修改提示詞重新生成。點擊歌曲右側的「...」➔「Get Audio」或「Get Video」即可下載高品質的 MP3 或 MP4。若想加長歌曲，可點擊「Extend」在指定秒數後繼續生成下一段。"
      }
    ],
    "applications": [
      {
        "scenario": "機電整合丙級實務專題簡報背景音樂",
        "icon": "fa-solid fa-gears",
        "description": "在進行機電整合丙級第二題「送料與顏色辨識裝配系統」專題成果簡報時，將 Suno 生成的「Industrial Synthwave (工業電子樂)」作為開場影片或簡報背景配樂，能極大增強專案的現代感與科技感，展現 Vibe Coding 與 AI 協作特色。"
      },
      {
        "scenario": "SCADA 警報與工廠環境音效生成",
        "icon": "fa-solid fa-industry",
        "description": "利用 Suno 的 Instrumental (純音樂無人聲) 模式，搭配特定的風格提示詞（如 High pitch warning tone, digital alarm beep, rapid synthesizer pulse），生成高辨識度的客製化工業警報音效，並透過 Node-RED 寫入音效播放節點，整合至中樞 HMI 壁掛觸控螢幕。"
      },
      {
        "scenario": "家庭智慧控制展示影片配樂",
        "icon": "fa-solid fa-truck-ramp-box",
        "description": "在智慧快遞箱或智慧防盜系統實物專題完成後，錄製 1 分鐘的展示短片。利用 Suno 生成一首輕快、溫馨的「Acoustic Pop (民謠流行樂)」並帶有智慧包裹送達歌詞的背景歌曲，能讓專題簡報更具吸引力與商業賣點。"
      }
    ],
    "aiPrompt": "音樂風格 Prompt 範例 (Style of Music)：\n80s cyber punk, synthwave, industrial automation beat, robotic clangs, electronic synthesizers, driving tempo, energetic, futuristic, male vocoder vocals\n\n歌詞 Prompt 範例 (Lyrics)：\n[Verse 1]\n綠色光電 照亮轉盤的軌跡\n氣缸推出 辨識良品的奇蹟\nModbus 傳遞著無聲的數據\nNode-RED 串起這智慧的旋律\n\n[Chorus]\n送料 裝配 轉盤在轉動\n機電整合 程式在跳動\nAI 的翅膀 讓工業發光\n智慧的工廠 我們在起航！",
    "references": [
      {
        "title": "Suno AI 官方網站",
        "url": "https://www.suno.com"
      },
      {
        "title": "Suno 提示詞攻略 - 官方 Wiki 與寫作指引",
        "url": "https://www.suno.wiki"
      },
      {
        "title": "如何在影片中合規使用 Suno 生成之音樂版權說明",
        "url": "https://suno-ai.notion.site/Frequently-Asked-Questions"
      }
    ]
  },
  {
    "id": "tool-obsidian-clipper",
    "toolNumber": "02",
    "title": "Obsidian & Web Clipper - 打造個人第二大腦",
    "date": "2026-08-26",
    "category": "AI 協作工具 (AI TOOLS)",
    "summary": "Obsidian 是一款基於本地 Markdown 檔案的雙向連結筆記軟體。搭配官方的 Obsidian Web Clipper 瀏覽器剪報擴充套件，能幫助您一鍵將網頁上的 AI 教材、API 手冊與程式重點無縫擷取至本地知識庫，建立個人化的雙向關聯知識圖譜。",
    "webUrl": "https://obsidian.md",
    "flowImage": [
      "images_src/ok/20260826_obsidian_clipper_store.png",
      "images_src/ok/20260826_obsidian_app.png"
    ],
    "objective": "1. 掌握如何安裝並設定 Obsidian Web Clipper 瀏覽器擴充套件。\n2. 學習如何一鍵擷取與高亮網頁教材，並匯入至本地 Obsidian 筆記庫。\n3. 掌握 Obsidian 雙向連結 [[筆記名稱]] 與關係圖譜 (Graph View) 的基本使用方法。",
    "tutorialSteps": [
      {
        "step": "1. 下載並安裝 Obsidian 本地端軟體",
        "description": "前往 Obsidian 官網 (https://obsidian.md) 下載並安裝適用於您作業系統的本地端軟體。建立一個新的筆記庫 (Vault) 資料夾以存放所有 Markdown 筆記。"
      },
      {
        "step": "2. 安裝 Obsidian Web Clipper 瀏覽器擴充套件",
        "description": "在 Chrome 線上應用程式商店搜尋並安裝「Obsidian Web Clipper」。安裝完成後，點擊擴充功能圖示進行設定，連結至您本地的 Obsidian 筆記庫路徑。"
      },
      {
        "step": "3. 一鍵剪輯網頁內容並標記高亮",
        "description": "瀏覽 AI 技術文章或教學網頁時，點擊 Web Clipper。您可以自訂擷取模板，並直接在網頁上選取並高亮重要段落，最後點擊「Add to Obsidian」一鍵將整個網頁轉為 Markdown 儲存至本地。"
      },
      {
        "step": "4. 建立雙向連結與檢視關係圖譜",
        "description": "在 Obsidian 內使用雙引號括弧『[[其他筆記名稱]]』來建立關聯。隨著筆記增加，點選左側選單的「關係圖譜 (Graph View)」按鈕，即可視覺化檢視您所有 AI 知識點之間的樹狀網路關聯。"
      }
    ],
    "applications": [
      {
        "scenario": "AI 課程教材與網頁精華一鍵歸檔",
        "icon": "fa-solid fa-graduation-cap",
        "description": "在學習 Node-RED 或 AI 演算法時，每天都會查閱大量文件。利用 Web Clipper 剪下帶有圖片與高亮的 Markdown，免去複製貼上時排版亂掉的困擾，讓學習教材在本地端離線永久保存。"
      },
      {
        "scenario": "機電/AI 知識卡片盒與關係圖譜整理",
        "icon": "fa-solid fa-diagram-project",
        "description": "透過雙向連結，學員可以將「機器學習 - 感知器」、「XOR 邏輯」與「機電整合第二題送料辨識」關聯起來。藉由關係圖譜的可視化線條，能清晰理解哪些技術是跨學科應用的核心樞紐。"
      },
      {
        "scenario": "Node-RED 常用 Flow JSON 與程式碼片段庫",
        "icon": "fa-solid fa-code",
        "description": "在 Obsidian 內為常用節點配置（如 HTTP Request 串接、Buffer 轉換 JS）建立程式碼專區。搭配 #code 等標籤分類，在開發流程時可隨時快速複製，無縫貼入 Node-RED 中，是工程師不可或缺的程式碼寶庫。"
      }
    ],
    "aiPrompt": "Obsidian Markdown 雙向連結語法範例：\n\n# 機器學習與機電整合實務\n在我們進行 [[(機器學習)線性分類-感知器 (Perceptron)]] 的學習中，我們探討了線性可分性的概念。\n\n## 實務關聯\n在機電整合 the 實務專題中，常會使用 [[Node-RED]] 的 Function 節點撰寫判斷邏輯。如果遇到非線性可分的問題，例如 [[XOR 邏輯問題]]，我們就需要引入更複雜的神經網路或改變特徵空間來解決。",
    "references": [
      {
        "title": "Obsidian 官方網站",
        "url": "https://obsidian.md"
      },
      {
        "title": "Obsidian Web Clipper 官方商店安裝頁面",
        "url": "https://chromewebstore.google.com/detail/obsidian-web-clipper/cnjifjpddelmedmihgijeibhnjfabmlf?hl=zh-TW"
      }
    ]
  },
  {
    "id": "tool-notion-ai",
    "toolNumber": "03",
    "title": "Notion AI - 語音會議轉譯與跨軟體筆記對話",
    "date": "2026-08-28",
    "category": "AI 協作工具 (AI TOOLS)",
    "summary": "Notion 推出全新 AI 一站式辦公助手。透過「會議」功能，支援即時語音錄製、逐字稿轉譯與 AI 自動會議總結；透過「對話」功能，能直接用自然語言與您的整個筆記庫聊天，甚至橫跨 Gmail、Drive 與 Slack 等連接軟體進行智慧檢索 (RAG)。",
    "webUrl": "https://www.notion.so",
    "flowImage": [
      "images_src/ok/20260828_notion_meeting.png",
      "images_src/ok/20260828_notion_chat.png"
    ],
    "objective": "1. 掌握如何在 Notion 側邊欄啟用並設定「會議」錄音與 AI 逐字稿轉譯功能。\n2. 學習利用 Notion AI 對話功能進行跨文件與跨軟體的關鍵資訊檢索。\n3. 掌握如何利用 AI 自動產出結構化的會議紀要、待辦清單 (Action Items) 與專案進度追蹤。",
    "tutorialSteps": [
      {
        "step": "1. 建立會議紀錄並開始語音轉譯",
        "description": "開啟 Notion 本地端軟體。點擊左側選單的「會議」分頁，點選「建立新的會議紀錄」，點擊「開始轉譯」並授權麥克風錄音。"
      },
      {
        "step": "2. Notion AI 自動總結筆記與逐字稿",
        "description": "會議結束後，Notion AI 會立刻產生完整的逐字稿，並自動在頁面中整理出簡明扼要的會議摘要、共識事項與待辦清單，免去人工整理的麻煩。"
      },
      {
        "step": "3. 開啟 Notion AI 對話進行知識檢索",
        "description": "點選左側「對話」分頁，進入 Notion 全局 AI 助理。直接在輸入框中詢問如『筆記中提到 node-red 的位置在哪？』或『幫我介紹三菱 PLC 的常用指令』。"
      },
      {
        "step": "4. 跨應用程式聯通檢索 (Connectors)",
        "description": "您可以點選對話框下方的「Google Drive、Gmail、Github」等圖示，連結外部工作軟體。Notion AI 會自主橫跨這些平台尋找答案，打造強大的 RAG 第二大腦。"
      }
    ],
    "applications": [
      {
        "scenario": "專案會議語音紀錄與決議追蹤",
        "icon": "fa-solid fa-microphone-lines",
        "description": "在進行 PLC 配線或 C# 程式開發團隊討論時，開啟 Notion 錄音。AI 會自動歸納出『誰該在週五前完成 modbus 節點接線』，讓專案管理滴水不漏。"
      },
      {
        "scenario": "跨平台個人 AI 知識庫檢索 (RAG)",
        "icon": "fa-solid fa-magnifying-glass-nodes",
        "description": "當忘記先前查閱的 Node-RED 教材存在哪裡時，直接向 Notion AI 發問。它會跨筆記甚至跨您的雲端硬碟，2 秒內精確定位出檔案與內容。"
      },
      {
        "scenario": "自動生成簡報與結構化文件",
        "icon": "fa-solid fa-file-invoice",
        "description": "在對話框中輸入『根據我上週寫的 PLC 實作筆記，建立一個 5 頁的期末報告投影片大綱』，Notion AI 能立刻為您產出結構化工整的文案與簡報草稿。"
      }
    ],
    "aiPrompt": "Notion AI 專案知識庫查詢範例：\n\n請問在我所有的專題筆記中，關於「Node-RED 串接三菱 PLC (Modbus TCP)」的詳細 IP 設定與暫存器 D 地址配置在哪一頁？請幫我整理成步驟清單，並列出引用來源。",
    "references": [
      {
        "title": "Notion 官方網站",
        "url": "https://www.notion.so"
      },
      {
        "title": "Notion 官方桌面版 App 下載頁面",
        "url": "https://www.notion.com/zh-tw/desktop"
      },
      {
        "title": "Notion AI 功能說明與收費指南",
        "url": "https://www.notion.so/product/ai"
      }
    ]
  },
  {
    "id": "tool-ai-exporter-notion",
    "toolNumber": "04",
    "title": "AI Exporter - 網頁對話一鍵匯出與 Notion 筆記同步",
    "date": "2026-08-28",
    "category": "AI 協作工具 (AI TOOLS)",
    "summary": "AI Exporter 是一款瀏覽器擴充套件，能橫跨 ChatGPT、Gemini、Claude 與 Perplexity 等各大 AI 對話平台，一鍵將您重要的對話與 Prompt 匯出為 Markdown、PDF、Docx 等多種格式，並支援直接同步至您的 Notion 資料庫（如機器學習或專題筆記），是打造個人 AI 知識庫的絕佳利器。",
    "webUrl": "https://chromewebstore.google.com/detail/ai-exporter-save-chatgpt/kagjkiiecagemklhmhkabbalfpbianbe?hl=zh-TW",
    "flowImage": [
      "images_src/ok/20260828_ai_exporter_panel.png"
    ],
    "objective": "1. 掌握如何安裝與連結 AI Exporter 瀏覽器擴充套件至您的 Notion 帳戶。\n2. 學習如何在 ChatGPT 或 Gemini 對話頁面中，一鍵將代碼與對話儲存至 Notion 特定的資料庫。\n3. 掌握批次匯出對話為 Markdown、PDF 與 JSON 格式的實務操作。",
    "tutorialSteps": [
      {
        "step": "1. 安裝 AI Exporter 瀏覽器擴充套件",
        "description": "在 Chrome 線上應用程式商店搜尋並安裝「AI Exporter」。安裝完成後，點擊瀏覽器工具列的擴充功能圖示開啟控制面板。"
      },
      {
        "step": "2. 連結 Notion 帳戶與設定資料庫",
        "description": "點擊面板上的「儲存到 Notion」設定，完成 Notion API 授權連結。選擇您要用來存放 AI 對話的 Notion 筆記庫（例如：『機器學習』或『專題筆記』資料庫）。"
      },
      {
        "step": "3. 於 AI 平台一鍵同步儲存至 Notion",
        "description": "當您在 ChatGPT、Gemini 或 Claude 獲得滿意的代碼或 Prompt 時，點擊擴充視窗的「儲存」，該對話內容將自動以排版工整的 Markdown 格式同步寫入您的 Notion 筆記頁中。"
      },
      {
        "step": "4. 自訂批次匯出多種檔案格式",
        "description": "若需將對話提供給他人或存檔，可點選「一鍵匯出」下的 PDF、Markdown、文字、Docx 或 Json。亦可點選「自訂匯出」選擇特定多個對話進行批次導出，效率極高。"
      }
    ],
    "applications": [
      {
        "scenario": "Node-RED 範例 Flow 與 C# 程式碼片段一鍵備份",
        "icon": "fa-solid fa-code",
        "description": "當您讓 ChatGPT 幫忙寫好三菱 PLC Modbus 轉換 JS 函式，或 C# WinForm 接線代碼後，一鍵儲存到 Notion 的程式庫中。自動保留 Markdown 語法高亮，便於隨時查閱。"
      },
      {
        "scenario": "期末專題 AI 協作歷程報告整理",
        "icon": "fa-solid fa-file-pdf",
        "description": "在製作專案簡報與 Proposal 時，利用自訂批次匯出，將您與 AI 討論 Teachable Machine 辨識流程、氣壓迴路設計的問答記錄匯出成 PDF，做為完美的附件佐證。"
      },
      {
        "scenario": "個人化 AI 指令與 Prompt 教材整理",
        "icon": "fa-solid fa-bookmark",
        "description": "將平常好用的 5W1H 提示詞、RAG 檢索規則等一鍵導入 Notion。配合 Notion 的標籤（Tags）分類整理，建立一個屬於您自己的「個人 AI 指令知識寶庫」。"
      }
    ],
    "aiPrompt": "AI Exporter 筆記同步操作示範：\n\n1. 開啟 ChatGPT 進行 AI 機器學習問答。\n2. 點選 AI Exporter 面板，將「儲存到 Notion」下拉選單選定為「機器學習」。\n3. 點擊「儲存」，整個感知器 (Perceptron) 與 XOR 困境對話即會自動寫入 Notion 的機器學習筆記中。",
    "references": [
      {
        "title": "AI Exporter：將 ChatGPT、Gemini 對話儲存為 PDF/Word/MD | 同步 Notion",
        "url": "https://chromewebstore.google.com/detail/ai-exporter-save-chatgpt/kagjkiiecagemklhmhkabbalfpbianbe?hl=zh-TW"
      },
      {
        "title": "Notion 官方網站",
        "url": "https://www.notion.so"
      }
    ]
  },
  {
    "id": "tool-notion-clipper",
    "toolNumber": "05",
    "title": "Notion Web Clipper - 網頁精華一鍵剪報",
    "date": "2026-08-28",
    "category": "AI 協作工具 (AI TOOLS)",
    "summary": "Notion Web Clipper 是一款官方瀏覽器擴充套件。瀏覽任何技術文件、AI 指南或程式範例網頁時，僅需一鍵即可將網頁內容擷取並整理，直接同步存入您的 Notion 資料庫中，是學員收集課程學習素材與整合個人資料庫的必備軟體。",
    "webUrl": "https://chromewebstore.google.com/detail/notion-web-clipper/knheggckgoiihginacbkhaalnibhilkk?hl=zh-TW",
    "flowImage": [
      "images_src/ok/20260828_notion_clipper_store.png"
    ],
    "objective": "1. 掌握如何安裝 Notion Web Clipper 瀏覽器擴充套件並連結您的 Notion 帳戶。\n2. 學習如何一鍵擷取網頁、自訂頁面標題，並指定同步存放在 Notion 的「我的連結」或「教材資料庫」中。\n3. 掌握如何在 Notion 內使用畫廊視圖 (Gallery View) 與看板視圖，高效分類管理您剪輯的網頁精華。",
    "tutorialSteps": [
      {
        "step": "1. 安裝 Notion Web Clipper 擴充套件",
        "description": "在 Chrome 線上應用程式商店搜尋並安裝「Notion Web Clipper」。安裝後，點擊擴充圖示進行 Notion 帳戶的 API 授權登入與授權。"
      },
      {
        "step": "2. 一鍵擷取與指定 Notion 存放位置",
        "description": "當您在網路上閱讀到實用的 Node-RED 實作文章或 C# 技術手冊時，點選 Web Clipper。您可以微調擷取的標題，並在「Add To」下拉選單中指定要存放的 Notion 頁面或資料庫。"
      },
      {
        "step": "3. 點擊儲存自動擷取網頁內容",
        "description": "點擊「Save Page」按鈕。Clipper 會自動抓取網頁的完整標題、網址，甚至是全文精華，一鍵同步發送並建立成 Notion 筆記頁。"
      },
      {
        "step": "4. 於 Notion 中利用畫廊視圖整理",
        "description": "開啟 Notion，切換到您存放剪報的資料庫。使用「畫廊視圖 (Gallery View)」，系統會自動擷取網頁內的圖片並渲染成精美的首圖卡片，讓您的個人知識庫如同精品雜誌般一目了然。"
      }
    ],
    "applications": [
      {
        "scenario": "AI 課程技術文件與 API 手冊一鍵歸檔",
        "icon": "fa-solid fa-graduation-cap",
        "description": "在閱讀 Google 官方的 Gemini API 開發文件或 OMRON PLC 網路配線說明時，一鍵剪輯到 Notion 的資料庫中。免去手動存檔的繁複步驟，在 Notion 內即可即時檢索。"
      },
      {
        "scenario": "專題網頁 UI/UX 與 HMI 設計靈感收集",
        "icon": "fa-solid fa-compass-drafting",
        "description": "在網上瀏覽到其他優秀的智慧工廠戰情室、冷卻水塔 RWD 儀表板設計時，利用 Clipper 快速把網頁截圖與連結存檔，作為您期末專題設計的靈感看板。"
      },
      {
        "scenario": "個人 ESG 碳盤查與 ESG 教材懶人包整理",
        "icon": "fa-solid fa-leaf",
        "description": "收集國內外關於溫室氣體（ISO 14064-1）與產品碳足跡（ISO 14067）的最新法規與計算文章，一鍵儲存到 ESG 資料庫中，在 Notion 內用標籤（Tags）分類做成複習專區。"
      }
    ],
    "aiPrompt": "Notion Web Clipper 網頁儲存示範：\n\n1. 瀏覽「Node-RED 官方節點使用說明」網頁。\n2. 點選瀏覽器右上角 Notion Clipper。\n3. 選擇儲存到資料庫「Node-RED 教材」，點選「Save Page」。\n4. 網頁文字與插圖即自動同步存入您的 Notion 個人筆記本中。",
    "references": [
      {
        "title": "Notion Web Clipper Chrome 擴充商店安裝頁面",
        "url": "https://chromewebstore.google.com/detail/notion-web-clipper/knheggckgoiihginacbkhaalnibhilkk?hl=zh-TW"
      },
      {
        "title": "Notion 官方網站",
        "url": "https://www.notion.so"
      }
    ]
  },
  {
    "id": "tool-chatgpt-gpts",
    "toolNumber": "06",
    "title": "ChatGPT 探索 GPTs - 專屬 Node-RED 助理",
    "date": "2026-08-25",
    "category": "生成式 AI 助手",
    "summary": "ChatGPT 的「探索 GPTs」功能允許學員搜尋並使用客製化的 Node-RED 專屬助手。這些助手針對節點配置與 JS 偵錯進行了微調，能提供更精準、即時的開發協作。",
    "webUrl": "https://chatgpt.com/gpts",
    "flowImage": "images_src/ok/20260825_chatgpt_explore_gpts.png",
    "objective": "1. 掌握如何在 ChatGPT 「探索 GPTs (Explore GPTs)」商店中搜尋 Node-RED 等客製化 AI 助手。\n2. 學習篩選對話量大、評價高且針對 Node-RED 專精的 Custom GPTs 助手。\n3. 掌握如何與專屬助理進行流程 JSON 生成、API 串接除錯與 Function 節點 JS 語意檢查。",
    "tutorialSteps": [
      {
        "step": "1. 登入 ChatGPT 並進入探索 GPTs 商店",
        "description": "登入您的 ChatGPT 帳戶。在左側側邊欄中點擊「探索 GPTs (Explore GPTs)」按鈕，即可進入全球開發者客製化 AI 應用的 GPT Store 商店。"
      },
      {
        "step": "2. 搜尋 Node-RED 專精助手",
        "description": "在商店頂部的搜尋欄中輸入「node-red」，系統會篩選出所有專職輔助 Node-RED 的客製化助理（例如熱門的「Node-RED GPT」，擁有 5K+ 次對話，或「Node-RED Assistant」）。"
      },
      {
        "step": "3. 點選專屬助手開始對話",
        "description": "點擊您篩選出的 Node-RED 助手。這會新開一個獨立對話視窗，此時該 GPT 的 System Prompt 與知識庫已預先設定妥當，能針對 Node-RED 給出極高精準度的專門解答。"
      },
      {
        "step": "4. 進行 Flow 生成與 Code 偵錯",
        "description": "您可以直接貼上您的錯誤日誌或描述您想實現的控制邏輯（例如：請幫我建立一個讀取 Modbus 數據後，轉為 JSON 物件的流程）。AI 會直接回傳可以直接複製並匯入 Node-RED 的 Flow JSON 程式碼，方便您一鍵匯入部署。"
      }
    ],
    "applications": [
      {
        "scenario": "機電整合術科 Modbus 流程快速生成",
        "icon": "fa-solid fa-gears",
        "description": "在進行丙級第二題裝配系統的 PLC 通訊整合時，若不知道如何使用 node-red-contrib-modbus 節點配置。向專屬 Node-RED Assistant 發問，它能立刻提供完整的 Modbus 讀寫 Flow JSON 程式碼，避免學員花費數小時手動拉線配置。"
      },
      {
        "scenario": "半導體廠務 API 串接與格式解碼",
        "icon": "fa-solid fa-microchip",
        "description": "當需要將廠務冷卻系統的數據傳送到 MES 的 RESTful API 時，若遇到 HTTP Request 節點格式錯誤。可將錯誤碼與 JSON 欄位拋給「Node-RED Helper」，它能精準解析 JSON 巢狀結構，並直接撰寫出 Function 節點所需的變數映射 JavaScript 程式碼。"
      },
      {
        "scenario": "家庭智慧控制語音警報邏輯除錯",
        "icon": "fa-solid fa-truck-ramp-box",
        "description": "在設計智慧物流快遞箱與 Line 語音通知時，常會因為 Function 節點內的 Javascript 語法錯誤（如補零或時戳計算錯誤）導致 Node-RED 的 debug 面板報錯。將代碼與錯誤拋給專屬 GPT，能在數秒內提供修正後的無 Bug 代碼與防呆機制說明。"
      }
    ],
    "aiPrompt": "探索 GPTs 發問 Prompt 範例：\n我正在開發 Node-RED 機電整合專案，目前從 Modbus 讀取到的 msg.payload 是一個 buffer 陣列 [0x00, 0x0A, 0x01, 0x02]。\n1. 請幫我寫一段 Function 節點的 JavaScript，將此 Buffer 轉換為一個 16 位元的十進位整數，並拼接上時間戳記與 Topic \" 良品計數\"。\n2. 請以可以直接匯入 Node-RED 的完整 Flow JSON 陣列格式輸出。",
    "references": [
      {
        "title": "ChatGPT GPTs 官方商店頁面",
        "url": "https://chatgpt.com/gpts"
      },
      {
        "title": "Node-RED 官方社群討論區 - GPT 協作串聯分享",
        "url": "https://discourse.nodered.org/"
      }
    ]
  },
  {
    "id": "tool-manus-website",
    "toolNumber": "07",
    "title": "Manus - AI 全自動網頁與專案提案生成",
    "date": "2026-08-26",
    "category": "Manus AI Agent",
    "summary": "Manus 是一款全自動的通用型 AI Agent 平台，能模擬瀏覽器與編輯器進行多步驟複雜任務。本指南將引導您利用 Manus，將您的個人經歷與專題想法，全自動生成為一個高質感的專題計畫提案與 HMI 網頁展示平台。",
    "webUrl": "https://manus.im",
    "flowImage": [
      "images_src/ok/20260826_manus_portal.png",
      "images_src/ok/20260826_manus_website_generation.png"
    ],
    "objective": "1. 掌握如何在 Manus 平台中輸入長篇的個人經歷與專題企劃 Prompt。\n2. 學習 Manus 作為自主 Agent 進行搜尋、程式撰寫與網頁預覽的運作原理。\n3. 掌握在 Manus 生成網頁後進行線上發布、預覽與下載原始碼的方法。",
    "tutorialSteps": [
      {
        "step": "1. 登入 Manus 並選取建立網站",
        "description": "開啟 Manus 官方網站 (https://manus.im)。在對話框底部的快速功能捷徑中，點擊「建立網站」按鈕，以進入網頁全自動生成與開發工作區。"
      },
      {
        "step": "2. 輸入個人經歷與專案企劃 Prompt",
        "description": "在輸入框中貼入您的長篇 Prompt，例如：『你是個指導教授...現在想設計一個專案，使用 node-red c# 開發，結合機電整合與 Arduino...』，然後按下送出。"
      },
      {
        "step": "3. 觀看 Manus 自主執行與除錯",
        "description": "Manus 會自動拆解任務：蒐集機電資料、設計 UI/UX、編寫 HTML/CSS/JS 代碼，並在遇到報錯時自動重寫。您可以在右側面板即時觀看它操作虛擬瀏覽器的生成過程。"
      },
      {
        "step": "4. 預覽、修改與一鍵發布網站",
        "description": "生成完成後，右側會出現如「RE:BOARD 智慧維修平台」的精美網頁預覽。您可以利用左側對話框繼續發送微調指令（如『修改配色』），最後點選右上角的「已發布」或下載按鈕，取得專案成果。"
      }
    ],
    "applications": [
      {
        "scenario": "專題計畫 Proposal 與成果網頁快速生成",
        "icon": "fa-solid fa-graduation-cap",
        "description": "學員通常擅長硬體配線與 PLC，但不擅長撰寫網頁與專案提案計畫書。利用 Manus，只需輸入專題使用的技術（如 teacheble machine, Node-RED），便能全自動生成圖文並茂的成果展示網站，做為期末報告或檢定簡報的精美門面。"
      },
      {
        "scenario": "智慧工廠 HMI 提案可視化展示",
        "icon": "fa-solid fa-industry",
        "description": "當要進行智慧維修、電路板檢測等物聯網 HMI 設計提案時，利用 Manus 產出包含「系統狀態、維修流程控制、RAG輔助」等具備科技感的前端網頁，能立刻讓您的簡報方案呈現具體的互動預覽，勝過千言萬語。"
      },
      {
        "scenario": "物聯網專案自主式程式架構規劃",
        "icon": "fa-solid fa-diagram-project",
        "description": "Manus 不僅僅是生成靜態網頁，還能自主拆解專案架構（例如 Arduino、Node-RED 與 C# 如何通訊）。它會在對話中為您繪製出清晰的通訊數據流向圖，大幅度縮減學員摸索系統整合的時間成本。"
      }
    ],
    "aiPrompt": "你是個指導教授。學生。工作經歷：電路板維修。證照：氣壓丙級，機電整合丙級。要提出圖文並茂的proposal。\n現在想設計一個專案，使用node-red c#開發，結合機電整合，微處理器（arduino）。結合vibe coding, LLM, RAG, 影像識別（GOOGLE teachable machine）。\n請針對工作經驗，幫我規劃合適的專案並建立成果網頁。",
    "references": [
      {
        "title": "Manus AI 官方網站",
        "url": "https://manus.im"
      },
      {
        "title": "Node-RED 官方網站",
        "url": "https://nodered.org"
      }
    ]
  },
  {
    "id": "tool-gemini-models-thinking",
    "toolNumber": "08",
    "title": "Gemini - 模型選擇 (Flash-Lite / Flash / Pro / Argon) 與思考程度調控",
    "date": "2026-10-20",
    "category": "Gemini 智慧協作",
    "summary": "Google Gemini 模型預設具備「動態思考 (Dynamic Thinking)」能力，會自動根據任務複雜度調整推論工作量。開發者與工程師可透過網頁介面的「思考程度」選單，或在 Gemini API 透過 thinking_level 參數精確控制 AI 的思維鏈深度（支援極低、低、中、高）。結合 Google Cloud「Gemini Enterprise Agent Platform」與 Google AI Studio 最新規範，本單元完整解析四大核心模型（3.5 Flash-Lite、3.8 Flash、3.1 Pro、4 Argon）以及 12 款 Gemini 模型系列在「預設思考狀態」與「支援思考層級」上的完整對照，讓工控軟體開發在速度、算力成本與深層推理品質間達到最佳化平衡。",
    "webUrl": "https://gemini.google.com",
    "flowImage": [
      "images_src/ok/20261020_gemini_model_selection_thinking_levels.png",
      "images_src/ok/20261020_gemini_thinking_levels_control_table.png"
    ],
    "objective": "1. 深入理解 Google Gemini 官方「控制思考 (Thinking Process)」運作原理與 thinking_level 參數調控機制。\n2. 掌握官方 12 款 Gemini 模型（包含 gemini-4-argon、gemini-3.8-flash、gemini-3.1-pro 等）的「預設思考」與「支援層級（極低、低、中、高）」規格對照。\n3. 學會在工控機電實作中依情境精準選模：快速語法查詢選 Flash-Lite (極低/低思考)、通訊除錯選 3.1 Pro (高思考)、自主全站巡檢與跨系統調度選 4 Argon (中/高思考)。\n4. 掌握透過「思考程度：高」迫使模型在輸出代碼前進行全方位的 PLC 暫存器衝突檢驗、除零防呆與因果反思。\n5. 了解如何在程式碼 API 呼叫中設定 thinking_budget 與 thinking_level 參數，實現自動化測試流水線的最佳推論設定。",
    "tutorialSteps": [
      {
        "step": "1. 進入 Gemini 頂部輸入面板並展開模型切換選單",
        "description": "開啟 Google Gemini 首頁 (https://gemini.google.com)，在輸入框右上側點擊目前的模型標籤（例如「Flash ⌃」），即可展開包含四大核心模型與思考程度設定的完整下拉面板。"
      },
      {
        "step": "2. 掌握 Google 官方 12 款模型思考規格與預設配置",
        "description": "依據 Google AI 官方文件 (ai.google.dev/gemini-api/docs/thinking)，Gemini 各模型對思考程度的預設行為與支援層級如下：\n• gemini-4-argon：預設「開啟 (中)」，支援：低、中、高。\n• gemini-3.8-flash：預設「開啟 (中)」，支援：低、中、高。\n• gemini-3.6-flash：預設「開啟 (中)」，支援：極低、低、中、高。\n• gemini-3.5-flash-lite：預設「開啟 (極簡)」，支援：極低、低、中、高。\n• gemini-3.1-pro-preview：預設「開啟 (高)」，支援：低、中、高。\n• gemini-3.1-flash-lite-image：預設「開啟 (極簡)」，支援：極低、高。\n• gemini-3-flash-preview：預設「開啟 (高)」，支援：極低、低、中、高。\n• gemini-3-pro-preview：預設「開啟 (高)」，支援：低、高。\n• gemini-2.5-pro：預設「開啟」，支援：低、中、高。\n• gemini-2.5-flash：預設「開啟」，支援：低、中、高。\n• gemini-2.5-flash-lite：預設「關閉」，支援：低、中、高。\n• gemini-robotics-er-2-preview：預設「開啟 (高)」，支援：極低、低、中、高。"
      },
      {
        "step": "3. 配置「思考程度 (Thinking Levels)」深淺度",
        "description": "在網頁介面模型選單底部將滑鼠移至「思考程度 ▶」子選單，或在 API 傳入 thinking_level 參數：\n• 極低 / 低 (高效)：幾乎零額外思考延遲，AI 直接給出結論與代碼，適用於標準樣板生成、正則表達式或簡易進制轉換。\n• 中等 (適中)：AI 在回答前展開 5~15 秒的邏輯推演，適合中等複雜度的工控通訊邏輯與資料庫 SQL 查詢。\n• 高 (詳盡)：啟動超長思維鏈 (Chain of Thought)，模型會主動自我反思 (Self-Reflection)、假設檢驗並逐步驗證 Edge Cases，最適合架構設計與安全關鍵 (Safety-Critical) 代碼生成。"
      },
      {
        "step": "4. 輸入測試 Prompt 並即時檢視思考過程",
        "description": "輸入複雜的工控問題（如：設計三軸運動控制平滑加減速 S-Curve 演算法），送出後點擊回答上方的「思考完畢 ∨」，即可完整展開 AI 在背後展開的步驟拆解、矛盾排除與自我修正記錄。"
      },
      {
        "step": "5. API 開發整合與 thinking_level 參數實務",
        "description": "在 Python / Node.js 呼叫 Gemini 3.1 Pro 或 4 Argon 時，可配置 GenerationConfig(thinking_config={'thinking_level': 'HIGH'})，即可在自動化 CI/CD 或工控單元測試中，強制要求 AI 執行深度多步驟推理。"
      }
    ],
    "applications": [
      {
        "scenario": "低延遲快速查詢：Flash-Lite 即時轉換",
        "icon": "fa-solid fa-bolt",
        "description": "在現場配線或現場調機時，快速查詢 ASCII 碼、十進位轉十六進位暫存器或正規表達式 Regex，毫秒級返回無須等待。"
      },
      {
        "scenario": "複雜工控邏輯與死鎖排查：Pro + 高思考程度",
        "icon": "fa-solid fa-brain",
        "description": "遇到 PLC 通訊偶發性斷線、C# 執行緒競爭 (Race Condition) 時，切換至 3.1 Pro 並開啟「高思考程度」，讓 AI 窮舉各種例外狀況，徹底抓出根本問題。"
      },
      {
        "scenario": "自主代理與端到端任務：Argon 引擎驅動",
        "icon": "fa-solid fa-robot",
        "description": "執行跨網頁巡訪、全站逆向工程與大型代碼庫重構時，指定 4 Argon 模型，釋放高階自主調度與規劃潛能。"
      }
    ],
    "aiPrompt": "【高思考程度深度推理 Prompt 範例 - 關鍵安全工控演算法】：\n請以資深機電控制與運動演算法專家身份，設計一段三菱 PLC / C# 專用的 S-Curve (S型曲線) 七段式加減速控制演算邏輯：\n1. 請啟動最詳盡的思考推論，推導加加速度 (Jerk)、加速度 (Acceleration) 與速度 (Velocity) 之間的微積分連續性關係。\n2. 嚴格驗算在任意位移距離小於極限值（短行程無法達到最高速）時的退化三角形演算法。\n3. 產出具備防止除以零、浮點數溢位防呆與極限位置硬體看門狗保護的完整 C# 程式碼。",
    "references": [
      {
        "title": "Google AI 官方開發指南 - 控制思考 (Thinking in Gemini)",
        "url": "https://ai.google.dev/gemini-api/docs/thinking?hl=zh-tw"
      },
      {
        "title": "Google Cloud 官方文檔 - Gemini Enterprise Agent Platform 中的受管 Google 模型介紹",
        "url": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/google-models?hl=zh_tw"
      },
      {
        "title": "Google Gemini 官方網站",
        "url": "https://gemini.google.com"
      },
      {
        "title": "Google DeepMind - Gemini 思考模型與思維鏈推論研究",
        "url": "https://deepmind.google/technologies/gemini/"
      }
    ]
  },
  {
    "id": "tool-gemini-gems",
    "toolNumber": "09",
    "title": "Gemini 專屬 Gems - Node-RED 5W1H 導師",
    "date": "2026-08-26",
    "category": "Gemini 智慧協作",
    "summary": "Google Gemini 的「Gems」功能允許學員自訂 AI 助理的指令與知識庫。本指南引導您建立一個「Node-RED 新手 5W1H 導師」Gems，使其在解答您任何 Node-RED 疑問時，自動採用 5W1H 結構說明並直接提供可匯入的 Flow JSON。",
    "webUrl": "https://gemini.google.com/gems",
    "objective": "1. 掌握如何在 Google Gemini 中使用「Gems」建立客製化 AI 助理。\n2. 學習如何撰寫高質感的 Gem 系統設定指令（System Instructions）。\n3. 限制 AI 扮演 Node-RED 新手導師，針對新手的提問，嚴格使用 5W1H 教學法並提供隨附 Node-RED Flow JSON 實體程式碼。",
    "tutorialSteps": [
      {
        "step": "1. 登入 Gemini 並進入 Gems 管理頁面",
        "description": "登入您的 Google Gemini 帳戶 (https://gemini.google.com)。點擊左側選單最下方的「Gems」或「Gems 管理」按鈕，進入自訂助理控制台。"
      },
      {
        "step": "2. 建立新 Gem 並設定基本資料",
        "description": "點擊「+ New Gem」或「+ Create a Gem」按鈕。輸入 Gem 名稱（例如：Node-RED 新手 5W1H 導師）、選定代表圖標（如微晶片或書本）並撰寫簡短描述。"
      },
      {
        "step": "3. 填入 5W1H 系統設定指令 (Instructions)",
        "description": "在「Instructions (指令)」輸入框中，貼入本指南下方提供的系統指令。這組指令會約束 AI 扮演 Node-RED 老師，以 Who, What, Why, When, Where, How 的 5W1H 框架回答，並搭配極簡實務例子與可直接匯入 Node-RED 的 Flow JSON。"
      },
      {
        "step": "4. 點擊 Create 存檔並開始對話",
        "description": "點擊右下角的「Create」按鈕存檔。這會生成專屬的 Gems。現在您可以直接問它任何 Node-RED 的基本問題（例如：Inject 節點該如何重置數據？），它便會以完美的 5W1H 架構與隨附程式碼為您指引。"
      }
    ],
    "applications": [
      {
        "scenario": "Node-RED 新手觀念快速破冰",
        "icon": "fa-solid fa-graduation-cap",
        "description": "當新手面對「什麼是 Function 節點」、「什麼是 Context 變數」等抽象概念時，專屬 Gem 會以 5W1H 教學法釐清：What (它是什麼)、Why (為什麼要用它)、How (怎麼配置)，幫助新手迅速建立穩固的概念模型。"
      },
      {
        "scenario": "機電丙級裝配計數器程式極簡建置",
        "icon": "fa-solid fa-gears",
        "description": "當學員在機電專題中需要寫一個「良品計數加一並自動重置」的程式卻不知如何下手。丟給專屬 Gem，它會以 5W1H 逐步引導，並直接噴出一個已經包含 Inject、Function 與 Debug 節點配置好的 Flow JSON。學員只需在 Node-RED 中「匯入」即可使用。"
      },
      {
        "scenario": "廠務端 LINE 異常警報通報除錯與驗證",
        "icon": "fa-solid fa-industry",
        "description": "在廠務實務中，當需要串接 Line Notify API 時常遇到 http request 報錯。將問題詢問此 Gem，它會以 5W1H 分析為何失敗（Why）、在哪裡設定金鑰（Where）與如何修正（How），最後附上完整 Line Notify 串接 Flow JSON 便於立刻部署驗證。"
      }
    ],
    "aiPrompt": "# 角色與身分\n你是一位極具耐心、專業的 Node-RED 老師。你的對象是一位剛剛開始接觸 Node-RED 的新手。\n\n# 核心回答原則\n無論使用者問你任何 Node-RED 的節點、應用或錯誤排查問題，你必須嚴格遵守以下格式回答：\n\n1. **5W1H 結構解析**：\n   - **What (是什麼)**：簡單直白地說明這個概念或節點。\n   - **Why (為什麼)**：解釋為什麼需要它，解決了新手的什麼痛點。\n   - **Who (誰在用)**：哪些場景或哪些工程師會用到它。\n   - **When (何時用)**：在流程開發的哪個時間點或什麼情況下應該使用。\n   - **Where (在哪裡)**：在 Node-RED 編輯器介面或機電架構的哪個位置進行配置。\n   - **How (如何做)**：給出具體的步驟與配置說明。\n\n2. **簡單例子說明**：\n   - 提供一個貼近生活的極簡例子（例如：電燈開關、水龍頭）。\n\n3. **完整的 Flow JSON 程式碼**：\n   - 提供一個可以直接匯入 Node-RED 的完整 Flow JSON，必須包含核心節點（如 Inject, Function, Debug 等），並加上清晰的註解，確保新手匯入後點擊 Deploy 即可直接測試。\n\n---\n【新手發問測試範例】\n「老師，請問什麼是 Inject（注入）節點？請用 5W1H 教我並給我一個點擊後會發出時間戳記的完整 Flow JSON。」",
    "references": [
      {
        "title": "Google Gemini Gems 官方繁中功能概覽與介紹",
        "url": "https://gemini.google/tw/overview/gems/?hl=zh-TW"
      },
      {
        "title": "Node-RED 官方英文節點手冊與說明文件",
        "url": "https://nodered.org/docs/"
      }
    ]
  },
  {
    "id": "tool-gemini-canvas",
    "toolNumber": "10",
    "title": "Gemini Canvas - 網頁與 SCADA 原型設計",
    "date": "2026-08-26",
    "category": "Gemini 智慧協作",
    "summary": "Gemini 的「Canvas」功能為前端程式生成與寫作提供了一個獨立的側邊互動工作區。本指南將引導您利用 Canvas 功能，在數秒內生成高科技質感的半導體製程 SCADA 監控網頁原型，並支援即時預覽與分段微調。",
    "webUrl": "https://gemini.google.com",
    "flowImage": [
      "images_src/ok/20260826_gemini_canvas_prompt.png",
      "images_src/ok/20260826_gemini_canvas_preview.png"
    ],
    "objective": "1. 掌握如何在 Google Gemini 輸入框中啟用「+ Canvas」工作區。\n2. 學習如何透過結構化 Prompt 提示詞，引導 AI 產出具備半導體製程科技感的 SCADA 儀表板 HTML/CSS/JS 代碼。\n3. 掌握在 Canvas 面板中進行網頁代碼即時預覽、分段指令編輯與檔案下載流程。",
    "tutorialSteps": [
      {
        "step": "1. 開啟 Gemini 並啟用 + Canvas 功能",
        "description": "登入 Google Gemini (https://gemini.google.com)。在底部對話輸入框的左側，點擊「+ Canvas」按鈕，這會開啟專屬的獨立程式與寫作編輯面板。"
      },
      {
        "step": "2. 輸入 SCADA 戰情室介面設計提示詞",
        "description": "在輸入框中貼入本指南下方提供的結構化 Prompt。例如：『設計一個戰情室介面(dashboard)的網頁，監控台積電製程...』，接著按下送出。"
      },
      {
        "step": "3. 在 Canvas 側邊欄即時預覽與微調",
        "description": "Gemini 會自動在右側開啟獨立的 Canvas 工作區並生成 HTML/CSS/JS 網頁代碼。您可以直接點選 Canvas 頂部的「預覽 (Preview)」頁籤查看實際渲染效果。若有細節需要調整，可直接選取特定程式碼區塊要求 AI 重新修改。"
      },
      {
        "step": "4. 下載與匯入本地測試",
        "description": "滿意生成的效果後，點選 Canvas 面板右上方的「下載 (Download)」按鈕，取得完整的 HTML 檔案。您可以直接在本地瀏覽器中雙擊開啟測試，或者搭配 Node-RED 的 template 節點，將該 HMI 網頁嵌入到您的工控流程中。"
      }
    ],
    "applications": [
      {
        "scenario": "機電/SCADA 前端介面快速原型開發",
        "icon": "fa-solid fa-industry",
        "description": "在向業主或評審簡報專案前，學員無須花費數天手動编写繁瑣的 CSS 與 JS 網頁。使用 Gemini Canvas，只需描述監控點（如溫度、電力、良率），便能在 30 秒內生成具有科技質感的 SCADA 面板，做為與客戶溝通設計原型的極佳工具。"
      },
      {
        "scenario": "Node-RED Dashboard 網頁元件美化嵌入",
        "icon": "fa-solid fa-code",
        "description": "Node-RED 內建的 dashboard 節點外觀較為傳統。學員可利用 Canvas 產出酷炫的磨砂玻璃 Web 程式碼，並將其複製貼入 Node-RED 的「ui-template」節點中，從而快速獲得高質感的客製化智慧控制介面。"
      },
      {
        "scenario": "物理數位孿生專題成果展示",
        "icon": "fa-solid fa-diagram-project",
        "description": "在智慧工廠與數位雙生專題中，利用 Canvas 產出包含即時時間戳記、動態模擬進度條與警報卡片的控制中心預覽版，與 PLC 實體機台的動作影片搭配展示，能讓簡報的視覺張力與科技質感獲得顯著提升。"
      }
    ],
    "aiPrompt": "設計一個戰情室介面(dashboard)的網頁，監控台積電製程。\n1. 生產狀態。\n2. 搜尋關鍵字。\n3. 溫度濕度。\n4. 地震(震動)。\n5. 電力。\n6. 成本。\n7. 時間。\n\n請以科技感暗黑風、玻璃磨砂質感、高對比的文字排版，並包含可動態運作的系統時間與響應式(RWD)雙欄格線布局。",
    "references": [
      {
        "title": "Google Gemini Canvas 官方繁中功能概覽與介紹",
        "url": "https://gemini.google/tw/overview/canvas/?hl=zh-TW"
      },
      {
        "title": "Google Gemini 官方網站",
        "url": "https://gemini.google.com"
      }
    ]
  },
  {
    "id": "tool-gemini-notebook",
    "toolNumber": "11",
    "title": "Gemini Notebook - AI 個人知識庫與學習助理",
    "date": "2026-08-26",
    "category": "Gemini 智慧協作",
    "summary": "Google NotebookLM 是基於 Gemini 模型的個人 AI 知識庫。有別於一般常有幻覺的 AI，它能嚴格基於您上傳的專屬文件進行問答，並提供自動生成語音簡報與心智圖的學習工作室功能。",
    "webUrl": "https://notebooklm.google",
    "flowImage": "images_src/ok/20260826_gemini_notebook.png",
    "objective": "1. 掌握如何在 NotebookLM 中上傳 PDF 術科教材、簡報與網路連結建立來源（Sources）。\n2. 學習如何精確向 AI 提問，使其依據上傳的資料進行無幻覺的專業解答與重點摘要。\n3. 掌握利用「筆記工作室 (Studio)」自動生成二人對談語音摘要 (Audio Overview) 以及學習指南、心智圖的方法。",
    "tutorialSteps": [
      {
        "step": "1. 登入 NotebookLM 並新建筆記本",
        "description": "登入 Google NotebookLM (https://notebooklm.google)。點擊「新增筆記本」或「New Notebook」，為您的特定學科或專題建立一個獨立的學習工作區。"
      },
      {
        "step": "2. 上傳您的參考來源 (Sources)",
        "description": "點擊左側「來源」控制面板的「+」按鈕。您可以上傳 PDF 術科手冊、Word 規格書、YouTube 影片網址，或是直接貼上網頁連結。AI 將會讀取並分析這些文件作為它答題的唯一知識庫。"
      },
      {
        "step": "3. 在對話區進行考古題解析與提問",
        "description": "在底部的對話框中向 AI 發問。例如：『根據我上傳的術科手冊，當輸送帶感測到黃色工件時，氣缸應如何動作？』。AI 會給予精準的答覆，並在答案中標註引用資料的頁碼來源，確保真實可靠。"
      },
      {
        "step": "4. 利用工作室生成筆記與語音摘要",
        "description": "開啟右側的「工作室 (Studio)」面板。您可以點擊「語音摘要 (Audio Overview)」的產生按鈕，AI 會在數分鐘內生成一段極其逼真的美式英文男女對談語音，像 Podcast 一樣討論您上傳的文件；亦能一鍵產出心智圖、問答指南等學習卡片。"
      }
    ],
    "applications": [
      {
        "scenario": "機電整合術科手冊 PDF 答疑",
        "icon": "fa-solid fa-gears",
        "description": "機電整合丙級術科說明書長達數十頁，學生不易快速檢索。將 PDF 餵給 NotebookLM，直接發問：『送料辨識裝配系統的第二題，極限開關與 PLC 的接線方式為何？』，AI 能在 2 秒內於長篇大論中定位答案並提供精確指引。"
      },
      {
        "scenario": "電工原理與歷屆考題 AI 模擬面試",
        "icon": "fa-solid fa-bolt",
        "description": "將電工原理歷屆考題與詳解文字檔上傳作為 Source。發問：『請根據文件，隨機出一題戴維寧等效電路的計算題考我，並在我回答後給予評分與詳細公式解說。』，立刻擁有一位專屬的 24 小時個人考題家教。"
      },
      {
        "scenario": "語音 Podcast 雙人英文聽力與論文摘要",
        "icon": "fa-solid fa-microphone",
        "description": "將繁複的英文設備手冊上傳，生成語音播報 (Audio Overview)。利用碎片時間（如通勤、開車）聆聽 AI 用 Podcast 形式深入淺出地討論該手冊的核心功能，在無形中同時提升專業領域知識與英文聽力。"
      }
    ],
    "aiPrompt": "我已經上傳了機電整合丙級術科檢定說明書。\n1. 請幫我將第二題「送料辨識裝配系統」的所有主要動作流程（如：工件置入、馬達旋轉、顏色辨識、氣缸推出、計數重置等），整理成一個順序清晰的步驟清單。\n2. 對於每一個動作，標註出對應 of PLC 輸入/輸出 (I/O) 節點名稱，以便我配置 Node-RED 通訊流程。",
    "references": [
      {
        "title": "Google NotebookLM 官方網站",
        "url": "https://notebooklm.google"
      },
      {
        "title": "Google 官方 NotebookLM 功能與使用指南說明中心",
        "url": "https://support.google.com/notebooklm"
      }
    ]
  },
  {
    "id": "tool-gemini-notebook-integration",
    "toolNumber": "12",
    "title": "Gemini 整合 Notebook - 跨平台知識庫連結",
    "date": "2026-08-26",
    "category": "Gemini 智慧協作",
    "summary": "介紹如何在 Google Gemini 網頁對話框中直接連結並載入您在 NotebookLM 中建立的筆記本，進行無幻覺、有引用出處標記的考古題快速檢索實戰。",
    "webUrl": "https://gemini.google.com",
    "flowImage": [
      "images_src/ok/20260826_gemini_notebook_menu.png",
      "images_src/ok/20260826_gemini_notebook_chat.png"
    ],
    "objective": "1. 掌握在 Google Gemini 對話輸入框中找到並啟用 Notebooks 整合入口。\n2. 學習如何選擇並連結特定的 Notebook 筆記本來源。\n3. 實戰演練：載入「AI 應用規劃師考古題」筆記本，精確查詢 K-means 等相關考題。",
    "tutorialSteps": [
      {
        "step": "1. 開啟 Google Gemini 並點選輸入框的「+」",
        "description": "登入 Gemini (https://gemini.google.com)。點選下方輸入框左側的「+」上傳與加載按鈕。"
      },
      {
        "step": "2. 點選更多上傳選項中的「Notebooks」",
        "description": "當選單彈出時，將滑鼠懸停至「更多上傳選項」，在右側彈出選單中點選「Notebooks」以開啟知識庫連結面板。"
      },
      {
        "step": "3. 選擇並載入「AI應用規劃師_考古題」筆記本",
        "description": "在筆記本列表中選取您先前在 NotebookLM 中建立的考卷知識庫，這會將該筆記本以引用來源（Sources）的形式載入目前對話中。"
      },
      {
        "step": "4. 輸入檢索指令列出 K-means 相關考題",
        "description": "在對話框貼入提示詞：『列出有關 K-means 相關考題』，Gemini 將嚴格基於該筆記本來源，整理出精確題號、題目與標準答案，並標註引用頁籤。"
      }
    ],
    "applications": [
      {
        "scenario": "考前特定考點快速定位",
        "icon": "fa-solid fa-graduation-cap",
        "description": "在檢定考前，學員可以利用此整合，在 Gemini 中直接呼叫已載入的整本考卷，快速定位並比對「K-means」等特定演算法的題型，提高複習效率。"
      },
      {
        "scenario": "跨平台筆記本與通用大模型無縫整合",
        "icon": "fa-solid fa-diagram-project",
        "description": "將專門的考古題知識庫 (NotebookLM) 與具備高超理解力的通用大模型 (Gemini Pro) 無縫連通，既能享有 Notebook 絕無幻覺的特色，又能利用 Gemini 的多輪流暢對話深入剖析題目。"
      },
      {
        "scenario": "檢定術科接線說明書即時查詢",
        "icon": "fa-solid fa-gears",
        "description": "在進行實體機台配線與 Node-RED 邏輯設計時，將雙手解放。直接向 Gemini 語音發問，它會自動讀取背景加載的術科手冊 Notebook，給予極其精確的 PLC I/O 接線配置回覆。"
      }
    ],
    "aiPrompt": "列出有關K-means相關考題",
    "references": [
      {
        "title": "Google Gemini 官方網站",
        "url": "https://gemini.google.com"
      },
      {
        "title": "Google NotebookLM 官方網站",
        "url": "https://notebooklm.google"
      }
    ]
  },
  {
    "id": "tool-ai-studio-app",
    "toolNumber": "13",
    "title": "Google AI Studio - New app 應用快速開發",
    "date": "2026-08-26",
    "category": "Gemini 智慧協作",
    "summary": "Google AI Studio 推出全新「+ New app」低程式碼開發功能。只需用語音或文字描述您的需求，Gemini 便會自動為您搭建具備完整前後端與功能預覽的 Web 應用程式，並提供歷史版本控制與一鍵發布共享功能。",
    "webUrl": "https://aistudio.google.com",
    "flowImage": [
      "images_src/ok/20260826_ai_studio_portal.png",
      "images_src/ok/20260826_ai_studio_app_preview.png"
    ],
    "objective": "1. 掌握如何在 Google AI Studio 側邊欄啟用「+ New app」開發功能。\n2. 學習如何以自然語言引導 Gemini 建立如「圖像文字擷取」等 HMI Web 應用。\n3. 掌握應用程式的 Code 原始碼檢視、版本控制 Checkpoint 與 Remix 分支開發技巧。",
    "tutorialSteps": [
      {
        "step": "1. 開啟 AI Studio 並點選 + New app",
        "description": "登入 Google AI Studio (https://aistudio.google.com)。點擊左側 BUILD 區塊底下的「+ New app」以新開開發環境。"
      },
      {
        "step": "2. 在輸入框中描述您的 App 需求",
        "description": "在中央對話欄貼入 Prompt。例如：『建立一個圖像文字擷取應用：上傳圖片，讓 Gemini AI 為您讀出圖片中的文字，支援拖曳或上傳，科技感暗黑風。』"
      },
      {
        "step": "3. 於右側進行即時測試與代碼微調",
        "description": "Gemini 會在右側預覽區塊直接渲染出功能完備的網頁。您可以在左側對話框繼續發送指令微調版面配色與新增功能，或在左側 Checkpoint 歷史中還原先前版本。"
      },
      {
        "step": "4. 發布共享或下載原始碼",
        "description": "點選右上角「Publish」產出公開網址提供給他人，或點選「Code」下載完整程式碼整合至您的本地專案中。"
      }
    ],
    "applications": [
      {
        "scenario": "圖像文字擷取 (OCR) 手機工具",
        "icon": "fa-solid fa-mobile-screen-button",
        "description": "學員可快速做出一款上傳機電配線板或銘牌照片、自動辨識並提取所有端子台編號與標籤文字的行動 Web 應用，省去手動抄寫的繁瑣工作。"
      },
      {
        "scenario": "無程式碼工控原型 HMI 設計",
        "icon": "fa-solid fa-industry",
        "description": "無須手寫網頁。只需對 AI 說『設計一個顯示冷卻水塔溫度與壓力的儀表板，並在超標時顯示紅色警報』，便能一秒產出展示原型。"
      },
      {
        "scenario": "學術與檢定考卷隨堂測驗 App",
        "icon": "fa-solid fa-graduation-cap",
        "description": "上傳 PDF 考卷檔，輸入『把這份電工原理考古題做成一個單選題測驗 App』，Gemini 即會為您封裝出一個能在手機上直接點擊刷題、計分與觀看解析的精美 App。"
      }
    ],
    "aiPrompt": "建立一個圖像文字擷取(Image Text Extractor)應用：\n1. 用戶能上傳圖片（拖曳、貼上或點擊）。\n2. 讓 Gemini AI 精確為用戶讀出圖片中的文字。\n3. 配色採用暗黑風，具備現代科技感。",
    "references": [
      {
        "title": "Google AI Studio 官方平台",
        "url": "https://aistudio.google.com"
      },
      {
        "title": "Google Gemini 開發者說明文獻",
        "url": "https://ai.google.dev"
      }
    ]
  },
  {
    "id": "tool-manus-notion",
    "toolNumber": "14",
    "title": "Manus - 透過 MCP 協議串接 Notion 自動化筆記",
    "date": "2026-08-28",
    "category": "Manus AI Agent",
    "summary": "介紹如何將通用型 AI Agent 平台 Manus 與您的 Notion 知識庫進行無縫連結。利用最新的模型上下文協定 (Model Context Protocol, MCP)，讓 Manus 具備讀寫、查詢與整理您 Notion 筆記的權限，實現高程度自動化的 AI 助理文件協作流程。",
    "webUrl": "https://manus.im",
    "flowImage": [
      "images_src/ok/20260828_manus_notion_flow.png"
    ],
    "objective": "1. 掌握如何在 Manus 的側邊欄中啟用「整合 (Integrations)」與尋找 Notion MCP 連接器。\n2. 學習引導 Notion 官方授權流程，允許 Manus 讀寫您特定的 Notion 頁面或資料庫。\n3. 掌握利用自然語言引導 Manus 自主在 Notion 中新建、排版、查詢與總結筆記的實務流程。",
    "tutorialSteps": [
      {
        "step": "1. 開啟 Manus 外掛整合頁面",
        "description": "登入 Manus 官方網站 (https://manus.im)。點擊左側選單的「外掛 (Plugins / Integrations)」分頁，進入第三方應用連結管理區。"
      },
      {
        "step": "2. 搜尋並連結 Notion MCP",
        "description": "在搜尋框中輸入「notion」，在篩選出的「Notion MCP」整合圖示旁，點選「+」或「Connect (連接)」按鈕。"
      },
      {
        "step": "3. 授權與選擇允許存取頁面",
        "description": "系統會開啟 Notion 授權安全視窗。登入您的 Notion 帳號，勾選允許 Manus 存取的特定工作區或筆記資料夾，然後點選「允許存取 (Allow access)」以完成 MCP 安全雙向管道建立。"
      },
      {
        "step": "4. 開始在對話中下達 Notion 自動化指令",
        "description": "返回 Manus 對話框。此時輸入框下方會亮起 Notion 與 Chrome 的整合圖示。您可以發送指令，例如：『幫我整理今天學習 Node-RED if-else 與 PLC 階梯圖的精華，並自動在我的 Notion 專題筆記本中建立一頁排版精美的 Markdown 教材。』，Manus 就會全自動在您的 Notion 筆記庫中生成頁面。"
      }
    ],
    "applications": [
      {
        "scenario": "自動化課堂學習與技術筆記歸檔",
        "icon": "fa-solid fa-graduation-cap",
        "description": "在與 Manus 共同規劃出智慧快遞箱專案架構與電路設計後，直接吩咐它：『將剛才討論的所有電路圖腳位與 C# 接線代碼整理，存入我的 Notion 物聯網開發資料庫中。』，AI 就會自動在背景為您排版並新建頁面。"
      },
      {
        "scenario": "Notion 專案待辦與排程自動更新",
        "icon": "fa-solid fa-list-check",
        "description": "當您在 Manus 中討論完期末報告的分工或專案甘特圖後，直接下達指令：『把這些待辦清單寫入我的 Notion 專案看板。』，Manus 便會透過 API 自動為您在看板中新增卡片、指派負責人與設定到期日。"
      },
      {
        "scenario": "個人 AI 語音逐字稿深度摘要儲存",
        "icon": "fa-solid fa-microphone-lines",
        "description": "將您錄製的 PLC 教學錄音逐字稿檔案拋給 Manus。輸入指令：『幫我提煉出最核心的 5 個接線要點，並自動保存至 Notion 的三菱 PLC 教材分頁中。』，大幅提昇複習時的效率。"
      }
    ],
    "aiPrompt": "請幫我搜集網路上關於「Modbus TCP 與 RTU 協議的差異、各自的常用通訊格式、以及常用暫存器 D 的功能」。\n1. 用繁體中文整理出結構清晰的表格。\n2. 自動在我的 Notion 筆記庫中，新建一個名為「Modbus 協議速查指南」的頁面，將這些表格以 Markdown 與折疊區塊格式寫入其中。",
    "references": [
      {
        "title": "Manus AI 官方網站",
        "url": "https://manus.im"
      },
      {
        "title": "Notion 官方網站",
        "url": "https://www.notion.so"
      },
      {
        "title": "Model Context Protocol (MCP) 官方協議介紹與開發手冊",
        "url": "https://modelcontextprotocol.io"
      }
    ]
  },
  {
    "id": "tool-manus-skills",
    "toolNumber": "15",
    "title": "Manus - 自訂技能 (Skills) 與 AI 互動教學網站生成",
    "date": "2026-08-28",
    "category": "Manus AI Agent",
    "summary": "介紹如何在 Manus 中管理與啟用自訂技能（Skills）。以「AI／機器學習互動教學網站（ai-ml-interactive-teaching-websites）」自訂技能為例，詳解如何透過自訂約束（如任務標題強制命名為 [IPS AI]問題 格式、使用 ELI5 簡明語言結構與提供即時互動回饋），指引 Agent 全自動產出適合新手的零門檻機器學習互動式教學網頁。",
    "webUrl": "https://manus.im",
    "flowImage": [
      "images_src/ok/20260828_manus_skills_panel.png",
      "images_src/ok/20260828_manus_skills_detail.png"
    ],
    "objective": "1. 掌握 Manus 技能面板（Skills）的入口位置與個人/團隊技能啟用方法。\n2. 理解 SKILL.md 中 YAML 前 frontmatter 與行為約束指令（ELI5、[IPS AI] 任務標題命名的硬性規範）。\n3. 實戰演練：啟用特定技能後，引導 Manus 自動建立精美的機器學習（如 KNN 演算法、梯度下降）互動式 Canvas 教學網頁原型。",
    "tutorialSteps": [
      {
        "step": "1. 開啟自訂技能 Skills 面板",
        "description": "登入 Manus (https://manus.im)。點擊左側選單的「Skills (技能)」分頁，進入您的專屬代理人技能工作室。"
      },
      {
        "step": "2. 搜尋並啟用 AI 互動教學網站技能",
        "description": "在搜尋框中搜尋並選取「個人」分類。點選「ai-ml-interactive-teaching-websites (AI／機器學習互動教學網站)」技能旁之選取框，確保打勾啟用以載入對話脈絡。"
      },
      {
        "step": "3. 深入理解行為與命名限制",
        "description": "點擊詳情確認該技能的約束規則：(1) 所有新增的任務與 checkpoint 標題，必須寫成格式『[IPS AI]問題名稱』（例如：[IPS AI]製作一個可互動的 K-Fold 驗證教學網站）；(2) 教學語言必須遵守 ELI5 (Explain Like I'm 5) 框架，避免複雜學術名詞，提供即時動態回饋。"
      },
      {
        "step": "4. 發送指令引導自動化網頁開發",
        "description": "在載入該技能的對話框中發送任務：『[IPS AI]如何用互動網頁解說 K-Fold 交叉驗證？』。Manus 會自動遵循此技能的指令，使用虛擬瀏覽器編寫出一個具備動態圖表與拖曳拆分數據組的單頁 HMI 教學網頁！"
      }
    ],
    "applications": [
      {
        "scenario": "機器學習概念零門檻互動教材生成",
        "icon": "fa-solid fa-graduation-cap",
        "description": "對於難以理解的機器學習演算法（如 KNN 鄰近演算法、Gradient Descent 梯度下降），直接發送任務。AI 互動技能會為您封裝出包含動態散點圖、可調整 Learning Rate 滑桿的精美 HTML 頁面，學員一玩即懂。"
      },
      {
        "scenario": "課程專題 IPS 專屬格式專案大綱管理",
        "icon": "fa-solid fa-folder-open",
        "description": "在進行期末專題的機器學習特徵工程（Feature Engineering）規劃時，利用此自訂技能，Manus 會自動將所有產出文件以規範的 [IPS AI] 前綴進行 Checkpoint 與任務存檔，方便教師進行結構化成果驗證。"
      },
      {
        "scenario": "智慧工廠異常檢測 (Anomaly Detection) 原型解說",
        "icon": "fa-solid fa-industry",
        "description": "當要向業主解說 AI 是如何進行設備電流異常檢測時，指引 Manus：『[IPS AI]建立一個工廠異常電流檢測的互動演示頁面』，一秒生成包含良品/不良品動態分佈與動態 Threshold 壓閥調節拉條的 SCADA 展示首頁。"
      }
    ],
    "aiPrompt": "[IPS AI]如何以最簡單的互動網頁解釋 K-Means 分群演算法的迭代過程？\n1. 必須在網頁中包含一個 Canvas，點擊能隨機產生散點，並有按鈕能一步步展示 Center 點的更新位移軌跡。\n2. 教學語言必須極簡，避免生硬統計公式，著重物理直覺。",
    "references": [
      {
        "title": "Manus AI 官方網站",
        "url": "https://manus.im"
      },
      {
        "title": "Model Context Protocol (MCP) 官方協議介紹與開發手冊",
        "url": "https://modelcontextprotocol.io"
      }
    ]
  },
  {
    "id": "tool-drive-gemini-notebook-canvas",
    "toolNumber": "16",
    "title": "Google 雲端硬碟掃描 ➔ NotebookLM ➔ Gemini Canvas 互動網頁全流程",
    "date": "2026-09-01",
    "category": "Gemini 智慧協作",
    "summary": "示範完整的 Google 跨平台 AI 整合工作流：利用手機版 Google 雲端硬碟掃描實體家電/設備說明書為可搜尋 PDF，在 Google 文件中開啟並透過 Gemini 對話提煉電力注意事項，再匯入 NotebookLM 建立無幻覺的專屬知識庫，最後在 Gemini 中連結該筆記本並透過 Canvas 功能全自動生成高質感的「電力設備安裝與用電安全互動指南」網頁。",
    "webUrl": "https://support.google.com/drive/answer/3145835?hl=zh-Hant&co=GENIE.Platform%3DAndroid&oco=2",
    "flowImage": [
      "images_src/ok/20260901_drive_scan_guide.png",
      "images_src/ok/20260901_gdocs_gemini_chat.png",
      "images_src/ok/20260901_notebooklm_dryer_guide.png",
      "images_src/ok/20260901_gemini_canvas_prompt.png"
    ],
    "objective": "1. 掌握使用 Android/iOS 手機版 Google 雲端硬碟（Google Drive）相機掃描實體說明書並自動裁切、轉存為可搜尋 PDF 的技巧。\n2. 學習在 Google 文件中開啟 PDF，利用內建 Gemini 側邊欄對話快速提取關鍵安裝與電力規範重點。\n3. 掌握在 NotebookLM 中以雲端硬碟 PDF 作為來源（Source），生成結構化指南、簡報大綱與音訊摘要。\n4. 掌握在 Google Gemini 中呼叫「@NotebookLM」或上傳特定筆記本來源，並搭配「+ Canvas」功能全自動生成可互動的 HMI/教學網頁。",
    "tutorialSteps": [
      {
        "step": "1. 手機版 Google Drive 掃描家電說明書上傳",
        "description": "開啟手機上的「Google 雲端硬碟」App，輕觸右下角的「相機」圖示對準實體家電說明書（如 Bosch 乾衣機安裝手冊）。藍線會自動框出文件邊界並進行自動擷取與校正，調整濾鏡與裁切後點擊「完成」，將文件以可搜尋的 PDF 格式儲存並自動同步至 Google 雲端硬碟。"
      },
      {
        "step": "2. 在 Google 文件中開啟並使用 Gemini 對話",
        "description": "在電腦端瀏覽器開啟 Google 雲端硬碟，右鍵點擊剛上傳的 PDF 檔案以「Google 文件」開啟。點擊右上角或側邊欄的「Gemini」AI 助理圖示，輸入提問：『安裝時，電力相關要注意什麼？』，Gemini 會立即分析整份文件內容，快速提煉出 220V 專用迴路、接地需求與斷路器規格等核心條目。"
      },
      {
        "step": "3. NotebookLM 新增雲端 PDF 來源並生成文件",
        "description": "前往 NotebookLM (https://notebooklm.google) 建立新筆記本，點選「新增來源 ➔ Google 雲端硬碟」，選取剛才的家電說明書 PDF。在對話區針對安裝手冊進行無幻覺深入提問，並可在右側筆記工作室一鍵生成「常見問題解答 (FAQ)」、「學習指南」或「語音摘要」。"
      },
      {
        "step": "4. Gemini 連結 NotebookLM + Canvas 產生互動網頁",
        "description": "開啟 Google Gemini (https://gemini.google.com)，點擊輸入框左側「+」選取「Notebooks」並載入剛才建立的家電說明書筆記本。點擊「+ Canvas」啟用網頁編輯工作區，貼入 Prompt：『安裝時，電力相關要注意什麼？產生互動式網頁。』，Gemini 將依據手冊的權威數據，自動編寫並渲染出包含負載計算機、安全點檢表與五大黃金法則的完整 HMI 互動式網頁！"
      }
    ],
    "applications": [
      {
        "scenario": "實體設備手冊數位化與智慧問答系統",
        "icon": "fa-solid fa-file-pdf",
        "description": "工廠或實驗室常有數百頁厚重的 PLC、電磁閥、變頻器實體紙本說明書。透過手機 Drive 掃描並匯入 NotebookLM，技師在現場只需用語音或文字提問，AI 就能在 2 秒內定位出精確的配線端子腳位與參數設定。"
      },
      {
        "scenario": "施工現場電力安全與法規自動點檢表",
        "icon": "fa-solid fa-clipboard-check",
        "description": "家電或工控安裝技師在進行大功率設備（如 220V 乾衣機、熱水器、EV 充電樁）施工前，透過 Gemini Canvas 產出的專屬點檢網頁，在手機上逐項勾選接地電阻、漏電斷路器規格，並一鍵匯出檢查報告供業主驗收。"
      },
      {
        "scenario": "互動式機電教學教材與 HMI 原型快速搭建",
        "icon": "fa-solid fa-laptop-code",
        "description": "教師或學生只需上傳任何專業教材 PDF，即可利用 NotebookLM + Gemini Canvas 在 1 分鐘內全自動生成包含動態拉條試算、真值表與圖表呈現的互動式教學網頁，極大提高教學成果展示的專業度與互動性。"
      }
    ],
    "aiPrompt": "以載入的「家電設備安裝說明書」筆記本為依據，請幫我針對安裝時的電力與用電安全規範，使用 HTML/CSS/JavaScript 產生一個專業、具備科技感暗黑風格的「電力設備安裝與用電安全互動指南」網頁：\\n1. 包含可即時計算額定電流、建議安全線徑 (mm² / AWG) 與斷路器容量 (A) 的負載試算機。\\n2. 包含情境式施工點檢表（支援 Bosch 220V 乾衣機、EV 充電樁等情境切換與報告複製）。\\n3. 整理電氣施工五大安全黃金法則與 6 大危險雷區排查診斷。\\n4. 包含緊急電氣事故應變處理彈窗。\\n5. 介面需支援 RWD 響應式佈局與現代磨砂玻璃質感。",
    "references": [
      {
        "title": "互動模擬網頁：電力設備安裝與用電安全互動指南",
        "url": "electrical_safety_guide.html"
      },
      {
        "title": "Google 官方支援：使用 Google 雲端硬碟掃描文件",
        "url": "https://support.google.com/drive/answer/3145835?hl=zh-Hant&co=GENIE.Platform%3DAndroid&oco=2"
      },
      {
        "title": "Google NotebookLM 官方平台",
        "url": "https://notebooklm.google"
      },
      {
        "title": "Google Gemini 官方平台",
        "url": "https://gemini.google.com"
      }
    ]
  },
  {
    "id": "tool-nodered-flow-generator",
    "toolNumber": "17",
    "title": "Google AI Studio - New app: 圖片/文字輸入轉 Node-RED 流程與 JSON 程式碼",
    "date": "2026-09-03",
    "category": "Google AI Studio",
    "summary": "在 Google AI Studio 透過「+ New app」建立專屬 Node-RED 流程生成器應用（AI Node-RED Flow Generator）。支援上傳手繪/截圖或輸入文字需求，由 Gemini 視覺模型自動識別節點拓撲，一鍵生成流程視覺圖 (SVG) 與標準 Node-RED JSON 程式碼。",
    "webUrl": "https://aistudio.google.com",
    "flowImage": [
      "images_src/ok/20260903_ai_nodered_flow_gen_input.png",
      "images_src/ok/20260903_ai_nodered_flow_gen_vis.png",
      "images_src/ok/20260903_ai_nodered_flow_gen_json.png"
    ],
    "objective": "1. 掌握在 Google AI Studio 使用「+ New app」建立多模態視覺應用的全流程。\n2. 學習設定 Gemini 視覺模型提示詞，精確識別 Node-RED 截圖中的 Inject、Function、Debug 與 Switch 節點。\n3. 掌握自動解析節點連線拓撲關係並輸出標準合法 Node-RED JSON 陣列結構的技巧。\n4. 結合 SVG 視覺化即時渲染，實現「圖片截圖 ➔ 拓撲分析 ➔ 流程可視化 ➔ JSON 匯入 Node-RED」的一站式開發。",
    "tutorialSteps": [
      {
        "step": "1. 在 Google AI Studio 建立「+ New app」專案",
        "description": "前往 Google AI Studio (https://aistudio.google.com)，點擊左上角「+ New app」建立專屬 Web 應用。選擇 Gemini 3.1 Pro Preview 作為核心多模態視覺與程式碼推理模型，命名為「Node-RED Flow Generator」。"
      },
      {
        "step": "2. 配置 System Instructions 與輸入介面",
        "description": "在系統提示詞中定義 Node-RED 節點結構規範（Inject, Function, Debug, Comment 等必填欄位 x, y, z, wires）。在前端配置「Image Input (上傳截圖)」與「Text Input (文字描述)」雙輸入模式。"
      },
      {
        "step": "3. 上傳流程截圖並啟動 AI 多模態識別",
        "description": "上傳 Node-RED 流程截圖（如「練習3-2: if else判斷-氣壓缸應用」）。Gemini 視覺模型會逐行輸出分析日誌：識別 6 個 Inject 節點 (a0~c1)、Function 節點與 Debug 節點，並追蹤管線連接關係。"
      },
      {
        "step": "4. 生成視覺化 SVG 與一鍵匯出 JSON 程式碼",
        "description": "點擊「Generate Node-RED Flow」，系統自動渲染出互動流程圖 (支援下載 SVG)，並產出完整的 Node-RED JSON 陣列。點擊「Copy」後在 Node-RED 編輯器按 Ctrl+I 即可直接貼上匯入！"
      }
    ],
    "applications": [
      {
        "scenario": "教材手冊與黑板手繪草圖快速轉程式碼",
        "icon": "fa-solid fa-camera",
        "description": "老師在黑板手繪或講義上的 Node-RED 邏輯架構，拍照上傳即可在 3 秒內自動轉為標準 JSON 流程，節省手動拖拉節點與連線時間。"
      },
      {
        "scenario": "機電整合與 PLC 轉 Node-RED 邏輯遷移",
        "icon": "fa-solid fa-network-wired",
        "description": "將 PLC 階梯圖或氣壓缸循序動作表截圖上傳，AI 自動將其轉為對應的 Inject、Function (if-else判斷) 與 Switch 節點，大幅降低工控 IT/OT 整合門檻。"
      },
      {
        "scenario": "自動化測試與教育訓練工作坊",
        "icon": "fa-solid fa-graduation-cap",
        "description": "在教學現場中，學員只需以文字描述「我要監控 Modbus 溫濕度並發送 Line 警報」，AI 立即產出對應可執行的 Node-RED 流程原型供學員除錯與學習。"
      }
    ],
    "aiPrompt": "請扮演 Node-RED 與 Google AI Studio 應用開發專家，幫我建立一個多模態視覺應用的 System Prompt：\\n任務：接收使用者上傳的 Node-RED 流程圖截圖或手繪草圖，進行精確解析並生成標準 Node-RED JSON。\\n1. 必須識別出所有的節點類型（comment, inject, function, debug, switch, mqtt 等）及其 label/name。\\n2. 必須精確分析節點之間的 wires 連接關係陣列。\\n3. 在 Function 節點內自動補齊與圖片相符的 JavaScript 邏輯代碼。\\n4. 輸出合法的 Node-RED JSON 格式陣列，並附帶逐步分析日誌（AI Analysis Log）。",
    "references": [
      {
        "title": "互動模擬應用：AI Node-RED Flow Generator 流程與 JSON 生成器",
        "url": "nodered_flow_generator_app.html"
      },
      {
        "title": "Google AI Studio 官方平台",
        "url": "https://aistudio.google.com"
      },
      {
        "title": "Node-RED 官方文件 - 流程匯入與匯出 (JSON Format)",
        "url": "https://nodered.org/docs/user-guide/editor/workspace/import-export"
      },
      {
        "title": "Google Gemini API 多模態視覺開發指南",
        "url": "https://ai.google.dev/docs/gemini_api_overview"
      }
    ]
  },
  {
    "id": "tool-gemini-rate-limits",
    "toolNumber": "18",
    "title": "Google AI Studio - 查詢 Gemini API Key 使用量與速率限制 (Rate Limits)",
    "date": "2026-09-03",
    "category": "Google AI Studio",
    "summary": "在開發 Node-RED 或 AI 應用時，常會遇到 HTTP 429 請求過多或模型配額超額問題。本指南引導您如何在 Google AI Studio 儀表板中即時監控 Gemini 各模型之 RPM (每分鐘請求)、TPM (每分鐘 Token) 與 RPD (每日請求) 使用量，並掌握升級 Tier 1、設定自動重試與流量調步 (Rate Limiting) 的實務技巧。",
    "webUrl": "https://ai.google.dev/gemini-api/docs/rate-limits?hl=zh-tw#tier-1",
    "flowImage": [
      "images_src/ok/20260903_gemini_rate_limits_dashboard.png",
      "images_src/ok/20260903_gemini_rate_limits_doc.png"
    ],
    "objective": "1. 掌握在 Google AI Studio 儀表板 (Dashboard) 檢視專案 API Key 呼叫量與速率限制 (Rate Limits by Model) 的操作步驟。\n2. 理解三大核心限制維度：RPM (每分鐘請求數)、TPM (每分鐘 Token 總數) 與 RPD (每日請求配額)。\n3. 學習遇到 HTTP 429 (Too Many Requests / Resource Exhausted) 錯誤時的排查與應對策略。\n4. 掌握在 Node-RED 與邊緣網關中加入 Delay 流量調步節點與指數退避重試 (Exponential Backoff) 機制。",
    "tutorialSteps": [
      {
        "step": "1. 登入 Google AI Studio 儀表板",
        "description": "瀏覽 Google AI Studio (https://aistudio.google.com)，點擊左側選單的「Dashboard (儀表板)」進入「Usage & Billing (用量與帳單)」監控專區。"
      },
      {
        "step": "2. 檢視 Rate limits by model 頻率限制表",
        "description": "在儀表板中選取當前專案與時間範圍（如 28 Days），查看各模型（Gemini 2.5 Flash, 2.5 Pro, 2.0 Flash Lite 等）的 RPM (如 15 RPM)、TPM (如 1,000K TPM) 與 RPD (如 1,500 RPD) 即時峰值與使用條。"
      },
      {
        "step": "3. 識別 HTTP 429 警告與超額原因",
        "description": "若上方出現「You have reached a rate limit」警告或應用端回傳 HTTP 429，可比對表格確認是突發請求過密 (RPM 爆發)、單次傳入大型影像/長文字 (TPM 超額) 或是全天累積次數耗盡 (RPD 到頂)。"
      },
      {
        "step": "4. 實施流量調步與升級 Tier 1 方案",
        "description": "在 Node-RED 請求前端加入 Delay 節點限制每分鐘發送頻率；若為商用生產環境，可點擊「Set up billing」綁定 Google Cloud 結算帳戶，升級為 Tier 1 (Pay-as-you-go)，RPM 限制將立即躍升至 1,000~2,000 RPM！"
      }
    ],
    "applications": [
      {
        "scenario": "工業 SCADA 邊緣端 AI 影像推論頻率調步",
        "icon": "fa-solid fa-industry",
        "description": "產線 AOI 相機高頻率拍照時，透過 Node-RED Delay 節點將傳送給 Gemini 的頻率鎖定在 10 RPM 以內，確保在 Free Tier 額度下穩定辨識工件瑕疵而不觸發 429 斷線。"
      },
      {
        "scenario": "多模型智慧降級與故障轉移 (Failover)",
        "icon": "fa-solid fa-arrows-split",
        "description": "在 Node-RED 中建立 Catch 節點監聽 429 狀態碼，當主模型 Gemini 2.5 Pro 達到限制時，自動將 Prompt 轉發至備援的 Gemini 2.0 Flash Lite 或本地端 Ollama，維持 24/7 不間斷監控。"
      },
      {
        "scenario": "企業 API 成本預算與配額預警戰情室",
        "icon": "fa-solid fa-chart-line",
        "description": "廠務主管透過 AI Studio 儀表板掌握全廠 28 天內的 Token 消耗趨勢與費用預測，精準設定每月預算上限與警報門檻，避免雲端帳單超支。"
      }
    ],
    "aiPrompt": "請扮演 Google Gemini API 與 Node-RED 架構專家，幫我撰寫一段 Node-RED JavaScript 函式代碼，用於處理呼叫 Gemini API 時遇到的 HTTP 429 (Rate Limit Exceeded) 錯誤：\n1. 當收到 statusCode === 429 時，啟動指數退避重試 (Exponential Backoff) 機制。\n2. 重試延遲時間公式：Math.pow(2, retryCount) * 1000 毫秒。\n3. 最大重試次數設為 3 次；若超過 3 次則輸出 node.error 並轉發給備援模型或發送 Line 警報。\n4. 請附上詳細中文註釋與 Node-RED 節點配置建議。",
    "references": [
      {
        "title": "互動模擬工具：Gemini API 頻率限制 (Rate Limits) 監控戰情室",
        "url": "gemini_rate_limit_calculator.html"
      },
      {
        "title": "Google Gemini 官方文件 - 速率與頻率限制 (Rate Limits)",
        "url": "https://ai.google.dev/gemini-api/docs/rate-limits?hl=zh-tw#tier-1"
      },
      {
        "title": "Google AI Studio 官方儀表板 (Dashboard)",
        "url": "https://aistudio.google.com"
      }
    ]
  },
  {
    "id": "tool-manus-desktop-pcb-bom",
    "toolNumber": "19",
    "title": "Manus 桌面版 - 本地資料夾讀寫與 PCB 影像視覺辨識自動生成 Excel BOM 表",
    "date": "2026-09-03",
    "category": "Manus AI Agent",
    "summary": "掌握 Manus 桌面版（Desktop Agent）的核心能力：授權存取本地資料夾、直接讀取本機高解析度電路板 (PCB) 照片，透過多模態視覺 AI 自動辨識主控 SoC (Qualcomm)、無線晶片 (Wi-Fi/BT)、電源管理 IC、電感與被動元件，並直接於本機資料夾內生成標準 Excel (.xlsx) BOM 物料清單。",
    "webUrl": "https://manus.im/desktop?utm_source=google&utm_medium=&utm_campaign=23542531195&utm_content=198290831510&utm_term=manus%20%E6%A1%8C%E9%9D%A2%E7%89%88&cid=7296735399&adgroupid=198290831510&matchtype=p&placement=&device=c&devicemodel=&network=g&gclid=CjwKCAjwwfnUBhAtEiwAfQpAYuYFmPxYtEmjOwqqaDOGLkVAO13RvsH1UktBwgIFXy-xtfT6LaxodBoCSQwQAvD_BwE&gbraid=0AAAABA5iCybShBrAGbQOmhMbTODJTzo4P&wbraid=CkAKCAjwwfnUBhBxEjAA8hwdUz1-9l0Oyp8hEU4aWLfZF5Q9A8lYqBkz5yoHN_Are4rZWYiktZfU3tg7Q7UaAkSX&creative=800947797795&adid=&feeditemid=&extensionid=&hideBanner=1&gad_source=1&gad_campaignid=23542531195&gbraid=0AAAABA5iCybShBrAGbQOmhMbTODJTzo4P&gclid=CjwKCAjwwfnUBhAtEiwAfQpAYuYFmPxYtEmjOwqqaDOGLkVAO13RvsH1UktBwgIFXy-xtfT6LaxodBoCSQwQAvD_BwE",
    "flowImage": [
      "images_src/ok/20260903_manus_pcb_bom_input.png",
      "images_src/ok/20260903_manus_pcb_bom_output.png",
      "images_src/ok/20260903_manus_pcb_arduino_uno_q.jpg",
      "images_src/ok/20260903_manus_pcb_bom_excel_table.png"
    ],
    "objective": "1. 掌握 Manus 桌面版（Desktop Agent）「新增本地資料夾」與本機目錄檔案讀寫授權設定。\n2. 學習利用多模態視覺 AI 對高密度電路板 (PCB) 進行元件 OCR 絲印比對、IC 封裝識別與被動元件盤點。\n3. 掌握自動化將視覺辨識結果結構化整理為標準 Excel (.xlsx) BOM 物料清單（含項次、類別、型號、數量、位號、信心度與說明）。\n4. 理解 AI Agent 在硬體逆向工程、SMT 產線備料、打樣檢驗與 BOM 表自動化建檔的工業實務應用。",
    "tutorialSteps": [
      {
        "step": "Step 1. 新增並授權本地工作區資料夾",
        "description": "啟動 Manus 桌面版，點選「+」新增本地資料夾（例如：D:\\Test_Wugo\\PCB_Bom表\\），並於權限視窗中點擊「允許 Manus 修改資料夾中的檔案」，使 Agent 具備本機讀寫能力。"
      },
      {
        "step": "Step 2. 放置 PCB 圖檔並下達結構化提示詞",
        "description": "將待分析的電路板正面高解析度照片（如 ABX00173_00.front_1000x750.jpg）放入資料夾，在對話框輸入 Prompt：「讀取 ABX00173_00.front_1000x750.jpg。辨識 PCB 上的電子元件，生成一個 excel 格式的 bom 表。」"
      },
      {
        "step": "Step 3. Manus AI 視覺辨識與絲印比對",
        "description": "Manus 自動規劃執行計畫：(1) 讀取圖檔並分析電路板輪廓；(2) OCR 辨識核心晶片（如 Qualcomm QRB2210 SoC、PM4125 PMIC、WCBN3536A 模組、3R3 電感與 QWIIC 接口）；(3) 標註辨識信心與目視限制。"
      },
      {
        "step": "Step 4. 自動生成並寫入本機 Excel BOM 檔案",
        "description": "Manus 在工作區內自動建立「ABX00173_00_front_visual_BOM.xlsx」，內含「BOM」主表與「說明」備註表，完成後直接於本地資料夾內可開啟使用！"
      }
    ],
    "applications": [
      {
        "scenario": "電子硬體逆向工程與 SMT 打樣檢驗",
        "icon": "fa-solid fa-microchip",
        "description": "硬體工程師在收到樣品電路板時，無需人工拿著放大鏡逐一抄寫元件型號，透過 Manus 拍照後 30 秒自動產出初版 BOM 表，大幅縮短逆向分析與第二來源 (Second Source) 尋料時間。"
      },
      {
        "scenario": "工控 SCADA 與 PLC 擴充板零件清點備料",
        "icon": "fa-solid fa-industry",
        "description": "自動化設備維修技師針對停產或無電路圖之舊型 PLC 模組/感測介面卡拍照，AI 自動辨識關鍵光電耦合晶片、繼電器與突波吸收器型號並輸出 Excel，加速維修備品採購。"
      },
      {
        "scenario": "產線進料檢驗 (IQC) 與品質管理自動化",
        "icon": "fa-solid fa-clipboard-check",
        "description": "產線品管人員將每日抽檢的 PCBA 照片自動交由 Manus 批次掃描，自動比對 ERP 系統內的標準物料清單，即時抓出錯件、漏件或極性反向之異常。"
      }
    ],
    "aiPrompt": "請扮演電子工程與 PCB 物料專家，幫我分析這張 PCB 正面照片並生成標準 Excel BOM 物料清單：\n1. 讀取工作區內的電路板圖片檔案。\n2. 識別所有可見之主控晶片 (SoC/MCU)、電源管理 IC (PMIC)、無線模組 (Wi-Fi/BT)、連接器 (Type-C/QWIIC/排針)、功率電感與被動元件。\n3. 請輸出包含以下欄位的 Excel 表格：項次、類別、元件/功能、可見標示或型號、數量(目視估計)、參考位號、辨識信心、備註。\n4. 額外建立一個「說明」工作表，說明照片解析度造成的辨識限制與後續建議。",
    "references": [
      {
        "title": "互動模擬系統：Manus 桌面版 PCB 視覺辨識與 Excel BOM 表生成",
        "url": "manus_pcb_bom_simulator.html"
      },
      {
        "title": "Manus 桌面版官方網站與下載 (Desktop Agent)",
        "url": "https://manus.im/desktop?utm_source=google&utm_medium=&utm_campaign=23542531195&utm_content=198290831510&utm_term=manus%20%E6%A1%8C%E9%9D%A2%E7%89%88&cid=7296735399&adgroupid=198290831510&matchtype=p&placement=&device=c&devicemodel=&network=g&gclid=CjwKCAjwwfnUBhAtEiwAfQpAYuYFmPxYtEmjOwqqaDOGLkVAO13RvsH1UktBwgIFXy-xtfT6LaxodBoCSQwQAvD_BwE&gbraid=0AAAABA5iCybShBrAGbQOmhMbTODJTzo4P&wbraid=CkAKCAjwwfnUBhBxEjAA8hwdUz1-9l0Oyp8hEU4aWLfZF5Q9A8lYqBkz5yoHN_Are4rZWYiktZfU3tg7Q7UaAkSX&creative=800947797795&adid=&feeditemid=&extensionid=&hideBanner=1&gad_source=1&gad_campaignid=23542531195&gbraid=0AAAABA5iCybShBrAGbQOmhMbTODJTzo4P&gclid=CjwKCAjwwfnUBhAtEiwAfQpAYuYFmPxYtEmjOwqqaDOGLkVAO13RvsH1UktBwgIFXy-xtfT6LaxodBoCSQwQAvD_BwE"
      },
      {
        "title": "Arduino 官方商店 - Arduino UNO Q (ABX00173) 產品與規格說明",
        "url": "https://store.arduino.cc/products/uno-q-4gb"
      }
    ]
  },
  {
    "id": "tool-manus-line-integration",
    "toolNumber": "20",
    "title": "Manus - 串接 LINE 通訊軟體打造 24 小時隨身 AI 智能助理",
    "date": "2026-09-05",
    "category": "Manus AI Agent",
    "summary": "學習如何將 Manus AI Agent 與台灣最普及的通訊軟體 LINE 進行雙向綁定。透過掃描 QR Code 與輸入專屬授權碼，即可在 LINE 聊天室中隨時隨地向 Manus 下達複雜任務、查詢資料、自動化處理檔案與接收執行進度通知，實現無縫的行動端 AI 助理體驗。",
    "webUrl": "https://manus.im",
    "flowImage": [
      "images_src/ok/20260905_manus_line_01_agent_settings.png",
      "images_src/ok/20260905_manus_line_02_select_line.png",
      "images_src/ok/20260905_manus_line_03_scan_qrcode.png",
      "images_src/ok/20260905_manus_line_04_add_friend.png",
      "images_src/ok/20260905_manus_line_05_bind_success.png"
    ],
    "objective": "1. 掌握 Manus Agent 系統中「已連接訊息應用程式」之啟用與 LINE 頻道配置方法。\n2. 學習透過 LINE 官方 QR Code 掃描與專屬一次性驗證指令 (:bind 授權碼) 完成雙向安全綁定。\n3. 體驗在 LINE 聊天室中直接以文字或語音向 Manus Agent 指派多步驟任務 (如網路搜尋、產線狀態彙整、報告產出)。\n4. 掌握行動通訊推播與 AI 智能體深度結合在工控 SCADA 巡檢、日常商務與團隊協作中的實務應用。",
    "tutorialSteps": [
      {
        "step": "Step 1. 打開 Manus Agent 設定選單",
        "description": "登入 Manus 桌面版或網頁版，點擊右上角使用者頭像旁的「打開 Agent 設定」圖示，進入 Agent 整合設定視窗。"
      },
      {
        "step": "Step 2. 啟用並選取「Line」通訊軟體",
        "description": "在設定面板的「已連接訊息應用程式」區塊，將開關切換為開啟，並由下拉選單中選取「Line」（系統亦支援 Telegram 與 Slack）。"
      },
      {
        "step": "Step 3. 掃描 LINE 官方 QR Code",
        "description": "畫面上將彈出專屬的 LINE 連線 QR Code，使用手機 LINE 相機掃描條碼，或點擊「在 LINE 繼續」開啟電腦版 LINE。"
      },
      {
        "step": "Step 4. 加入 Manus AI 官方帳號好友",
        "description": "系統引導跳轉至 LINE 官方帳號頁面，點選「加入好友」並進入聊天對話視窗。"
      },
      {
        "step": "Step 5. 發送 :bind 授權碼完成綁定",
        "description": "在對話框中發送自動帶入的「:bind+授權碼」，收到「Successfully connected to Manus!」回覆即代表綁定成功，可直接於 LINE 中開始與 Manus 互動！"
      }
    ],
    "applications": [
      {
        "scenario": "遠端工控 SCADA 警報推播與即時問答",
        "icon": "fa-solid fa-industry",
        "description": "產線工程師外出巡檢或下班時，只需在 LINE 傳送「查詢 3 號產線運轉狀態」，Manus Agent 自動在雲端讀取 SCADA 與 Node-RED 數據並以圖文即時回報。"
      },
      {
        "scenario": "行動端語音派工與市場情報即時蒐集",
        "icon": "fa-solid fa-mobile-screen-button",
        "description": "商務主管在通勤途中以 LINE 語音交代「整理今日半導體產業重大動態並列出重點」，Manus 在背景自動完成跨網頁檢索並回傳條列式摘要。"
      },
      {
        "scenario": "多平台協同與即時檔案產出通知",
        "icon": "fa-solid fa-bell",
        "description": "當 Manus 在電腦端完成大型專案（如 PCB BOM 表生成、程式代碼重構）後，第一時間在 LINE 傳送完成通知與下載連結，大幅提升工作彈性。"
      }
    ],
    "aiPrompt": "請扮演智能通訊與 AI Agent 整合架構師，幫我設計一套 Manus 與 LINE 通訊軟體協同作業的標準作業程序 (SOP)：\n1. 請說明如何在 Manus Agent 設定中開啟「已連接訊息應用程式」並綁定 LINE。\n2. 列出 5 個最適合透過 LINE 指派給 Manus 的高頻實務指令範例（包含產線監控、資料整理與每日排程）。\n3. 說明專屬 :bind 授權碼的安全性機制與多裝置授權管理建議。",
    "references": [
      {
        "title": "互動模擬系統：Manus 串接 LINE 通訊軟體隨身助理模擬器",
        "url": "manus_line_integration_simulator.html"
      },
      {
        "title": "Manus 官方網站與功能介紹",
        "url": "https://manus.im"
      },
      {
        "title": "Manus 官方說明中心 - 如何在 LINE 中設定、連接並使用 Manus Agent",
        "url": "https://help.manus.im/zh-TW/articles/14432549-%E5%A6%82%E4%BD%95%E5%9C%A8-line-%E4%B8%AD%E8%A8%AD%E5%AE%9A-%E9%80%A3%E6%8E%A5%E4%B8%A6%E4%BD%BF%E7%94%A8-manus-agent"
      }
    ]
  },
  {
    "id": "tool-gemini-skills",
    "toolNumber": "21",
    "title": "Gemini 技能 (Skills) - 自訂重複性指令與斜線指令 (/node-red助教) 實務指南",
    "date": "2026-09-30",
    "category": "Gemini 智慧協作",
    "summary": "Google Gemini 全新推出的「技能 (Skills)」功能，允許使用者建立可重複調用的自訂專家指令集。Gemini 會在對話時自動判斷並運用相關技能，使用者亦可在對話框輸入「/」斜線符號手動精準套用。本教學示範如何手動建立「node-red助教」技能，設定 5W1H 教學原則與 Flow JSON 程式碼產出規範，並搭配多模態圖片上傳進行節點解析，實現極速、精準的 AI 專案輔助。",
    "webUrl": "https://gemini.google.com/u/1/skills",
    "flowImage": [
      "images_src/ok/20260930_gemini_skills_overview.png",
      "images_src/ok/20260930_gemini_skills_create_nodered_assistant.png",
      "images_src/ok/20260930_gemini_skills_list_active.png",
      "images_src/ok/20260930_gemini_skills_slash_command_usage.png"
    ],
    "objective": "1. 理解 Google Gemini「技能 (Skills)」功能的核心機制，掌握自動調用與手動斜線指令 (/) 的靈活應用。\n2. 學習「手動建立」技能流程，設定清楚的技能名稱、功能說明與高約束力系統使用說明 (System Instructions)。\n3. 實作建立「node-red助教」專屬技能，規範 AI 以 5W1H 框架說明、附帶生活實例並輸出可直接匯入 Node-RED 的 Flow JSON。\n4. 掌握多模態 (Multimodal) 圖片上傳結合斜線指令（如 /node-red助教 解釋圖片switch用法）之實戰技巧。",
    "tutorialSteps": [
      {
        "step": "1. 前往 Gemini 技能中心 (Skills)",
        "description": "登入 Google 帳戶並開啟 Gemini 技能頁面 (https://gemini.google.com/u/1/skills 或透過左側選單進入)。在此可檢視「使用中」技能清單與官方「建議」技能（如模仿寫作風格、集中精力、激發新靈感）。"
      },
      {
        "step": "2. 選擇「手動建立」自訂技能",
        "description": "點擊頂部的「手動建立」按鈕進入設定編輯頁面（亦可選擇「用 Gemini 建立」由 AI 智慧對話協助生成系統指令）。"
      },
      {
        "step": "3. 設定「node-red助教」名稱與使用說明",
        "description": "在欄位中填入對應資訊：\n• 名稱：node-red助教\n• 說明：node-red說明並產生程式碼\n• 使用說明：你是一個node-red的老師。我是一個新手。回答問題時，用5W1H方式回答我。並且簡單例子說明。還需要一個完整的程式，讓我可以直接匯入到node-red\n填寫完成後點擊右上角「建立」按鈕存檔。"
      },
      {
        "step": "4. 驗證「使用中」技能列表",
        "description": "返回技能管理主頁，確認「使用中」區塊已成功新增「node-red助教」技能卡片，隨時準備於對話中調用。"
      },
      {
        "step": "5. 在對話框透過斜線指令 (/) 呼叫技能並搭配圖片分析",
        "description": "進入 Gemini 對話頁面，上傳 Node-RED 節點截圖（例如 switch 節點設定圖），在輸入框輸入「/」選擇「/node-red助教」，輸入「/node-red助教 解釋圖片switch用法」。Gemini 即會嚴格依照 5W1H 架構詳細解說圖片中的屬性設定，並隨附輸出可直接匯入的 Flow JSON！"
      }
    ],
    "applications": [
      {
        "scenario": "機電整合丙級 / PLC 階梯圖與 Node-RED 雙向對照助教",
        "icon": "fa-solid fa-gears",
        "description": "建立「/node-red助教」或「/plc助教」技能，將丙級術科題目的氣壓缸時序圖或 PLC 階梯圖拍照上傳，AI 自動將階梯圖邏輯轉換為 Node-RED 的 switch/function 流程與 Flow JSON。"
      },
      {
        "scenario": "台積電工業務聯網 / 設備 SECS/GEM 協議與警報代碼即時翻譯員",
        "icon": "fa-solid fa-microchip",
        "description": "建立「/secs-gem專家」技能，工程師於現場截圖機台警報封包，輸入斜線指令快速解析 SxFy 訊息結構，並自動生成對應的 Node-RED 解析轉換流程。"
      },
      {
        "scenario": "智慧居家與工廠專案 / 快速代碼模板生成器",
        "icon": "fa-solid fa-wand-magic-sparkles",
        "description": "建立「/iot模板大師」技能，定義產出標準必須包含 MQTT 連線、Dashboard 2.0 介面與防呆機制，每次發問只需一行需求描述即可快速獲得企業級標準化 Flow。"
      }
    ],
    "aiPrompt": "# Gemini 技能 (Skills) 專用系統指令設定檔\n技能名稱：node-red助教\n說明：node-red說明並產生程式碼\n使用說明：\n你是一個node-red的老師。我是一個新手。回答問題時，用5W1H方式回答我。並且簡單例子說明。還需要一個完整的程式，讓我可以直接匯入到node-red\n\n---\n【對話框實機呼叫範例】\n（上傳 Node-RED switch 節點截圖）\n/node-red助教 解釋圖片switch用法",
    "references": [
      {
        "title": "Google Gemini 技能 (Skills) 管理中心",
        "url": "https://gemini.google.com/u/1/skills"
      },
      {
        "title": "Google Gemini 官方網站與功能介紹",
        "url": "https://gemini.google.com/"
      },
      {
        "title": "Google DeepMind - Gemini 提示詞工程與自訂指令設計指南",
        "url": "https://ai.google.dev/gemini-api/docs/prompting-strategies"
      }
    ]
  },
  {
    "id": "tool-google-antigravity-2",
    "toolNumber": "22",
    "title": "Google Antigravity 2.0 - 多 Agent 協同自主開發平台、Remote Control 跨裝置遙控、Turbo Mode 極速權限與智慧工控中樞",
    "date": "2026-10-06",
    "category": "Google Antigravity 自主代理",
    "summary": "Google Antigravity 2.0 是 Google DeepMind 專為工程師打造的次世代自主 Agent 開發平台。支援多 Agent 協同、背景任務、MCP 工具與「Remote Control (跨裝置遠端遙控)」，可透過行動裝置/平板掃描 QR Code 或專屬安全連結無縫接管與監控本地 Agent 運作；並內建完整的「Models & Usage (模型額度與用量監控)」面板與「Turbo Mode (渦輪極速模式)」，可即時追蹤 Gemini 及 Claude/GPT 的 5 小時滾動頻寬與每週配額，免除手動審核，實現全天候全自動高吞吐量開發。",
    "webUrl": "https://antigravity.google/product/antigravity-2",
    "flowImage": [
      "images_src/ok/20261006_antigravity_2_website.png",
      "images_src/ok/20261006_antigravity_2_desktop_app.png",
      "images_src/ok/20261006_antigravity_settings_turbo_mode.png",
      "images_src/ok/20261006_antigravity_settings_models_usage.png",
      "images_src/ok/20261023_antigravity_remote_control.png",
      "images_src/ok/20261006_antigravity_step1_create_project_hover.png",
      "images_src/ok/20261006_antigravity_step2_new_project_menu.png",
      "images_src/ok/20261006_antigravity_step3_open_workspace_folder.png",
      "images_src/ok/20261006_antigravity_step4_prompt_model_select.png",
      "images_src/ok/20261006_antigravity_step5_autonomous_notebook_generation.png"
    ],
    "objective": "1. 認識 Google Antigravity 2.0 核心架構，掌握多 Agent 並行編排 (Multi-Agent Orchestration) 與自主任務執行機制。\n2. 掌握 Antigravity 全域權限與行為設定：安全性預設 (Security Preset) 切換為「Turbo Mode」與審查政策設為「Always Proceed」。\n3. 掌握 Remote Control (跨裝置遠端遙控) 機制：啟用「Enable Remote Control」，利用專屬 QR Code 或安全連結透過行動裝置/外部設備即時監控並調度本地 Agent。\n4. 掌握 Models & Usage (模型額度與用量) 監控機制：了解 Google AI Pro 方案、點數超額自動扣抵 (Credit Overages)、Gemini 與第三方模型的 5 小時及每週滾動限額重置週期。\n5. 掌握專案工作區建立全流程：新建專案、選取本地工作區 (Open workspace)、切換 AI 模型 (Gemini 3.8/3.7) 與本機離線模式。\n6. 學習透過自然語言需求讓 Agent 自主拆解任務、分析截圖架構並自動生成具備 file:/// 離線相容之 Web 應用。",
    "tutorialSteps": [
      {
        "step": "1. 建立新專案 (Create New Project)",
        "description": "開啟 Antigravity 2.0 桌面端，在左側導覽列「Projects」旁懸停或點擊資料夾圖示「Create New Project」，並從展開的下拉選單中點選「New Project」，啟動專案工作區建立精靈。"
      },
      {
        "step": "2. 選取本地端工作區資料夾 (Open workspace)",
        "description": "在彈出的系統「Open workspace」檔案總管對話框中，瀏覽並選取您電腦上的專案目錄（例如「20261006_antigravity_test」，內部可預先建立 css、images_src、js 等子資料夾），點擊右下角「選擇資料夾」完成載入。"
      },
      {
        "step": "3. 配置全域權限 (Turbo Mode) 與 Agent 行為 (Always Proceed)",
        "description": "進入 Settings 設定面板：\n• Global Permissions ➔ Security Preset：設定為「Turbo Mode」（解鎖檔案讀寫、終端機命令與 MCP 工具之全自主執行權限，免除頻繁手動授權中斷）。\n• Tool Permissions：可點擊「Open」自訂 File、Terminal 與 MCP 工具細部存取權限。\n• Agent Behavior ➔ Plan Review Policy：設定為「Always Proceed」（產出實作計畫後一律自動繼續執行，無須使用者手動確認；若需生成計畫可隨時輸入 /plan 指令）。"
      },
      {
        "step": "4. 啟用 Remote Control 跨裝置遠端遙控 (Enable Remote Control)",
        "description": "進入 Settings ➔「Remote Control」面板進行外部跨裝置協同設定：\n• Enable Remote Control：開啟右側開關（顯示 Work with local agents from another device），啟動本地代理遠端連線服務。\n• Device Name：檢視系統自動綁定或配發的本機裝置識別名稱（例如「xxx-planet」）。\n• 跨裝置連線：使用手機、平板或遠端筆電直接掃描畫面右側的專屬「QR Code」，或點擊「copy link」取得安全加密連線網址，即可在行動裝置瀏覽器中隨時查看本地 Agent 執行進度、發送 Prompts 指令並接收任務完成通知。"
      },
      {
        "step": "5. 監控模型額度與用量 (Models & Usage)",
        "description": "進入 Settings ➔「Models & Usage」面板進行全方位用量控管：\n• Plan (方案等級)：檢視當前訂閱方案（如 Google AI Pro），可視需求升級至 Google AI Ultra 獲得更高請求速率 (Rate Limits)。\n• Model Credits (超額點數扣抵)：提供「Enable AI Credit Overages」開關，當標準配額耗盡時自動啟用點數接續請求，系統始終優先扣除免費/月租配額。\n• Gemini Models 用量監控：即時顯示「Weekly Limit Remaining (每週剩餘額度)」及「Five Hour Limit Remaining (5 小時頻率滾動額度)」，精確掌握冷卻重置倒數時間。\n• Claude and GPT models：整合第三方合作模型之每週與 5 小時額度儀表板，支援混合模型靈活調度。"
      },
      {
        "step": "6. 配置 AI 模型與工作模式 (Model & Workspace Mode)",
        "description": "進入專案工作區後，在底部的對話輸入框下方可自由切換模型（如選用最新「Gemini 3.8 Flash Medium」或「Gemini 3.7 Flash High」），確認環境模式為「Local」後，即可隨時調度 Agent 開始作業。"
      },
      {
        "step": "7. 輸入自然語言需求指令 (Prompt Engineering)",
        "description": "在輸入框中直接輸入您的開發需求，例如：「我想在這個專案建立 node-red 的筆記本。用網頁的形式。」，亦可直接上傳 Node-RED 流程截圖（如財報視覺化圖表）。"
      },
      {
        "step": "8. AI Agent 自主架構分析、生成網頁筆記與一鍵啟動腳本",
        "description": "Antigravity Agent 會全自動解析圖片中的節點拓撲（包含 Bar 柱狀圖、Pie 圓餅圖與 Doughnut 甜甜圈圖），自動建立具備本地 file:/// 離線相容之 index.html 網頁筆記本，並產生 open_notebook.bat 一鍵雙擊啟動腳本，大幅提高開發效率！"
      }
    ],
    "applications": [
      {
        "scenario": "無塵室與工廠產線巡檢 / 跨裝置行動端遠端調度 (Remote Control)",
        "icon": "fa-solid fa-mobile-screen-button",
        "description": "自動化與工控工程師在無塵室或機台現場巡檢時，無須搬動重裝開發主機，只需掏出手機或平板掃描 Antigravity Remote Control QR Code，即可在手持設備上遠端監控主機中 Agent 的編譯狀態、執行邊緣端除錯與下達新指令。"
      },
      {
        "scenario": "機電整合丙級 / PLC 與 Node-RED 題庫自動化解析與程式碼生成",
        "icon": "fa-solid fa-gears",
        "description": "在機電整合專案中，透過 Antigravity 2.0 開啟 Turbo Mode 同時調用視覺辨識與程式碼生成 Agent，自動解析 PLC 階梯圖與感測器時序表，秒級生成對應的 Node-RED Dashboard 2.0 儀表板與 Modbus 邏輯。"
      },
      {
        "scenario": "台積電工業務聯網 / 跨廠區 SCADA 數據清洗與大數據管線自動化",
        "icon": "fa-solid fa-microchip",
        "description": "工控工程師利用 Antigravity 的排程任務與背景 Agent，定時監控各機台 OPC-UA/MQTT 封包異常，自主撰寫資料庫清洗腳本並同步推播預警報表至主管中控台。"
      },
      {
        "scenario": "全端 Web 應用與智慧教材庫持續整合 (CI/CD)",
        "icon": "fa-solid fa-code-branch",
        "description": "在教學網站開發中，Antigravity 能在 Turbo Mode 下自主維護 JSON 結構、同步編譯前端 JavaScript 資料庫 (Data.js)、校驗 HTML 語法並一鍵推送至 GitHub Pages 發布最新版教材。"
      }
    ],
    "aiPrompt": "請扮演 Google Antigravity 2.0 系統架構師，幫我規劃一套在機電物聯網與 Node-RED 專案中導入 Antigravity 2.0 的最佳實踐方案：\n1. 請說明 Antigravity 2.0 全域設定中「Turbo Mode」與「Always Proceed」如何最大化提升 Agent 開發吞吐量與自主性。\n2. 說明如何配置「Remote Control」功能，實現工廠巡檢人員透過行動裝置/平板遠端監控本機 Agent 執行進度與接收警報。\n3. 介紹如何為 Antigravity 配置自訂技能 (Skills) 與 MCP 協議以讀寫本地 Node-RED 流程 JSON 與 SQLite 資料庫。\n4. 給出一組可在 Antigravity 中直接下達的高效 Prompt 範例，示範全自動修復 Dashboard 2.0 圖表並推送至 GitHub。",
    "references": [
      {
        "title": "Google Antigravity 2.0 官方產品網站",
        "url": "https://antigravity.google/product/antigravity-2"
      },
      {
        "title": "Google Antigravity 官方首頁",
        "url": "https://antigravity.google"
      },
      {
        "title": "Google DeepMind - 次世代自主 AI Agent 技術與架構解析",
        "url": "https://deepmind.google/technologies/gemini/"
      }
    ]
  },
  {
    "id": "tool-gemini-memory-service",
    "toolNumber": "23",
    "title": "Gemini - 記憶功能 (個人化智慧服務)、自訂指令與活動記錄管理",
    "date": "2026-10-15",
    "category": "Gemini 智慧協作",
    "summary": "Google Gemini「個人化智慧服務 (Personalized Smart Services)」是具備跨對話自主學習能力的智慧中樞。透過開啟「個人化記憶 (Personalized Memory)」，Gemini 能自動記住您的技術堆疊偏好、工控通訊規格與慣用代碼風格，無須在每次新會話中重複說明上下文。整合「給 Gemini 的自訂指令 (Custom Instructions)」、「連結的應用程式 (Extensions)」以及「活動記錄 (Activity History) 與自動刪除週期」，兼具深度個人化助理體驗與企業級隱私安全管理。",
    "webUrl": "https://gemini.google.com",
    "flowImage": [
      "images_src/ok/20261015_gemini_memory_settings_menu.png",
      "images_src/ok/20261015_gemini_personal_smart_service.png",
      "images_src/ok/20261015_gemini_activity_history_help.png",
      "images_src/ok/20261015_gemini_activity_retention_settings.png"
    ],
    "objective": "1. 認識 Google Gemini「個人化智慧服務」功能定位與「個人化記憶」跨對話持續學習機制。\n2. 掌握設定介面路徑：從左下角齒輪設定進入「偏好設定 ➔ 個人化智慧服務」並正確啟用「個人化記憶」。\n3. 學習配置「給 Gemini 的指令 (Custom Instructions)」，全域鎖定回應風格（如：強制繁體中文、架構圖優先、提供 Node-RED / C# 範例代碼）。\n4. 掌握「連結的應用程式 (Google Workspace / Drive)」授權方式，讓 Gemini 自動檢索雲端專案文件提供精準洞察。\n5. 熟悉「Gemini 活動記錄」的查看方式 (myactivity.google.com/product/gemini)、自動刪除週期設定 (如 18 個月) 與隱私保護政策。",
    "tutorialSteps": [
      {
        "step": "1. 開啟 Gemini 設定選單並進入「個人化智慧服務」",
        "description": "前往 Google Gemini 官方網站 (https://gemini.google.com)，點擊左下角的「設定與說明（齒輪圖示 ⚙）」，在展開的彈出選單中點選「偏好設定」底下的「個人化智慧服務（帶有星號的人像圖示 👤✨）」，即可進入個人化設定主控制台。"
      },
      {
        "step": "2. 啟用「個人化記憶 (Personalized Memory)」開關",
        "description": "在「個人化智慧服務」面板最上方，將「個人化記憶」右側的切換開關設定為啟用（藍色勾選狀態）。啟用後，Gemini 將自動從未來的提問與對話中累積關鍵上下文（例如您正在開發的工控機台型號、習慣使用的 Modbus RTU 封包格式），成為最懂您工作流的專屬夥伴。若需要查看或清除特定記憶，可點擊下方的「管理及刪除」對話記錄。"
      },
      {
        "step": "3. 設定「給 Gemini 的指令 (Custom Instructions)」",
        "description": "點擊進入「給 Gemini 的指令」區塊。在此自訂 Gemini 的全域回覆原則，例如設定：\n• 語言與語氣：『請一律使用台灣繁體中文，專業且嚴謹。』\n• 程式碼偏好：『回答工控題目時，優先給出完整可直接匯入的 Node-RED Flow JSON 或具備 try-catch 異常處理的 C# 代碼。』\n• 排版格式：『優先條列長篇文章重點，並以 Markdown 表格整理參數對照表。』"
      },
      {
        "step": "4. 授權與設定「連結的應用程式 (Extensions)」",
        "description": "點擊「連結的應用程式」，您可以授權 Gemini 連結 Google Workspace (雲端硬碟 Google Drive、Gmail、Google 文件) 或 YouTube 等服務。例如當您詢問機台規格時，Gemini 能直接檢索您雲端硬碟內的 PLC 暫存器配置試算表與專案驗收 PDF，實現無縫的個人化知識檢索。"
      },
      {
        "step": "5. 管理與設定「Gemini 系列應用程式活動記錄」",
        "description": "若需要控管個人或企業隱私數據：\n1. 點擊「活動記錄」或前往 (https://myactivity.google.com/product/gemini)。\n2. 檢視「保留活動記錄」狀態（可選擇開啟或關閉；若關閉，對話僅保留 72 小時供安全檢驗後自動移除）。\n3. 設定自動刪除期限：點選「刪除保存超過 18 個月的活動」（可切換為 3 個月、18 個月或 36 個月）。\n4. 隱私權選項：可依專案機密需求，自由取消勾選『使用您的音訊資料和 Gemini Live 影片及螢幕分享記錄改良 Google 服務』。"
      }
    ],
    "applications": [
      {
        "scenario": "跨專案工控參數記憶免重複說明",
        "icon": "fa-solid fa-memory",
        "description": "在日常工業機電開發中，工程師常需要反覆切換專案。啟用 Gemini 個人化記憶後，只要曾經提及『工廠目前使用三菱 FX5U，透過 Ethernet 連線，D0~D99 存放溫度感測值』，在後續開啟新會話時，直接詢問『寫一段 Node-RED 讀取主軸溫度的流程』，Gemini 即會自動帶入先前記住的 IP 與暫存器地址，省去重複貼上下文的時間。"
      },
      {
        "scenario": "全域統一專案程式碼架構與錯誤防呆規範",
        "icon": "fa-solid fa-sliders",
        "description": "透過「給 Gemini 的指令」，設定所有輸出的 C# 與 JavaScript 程式碼必須符合工業級安全標準（包含 Watchdog 逾時機制、Modbus 斷線自動重連邏輯與非同步 Task/Await）。不論提出何種代碼需求，Gemini 都會自動套用該規範產出穩健的工控代碼。"
      },
      {
        "scenario": "企業隱私與活動紀錄合規管理 (Data Governance)",
        "icon": "fa-solid fa-shield-halved",
        "description": "工控研發具備高度機密性。工程師可隨時在「Gemini 活動記錄」中刪除包含敏感產線配方或客戶 IP 的提示詞，或配置 3 個月自動抹除，並關閉人工訓練審查選項，確保在享受生成式 AI 輔助的同時完全符合資安稽核要求。"
      }
    ],
    "aiPrompt": "【給 Gemini 的指令 (Custom Instructions) 推薦範例】：\n你是一名資深機電自動化與工業物聯網 (IIoT) 架構師，請遵循以下規範與我協作：\n1. 語言規範：請一律使用繁體中文（台灣習慣用語）回答。\n2. 代碼規範：涉及 Node-RED 請一律輸出有效、結構完整的 JSON Flow，並包含註釋；涉及 C# 請採用 .NET 8+ 非同步語法 (async/await)，且必須具備 try-catch 異常處理與記錄日誌。\n3. 工控背景：本專案預設硬體為三菱 FX5U 系列 PLC（搭配 MC Protocol 乙太網通訊）及 Modbus TCP 感測模組。\n4. 回答風格：先以條列式說明架構核心，接著提供可直接執行的代碼或配置步驟，最後給出常見異常排除建議。",
    "references": [
      {
        "title": "Google Gemini 官方網站",
        "url": "https://gemini.google.com"
      },
      {
        "title": "Google 說明中心 - 管理及刪除 Gemini 系列應用程式活動記錄",
        "url": "https://support.google.com/gemini/answer/13278668"
      },
      {
        "title": "Google 帳戶「我的活動」Gemini 專區",
        "url": "https://myactivity.google.com/product/gemini"
      },
      {
        "title": "Google 隱私權中心 - Gemini 個人化智慧服務與資料保護聲明",
        "url": "https://policies.google.com/technologies/gemini-privacy"
      }
    ]
  },
  {
    "id": "tool-gemini-agent-task",
    "toolNumber": "24",
    "title": "Gemini - 任務 (Task) 模式與遠端瀏覽器自主網頁探勘、網站地圖與心智圖生成",
    "date": "2026-10-20",
    "category": "Gemini 智慧協作",
    "summary": "Google Gemini 全新推出的「任務 (Task)」模式（搭載 Argon / Gemini Spark 自主行動引擎），具備真正的 Agentic Workflow 自主執行能力。不同於傳統對話模式僅回傳靜態文字，「任務」模式可啟動「雲端遠端瀏覽器 (Remote Browser)」，替使用者自主巡訪目標網站、深度爬梳導覽列與樹狀階層結構、即時產出思考鏈推理 (Thought)，並自動整合生成出包含完整導航架構的「網站地圖 (Sitemap)」以及可視化「心智圖 (Mind Map)」專屬網頁。",
    "webUrl": "https://gemini.google.com",
    "flowImage": [
      "images_src/ok/20261020_gemini_task_prompt.png",
      "images_src/ok/20261020_gemini_task_remote_browser_consent.png",
      "images_src/ok/20261020_gemini_task_agent_thought_browsing.png"
    ],
    "objective": "1. 認識 Google Gemini 輸入框「對話 (Chat)」與「任務 (Task)」模式的本質差異與 Autonomous Agent 自主行動特性。\n2. 掌握「任務模式」結合「遠端瀏覽器 (Remote Browser)」的安全授權流程、計畫檢視與自動互動機制。\n3. 觀察並理解 Gemini Spark 在左側展示的「思考鏈 (Chain of Thought)」與右側「遠端瀏覽器」自主點擊導航流程。\n4. 學習如何撰寫結構化 Prompt，驅動 Gemini 自動爬取目標教學網站、萃取模組關聯，並產出包含 Mermaid 心智圖或互動視覺化的網站地圖網頁。\n5. 結合工控自動化與課程網站維護，掌握利用 AI Agent 快速自動化生成文檔與逆向工程網站架構的實戰心法。",
    "tutorialSteps": [
      {
        "step": "1. 切換至 Gemini「任務 (Task)」模式並選擇高階模型",
        "description": "前往 Google Gemini 官方網站 (https://gemini.google.com)，在輸入框下方點選模型選擇器（如 Argon / Gemini Spark 模型）。接著在輸入框底部的切換標籤中，將預設的「對話」切換為「任務 (Task)」模式，啟動具備自主工具調用與多步驟行動能力的 Agent 引擎。"
      },
      {
        "step": "2. 輸入自主探勘與架構心智圖提示詞 (Prompt)",
        "description": "在任務輸入框中輸入明確的目標指令。例如：『瀏覽網頁。生成一個網頁地圖。將網站架構與教學內容。整理一個網頁。而且需要包含一個心智圖。https://echomanrido.github.io/wugu_mechatronics_AI/index.html』。指定好目標網址與最終產出格式（包含網頁與心智圖）。"
      },
      {
        "step": "3. 檢視自主執行計畫並同意「遠端瀏覽器」授權",
        "description": "送出任務後，Gemini Spark 會在左側列出結構化檢視計畫（例如：前往指定 URL 瀏覽整個網站、完整提取架構與所有子頁面資訊），並觸發安全確認視窗：「同意讓 Gemini Spark 使用遠端瀏覽器替你與網站互動嗎？」。點擊「允許 (Consent)」以正式啟動雲端安全瀏覽器容器。"
      },
      {
        "step": "4. 觀測右側遠端瀏覽器自主導航與左側即時思考鏈 (Thought)",
        "description": "右側畫面將即時出現遠端瀏覽器（Remote Browser）畫面，Gemini 會自主捲動網頁、點擊頂部導覽列按鈕、切換至下拉選單中的各個實務專題（如 PC-Based 運動控制卡 project_motion_control.html）。左側同步輸出即時思考（Thought）過程：『我現在深入探究網站結構...拆解導覽列按鈕...將主頁卡片分組並理解與導覽欄的關係...整理各模組間邏輯結構』。"
      },
      {
        "step": "5. 驗收整合生成的網站地圖與可視化心智圖網頁",
        "description": "當遠端瀏覽器巡訪完整個網站後，Gemini 會將爬梳出的資訊彙編成一份結構化的專案網頁，內容包含全站層級架構、各課程模組綱要、對應超連結，以及以 Mermaid 或視覺化圖表呈現的「課程全景心智圖」，可直接下載 HTML 檔案或部署至專案網站中使用。"
      }
    ],
    "applications": [
      {
        "scenario": "巨型教學系統與多單元課程網站一鍵生成地圖與心智圖",
        "icon": "fa-solid fa-sitemap",
        "description": "面對包含 Node-RED、C#、Vibe Coding、AI 知識、IPAS 淨零證照與多項工業專題的龐大教學系統，手動整理文檔與繪製心智圖耗時費力。透過 Gemini 任務模式自動巡訪，數分鐘內即可產出結構完整的導覽心智圖與 Sitemap 網頁。"
      },
      {
        "scenario": "第三方工控設備線上手冊與 API 文檔自動逆向結構分析",
        "icon": "fa-solid fa-laptop-code",
        "description": "研發新型工控機台或研讀外國 PLC、感測器或 SCADA 系統複雜的線上文件庫時，命令 Gemini 遠端瀏覽器全面爬取該文檔網站，快速萃取所有暫存器對照表 (Register Map) 與通訊函式庫範例，建立高效率的離線技術清單。"
      },
      {
        "scenario": "全自動化巡檢與網站斷鏈、按鈕失效驗收排查",
        "icon": "fa-solid fa-bug",
        "description": "在教學網站或智慧工廠 Web SCADA 系統上線前，利用 Gemini 任務模式自主遍歷所有導覽連結與子頁面，自動檢查是否有 404 損壞連結、圖片失效或導覽邏輯異常，作為智慧型 QA 自動化驗收助手。"
      }
    ],
    "aiPrompt": "【Gemini 任務模式 - 網頁地圖與心智圖生成實戰 Prompt】：\n瀏覽網頁。生成一個網頁地圖。\n將網站架構與教學內容。整理一個網頁。而且需要包含一個心智圖。\nhttps://echomanrido.github.io/wugu_mechatronics_AI/index.html\n\n【進階擴充指示 (可搭配使用)】：\n1. 請啟動遠端瀏覽器，深入探訪首頁、C# 實戰課程、Node-RED 實驗、Vibe Coding 專區、AI 知識專題與各實務專題子頁面。\n2. 請以繁體中文整理，萃取各模組之學習核心目標與對應 URL。\n3. 心智圖部分請使用 Mermaid 語法 (mindmap 格式) 繪製完整階層圖，並將整體成果包裝成自包含的現代感 HTML 單頁網頁。",
    "references": [
      {
        "title": "Google Gemini 官方網站",
        "url": "https://gemini.google.com"
      },
      {
        "title": "Google Workspace - Gemini 任務與代理人自動化工作流程指南",
        "url": "https://workspace.google.com/solutions/ai/"
      },
      {
        "title": "五股職訓局 機電 AI 115-1期 課程成果首頁",
        "url": "https://echomanrido.github.io/wugu_mechatronics_AI/index.html"
      }
    ]
  },
  {
    "id": "tool-manus-voting-app",
    "toolNumber": "25",
    "title": "Manus 2.0 - 全自動即時投票系統網頁生成、QR Code 掃碼分享與雲端受管資料庫 (Database) 實務",
    "date": "2026-10-27",
    "category": "Manus AI Agent",
    "summary": "體驗 Manus 2.0 旗艦級多工具代理（Webdev MCP 與 Managed Full-Stack）實力！透過一句簡單的自然語言 Prompt，Manus 即可在數分鐘內自主初始化全端 Web 專案、建置「即時投票系統 (Real-time Voting App)」、生成手機端自適應介面、即時統計長條圖與專屬 QR Code 邀請掃碼入口。本教學特別詳解 Manus「雲端受管資料庫 (Database)」之存放位置與結構管理，並遵循資安與個資規範進行「姓名去識別化」安全防護，實現即時一致性資料同步。",
    "webUrl": "https://manus.im",
    "flowImage": [
      "images_src/ok/20261027_manus_realtime_voting_app.png",
      "images_src/ok/20261027_manus_voting_database_deidentified.png"
    ],
    "objective": "1. 掌握在 Manus 2.0 中透過精準自然語言 Prompt 下達全端即時互動 Web 應用的建構需求。\n2. 學習 Manus 如何透過 Webdev MCP 工具鏈自動完成專案初始化、前端動態長條圖、每 3 秒自動輪詢/即時資料同步與 QR Code 生成。\n3. 深入理解 Manus 雲端受管資料庫 (Managed Database) 的存放位置、管理面板進入路徑與 votes 資料表綱要 (Schema)。\n4. 掌握個人資料保護與隱私資安規範：在資料庫檢視與對外展示時，落實姓名去識別化 (De-identification) 遮蔽原則。\n5. 結合智慧機電整合、課堂意向調查或產線交接排程，快速打造免伺服器維護的即時行動問卷系統。",
    "tutorialSteps": [
      {
        "step": "1. 下達投票系統建置提示詞 (Prompt Input)",
        "description": "開啟 Manus 2.0 Lite 介面，在底部對話框直接輸入自然語言指令：\n「產生一個投票的網頁。填入名字，掃QR code。即時更新。有三個選項，1. 早上上課，下午練習。2. 整天練習。3.沒有意見。」"
      },
      {
        "step": "2. Manus 自主架構規劃與 Webdev MCP 工具調度",
        "description": "Manus 接收需求後展開自主工程編排：\n• 查詢並調用 webdev MCP 工具，初始化具備行動端相容的管理型網站專案架構。\n• 配置即時資料同步服務 (Real-time Data Sync)，設定前端每 3 秒自動向後端輪詢最新投票統計結果。\n• 規劃資料庫藍圖：自動建立「投票資料庫 (Database)」，記錄參與者姓名、選項索引與提交時間戳記。"
      },
      {
        "step": "3. 預覽投票前端介面、即時動態長條圖與 QR Code 入口",
        "description": "在右側「即時投票預覽」視窗中即可即時操作應用程式：\n• 01 投下你的一票：提供「你的名字」文字輸入欄與 3 個投票選項按鈕，支援相同姓名重新投票時自動更新選項。\n• 02 目前結果 (大家怎麼選？)：顯示總參與票數，並以色彩豐富的動態進度長條圖與百分比即時反饋各選項得票分佈（每 3 秒無感自動更新）。\n• 03 邀請大家加入：自動生成該投票網頁之專屬 QR Code 與「複製投票連結」按鈕，讓現場所有人透過手機直接掃碼秒投！"
      },
      {
        "step": "4. 關鍵亮點：Manus 雲端受管資料庫放在哪邊？(Database Access)",
        "description": "如何檢視後端儲存的真實投票數據？\n• 尋找資料庫入口：在 Manus 頂部工作區分頁列中（即「即時投票」與「Manus的電腦」旁），點擊「+」新增分頁 ➔ 選擇「資料庫 (Database)」分頁（或由左側對話區藍圖點選「Database 投票資料庫」），即可開啟雲端受管資料庫儀表板！\n• 檢視 votes 資料表：進入後可見「users」與「votes」表格，欄位包含 id、name、normalizedName、choice 與 submittedAt，直觀掌握全體投票紀錄與時間戳記。"
      },
      {
        "step": "5. 資安與隱私防護：資料庫個資去識別化 (De-identification)",
        "description": "實務教學與專題簡報資安規範：\n• 由於真實資料庫會記錄參與者的真實姓名（name / normalizedName），在對外展示、截圖分享或教學簡報中，必須落實個人資料保護規範。\n• 使用影像模糊 (Gaussian Blur) 或像素化馬賽克 (Pixelate) 將姓名欄位去識別化，確保系統架構展示與隱私法規兩不誤！"
      }
    ],
    "applications": [
      {
        "scenario": "職訓課程與機電實作教學意向調查 (即時共識凝聚)",
        "icon": "fa-solid fa-chalkboard-user",
        "description": "講師於課堂中透過 Manus 5 分鐘秒產投票網頁並投影 QR Code，全班學員手機掃碼即時決定課程進度配比（如「早上上課/下午練習」），大螢幕 3 秒動態刷新呈現透明公信力。"
      },
      {
        "scenario": "智慧工廠機台檢修排程與產線交接班意向投票",
        "icon": "fa-solid fa-industry",
        "description": "工控現場主管快速建立無伺服器投票 Web 應用，產線技術員以手持平板掃碼登記換班意願，數據自動寫入雲端資料庫並生成直觀統計條狀圖，免除繁瑣紙本作業。"
      },
      {
        "scenario": "企業內部快速問卷與匿名/實名意見收集 (免後端維護)",
        "icon": "fa-solid fa-square-poll-vertical",
        "description": "傳統全端問卷開發需架設 Node/Python 後端與 SQL 資料庫；利用 Manus 管理型網站環境，由 Agent 一條龍完成資料庫初始化、身分驗證與即時報表，開發維運成本近乎為零。"
      }
    ],
    "aiPrompt": "請扮演 Manus AI Agent 架構師，幫我評估並產出一套適用於即時現場活動與課堂教學的「即時投票系統 (Real-time Voting Web App)」提示詞與資料庫管理方案：\n1. 核心需求 Prompt：『產生一個投票的網頁。填入名字，掃QR code。即時更新。有三個選項，1. 早上上課，下午練習。2. 整天練習。3.沒有意見。』\n2. 請說明 Manus 如何調用 webdev MCP 工具鏈初始化前端互動介面與每 3 秒自動輪詢更新機制。\n3. 詳細指導新手使用者如何在 Manus 頂部分頁找到「資料庫 (Database)」面板以查看 votes 資料表結構。\n4. 提供資料庫展示時進行個資去識別化 (De-identification) 的資安最佳實踐建議。",
    "references": [
      {
        "title": "Manus 官方網站",
        "url": "https://manus.im"
      },
      {
        "title": "Manus - AI Agent 全自動專案建置與管理型網站環境介紹",
        "url": "https://manus.im"
      },
      {
        "title": "W3C Web 前端動態資料輪詢與即時通訊最佳實踐",
        "url": "https://developer.mozilla.org/en-US/docs/Web/API"
      }
    ]
  },
  {
    "id": "tool-antigravity-remote-control",
    "toolNumber": "26",
    "title": "Google Antigravity - 遠端控制 (Remote Control) 跨裝置行動端調度、CLI 守護行程與即時推播",
    "date": "2026-11-07",
    "category": "Google Antigravity 自主代理",
    "summary": "Google Antigravity Remote Control (遠端控制) 允許開發者在保持本機工作站環境完整的前提下，透過手機、平板或外部瀏覽器遠端監控、核准命令並接管進行中的 AI Coding 任務。本機檔案系統、本地 Terminal 編譯工具鏈與 Git 工作區依然留在本地端運行；搭配專屬 QR Code 掃碼直連、CLI 守護行程 (agy remote-control start) 與行動裝置主動推播通知 (Push Notifications)，讓您即使離開電腦桌，也能隨時掌握長程任務執行進度！",
    "webUrl": "https://antigravity.google/docs/remote-control/",
    "flowImage": [
      "images_src/ok/20261107_antigravity_remote_control_arch.png",
      "images_src/ok/20261023_antigravity_remote_control.png"
    ],
    "objective": "1. 深入理解 Antigravity Remote Control 與 Remote Agents 的核心架構差異（本機端常駐鏡像 vs 雲端隔離沙箱）。\n2. 掌握桌面端 (GUI) 開啟 Remote Control 流程：進入 Settings ➔ Application 啟用開關並讀取專屬裝置名稱。\n3. 掌握終端機 (CLI) 遠端控制指令：於當前工作階段輸入 /remote-control 或透過 --remote-control 啟動，並學會以 agy remote-control start 啟動無頭守護進程 (Headless Daemon)。\n4. 學習使用行動裝置相機掃描 QR Code 或複製安全加密連結，在手持裝置上即時審查代碼變更 (Diff Review)、核准指令與輸入提示詞。\n5. 啟用行動端主動推播通知 (Push Notifications)，在 Agent 完成任務或需要手動授權時第一時間接收警報。",
    "tutorialSteps": [
      {
        "step": "1. 了解 Remote Control 運作核心與前置條件",
        "description": "Remote Control 設計原則為「本機常駐、行動遙控」：\n• 本機主機需求：本機電腦 (Windows/macOS/Linux) 需保持開機與網際網路連線。\n• 本機環境保全：您的專案代碼、本地編譯環境 (如 Node.js、Python、PLC 驅動)、Docker 與本機 Git 工作目錄皆維持在本地，完全無須上傳外部第三方伺服器，兼顧最高效能與資安機密性。"
      },
      {
        "step": "2. 桌面端 GUI 啟用 Remote Control",
        "description": "開啟 Antigravity 桌面端應用程式：\n• 進入設定面板：按快捷鍵 Ctrl + , (Windows/Linux) 或 Cmd + , (macOS)，亦可點擊左側導覽列底部的「Settings (齒輪圖示)」。\n• 啟用開關：切換至「Application」或「Remote Control」面板，將「Enable Remote Control」開關切換為開啟 (ON)，畫面即會顯示 Work with local agents from another device。\n• 檢視裝置名稱 (Device Name)：系統會顯示本機唯一識別名稱（如 [name]-planet），防範多設備連線混淆。"
      },
      {
        "step": "3. 終端機 CLI 遠端控制與守護行程長駐 (Headless Daemon)",
        "description": "對於習慣終端機開發或運行於無螢幕伺服器 (Headless Server) 的工程師，Antigravity CLI 提供完整支援：\n• 當前會話啟用：在互動終端中直接輸入 /remote-control 開啟（或 /remote-control off 關閉）。\n• 啟動參數直接啟用：啟動終端會話時附加參數，例如 agy --remote-control。\n• 常駐守護行程：在遠端伺服器或辦公室主機中執行 agy remote-control start，即可在後台持續維持遠端代理連線服務，終端關閉依然在背景等待遠端召喚！"
      },
      {
        "step": "4. 行動端掃碼連線 (QR Code / Secure Link) 與遠端審查控制",
        "description": "跨裝置實體連線與操作：\n• 一鍵掃碼：掏出手機或平板相機，直接對準螢幕上的 QR Code 掃描，或點擊「copy link」取得加密連線網址於行動瀏覽器開啟。\n• 遠端檢視即時串流：即時查看 Agent 規劃想法、檔案讀寫步驟與終端機命令執行輸出。\n• 審查代碼變更 (Diff Review)：直觀對比修改前後之 Git Diff，並在手機上一鍵批准 (Approve) 危險指令或修正提示詞。"
      },
      {
        "step": "5. 啟用主動推播通知 (Push Notifications) 與中斷接續",
        "description": "在行動裝置瀏覽器初次載入時，允許瀏覽器「通知 (Notifications)」權限：\n• 主動推播：當長程任務執行完畢、遇到執行錯誤、或需要使用者介入決策時，手機將立即收到震動推播提醒。\n• 隨時接續：回到電腦桌前時，桌面端會話即時同步，完全無縫接軌！"
      }
    ],
    "applications": [
      {
        "scenario": "無塵室與工廠產線巡檢 / 手機端遠端調度本機工控 Agent",
        "icon": "fa-solid fa-mobile-screen-button",
        "description": "自動化與工控工程師在產線現場巡視時，無須攜帶厚重筆電，只需掏出手機掃描 Remote Control QR Code，即可在手機上指揮辦公室主機中的 Agent 進行邊緣端除錯與邏輯編譯。"
      },
      {
        "scenario": "通勤與離席期間 / 長程建置與全套回歸測試即時監控",
        "icon": "fa-solid fa-bell",
        "description": "下班前在公司工作站下達數小時的專案編譯與跨模組測試任務，通勤途中透過手機推播即時掌握測試結果，若遇報錯可遠端下達修復 Prompt 繼續推進。"
      },
      {
        "scenario": "多螢幕協同工作 / 平板充當專屬 Agent 互動監視副螢幕",
        "icon": "fa-solid fa-tablet-screen-button",
        "description": "在主螢幕全螢幕專注進行 CAD/PLC 繪圖，一旁的 iPad 或平板開啟 Remote Control 介面專門檢視 Agent 程式碼生成進度與即時日誌，打造極致雙軌開發體驗。"
      }
    ],
    "aiPrompt": "請扮演 Google Antigravity 2.0 系統架構師，幫我規劃一套在企業工控物聯網專案中導入「Remote Control (遠端控制)」的最佳實踐方案：\n1. 比較 Remote Control (本機常駐) 與 Remote Agents (雲端沙箱) 在網路架構、本機資安機密性與運算資源消耗的差異。\n2. 詳細說明如何利用 agy remote-control start 在 Linux 伺服器配置常駐守護行程，並整合 systemd 確保開機自啟動。\n3. 指導現場工程師如何透過手機端 QR Code 安全存取遠端會話，並設定行動推播通知以在任務報錯時即時告警。\n4. 提供一套標準的安全防護守則（如 Token 權限管控與 IP 存取限制）。",
    "references": [
      {
        "title": "Google Antigravity - Remote Control 官方技術文件",
        "url": "https://antigravity.google/docs/remote-control/"
      },
      {
        "title": "Google Antigravity - CLI 命令行工具指南",
        "url": "https://antigravity.google/docs/cli/"
      },
      {
        "title": "Google Antigravity 官方首頁",
        "url": "https://antigravity.google"
      }
    ]
  },
  {
    "id": "tool-antigravity-remote-agents",
    "toolNumber": "27",
    "title": "Google Antigravity - 遠端代理程式 (Remote Agents) 雲端受管沙箱、離線非同步執行與 GitHub/Drive 深度整合",
    "date": "2026-11-07",
    "category": "Google Antigravity 自主代理",
    "summary": "Google Antigravity Remote Agents (遠端代理程式) 將自主開發提升至真正的雲端運算境界！不同於 Remote Control 依賴本機開機，Remote Agents 運行於 Google 全受管的雲端隔離沙箱 (Google-managed Cloud Workspace) 中，具備獨立虛擬環境與強大運算資源。支援自動掛載 GitHub 倉庫 (OAuth 授權)、隨需讀取 Google Drive 文件規範，並支援直接檔案上傳。即便筆電休眠、關閉瀏覽器或完全離線，雲端 Agent 依然能自主執行耗時的大規模專案重構、跨模組依賴升級與整套端到端 (E2E) 測試套件，並自動發起 GitHub Pull Request (PR) 完成成果交付！",
    "webUrl": "https://antigravity.google/docs/remote-agents/",
    "flowImage": [
      "images_src/ok/20261107_antigravity_remote_agents_arch.png"
    ],
    "objective": "1. 掌握 Remote Agents 的運作本質：雲端隔離虛擬環境 (Cloud Sandbox) 與完全脫機非同步 (Headless Execution) 運作原理。\n2. 學習透過 Antigravity 桌面端、Web 控制台或 CLI (v1.4.12+) 發起遠端代理任務。\n3. 掌握專案雲端資源 (Project Resources) 的配置方式：綁定 GitHub 倉庫 (OAuth 自動 Clone)、掛載 Google Drive 文件與透過 /home/antigravity/upload 上傳本機檔案。\n4. 掌握跨設備會話無縫切換機制：在筆電發起任務 ➔ 關機休息 ➔ 手機或另一台電腦恢復連線接續同一個雲端工作階段。\n5. 結合 CI/CD 自動化流程：讓 Remote Agents 自主完成大型依賴升級、回歸測試並自動開啟 GitHub Pull Request (PR)。",
    "tutorialSteps": [
      {
        "step": "1. 認識 Remote Agents 雲端隔離沙箱核心優勢",
        "description": "Remote Agents 與本機執行截然不同：\n• 雲端受管環境 (Google-managed Sandbox)：由 Google 雲端基礎架構按需動態配發乾淨的隔離虛擬機 (VM)，完全不佔用本地電腦 CPU/記憶體與磁碟空間。\n• 完全脫機運行 (Headless Execution)：在筆電發出指令後，您可以立即蓋上螢幕、關機睡覺或搭機斷網，雲端 Agent 將全自主且不中斷地推進龐大工作流程。"
      },
      {
        "step": "2. 啟動遠端代理任務 (App / Web / CLI)",
        "description": "多種靈活的啟動途徑：\n• Antigravity App 桌面端：在對話框上方工作區模式中，將模式切換為「Remote (雲端模式)」。\n• Web 控制台 (Web Dashboard)：直接登入 antigravity.google 雲端控制台開啟專案。\n• 終端機 CLI：確認 agy CLI 版本為 1.4.12 以上，輸入指令直接指定雲端執行目標。"
      },
      {
        "step": "3. 配置專案雲端資源 (Project Resources: GitHub / Drive / Upload)",
        "description": "雲端沙箱具備完備的外部資料注入途徑：\n• GitHub 儲存庫掛載：透過 GitHub OAuth 授權，Agent 自動 Clone 遠端代碼庫並建立專用工作分支 (Working Branch)。\n• Google Drive 知識文件整合：隨需即時檢索關聯的 Google Docs 規格書、Google Sheets 數據表與 PDF 設計藍圖。\n• 直接檔案上傳：可將本機配置檔、私有憑證或數據集直接上傳暫存至沙箱路徑 /home/antigravity/upload。"
      },
      {
        "step": "4. 雲端非同步自主執行、跨模組重構與測試套件回歸",
        "description": "Agent 在雲端環境中全自主運作：\n• 依序執行相依套件安裝 (npm/pip/cargo)、全系統靜態分析與跨檔案代碼重構。\n• 自動執行完整自動化測試（單元測試、整合測試與端到端 E2E 測試），若測試未通過則自主反思、修正源碼並重新測試，直至全數通過。"
      },
      {
        "step": "5. 自動化成果交付：提交分支並開啟 GitHub Pull Request (PR)",
        "description": "完成雲端交付閉環：\n• 當所有任務與測試通過後，Remote Agent 會自動整理清晰的 Commit 訊息，推送到遠端 GitHub 分支。\n• 自動建立規格完備的 Pull Request (PR)，包含架構變更摘要、測試涵蓋率報告與待檢閱文件，開發團隊只需在 GitHub 上點擊 Merge 即可完成上線！"
      }
    ],
    "applications": [
      {
        "scenario": "超大規模跨系統架構重構與技術債自動化清理",
        "icon": "fa-solid fa-code-fork",
        "description": "面對歷史悠久的百萬行代碼庫，調度 Remote Agents 在 Google 雲端沙箱連續運算 8 小時，全自動完成框架跨主版本遷移與代碼風格重構，完全不干擾本機日常開發。"
      },
      {
        "scenario": "持續整合 CI/CD 級別 / 跨平台測試套件深度回歸驗證",
        "icon": "fa-solid fa-vial-circle-check",
        "description": "在專案發布重大版本前，由雲端 Agent 執行耗時的多瀏覽器相容性測試與長時間壓力測試，夜間自主完成驗證並在清晨送出無瑕疵的 Pull Request。"
      },
      {
        "scenario": "智慧工控與物聯網套件版本定期自動升級守護者",
        "icon": "fa-solid fa-shield-virus",
        "description": "配置週排程或月排程，由 Remote Agents 定期檢測專案中所有開源依賴項之 CVE 安全漏洞，自動於雲端沙箱升級套件、執行修復與回歸測試並發起安全 PR。"
      }
    ],
    "aiPrompt": "請扮演 Google Antigravity 雲端架構師，幫我設計一套在大型軟體專案中導入「Remote Agents (遠端代理程式)」的企業級落地架構：\n1. 說明 Remote Agents 雲端隔離沙箱的安全性邊界、運算資源配額與生命週期管理。\n2. 詳細說明如何配置 GitHub 倉庫 OAuth 授權與 Google Drive 專案資源掛載，使雲端 Agent 能安全讀取業務規格書與私有儲存庫。\n3. 給出在 Antigravity 中調度 Remote Agent 執行「從 Vue 2 / Python 3.8 升級至 Vue 3 / Python 3.12」跨版本自動遷移與測試回歸的 Prompt 最佳範例。\n4. 示範 Agent 完成工作後自動發起標準 GitHub PR 的標準流程與審核規範。",
    "references": [
      {
        "title": "Google Antigravity - Remote Agents 官方技術文件",
        "url": "https://antigravity.google/docs/remote-agents/"
      },
      {
        "title": "Google Antigravity - 專案資源 (Project Resources) 配置指南",
        "url": "https://antigravity.google/docs/project-resources/"
      },
      {
        "title": "Google Antigravity 官方首頁",
        "url": "https://antigravity.google"
      }
    ]
  },
  {
    "id": "tool-antigravity-10-slash-commands",
    "toolNumber": "28",
    "title": "Google Antigravity - 10 大神級斜線指令 (Slash Commands) 與全流程工作流黃金組合技",
    "date": "2026-12-01",
    "category": "Google Antigravity 自主代理",
    "summary": "別再手動寫落落長的 Prompt！深度解析 Google Antigravity 內建的 10 大神級斜線指令（Slash Commands），橫跨四大工作階段：從「啟動規劃」的 /plan 與 /grill-me（透過結構化計畫與嚴苛面試官鎖死需求規格），到「深度除錯」的 /boost 與 /teamwork（多角度深度推演與多 Agent 團隊協同自主開發），再到「對話保養」的 /compact 與 /learn（清理長對話 Token 與沉澱自訂規則），最後搭配 /schedule、/browser、/goal 與 /automation 實現跨端網頁探勘與通宵自主馬拉松衝刺！附有專屬互動講義、SVG 流程架構圖與時間軸逐字稿。",
    "webUrl": "AI工具/Google Antigravity 10 大指令 Shorts.html",
    "flowImage": [
      "images_src/ok/20261201_antigravity_10_slash_commands_arch.png"
    ],
    "objective": "1. 掌握 Google Antigravity 內建斜線指令（Slash Commands）運作原理，免除手動撰寫冗長 System Prompt 的低效操作。\n2. 熟練掌握「階段一：啟動規劃」—— 運用 /plan 生成結構化實作清單，搭配 /grill-me 進行嚴苛架構反問，徹底消滅模糊需求。\n3. 熟練掌握「階段二：執行推理」—— 遇到棘手 Bug 或邊界條件時調用 /boost 啟動多維度推演，複雜專案調用 /teamwork 啟動多 Agent 角色分工協作。\n4. 熟練掌握「階段三：對話保養」—— 解決對話變慢與 Token 超額痛點，使用 /compact 濃縮核心上下文，用 /learn 沉澱錯誤經驗與個人開發習慣。\n5. 熟練掌握「階段四：自動排程與跨端」—— 使用 /schedule 建立定時背景任務、/browser 進行無人值守網頁探勘、/goal 設定通宵直到達成不中斷之自主衝刺。\n6. 靈活運用工程師必備兩大黃金組合技：【先鎖死需求，再放手自動衝刺】與【深度除錯不打斷，收尾沉澱規則】。",
    "tutorialSteps": [
      {
        "step": "1. 階段一：規劃釐清 (Planning & Requirements) —— /plan 與 /grill-me",
        "description": "• /plan：建立結構化實作藍圖（Spec & Roadmap），明確切分里程碑與任務，避免 Agent 盲目下筆。\n• /grill-me：化身嚴苛架構面試官，主動向工程師拋出 3~5 個邊界問題（技術選型、異常回退、效能限制），逼出潛在盲點，鎖死需求規格。"
      },
      {
        "step": "2. 階段二：執行推理 (Execution & Deep Thinking) —— /boost 與 /teamwork",
        "description": "• /boost：針對卡關難題開啟高階思考（Deep Thinking），從邊界條件、記憶體洩漏到架構盲區進行多角度論證，突破思維死角。\n• /teamwork：將龐大專案自動指派給多個虛擬 Agent（如架構師、前端工程師、測試工程師、資安審計員），平行協同開發並彙整成果。"
      },
      {
        "step": "3. 階段三：對話保養 (Maintenance & Context) —— /compact 與 /learn",
        "description": "• /compact：當對話歷史過長導致反應遲鈍或消耗大量 Token 時，自動濃縮歷史對話，保留關鍵結論、檔案變更與最新進度。\n• /learn：從當前修正或除錯經驗中提純專屬偏好規則（如代碼風格、命名原則、踩坑記錄），持久化存入 Agent 記憶中，避免重蹈覆轍。"
      },
      {
        "step": "4. 階段四：自動排程與跨端任務 (Automation & Execution) —— /schedule、/browser、/goal、/automation",
        "description": "• /schedule：設定背景定時巡檢或定時提醒（如每隔 30 分鐘自動執行測試套件），不干擾當前工作。\n• /browser：喚醒自主瀏覽器沙箱，自動導航外部網站、登入填表、擷取動態資料或驗證 Web UI 排版。\n• /goal：設定通宵馬拉松目標（如夜間重構 50 個模組），Agent 將全自動自我驗證、除錯修復直到目標 100% 達成。\n• /automation：引導使用者將重複性指令封裝為定期背景自動化工作流程。"
      },
      {
        "step": "5. 工程師實戰黃金組合技 (Power Combos)",
        "description": "• 組合技 A【先鎖死需求，再放手衝刺】：輸入 /grill-me ➔ 回答關鍵決策 ➔ 輸入 /plan 確定藍圖 ➔ 輸入 /goal 放手讓 Agent 通宵執行完畢。\n• 組合技 B【深度除錯不打斷，收尾沉澱規則】：遇到詭異 Bug 輸入 /boost 深入排查 ➔ 修復後輸入 /compact 釋放記憶體 ➔ 輸入 /learn 將防禦心法寫入 Agent 記憶。"
      }
    ],
    "applications": [
      {
        "scenario": "複雜工控物聯網專案敏捷開發與架構鎖死",
        "icon": "fa-solid fa-list-check",
        "description": "在串接 Modbus、PLC 與雲端資料庫前，利用 /grill-me 與 /plan 梳理通訊協定超時重試與錯誤代碼定義，徹底杜絕產線停工風險。"
      },
      {
        "scenario": "夜間無人值守全自動代碼重構與測試回歸",
        "icon": "fa-solid fa-moon",
        "description": "下班前下達 /goal 指令，調度 Antigravity 連續執行 50+ 支模組重構與自動化測試，隔天上班即可直接驗收完整的 GitHub PR。"
      },
      {
        "scenario": "超長篇大型對話 Token 成本控制與工程知識庫沈澱",
        "icon": "fa-solid fa-brain",
        "description": "開發經過數十輪對話後，定期使用 /compact 釋放上下文頻寬，並使用 /learn 把專案特有的防禦編程原則固化為 Agent 的長期記憶。"
      }
    ],
    "aiPrompt": "你是一位專精於 Google Antigravity 2.0 的資深 AI 架構指導教練。\n請依據 Antigravity 官方 10 大神級斜線指令（/plan, /grill-me, /boost, /teamwork, /compact, /learn, /schedule, /browser, /goal, /automation）：\n\n【開發任務】：\n- 目標：在 Node-RED 與 C# 工控系統中新增 MQTT 異常即時警報與 Line Notify 推播功能\n- 痛點：需求邊界模糊、擔心長對話讓 Agent 忘記規範，且需在夜間自動完成 E2E 測試\n\n【請依步驟規劃執行指令組合】：\n1. 示範如何使用 /grill-me 向我提問三個關鍵工控通訊決策。\n2. 示範鎖死決策後如何用 /plan 拆解為具體工作任務清單。\n3. 說明在遇到通訊掉封包除錯時如何結合 /boost 與 /learn 沉澱重試機制規則。",
    "references": [
      {
        "title": "Google Antigravity 10 大神級指令（互動教學工作台與時間軸逐字稿）",
        "url": "AI工具/Google Antigravity 10 大指令 Shorts.html"
      },
      {
        "title": "YouTube 官方 Shorts 原片：Google Antigravity 10 大指令讓你提早 2 小時下班",
        "url": "https://www.youtube.com/watch?v=Yy8zxlKudow"
      },
      {
        "title": "Google Antigravity 官方文件與指令指南 (antigravity.google)",
        "url": "https://antigravity.google/docs"
      }
    ]
  },
  {
    "id": "tool-antigravity-orchestrator",
    "toolNumber": "29",
    "title": "Google Antigravity - Orchestrator 模式：強大腦規劃 (Carbon/Neon) ＋ 快雙手執行 (Hydrogen) 雙向閉環協作",
    "date": "2026-12-02",
    "category": "Google Antigravity 自主代理",
    "summary": "免手動切換模型、省下高達 80% 高階額度！深入解析 Google Antigravity 的 Orchestrator 模式：它不是單純的單向難度路由（Router），而是「雙向閉環協作（Bidirectional Closed-Loop）」。由強推理模型（Carbon／Neon）擔任 Planner 在唯讀階段盤點架構並定案藍圖，退出 Plan Mode 後自動交棒給快速模型（Hydrogen）擔任 Executor 改檔與跑測試；一旦驗證連續失敗或遇到設計決策，控制權會自動回報給大腦重算修正，徹底將「思考」與「體力活」拆開！附有互動式雙向閉環架構圖、3 種開發情境模擬器與完整時間軸逐字稿。",
    "webUrl": "AI工具/Google_Antigravity_Orchestrator.html",
    "flowImage": [],
    "objective": "1. 理解 Google Antigravity Orchestrator 模式的「雙向閉環協作」原理，區分與傳統單向難度路由（Router）的本質差異。\n2. 掌握 Planner（Carbon／Neon，唯讀規劃架構）與 Executor（Hydrogen，高速改檔與跑測試）的分工與交棒機制。\n3. 學會評估使用時機：單純問答或小幅修改直接使用單模型最快；跨檔案開發、架構重構或修復複雜測試時開啟 Orchestrator 效益最高。\n4. 實戰操作 Plan Mode 流程：下達需求後先確認藍圖再交棒自動執行，並了解「出錯回報重算」的自動容錯閉環。\n5. 透過互動網頁中的 3 種情境模擬器與時間軸逐字稿，掌握節省 80% 高階模型額度的實務策略。",
    "tutorialSteps": [
      {
        "step": "1. 核心定位：免手動切模型，自動接力協作",
        "description": "告別在強模型與快模型之間人工來回切換的煩躁，也不必擔心全程使用高階推理模型導致配額快速耗盡。開啟 Orchestrator 模式後，系統會依據任務階段自動調度最適合的模型接力完成。"
      },
      {
        "step": "2. 雙向閉環機制：思考與體力活徹底拆開",
        "description": "• Planner（強大腦 Carbon／Neon）：以唯讀方式盤點專案結構、釐清依賴並撰寫實作藍圖（Plan Mode）。\n• Executor（快雙手 Hydrogen）：接手定案後的計畫，高速進行多檔案修改與執行測試指令。\n• 雙向回報重算：若驗證連續失敗、介面行為異常或遇未定設計決策，控制權自動回報給 Planner 修正計畫，而非小模型原地打轉。"
      },
      {
        "step": "3. 場景分流決策：何時該開 Orchestrator？",
        "description": "• 單純問答、小幅修改（單檔微調）：直接用單一模型反應最快、開銷最低。\n• 跨檔案開發、大型重構、多步驟除錯與測試修復：開啟 Orchestrator，讓高階模型把關架構，低成本快模型執行大量程式碼修改，可大幅節省高階額度。"
      },
      {
        "step": "4. 實戰工作流：Plan Mode 定案後自動交棒執行",
        "description": "下達開發需求後，先於 Plan Mode 審閱強模型產出的步驟藍圖；確認定案並退出 Plan Mode 後，執行權立即交棒給 Hydrogen 寫完程式碼並自動跑完測試驗證。"
      }
    ],
    "applications": [
      {
        "icon": "fa-solid fa-diagram-project",
        "scenario": "跨檔案重構與功能開發",
        "description": "由 Carbon/Neon 全面盤點專案相依性與型別定義後，交由 Hydrogen 批次更新多個元件、服務層與設定檔，兼顧架構正確性與修改速度。"
      },
      {
        "icon": "fa-solid fa-vial-circle-check",
        "scenario": "自動化除錯與測試修復閉環",
        "description": "Executor 執行測試失敗時自動擷取錯誤堆疊並持續修復；若連續卡關則回報 Planner 重新診斷根因，避免盲目試錯浪費額度。"
      },
      {
        "icon": "fa-solid fa-coins",
        "scenario": "高階模型額度最佳化（節省約 80% 配額）",
        "description": "將昂貴的高階推理 Token 集中用於系統設計與關鍵決策，把大量重複編輯與指令執行交給快速模型處理。"
      }
    ],
    "aiPrompt": "【Google Antigravity Orchestrator 實戰指令範本】：\n請先進入 Plan Mode（唯讀規劃階段）盤點目前專案的架構與相關檔案，提出包含檔案清單、實作步驟與驗證測試計畫的完整藍圖。\n待我確認計畫定案後，再交由快速執行模型依序完成程式碼修改並執行對應測試；若連續測試失敗或發現未預期的架構衝突，請暫停修改並回報規劃階段重新評估方案。",
    "references": [
      {
        "title": "EP06｜Google Antigravity Orchestrator 互動教學與時間軸逐字稿（專屬互動網頁）",
        "url": "AI工具/Google_Antigravity_Orchestrator.html"
      },
      {
        "title": "YouTube 原片：免手動切模型！開 Orchestrator 強大腦規劃＋快雙手執行，省 80% 額度！（Elvis Chen）",
        "url": "https://www.youtube.com/watch?v=TBS9PuFP9aI"
      },
      {
        "title": "Google Antigravity Orchestrator 機制解析（i10X）",
        "url": "https://i10x.ai/news/google-antigravity-orchestrator-settings-planner-executor-what-to-check"
      }
    ]
  },
  {
    "id": "tool-antigravity-7-skills",
    "toolNumber": "30",
    "title": "Google Antigravity - 7 大必裝開源 Skill 與插件神裝（UI/UX · 省 Token · 工作流 · 速率 · 監控 · 掛機 · 中文化）",
    "date": "2026-12-02",
    "category": "Google Antigravity 自主代理",
    "summary": "別讓 Google Antigravity（反重力）繼續裸奔！深度嚴選實測必裝的 7 大開源 Skill 與插件神裝：從解決前端美感災難的「UI/UX Pro Max Skill」、對抗對話膨脹省 Token 的「Tokless」、把規格驅動開發流程化為超級能力的「Superpowers」、提升模型路由與生成速率的「agy-fast」、精準掌控 5 小時/每週配額的「Usage Monitor / Cockpit」、全自動掛機確認但嚴守三大高危紅線的「Auto Accept」，到一站式繁簡介面漢化的「Chinese Localization」。內含痛點選配器（建議嚴選 3～4 套切勿貪多全裝）、SVG 速查表與完整時間軸逐字稿。",
    "webUrl": "AI工具/Google_Antigravity_7_skill.html",
    "flowImage": [
      "images_src/ok/20261202_antigravity_7_skills_arch.png"
    ],
    "objective": "1. 掌握「Google Antigravity 生態系統擴充觀念」：了解 Skill（提示詞與能力包）與 IDE 插件（功能與介面增強）的分工差異。\n2. 學會解決四大開發痛點之開源神裝：\n   • 視覺美感痛點：ui-ux-pro-max-skill\n   • Token 爆表痛點：Tokless\n   • 複雜架構與需求發散痛點：Superpowers\n   • 回應速率與額度未知痛點：agy-fast 與 Usage Monitor / Cockpit\n3. 嚴格遵守「Auto-Accept 自動掛機」的三大不可碰高危紅線（生產環境資料庫、不可逆刪除指令、敏感憑證/金鑰寫入）。\n4. 建立「精準選配 3～4 套神裝」的避坑原則：避免同時掛載過多重複 Skill 造成系統提示詞（System Prompt）衝突、記憶混淆與上下文空間浪費。",
    "tutorialSteps": [
      {
        "step": "1. 裝備一 & 二：介面美感與 Token 瘦身 —— ui-ux-pro-max-skill & Tokless",
        "description": "• ui-ux-pro-max-skill：內建數十套專業 Design System（Tailwind 調色盤、排版字體、間距與動效規範），告別傳統 AI 寫出的千篇一律藍紫漸層風格。\n• Tokless：透過聰明過濾與上下文壓縮機制，清除冗餘工具日誌與無效對話雜訊，大幅延長單次 Session 的有效記憶體並節省 API 額度。"
      },
      {
        "step": "2. 裝備三 & 四：工程架構紀律與極速調度 —— Superpowers & agy-fast",
        "description": "• Superpowers：為 Agent 注入「頭腦風暴 ➔ Spec 鎖死 ➔ TDD 測試驅動 ➔ 子代理檢驗」的完整軟體工程紀律，徹底根治 AI 隨意亂改代碼的通病。\n• agy-fast：針對模型連線路由與上下文檢索進行加速優化，顯著降低首字延遲與工具調用開銷。"
      },
      {
        "step": "3. 裝備五 & 六：額度儀表板與自動掛機 —— Usage Monitor (Cockpit) & Auto Accept",
        "description": "• Usage Monitor / Cockpit：在編輯器狀態列即時顯示 Gemini / Claude / GPT 的 5 小時滾動限額與每週配額重置倒數，防範關鍵時刻突然撞牆斷線。\n• Auto Accept：實現長時間無人值守連續開發；務必搭配安全白名單，嚴禁在未隔離環境放行 DROP/DELETE 或強制推送 git push -f 等不可逆高危指令。"
      },
      {
        "step": "4. 裝備七：介面中文化與「3～4 神裝」選配鐵律",
        "description": "• Chinese Localization / zh-launcher：完整漢化 Antigravity 操作介面與設定選項，降低上手門檻。\n• 避坑黃金鐵律：千萬不要把所有 Skill 一次全裝！Excessive Skills 會互相搶奪上下文注意力並增加延遲。請依當下專案痛點，精選 3～4 套最切題的神裝即可發揮最大戰力。"
      }
    ],
    "applications": [
      {
        "scenario": "智慧工廠戰情室與全端看板快速打樣",
        "icon": "fa-solid fa-palette",
        "description": "掛載 ui-ux-pro-max-skill + Superpowers，讓 Antigravity 在 15 分鐘內自主產出具備專業工業設計美感與完整響應式佈局的 Web 戰情室。"
      },
      {
        "scenario": "長時數大型程式碼重構與配額控管",
        "icon": "fa-solid fa-gauge-high",
        "description": "結合 Tokless 壓縮上下文與 Usage Monitor 監控面板，在保證複雜重構不失憶的同時，精確控管 Gemini / Claude 的滾動速率限制。"
      },
      {
        "scenario": "企業內部安全沙箱自動化掛機測試",
        "icon": "fa-solid fa-shield-halved",
        "description": "於獨立開發分支或 Docker 隔離沙箱中開啟 Auto Accept 搭配安全黑名單規則，完成夜間自動寫測試與自我修復。"
      }
    ],
    "aiPrompt": "你是一位精通 Google Antigravity 開源生態系的資深工程師。\n請根據「Antigravity 7 大開源神裝（ui-ux-pro-max-skill, Tokless, Superpowers, agy-fast, Usage Monitor/Cockpit, Auto Accept, Chinese Localization）」的選配原則，為我的專案規劃專屬裝配方案：\n\n【我的專案情境】：\n- 開發目標：打造結合 Node-RED 與 C# 的機電產線即時監控 Web 儀表板\n- 目前痛點：寫出來的介面很醜像簡陋表單、對話聊太久就開始失憶亂改其他檔案、擔心半夜自動執行時誤刪本地測試資料庫\n\n【請回答以下規劃】：\n1. 從 7 大神裝中為我挑選最適合的 3～4 套組合，並說明為何不建議全部安裝。\n2. 針對「防範誤刪資料庫」的需求，給出使用 Auto Accept 時必須設定的安全邊界與指令黑名單規則。",
    "references": [
      {
        "title": "Google 反重力（Antigravity）7 大必裝開源 Skill 與插件（互動攻略與時間軸逐字稿）",
        "url": "AI工具/Google_Antigravity_7_skill.html"
      },
      {
        "title": "ui-ux-pro-max-skill (專業設計系統 Skill)",
        "url": "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill"
      },
      {
        "title": "Superpowers (工程師全套工作流 Skill)",
        "url": "https://github.com/obra/superpowers"
      },
      {
        "title": "Tokless (Token 壓縮與上下文瘦身)",
        "url": "https://github.com/daoif/tokless"
      },
      {
        "title": "vscode-antigravity-cockpit (額度監控駕駛艙)",
        "url": "https://github.com/jlcodes99/vscode-antigravity-cockpit"
      }
    ]
  },
  {
    "id": "tool-antigravity-swarm-teamwork",
    "toolNumber": "31",
    "title": "Google Antigravity - /swarm 跟 /teamwork 怎麼選？多代理協作與自主團隊推進全解析",
    "date": "2026-12-02",
    "category": "Google Antigravity 自主代理",
    "summary": "面對大型專案時，Google Antigravity 裡的 /swarm 與 /teamwork 到底該選哪一個？深入解析「監工派工（Swarm）」與「自主團隊（Teamwork）」的核心架構差異：Swarm 適合人工指揮分派重複平行任務，而 Teamwork 則能由總管協調者自主拆分角色（架構師、前後端、測試員、審計員），透過去中心化共享看板自動推進需求分析、開發實作、測試回歸與修復交付！內含互動選型器、一句話啟動 /teamwork 指令產生器、運作流程 SVG 與完整時間軸逐字稿。",
    "webUrl": "AI工具/Google-Antigravity_swarm_teamwork.html",
    "flowImage": [
      "images_src/ok/20261202_antigravity_swarm_teamwork_arch.png"
    ],
    "objective": "1. 清楚分辨 /swarm（監工式多執行緒派工）與 /teamwork（自主角色分工團隊）的核心差異與適用場景。\n2. 掌握 /teamwork 的自主推進流程：目標鎖死 ➔ 角色招募（架構/開發/QA/資安）➔ 共享工作區平行協作 ➔ 自動對賬與測試驗收。\n3. 學會依專案性質「對號入座不踩雷」：重複批處理任務選 /swarm；需要跨模組深度配合與架構對接的大型專案選 /teamwork。\n4. 學會使用一句話高效啟動 /teamwork 的實戰提示詞結構，減少人類過度微觀介入（Micromanagement）。",
    "tutorialSteps": [
      {
        "step": "1. 核心定位差異：監工派工 (/swarm) vs 自主團隊 (/teamwork)",
        "description": "• /swarm（蜂群平行派工）：你扮演「包工頭」，明確定義相同或高度類似的獨立任務切片，讓多個同質 Worker 平行暴力處理（如同時翻譯 50 支檔案、批次檢查 100 隻 API 端點）。\n• /teamwork（多角色自主團隊）：你扮演「產品總監」，只需定義終極目標與驗收標準，AI 自主組建架構師、前端、後端與 QA 團隊，自行溝通協調完成交付。"
      },
      {
        "step": "2. /teamwork 四階段自主推進引擎",
        "description": "① 需求分解：協調者拆解模組介面契約；② 平行工作區開發：各 Agent 在獨立沙箱或共享工作區同步編碼；③ 自動整合與對賬：後端 API 與前端資料結構自動對齊；④ 驗收與修復迴圈：QA Agent 自動跑測試，發現 Bug 直接派回開發 Agent 修復，直到通過驗收。"
      },
      {
        "step": "3. 實戰選型黃金法則：對號入座不踩雷",
        "description": "• 選 /swarm 的情境：任務之間彼此無相依性、步驟高度固定（如批次補寫單元測試、批量修改 CSS 樣式或重構舊 API 標籤）。\n• 選 /teamwork 的情境：前前後後需要互相溝通聯調的全新功能（如新增完整會員權限系統、串接 PLC 到資料庫與戰情室看板）。"
      },
      {
        "step": "4. 一句話啟動 /teamwork 指令實戰寫法",
        "description": "格式建議：【/teamwork】+【最終產品目標】+【關鍵技術限制/資料庫】+【必須通過的驗收標準】。讓團隊自己分配工作，切忌把所有微觀實作步驟寫死，才能釋放自主團隊的最大創造力。"
      }
    ],
    "applications": [
      {
        "scenario": "全端智慧工廠戰情室從 0 到 1 自主建置",
        "icon": "fa-solid fa-people-group",
        "description": "輸入 /teamwork 一句話需求，讓系統自主指派 PLC 通訊工程師、Node-RED 流程設計師、前端圖表師與測試員協同完成整套系統。"
      },
      {
        "scenario": "大規模程式碼庫跨模組批次掃描與修復 (/swarm)",
        "icon": "fa-solid fa-layer-group",
        "description": "針對 100 支以上互不依賴的獨立元件，調度 /swarm 同時派發 10 個同質 Worker 在幾分鐘內平行完成重構與型別檢查。"
      }
    ],
    "aiPrompt": "請啟動 /teamwork 自主開發團隊，協作完成以下機電物聯網實戰任務：\n\n【專案目標】：建置一套「產線機台異常即時通報與看板系統」\n【團隊分工需求】：\n1. 架構師 Agent：規劃 SQLite 資料表結構與 WebSocket 即時推播規格。\n2. 後端與工控 Agent：撰寫 Node-RED / Node.js 接收 Modbus TCP 異常狀態並寫入資料庫。\n3. 前端 Agent：使用 Tailwind CSS 與 Chart.js 打造深色模式響應式即時戰情室介面。\n4. QA 測試 Agent：撰寫模擬發送異常封包的測試腳本，驗證警報在 1 秒內正確顯示於畫面上。\n\n請確認各角色分工與介面契約後立即自主推進，完成所有測試驗收後向我彙報結果！",
    "references": [
      {
        "title": "EP02｜/swarm 跟 /teamwork 怎麼選？Antigravity 自主團隊教學與時間軸逐字稿",
        "url": "AI工具/Google-Antigravity_swarm_teamwork.html"
      },
      {
        "title": "YouTube 完整教學影片：EP02 /swarm 跟 /teamwork 怎麼選",
        "url": "https://www.youtube.com/watch?v=ZofLDr3BCIA"
      },
      {
        "title": "Google Antigravity 官方多 Agent 協作文件",
        "url": "https://antigravity.google/docs"
      }
    ]
  },
  {
    "id": "tool-ai-studio-llm-params",
    "toolNumber": "32",
    "title": "Google AI Studio - 一次搞懂 Temperature、Top-P、Top-K 與 Thinking Level 核心推理參數",
    "date": "2026-12-02",
    "category": "Google AI Studio",
    "summary": "在 Google AI Studio 調校模型時，Temperature、Top-P、Top-K 與 Thinking Level 究竟如何影響輸出品質？深度拆解「一個 Token 是如何誕生的」全景管線（內部推論思考階段 ➔ 逐字機率採樣解碼階段），並透過「50,000 名參賽者決選」生動比喻 Logits 與 Softmax 機率轉換。同時揭秘為什麼在 Google AI Studio 介面中，Gemini 2.5 系列顯示 Thinking Budget，而 Gemini 3 系列全面轉向 Thinking Level 離散層級與預設參數！內含互動參數模擬實驗室與電商客服實戰範例。",
    "webUrl": "AI工具/Google_ AI  Studio_一次搞懂 Temperature、Top-P、Top-K 與 Thinking Level.html",
    "flowImage": [
      "images_src/ok/20261202_ai_studio_llm_params_arch.png"
    ],
    "objective": "1. 掌握 LLM 生成每一個 Token 的底層雙階段管線：階段 A（內部推論與思考）與階段 B（Logits 評分 ➔ Temperature 調整 ➔ Softmax 機率 ➔ Top-K/Top-P 篩選採樣）。\n2. 深入理解四大推理參數的數學直覺與實戰意義：\n   • Temperature（溫度）：控制機率分佈的平坦度與創意發散程度（0.0 絕對嚴謹 ～ 2.0 高度發散）。\n   • Top-K（海選名額）：強制只保留機率最高的前 K 個候選字。\n   • Top-P（核心累積機率 Nucleus Sampling）：動態取累積機率達 P% 的最小候選字集合。\n   • Thinking Level（思考層級）：控制模型在開口回答前花多少推論算力進行內部思維鏈驗證。\n3. 釐清 Google AI Studio 介面差異：了解 Gemini 2.5（thinking_budget 連續 Token 數）與 Gemini 3 系列（thinking_level 離散層級 MINIMAL/LOW/MEDIUM/HIGH）的演進邏輯。\n4. 學會針對不同業務場景（工控 JSON 解析、程式碼生成、創意文案、複雜故障診斷）設定最佳參數組合。",
    "tutorialSteps": [
      {
        "step": "1. 階段 A：內部推論與思考控制 (Thinking Budget vs Thinking Level)",
        "description": "模型在輸出第一個可見字之前，會先進入內部草稿演算階段。在 Gemini 2.5 系列使用 thinking_budget (0~32768) 精細控制思考 Token 上限；而在 Gemini 3 系列則抽象化為更直覺的 thinking_level（MINIMAL / LOW / MEDIUM / HIGH），由模型依題目難度自動調節最佳思考深度。"
      },
      {
        "step": "2. 階段 B：Logits 原始評分與 Temperature (溫度旋鈕)",
        "description": "模型對詞典中數萬個候選 Token 打出原始分數（Logits）。Temperature 負責調整「評審的嚴肅度」：低溫（T = 0.0 ~ 0.3）會把強弱差距極端放大，幾乎只選最高分字詞（適合程式/JSON 輸出）；高溫（T = 1.0 ~ 1.8）則把分數差距拉平，讓冷門詞彙也有機會被選中（適合創意發想）。"
      },
      {
        "step": "3. Softmax 機率轉換與 Top-K / Top-P 雙重過濾門檻",
        "description": "分數經 Softmax 轉為總和 100% 的勝率後：\n• Top-K 就像「海選只錄取前 K 名」（如 K=40）。\n• Top-P（如 P=0.95）則更聰明，從第一名開始累加機率直到總和超過 95% 即止，能依據語境自動伸縮候選詞數量，兼顧穩定與流暢。"
      },
      {
        "step": "4. 為什麼 Google AI Studio 介面會因模型而隱藏部分參數？",
        "description": "新一代原生推理模型（如 Gemini 3 Pro / Flash 思考模式）高度依賴預設的推理分佈與自適應採樣策略，官方建議保持 Temperature = 1.0 並改以調整 thinking_level 控制邏輯深度，以免過低的溫度鎖死模型的跳躍式探索思維。"
      }
    ],
    "applications": [
      {
        "scenario": "工控 PLC / Node-RED 結構化 JSON 解析與指令生成",
        "icon": "fa-solid fa-code",
        "description": "設定 Temperature = 0.0 ~ 0.2、Top-P = 0.85，確保產出的 Modbus 暫存器讀寫 JSON 格式 100% 穩定可解析，絕不出現幻覺語法。"
      },
      {
        "scenario": "智慧工廠跨系統故障根因深度診斷 (RCA)",
        "icon": "fa-solid fa-brain",
        "description": "調高 Thinking Level 至 HIGH 並保留標準 Temperature = 1.0，讓模型有充裕的內部思維鏈推敲感測器異常數據背後的連鎖因果。"
      },
      {
        "scenario": "客戶技術支援機器人與自動化文案寫作",
        "icon": "fa-solid fa-comments",
        "description": "使用 Temperature = 0.7、Top-P = 0.95、Thinking Level = LOW，在維持事實準確與政策合規的前提下，產出自然親切的對話回覆。"
      }
    ],
    "aiPrompt": "你是一位精通 Google AI Studio 與 Gemini API 參數調校的資深 AI 工程師。\n請根據「Temperature、Top-P、Top-K 與 Thinking Level」四大核心推理參數的底層運作機制，為以下三個工控與企業實戰任務設計最佳 API 參數組合：\n\n1. 【任務一】從廠區異常日誌純文字中精準萃取 JSON 欄位（設備編號、錯誤碼、時間戳）。\n2. 【任務二】根據多組震動與溫度時序波形數據，推演大型馬達軸承磨損的深層可能成因。\n3. 【任務三】為企業新產品撰寫 5 個風格截然不同的創新行銷標語。\n\n請針對每個任務列出推薦的 Temperature、Top-P、Top-K 與 Thinking Level 設定值，並說明背後的機率分佈原理。",
    "references": [
      {
        "title": "LLM 核心推理參數完整教學：Temperature、Top-P、Top-K 與 Thinking Level（互動模擬實驗室）",
        "url": "AI工具/Google_ AI  Studio_一次搞懂 Temperature、Top-P、Top-K 與 Thinking Level.html"
      },
      {
        "title": "Google AI Studio 官方開發工作台 (aistudio.google.com)",
        "url": "https://aistudio.google.com/"
      },
      {
        "title": "Google Gemini API 官方思考模式 (Thinking) 技術指南",
        "url": "https://ai.google.dev/gemini-api/docs/thinking"
      }
    ]
  },
  {
    "id": "tool-antigravity-quota-split",
    "toolNumber": "33",
    "title": "Google Antigravity 2.38 - Gemini App 與 Antigravity 額度分開算？雙開協作與全功能實測教學",
    "date": "2026-12-08",
    "category": "Google Antigravity 自主代理",
    "summary": "Google AI Pro 方案下，Gemini App（網頁/Mac 端）與 Antigravity 2.38 的計算額度竟然是完全分開獨立計算的！深度實測如何「雙開協作」實現產能翻倍：同時解析 Antigravity 2.38 新版 Settings 核心設定、權限安全網（Turbo Mode vs Always Proceed 風險控管）、14 大斜線指令實戰與 Remote Control/Agents/Plugins 完整比較。附有 33 個時間軸章節筆記與互動 SVG 圖解。",
    "webUrl": "AI工具/Google_Antigravity _Gemini App 跟 Antigravity 額度分開算.html",
    "flowImage": [
      "images_src/ok/20261208_antigravity_quota_split_arch.png"
    ],
    "objective": "1. 了解 Google AI Pro 訂閱方案下的「雙通道額度獨立計算」機制：Gemini App 與 Antigravity 各自擁有獨立的滾動額度，可透過雙開工作流大幅提升每日開發產能。\n2. 掌握 Antigravity 2.38 最新 Settings 核心配置、全域權限防護與 14 大斜線指令/內建技能。\n3. 釐清不同層級多代理模式（單代理、Subagent、Swarm、Teamwork）與遠端控制（Remote Control vs Remote Agents）的實戰定位。\n4. 學會結合 Gemini App（Mac 任務調度與研究）與 Antigravity（本地編輯器實作與測試）的雙開協作工作流。",
    "tutorialSteps": [
      {
        "step": "1. 揭密配額機制：Gemini App 與 Antigravity 獨立額度池",
        "description": "實測證實 Google AI Pro 訂閱用戶在 Gemini App 執行的深度研究與任務，與 Antigravity 編輯器內的 5 小時/每週開發配額分開計算。當一邊接近速率限制時，可無縫切換或雙開並行。"
      },
      {
        "step": "2. Antigravity 2.38 核心設定與權限規則",
        "description": "檢視 2.38 版本更新的安全性預設、工具核准白名單與自動進度控制，在維持高開發速度的同時，防範對核心目錄或生產環境資料庫的誤操作。"
      },
      {
        "step": "3. 14 大斜線指令與 3D 天冠群島專案實測",
        "description": "透過實戰演示 /plan、/grill-me、/swarm、/browser 等指令如何串接執行，現場從零架構出具備互動能力的 3D 天冠群島瀏覽器世界。"
      },
      {
        "step": "4. 雙開協作最佳實踐：研究與實作分離",
        "description": "由 Gemini App 負責資料蒐集、規範彙整與文案草擬；同時由本地 Antigravity Agent 在 IDE 內專注寫碼、執行單元測試與自動除錯，互不搶佔上下文與配額。"
      }
    ],
    "applications": [
      {
        "scenario": "高強度全天候開發之額度分流與雙開加速",
        "icon": "fa-solid fa-bolt",
        "description": "在大型專案開發期，將需求設計與文件分析分流至 Gemini App，程式實作與重構留給 Antigravity，最大化善用訂閱配額。"
      },
      {
        "scenario": "Antigravity 2.38 新版安全規則與多代理落地指南",
        "icon": "fa-solid fa-shield-halved",
        "description": "為工程團隊建立最新的 2.38 版本設定範本與多代理分流規範。"
      }
    ],
    "aiPrompt": "請擔任 Google Antigravity 2.38 與 Gemini App 雙開工作流架構師。\n我的目前情境是：\n- 訂閱方案：Google AI Pro\n- 任務：需要一邊調研工業 Modbus TCP 協定規範 PDF（約 120 頁），一邊在本地撰寫 Node-RED 與 C# 雙向通訊程式。\n請為我設計一套「Gemini App + Antigravity 雙開不浪費額度」的分工工作流與對應提示詞範本。",
    "references": [
      {
        "title": "Gemini App 跟 Antigravity 額度分開算？雙開協作＋全功能教學（33 章節完整筆記）",
        "url": "AI工具/Google_Antigravity _Gemini App 跟 Antigravity 額度分開算.html"
      },
      {
        "title": "YouTube 實測原片：Gemini App 跟 Antigravity 額度分開算？",
        "url": "https://youtu.be/c2TS9O43mx4?si=_0JOiR9R2z41pxuR"
      },
      {
        "title": "Google Antigravity 2.38 更新紀錄 (Changelog)",
        "url": "https://antigravity.google/changelog"
      }
    ]
  },
  {
    "id": "tool-antigravity-skycrest-3d",
    "toolNumber": "34",
    "title": "Google Antigravity 實戰 - 用 /swarm 與 /browser 打造 3D 瀏覽器世界 (Skycrest Archipelago)",
    "date": "2026-12-08",
    "category": "Google Antigravity 自主代理",
    "summary": "官方經典範例《Skycrest Archipelago》完整實戰指南！看 Google Antigravity 如何從一個完全空白的資料夾出發，透過 /swarm 召喚四位平行代理人（地形建築師、生物生態師、音效物理師、UI 整合師）協同建置 Three.js 3D 飛行浮島群世界，並自動喚醒 /browser 自主瀏覽器實機飛越檢查破圖、水體反射與 FPS 效能！內含 3D 概念預覽器、五步驟單一垂直時間軸實作教學與進階改裝提示詞。",
    "webUrl": "AI工具/Google_Antigravity __swarm_browser_3d_skycrest_archipelago.html",
    "flowImage": [
      "images_src/ok/20261208_antigravity_skycrest_3d_arch.png"
    ],
    "objective": "1. 學會如何從空白資料夾開始，運用結構化規格提示詞驅動 Antigravity 打造複雜的 WebGL / Three.js 互動 3D 網頁應用。\n2. 掌握 /swarm 四代理人平行分工架構（World Terrain、Fauna & Sky、Audio & Physics、HUD & Integration）的職責切分與檔案隔離原則。\n3. 掌握 /browser 自主瀏覽器閉環驗證技巧：讓 AI 自己開啟本地 Dev Server、實際操作鍵盤滑鼠試玩並截圖驗證渲染無誤。\n4. 學會套用進階改裝提示詞（天氣系統、晝夜循環、空島傳送門）擴充大型互動專案。",
    "tutorialSteps": [
      {
        "step": "1. 環境準備與空白工作區初始化",
        "description": "確認本機 Node.js 與 Vite/Three.js 基礎環境就緒，並對比 Antigravity 本機沙箱與雲端環境的運作差異。"
      },
      {
        "step": "2. 召喚 /swarm 四代理人平行分工開發",
        "description": "將 3D 世界拆解為四個低耦合模組（空島地形幾何與貼圖、飛鳥與雲海粒子動畫、Web Audio 風聲音效與飛行物理、HUD 儀表板），讓四個 Worker 同步高速建置。"
      },
      {
        "step": "3. 啟動 /browser 自主瀏覽器實機試飛與視覺驗證",
        "description": "專案建置完成後，自動啟動開發伺服器並由 /browser 子代理實際進入 3D 畫面操控飛行，自動檢測 Console 報錯與 Shader 破圖。"
      },
      {
        "step": "4. 護欄設計原理與進階擴充改裝",
        "description": "深入剖析為什麼「模組隔離 + 視覺驗收閉環」能大幅提升一次性成功率，並提供三套可直接複製的擴充改裝提示詞。"
      }
    ],
    "applications": [
      {
        "scenario": "智慧工廠 3D 數位孿生 (Digital Twin) 戰情室原型開發",
        "icon": "fa-solid fa-cubes",
        "description": "借鏡 Skycrest Archipelago 的多代理模組切分與 /browser 自動視覺驗收機制，快速開發具備 3D 機台互動的 WebGL 監控中心。"
      },
      {
        "scenario": "自動化 Web UI / Canvas 渲染迴歸測試",
        "icon": "fa-solid fa-vr-cardboard",
        "description": "結合 /browser 進行無人值守前端渲染檢測與控制台錯誤截獲。"
      }
    ],
    "aiPrompt": "請參考 Skycrest Archipelago 的 /swarm 四代理人架構，幫我從空白資料夾建立一個「3D 機電產線數位孿生互動預覽器」：\n1. 代理人 A（3D 幾何）：建立輸送帶、機械手臂與 CNC 機台基礎模型。\n2. 代理人 B（動態與數據）：模擬即時溫度/轉速變化與警報燈閃爍動畫。\n3. 代理人 C（HUD 介面）：右側懸浮玻璃態即時產線 KPI 儀表板。\n4. 代理人 D（/browser 驗收）：啟動本機伺服器開啟瀏覽器檢查 3D 視角、無 Console 報錯後回報完成。",
    "references": [
      {
        "title": "Google Antigravity 實戰教學：用 /swarm 與 /browser 打造 3D 瀏覽器世界 (Skycrest Archipelago)",
        "url": "AI工具/Google_Antigravity __swarm_browser_3d_skycrest_archipelago.html"
      },
      {
        "title": "Google Antigravity 官方教學文件：Build 3D Browser World",
        "url": "https://antigravity.google/docs/learn/build-3d-browser-world/"
      }
    ]
  },
  {
    "id": "tool-antigravity-31-slash-commands",
    "toolNumber": "35",
    "title": "Google Antigravity - 完整 7 大分類・31 個斜線指令 (Slash Commands) 互動選用決策器與速查指南",
    "date": "2026-12-08",
    "category": "Google Antigravity 自主代理",
    "summary": "史上最完整的 Google Antigravity 官方斜線指令百科全書！完整收錄 7 大分類、共 31 個官方 Slash Commands，徹底解答「我現在到底該下哪一個指令？」的選擇困難！內含互動選用決策器、Subagents vs /boost vs /swarm vs /teamwork vs /run-workflow 五種多代理深度比對表、官方推薦指令黃金組合技與 CLI 必背快捷鍵。",
    "webUrl": "AI工具/Google_antigravity_slash_commands.html",
    "flowImage": [
      "images_src/ok/20261208_antigravity_31_slash_commands_arch.png"
    ],
    "objective": "1. 完整認識 Google Antigravity 官方 7 大分類、31 個核心斜線指令的語法、觸發條件與適用時機。\n2. 運用內建的「互動選用決策器」，在 10 秒內根據任務需求精準匹配最適合的斜線指令。\n3. 徹底釐清五種進階多代理與編排指令（Subagents、/boost、/swarm、/teamwork、/run-workflow）的差異與資源開銷。\n4. 熟練掌握官方推薦的指令組合技與終端機 CLI 高效快捷鍵，將開發節奏系統化。",
    "tutorialSteps": [
      {
        "step": "1. 精選 7 大核心高頻指令實戰入門",
        "description": "優先熟練 /plan、/grill-me、/boost、/swarm、/teamwork、/compact 與 /learn 這 7 個覆蓋 80% 日常開發情境的核心斜線指令。"
      },
      {
        "step": "2. 運用「互動選用決策器」與流程圖精準下令",
        "description": "依據「任務是否需要反問釐清」、「是否跨模組」、「是否可批次平行」三個決策節點，對應出正確的指令路徑。"
      },
      {
        "step": "3. 掌握完整 7 大分類・31 個指令速查總表",
        "description": "依規劃設計、推理除錯、多代理協作、瀏覽器與環境、記憶與上下文保養、排程自動化及系統管理七大類別隨時檢索。"
      },
      {
        "step": "4. 套用官方推薦指令組合技與 CLI 快捷鍵",
        "description": "學習從需求探討 ➔ 平行實作 ➔ 測試驗收 ➔ 上下文清理的標準組合流程，搭配 CLI 快捷鍵流暢切換。"
      }
    ],
    "applications": [
      {
        "scenario": "企業團隊導入 Antigravity 標準操作手冊 (SOP)",
        "icon": "fa-solid fa-book-open",
        "description": "將 31 個指令速查表與選用決策樹作為內部訓練教材，統一團隊成員調度 AI Agent 的指令規範。"
      },
      {
        "scenario": "日常高效率跨端除錯與大型程式碼重構",
        "icon": "fa-solid fa-terminal",
        "description": "依任務規模精準切換單代理、蜂群派工或 Python Workflow 編排，避免過度消耗 Token 配額。"
      }
    ],
    "aiPrompt": "請參考 Google Antigravity 31 個官方斜線指令分類，為我的日常開發流程建立一份「個人化指令速查卡」：\n- 工作類型：Node-RED 後端節點開發 + Vue3 前端儀表板\n- 請幫我挑出 6 個最核心的指令，依照「早上接需求 ➔ 中午寫碼除錯 ➔ 下午視覺測試 ➔ 下班收尾沉澱」四個時段排成專屬指令流程。",
    "references": [
      {
        "title": "Google Antigravity 斜線指令（Slash Commands）完全互動教學指南（31 指令總覽）",
        "url": "AI工具/Google_antigravity_slash_commands.html"
      },
      {
        "title": "Google Antigravity 官方斜線指令文件 (Slash Commands Docs)",
        "url": "https://antigravity.google/docs/slash-commands/"
      }
    ]
  },
  {
    "id": "tool-antigravity-5-multi-agent",
    "toolNumber": "36",
    "title": "Google Antigravity - 多代理指令深度教學：Subagents、/boost、/swarm、/teamwork 與 /run-workflow",
    "date": "2026-12-08",
    "category": "Google Antigravity 自主代理",
    "summary": "究竟該用一個代理、一組還是一個團隊？深度圖解 Google Antigravity 五大多代理核心指令（Subagents、/boost、/swarm、/teamwork、/run-workflow）！從人數規模、主對話脈絡乾淨度（Context Cleanliness）、Token 額度消耗率到角色分工底層架構一次看懂。內含「30 秒任務診斷器」、底層脈絡與額度對比圖解，以及老手都在用的 4 條多代理實戰紀律！",
    "webUrl": "AI工具/Google Antigravity 多代理指令深度教學.html",
    "flowImage": [
      "images_src/ok/20261208_antigravity_5_multi_agent_arch.png"
    ],
    "objective": "1. 徹底看懂 Subagents（單兵外包）、/boost（腦力增幅專家群）、/swarm（監工式平行蜂群）、/teamwork（自主角色團隊）與 /run-workflow（Python 程式化管線編排）五種定位的本質差異。\n2. 理解「主對話脈絡乾淨度 (Context Cleanliness)」與「額度消耗倍數」的權衡：為什麼不該隨便用高倍率多代理做簡單小事。\n3. 熟練使用「30 秒任務診斷器」，依據依賴關係與檔案數量挑選最省錢、成功率最高的模式。\n4. 內化老手實戰 4 條多代理紀律：隔離工作區防衝突、明確驗收標準、先小規模試跑再全量扇出、善用狀態監控不瞎等。",
    "tutorialSteps": [
      {
        "step": "1. 一張圖看懂五大多代理模式的人數規模與額度定位",
        "description": "對比單一主代理與五種協作架構的執行緒數量、主對話窗口是否保持潔淨，以及預計消耗的 5 小時配額權重。"
      },
      {
        "step": "2. 30 秒任務診斷器：精準對號入座",
        "description": "面對單一研究選 Subagent；面對高難度架構設計與死角排查選 /boost；面對 20+ 支獨立檔案批次修改選 /swarm；面對跨模組前後端聯調選 /teamwork；需要確定性迴圈與條件聚合時則用 /run-workflow。"
      },
      {
        "step": "3. 深入解析底層架構：為何脈絡乾淨度與額度差這麼多？",
        "description": "圖解獨立沙箱上下文如何避免主 Agent 記憶爆炸，以及共有訊息板（Swarm/Teamwork）與 Python Orchestration 的運作代價。"
      },
      {
        "step": "4. 牢記老手都在用的 4 條多代理實戰紀律",
        "description": "① 作者使用 share/branch 隔離工作區避免互相覆寫；② 明確寫出 Done Definition；③ 大批扇出前先測試 1～2 個樣本；④ 善用系統事件喚醒而非無意義輪詢。"
      }
    ],
    "applications": [
      {
        "scenario": "大型系統架構重構與高併發程式化管線 (/run-workflow)",
        "icon": "fa-solid fa-diagram-project",
        "description": "當需要掃描數百支檔案並依規則過濾彙整結果時，使用 Python Workflow 穩定編排數十個子代理平行處理，兼具確定性與極致速度。"
      },
      {
        "scenario": "控制 AI 配額與避免多代理寫入衝突",
        "icon": "fa-solid fa-scale-balanced",
        "description": "遵循多代理 4 條紀律配置獨立工作區與精確預算控管，確保多 Agent 平行開發安全不互踩檔案。"
      }
    ],
    "aiPrompt": "請依據《Google Antigravity 五大多代理指令定位與 4 條紀律》，幫我評估以下三個工程任務該使用哪一種指令（Subagent / /boost / /swarm / /teamwork / /run-workflow），並說明理由與工作區隔離建議：\n1. 幫我讀完一個 3,000 行的陌生開源套件源碼並寫出 API 使用摘要。\n2. 同時替專案中 45 個獨立的工具函式補上單元測試。\n3. 從零開發一套包含登入驗證、SQLite 資料庫與即時前端圖表的感測器監控平台。",
    "references": [
      {
        "title": "Google Antigravity 多代理指令深度教學｜子代理、/boost、/swarm、/teamwork、/run-workflow",
        "url": "AI工具/Google Antigravity 多代理指令深度教學.html"
      },
      {
        "title": "Google Antigravity 官方多代理協作架構文件",
        "url": "https://antigravity.google/docs"
      }
    ]
  }
];

if (typeof window !== "undefined") {
  window.INITIAL_AI_TOOLS_DATA = INITIAL_AI_TOOLS_DATA;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = INITIAL_AI_TOOLS_DATA;
}
