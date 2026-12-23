export type Language = "en" | "zh-CN" | "zh-TW";

const STORAGE_KEY = "aura_language";

export function getLanguage(): Language {
  if (typeof window === "undefined") return "en";
  const v = localStorage.getItem(STORAGE_KEY);
  if (v === "zh-CN" || v === "zh-TW") return v;
  return "en";
}

export function setLanguage(lang: Language) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, lang);
  window.dispatchEvent(new Event("aura:languagechange"));
}

export function cycleLanguage() {
  const cur = getLanguage();
  const next: Language = cur === "en" ? "zh-CN" : cur === "zh-CN" ? "zh-TW" : "en";
  setLanguage(next);
  return next;
}

export function languageLabel(lang: Language) {
  if (lang === "zh-CN") return "简";
  if (lang === "zh-TW") return "繁";
  return "EN";
}

// ── Tag groups ─────────────────────────────────────────────────────────────────

export interface TagGroup {
  key: string;
  label: { en: string; "zh-CN": string; "zh-TW": string };
  tags: string[];
}

export const TAG_GROUPS: TagGroup[] = [
  {
    key: "frame",
    label: { en: "Frame", "zh-CN": "构图", "zh-TW": "構圖" },
    tags: ["Portrait", "Landscape", "Both"],
  },
  {
    key: "light",
    label: { en: "Light & Time", "zh-CN": "光线 & 时间", "zh-TW": "光線 & 時間" },
    tags: ["Sunrise", "Golden hour", "Sunset", "Twilight", "Blue hour", "Night", "Midday"],
  },
  {
    key: "season",
    label: { en: "Season", "zh-CN": "季节", "zh-TW": "季節" },
    tags: ["Spring", "Summer", "Autumn", "Winter"],
  },
  {
    key: "place",
    label: { en: "Place", "zh-CN": "地点", "zh-TW": "地點" },
    tags: [
      "Café", "Bakery", "Restaurant", "Bar", "Rooftop", "Bookshop", "Library", "Museum", "Gallery",
      "Market", "Local store", "Popup", "Garden", "Park", "Beach", "Viewpoint", "Old town", "Village", "Street",
      "Alley", "Plaza", "Courtyard", "Church", "Castle", "Ruins", "Lighthouse", "Bridge",
      "Waterfall", "Lake", "Hot spring", "Pier",
    ],
  },
  {
    key: "view",
    label: { en: "View", "zh-CN": "景观", "zh-TW": "景觀" },
    tags: ["Ocean view", "Mountain view", "City view", "Skyline", "Rooftop view", "Lookout", "Sunset spot", "Waterfront"],
  },
  {
    key: "vibe",
    label: { en: "Vibe", "zh-CN": "氛围", "zh-TW": "氛圍" },
    tags: [
      "Cozy", "Hidden", "Quiet", "Peaceful", "Romantic", "Dreamy", "Moody",
      "Vintage", "Rustic", "Charming", "Lively", "Minimal", "Elegant", "Scenic", "Authentic",
    ],
  },
  {
    key: "aesthetic",
    label: { en: "Aesthetic", "zh-CN": "美学", "zh-TW": "美學" },
    tags: ["Euro summer", "Mediterranean", "Tropical", "Coastal", "Countryside", "Cottagecore", "Fairytale", "Pastel"],
  },
  {
    key: "colour",
    label: { en: "Colour", "zh-CN": "色彩", "zh-TW": "色彩" },
    tags: ["Blue", "Terracotta", "Golden", "White", "Green"],
  },
];

export const ALL_TAGS: string[] = TAG_GROUPS.flatMap((g) => g.tags);

// ── Translations ───────────────────────────────────────────────────────────────

type Translations = Record<string, { "zh-CN": string; "zh-TW": string }>;

export const TAG_TRANSLATIONS: Translations = {
  // Frame
  Portrait:       { "zh-CN": "人像",      "zh-TW": "人像" },
  Landscape:      { "zh-CN": "风景",      "zh-TW": "風景" },
  Both:           { "zh-CN": "皆有",      "zh-TW": "皆有" },
  // Light & Time
  Sunrise:        { "zh-CN": "日出",      "zh-TW": "日出" },
  "Golden hour":  { "zh-CN": "黄金时刻",  "zh-TW": "黃金時刻" },
  Sunset:         { "zh-CN": "日落",      "zh-TW": "日落" },
  Twilight:       { "zh-CN": "暮光",      "zh-TW": "暮光" },
  "Blue hour":    { "zh-CN": "蓝调时刻",  "zh-TW": "藍調時刻" },
  Night:          { "zh-CN": "夜晚",      "zh-TW": "夜晚" },
  Midday:         { "zh-CN": "正午",      "zh-TW": "正午" },
  // Season
  Spring:         { "zh-CN": "春天",      "zh-TW": "春天" },
  Summer:         { "zh-CN": "夏天",      "zh-TW": "夏天" },
  Autumn:         { "zh-CN": "秋天",      "zh-TW": "秋天" },
  Winter:         { "zh-CN": "冬天",      "zh-TW": "冬天" },
  // Place
  Café:           { "zh-CN": "咖啡馆",    "zh-TW": "咖啡館" },
  Bakery:         { "zh-CN": "面包店",    "zh-TW": "麵包店" },
  Restaurant:     { "zh-CN": "餐厅",      "zh-TW": "餐廳" },
  Bar:            { "zh-CN": "酒吧",      "zh-TW": "酒吧" },
  Rooftop:        { "zh-CN": "屋顶",      "zh-TW": "屋頂" },
  Bookshop:       { "zh-CN": "书店",      "zh-TW": "書店" },
  Library:        { "zh-CN": "图书馆",    "zh-TW": "圖書館" },
  Museum:         { "zh-CN": "博物馆",    "zh-TW": "博物館" },
  Gallery:        { "zh-CN": "美术馆",    "zh-TW": "美術館" },
  Market:         { "zh-CN": "市场",      "zh-TW": "市場" },
  "Local store":  { "zh-CN": "本地小店",  "zh-TW": "在地小店" },
  Popup:          { "zh-CN": "快闪店",    "zh-TW": "快閃店" },
  Garden:         { "zh-CN": "花园",      "zh-TW": "花園" },
  Park:           { "zh-CN": "公园",      "zh-TW": "公園" },
  Beach:          { "zh-CN": "海滩",      "zh-TW": "海灘" },
  Viewpoint:      { "zh-CN": "观景台",    "zh-TW": "觀景台" },
  "Old town":     { "zh-CN": "老城区",    "zh-TW": "老城區" },
  Village:        { "zh-CN": "村庄",      "zh-TW": "村莊" },
  Street:         { "zh-CN": "街道",      "zh-TW": "街道" },
  Alley:          { "zh-CN": "小巷",      "zh-TW": "小巷" },
  Plaza:          { "zh-CN": "广场",      "zh-TW": "廣場" },
  Courtyard:      { "zh-CN": "庭院",      "zh-TW": "庭院" },
  Church:         { "zh-CN": "教堂",      "zh-TW": "教堂" },
  Castle:         { "zh-CN": "城堡",      "zh-TW": "城堡" },
  Ruins:          { "zh-CN": "遗址",      "zh-TW": "遺址" },
  Lighthouse:     { "zh-CN": "灯塔",      "zh-TW": "燈塔" },
  Bridge:         { "zh-CN": "桥",        "zh-TW": "橋" },
  Waterfall:      { "zh-CN": "瀑布",      "zh-TW": "瀑布" },
  Lake:           { "zh-CN": "湖泊",      "zh-TW": "湖泊" },
  "Hot spring":   { "zh-CN": "温泉",      "zh-TW": "溫泉" },
  Pier:           { "zh-CN": "码头",      "zh-TW": "碼頭" },
  // View
  "Ocean view":   { "zh-CN": "海景",      "zh-TW": "海景" },
  "Mountain view":{ "zh-CN": "山景",      "zh-TW": "山景" },
  "City view":    { "zh-CN": "城市景观",  "zh-TW": "城市景觀" },
  Skyline:        { "zh-CN": "天际线",    "zh-TW": "天際線" },
  "Rooftop view": { "zh-CN": "屋顶景观",  "zh-TW": "屋頂景觀" },
  Lookout:        { "zh-CN": "观景点",    "zh-TW": "觀景點" },
  "Sunset spot":  { "zh-CN": "日落观赏点","zh-TW": "日落觀賞點" },
  Waterfront:     { "zh-CN": "滨水区",    "zh-TW": "濱水區" },
  // Vibe
  Cozy:           { "zh-CN": "温馨",      "zh-TW": "溫馨" },
  Hidden:         { "zh-CN": "隐秘",      "zh-TW": "隱秘" },
  Quiet:          { "zh-CN": "安静",      "zh-TW": "安靜" },
  Peaceful:       { "zh-CN": "宁静",      "zh-TW": "寧靜" },
  Romantic:       { "zh-CN": "浪漫",      "zh-TW": "浪漫" },
  Dreamy:         { "zh-CN": "梦幻",      "zh-TW": "夢幻" },
  Moody:          { "zh-CN": "氛围感",    "zh-TW": "氛圍感" },
  Vintage:        { "zh-CN": "复古",      "zh-TW": "復古" },
  Rustic:         { "zh-CN": "乡村风",    "zh-TW": "鄉村風" },
  Charming:       { "zh-CN": "迷人",      "zh-TW": "迷人" },
  Lively:         { "zh-CN": "热闹",      "zh-TW": "熱鬧" },
  Minimal:        { "zh-CN": "极简",      "zh-TW": "極簡" },
  Elegant:        { "zh-CN": "优雅",      "zh-TW": "優雅" },
  Scenic:         { "zh-CN": "风景优美",  "zh-TW": "風景優美" },
  Authentic:      { "zh-CN": "地道",      "zh-TW": "道地" },
  // Aesthetic group
  "Euro summer":  { "zh-CN": "欧式夏日",  "zh-TW": "歐式夏日" },
  Mediterranean:  { "zh-CN": "地中海风",  "zh-TW": "地中海風" },
  Tropical:       { "zh-CN": "热带风情",  "zh-TW": "熱帶風情" },
  Coastal:        { "zh-CN": "海岸风",    "zh-TW": "海岸風" },
  Countryside:    { "zh-CN": "乡村风光",  "zh-TW": "鄉村風光" },
  Cottagecore:    { "zh-CN": "田园风",    "zh-TW": "田園風" },
  Fairytale:      { "zh-CN": "童话风",    "zh-TW": "童話風" },
  Pastel:         { "zh-CN": "马卡龙色",  "zh-TW": "馬卡龍色" },
  // Colour
  Blue:           { "zh-CN": "蓝色",      "zh-TW": "藍色" },
  Terracotta:     { "zh-CN": "陶土色",    "zh-TW": "陶土色" },
  Golden:         { "zh-CN": "金色",      "zh-TW": "金色" },
  White:          { "zh-CN": "白色",      "zh-TW": "白色" },
  Green:          { "zh-CN": "绿色",      "zh-TW": "綠色" },
};

export function translateTag(tag: string, lang: Language): string {
  if (lang === "en") return tag;
  return TAG_TRANSLATIONS[tag]?.[lang] ?? tag;
}

export function translateGroupLabel(group: TagGroup, lang: Language): string {
  return group.label[lang];
}

// ── UI text ────────────────────────────────────────────────────────────────────

type UIEntry = { en: string; "zh-CN": string; "zh-TW": string };

export const UI_TEXT = {
  // Global
  cancel:             { en: "Cancel",             "zh-CN": "取消",          "zh-TW": "取消" },
  save:               { en: "Save",               "zh-CN": "保存",          "zh-TW": "儲存" },
  done:               { en: "Done",               "zh-CN": "完成",          "zh-TW": "完成" },
  loading:            { en: "Loading...",          "zh-CN": "加载中...",     "zh-TW": "載入中..." },
  goBack:             { en: "Go Back",            "zh-CN": "返回",          "zh-TW": "返回" },
  copied:             { en: "Copied!",            "zh-CN": "已复制！",      "zh-TW": "已複製！" },
  change:             { en: "Change",             "zh-CN": "更换",          "zh-TW": "更換" },
  search:             { en: "Search",             "zh-CN": "搜索",          "zh-TW": "搜尋" },
  retry:              { en: "Retry",              "zh-CN": "重试",          "zh-TW": "重試" },

  // Auth
  signUp:             { en: "Sign up",            "zh-CN": "注册",          "zh-TW": "註冊" },
  logIn:              { en: "Log in",             "zh-CN": "登录",          "zh-TW": "登入" },
  loginToSeeProfile:  { en: "Log in to view profiles", "zh-CN": "登录后查看用户主页", "zh-TW": "登入後查看用戶主頁" },
  loginToSeeProfileSub: { en: "Create an account or sign in to see who's sharing moments near you.", "zh-CN": "注册或登录，看看谁在分享你附近的精彩瞬间。", "zh-TW": "註冊或登入，看看誰在分享你附近的精彩瞬間。" },
  loginTitle:         { en: "Welcome back",       "zh-CN": "欢迎回来",      "zh-TW": "歡迎回來" },
  loginSubtitle:      { en: "Log in to upload",   "zh-CN": "登录后开始上传", "zh-TW": "登入後開始上傳" },
  loginTagline:       { en: "Document and share your photo spots", "zh-CN": "记录并分享你的拍照地点", "zh-TW": "記錄並分享你的拍照地點" },
  registerTitle:      { en: "Create account",     "zh-CN": "创建账号",      "zh-TW": "建立帳號" },
  email:              { en: "Email",              "zh-CN": "邮箱",          "zh-TW": "電子郵件" },
  emailPlaceholder:   { en: "your@email.com",     "zh-CN": "your@email.com","zh-TW": "your@email.com" },
  password:           { en: "Password",           "zh-CN": "密码",          "zh-TW": "密碼" },
  passwordPlaceholder:{ en: "Enter your password","zh-CN": "输入密码",      "zh-TW": "輸入密碼" },
  createPassword:     { en: "Create a password",  "zh-CN": "设置密码",      "zh-TW": "設定密碼" },
  passwordHint:       { en: "At least 6 characters","zh-CN": "至少6个字符",  "zh-TW": "至少6個字元" },
  loggingIn:          { en: "Logging in...",      "zh-CN": "登录中...",     "zh-TW": "登入中..." },
  creating:           { en: "Creating...",        "zh-CN": "创建中...",     "zh-TW": "建立中..." },
  noAccount:          { en: "Don't have an account?", "zh-CN": "还没有账号？","zh-TW": "還沒有帳號？" },
  haveAccount:        { en: "Already have an account?","zh-CN": "已有账号？","zh-TW": "已有帳號？" },
  yourName:           { en: "Your name",          "zh-CN": "你的名字",      "zh-TW": "你的名字" },
  nameRequired:       { en: "Name is required",   "zh-CN": "请输入名字",    "zh-TW": "請輸入名字" },

  // Bottom nav
  home:               { en: "Home",               "zh-CN": "首页",          "zh-TW": "首頁" },
  create:             { en: "Create",             "zh-CN": "发布",          "zh-TW": "發布" },
  profileNav:         { en: "Profile",            "zh-CN": "我的",          "zh-TW": "我的" },

  // Feed
  all:                { en: "All",                "zh-CN": "全部",          "zh-TW": "全部" },
  following:          { en: "Following",          "zh-CN": "关注",          "zh-TW": "關注" },
  nearMe:             { en: "Near me",            "zh-CN": "附近",          "zh-TW": "附近" },
  advancedSearch:     { en: "Advanced search",    "zh-CN": "高级筛选",      "zh-TW": "進階搜尋" },
  loadMore:           { en: "Load more",          "zh-CN": "加载更多",      "zh-TW": "載入更多" },
  searchLocationOrTitle: { en: "Search location or post title…", "zh-CN": "搜索位置或标题…", "zh-TW": "搜尋位置或標題…" },
  bePioneer:          { en: "Be a Pioneer 🚩",    "zh-CN": "成为先锋 🚩",   "zh-TW": "成為先鋒 🚩" },
  beFirstCapture:     { en: "Be the first to capture this place.", "zh-CN": "成为第一个记录此地的人。", "zh-TW": "成為第一個記錄此地的人。" },
  noAurasYet:         { en: "No Auras here yet.", "zh-CN": "暂无帖子。",    "zh-TW": "暫無貼文。" },
  filterByTag:        { en: "Filter by Tag",      "zh-CN": "按标签筛选",    "zh-TW": "按標籤篩選" },
  clear:              { en: "Clear",              "zh-CN": "清除",          "zh-TW": "清除" },
  showingNearby:      { en: "Showing nearby posts", "zh-CN": "显示附近帖子", "zh-TW": "顯示附近貼文" },
  showingAurasIn:     { en: "Showing Auras in",   "zh-CN": "显示以下城市的帖子：", "zh-TW": "顯示以下城市的貼文：" },
  resultsFor:         { en: "Results for",        "zh-CN": "搜索结果：",    "zh-TW": "搜尋結果：" },

  // Upload
  upload:             { en: "Upload",             "zh-CN": "发布",          "zh-TW": "發布" },
  uploading:          { en: "Uploading...",        "zh-CN": "上传中...",     "zh-TW": "上傳中..." },
  selectPhotos:       { en: "Select photos",      "zh-CN": "选择照片",      "zh-TW": "選擇照片" },
  maxPhotosHint:      { en: "(max 3 photos)",     "zh-CN": "（最多3张）",   "zh-TW": "（最多3張）" },
  gpsHintMulti:       { en: "Select one photo for GPS data (applied to all {n} photos)", "zh-CN": "选择一张照片作为GPS来源（应用于全部{n}张）", "zh-TW": "選擇一張照片作為GPS來源（應用於全部{n}張）" },
  gpsHintSingle:      { en: "GPS / Altitude / Heading from this photo", "zh-CN": "GPS / 海拔 / 方向来自此照片", "zh-TW": "GPS / 海拔 / 方向來自此照片" },
  titlePlaceholder:   { en: "Title",              "zh-CN": "标题",          "zh-TW": "標題" },
  descriptionOptional:{ en: "Description(Optional)", "zh-CN": "描述（可选）","zh-TW": "描述（選填）" },
  tags:               { en: "Tags",               "zh-CN": "标签",          "zh-TW": "標籤" },
  addLocation:        { en: "Add a location",     "zh-CN": "添加位置",      "zh-TW": "新增位置" },
  noGpsAddLocation:   { en: "No GPS found — add a rough location", "zh-CN": "未找到GPS — 添加大致位置", "zh-TW": "未找到GPS — 新增大致位置" },
  useMyLocation:      { en: "Use my location",    "zh-CN": "使用我的位置",  "zh-TW": "使用我的位置" },
  locating:           { en: "Locating…",          "zh-CN": "定位中…",       "zh-TW": "定位中…" },
  searchCityCountry:  { en: "Search city, country…","zh-CN": "搜索城市、国家…","zh-TW": "搜尋城市、國家…" },
  searchLocation:     { en: "Search place or venue…","zh-CN": "搜索地点或场所…","zh-TW": "搜尋地點或場所…" },
  isVenueQuestion:    { en: "Is this at a restaurant, café, or store?", "zh-CN": "这是餐厅、咖啡馆或商店吗？", "zh-TW": "這是餐廳、咖啡館或商店嗎？" },
  venueDesc:          { en: "We'll link your post to that venue", "zh-CN": "我们将把你的帖子与该场所关联", "zh-TW": "我們將把你的貼文與該場所關聯" },
  yesFindIt:          { en: "Yes, find it",       "zh-CN": "是，查找",      "zh-TW": "是，查找" },
  notAVenue:          { en: "Not a venue",        "zh-CN": "不是场所",      "zh-TW": "不是場所" },
  selectAPlace:       { en: "Select a place",     "zh-CN": "选择地点",      "zh-TW": "選擇地點" },
  placesNearPhoto:    { en: "Places near where this photo was taken", "zh-CN": "照片拍摄地附近的地点", "zh-TW": "照片拍攝地附近的地點" },
  findingPlaces:      { en: "Finding nearby places…","zh-CN": "正在查找附近地点…","zh-TW": "正在尋找附近地點…" },
  noPlacesFound:      { en: "No places found nearby","zh-CN": "附近未找到地点","zh-TW": "附近未找到地點" },
  addToExistingSpot:  { en: "Add to an existing spot?","zh-CN": "添加到已有地点？","zh-TW": "新增到既有地點？" },
  nearbySpotsDesc:    { en: "These spots are nearby — add your shot to one, or create a new spot.", "zh-CN": "附近有这些地点，将照片添加到其中，或创建新地点。", "zh-TW": "附近有這些地點，將照片加入其中，或建立新地點。" },
  nearbySpotLabel:    { en: "Nearby spot",        "zh-CN": "附近地点",      "zh-TW": "附近地點" },
  createNewSpot:      { en: "Create new spot",    "zh-CN": "创建新地点",    "zh-TW": "建立新地點" },
  verifiedShot:       { en: "verified shot",      "zh-CN": "已验证照片",    "zh-TW": "已驗證照片" },
  verifiedShots:      { en: "verified shots",     "zh-CN": "已验证照片",    "zh-TW": "已驗證照片" },

  // Post detail
  taken:              { en: "Taken",              "zh-CN": "拍摄于",        "zh-TW": "拍攝於" },
  postNotFound:       { en: "Post not found",     "zh-CN": "帖子不存在",    "zh-TW": "貼文不存在" },
  notVerified:        { en: "Not verified · Approximate location only", "zh-CN": "未验证 · 仅为大致位置", "zh-TW": "未驗證 · 僅為大致位置" },
  walk:               { en: "walk",               "zh-CN": "步行",          "zh-TW": "步行" },
  away:               { en: "away",               "zh-CN": "外",            "zh-TW": "外" },
  confirmed:          { en: "verified",           "zh-CN": "已验证",        "zh-TW": "已驗證" },
  go:                 { en: "Go",                 "zh-CN": "导航",          "zh-TW": "導航" },
  beFirstToFind:      { en: "Be the first to find this place", "zh-CN": "成为第一个发现此地的人", "zh-TW": "成為第一個發現此地的人" },
  openInMaps:         { en: "Open in Maps",       "zh-CN": "在地图中打开",  "zh-TW": "在地圖中開啟" },
  appleMaps:          { en: "Apple Maps",         "zh-CN": "苹果地图",      "zh-TW": "Apple 地圖" },
  googleMaps:         { en: "Google Maps",        "zh-CN": "谷歌地图",      "zh-TW": "Google 地圖" },
  moreShotsOfSpot:    { en: "More shots of this spot", "zh-CN": "更多此地照片","zh-TW": "更多此地照片" },
  addYourShot:        { en: "Add your shot of this spot", "zh-CN": "添加你在此地的照片", "zh-TW": "新增你在此地的照片" },
  deletePost:         { en: "Delete post?",       "zh-CN": "删除帖子？",    "zh-TW": "刪除貼文？" },
  deleteCannotUndo:   { en: "This can't be undone.", "zh-CN": "此操作不可撤销。","zh-TW": "此操作無法復原。" },
  delete:             { en: "Delete",             "zh-CN": "删除",          "zh-TW": "刪除" },
  deleting:           { en: "Deleting...",        "zh-CN": "删除中...",     "zh-TW": "刪除中..." },
  signUpToSave:       { en: "Sign up to save posts","zh-CN": "注册后可收藏帖子","zh-TW": "註冊後可收藏貼文" },
  signUpToVerify:     { en: "Sign up to verify this place","zh-CN": "注册后可验证此地","zh-TW": "註冊後可驗證此地" },
  signUpToAdd:        { en: "Sign up to add a shot","zh-CN": "注册后可添加照片","zh-TW": "註冊後可新增照片" },

  // Profile (own)
  statVerified:       { en: "Verified",           "zh-CN": "已验证",        "zh-TW": "已驗證" },
  statCities:         { en: "Cities",             "zh-CN": "城市",          "zh-TW": "城市" },
  statFriends:        { en: "Friends",            "zh-CN": "好友",          "zh-TW": "好友" },
  uploaded:           { en: "Uploaded",           "zh-CN": "已上传",        "zh-TW": "已上傳" },
  saved:              { en: "Saved",              "zh-CN": "已收藏",        "zh-TW": "已收藏" },
  editProfile:        { en: "Edit profile",       "zh-CN": "编辑资料",      "zh-TW": "編輯資料" },
  shareProfile:       { en: "Share profile",      "zh-CN": "分享主页",      "zh-TW": "分享主頁" },
  noPostsYet:         { en: "No posts yet",       "zh-CN": "暂无帖子",      "zh-TW": "暫無貼文" },
  noPostsDesc:        { en: "You haven't uploaded anything yet.", "zh-CN": "你还没有上传任何内容。","zh-TW": "你還沒有上傳任何內容。" },
  noSavedPosts:       { en: "No saved posts",     "zh-CN": "暂无收藏",      "zh-TW": "暫無收藏" },
  noSavedDesc:        { en: "You haven't saved anything yet.", "zh-CN": "你还没有收藏任何内容。","zh-TW": "你還沒有收藏任何內容。" },

  // Profile (public)
  posts:              { en: "posts",              "zh-CN": "帖子",          "zh-TW": "貼文" },
  followers:          { en: "followers",          "zh-CN": "粉丝",          "zh-TW": "粉絲" },
  followingCount:     { en: "following",          "zh-CN": "关注",          "zh-TW": "關注" },
  follow:             { en: "Follow",             "zh-CN": "关注",          "zh-TW": "關注" },
  followingBtn:       { en: "Following",          "zh-CN": "已关注",        "zh-TW": "已關注" },
  userNotFound:       { en: "User not found",     "zh-CN": "用户不存在",    "zh-TW": "用戶不存在" },
  noUserPosts:        { en: "This user hasn't uploaded anything yet.", "zh-CN": "该用户还没有上传任何内容。","zh-TW": "該用戶還沒有上傳任何內容。" },

  // Edit profile
  editProfileTitle:   { en: "Edit profile",       "zh-CN": "编辑资料",      "zh-TW": "編輯資料" },
  namePlaceholder:    { en: "Name",               "zh-CN": "昵称",          "zh-TW": "暱稱" },
  bioPlaceholder:     { en: "Bio",                "zh-CN": "个人简介",      "zh-TW": "個人簡介" },
  bioHint:            { en: "Share your location, your favorite...", "zh-CN": "分享你的位置、你的最爱...", "zh-TW": "分享你的位置、你的最愛..." },
  saveChanges:        { en: "Save Changes",       "zh-CN": "保存更改",      "zh-TW": "儲存變更" },
  saving:             { en: "Saving...",          "zh-CN": "保存中...",     "zh-TW": "儲存中..." },
  account:            { en: "Account",            "zh-CN": "账号",          "zh-TW": "帳號" },

  // Friends
  friendsTitle:       { en: "Find Friends",       "zh-CN": "发现好友",      "zh-TW": "發現好友" },
  searchPeople:       { en: "Search by name…","zh-CN": "搜索名字…","zh-TW": "搜尋名字…" },
  searching:          { en: "Searching…",         "zh-CN": "搜索中…",       "zh-TW": "搜尋中…" },
  findPeopleTitle:    { en: "Find people on Vieuu","zh-CN": "在Vieuu上发现好友","zh-TW": "在Vieuu上發現好友" },
  findPeopleDesc:     { en: "Search by name to connect with friends", "zh-CN": "通过名字搜索好友", "zh-TW": "通過名字搜尋好友" },
  noUsersFound:       { en: "No users found",     "zh-CN": "未找到用户",    "zh-TW": "未找到用戶" },
  tryDifferentName:   { en: "Try a different name", "zh-CN": "换个名字试试", "zh-TW": "換個名字試試" },

  // Notifications
  notificationsTitle: { en: "Notifications",      "zh-CN": "通知",          "zh-TW": "通知" },
  allCaughtUp:        { en: "All caught up",      "zh-CN": "没有新通知",    "zh-TW": "沒有新通知" },
  noNewNotifications: { en: "You have no new notifications", "zh-CN": "暂无新通知", "zh-TW": "暫無新通知" },
  startedFollowing:   { en: "started following you","zh-CN": "开始关注了你", "zh-TW": "開始關注了你" },
  savedYourPost:      { en: "saved your post",    "zh-CN": "收藏了你的帖子","zh-TW": "收藏了你的貼文" },
  addedPerspective:   { en: "added a perspective to your post", "zh-CN": "在你的帖子添加了新视角", "zh-TW": "在你的貼文新增了視角" },
  interacted:         { en: "interacted with you","zh-CN": "与你互动了",    "zh-TW": "與你互動了" },
  justNow:            { en: "just now",           "zh-CN": "刚刚",          "zh-TW": "剛剛" },
  followBack:         { en: "Follow back",        "zh-CN": "回关",          "zh-TW": "回關" },

  // Edit post
  editPost:           { en: "Edit Post",          "zh-CN": "编辑帖子",      "zh-TW": "編輯貼文" },
  photo:              { en: "Photo",              "zh-CN": "照片",          "zh-TW": "照片" },
  photos:             { en: "Photos",             "zh-CN": "照片",          "zh-TW": "照片" },
  tapToRemove:        { en: "· tap ✕ to remove", "zh-CN": "· 点击 ✕ 删除", "zh-TW": "· 點擊 ✕ 刪除" },
  descriptionEdit:    { en: "Description (optional)", "zh-CN": "描述（可选）","zh-TW": "描述（選填）" },

  // Emoji sticker editor
  addStickerTitle:    { en: "Add Sticker",        "zh-CN": "添加贴纸",      "zh-TW": "新增貼紙" },
  addSticker:         { en: "Add sticker",        "zh-CN": "添加贴纸",      "zh-TW": "新增貼紙" },
  savingDots:         { en: "Saving…",            "zh-CN": "保存中…",       "zh-TW": "儲存中…" },

  // Google auth
  continueWithGoogle: { en: "Continue with Google", "zh-CN": "使用 Google 继续", "zh-TW": "使用 Google 繼續" },
  orDivider:          { en: "or",                 "zh-CN": "或",            "zh-TW": "或" },
  googleAuthError:    { en: "Google sign-in failed. Please try again.", "zh-CN": "Google 登录失败，请重试", "zh-TW": "Google 登入失敗，請再試一次" },
  // Location privacy
  hideExactLocation:      { en: "Hide exact location", "zh-CN": "隐藏精确位置", "zh-TW": "隱藏精確位置" },
  hideExactLocationDesc:  { en: "Others see the area (about 1 km), not the exact spot.", "zh-CN": "其他人只会看到大致区域（约 1 公里），看不到具体地点。", "zh-TW": "其他人只會看到大致區域（約 1 公里），看不到具體地點。" },
  privateLocationWarning: { en: "This looks like it could be a home or private address, so we've turned on Hide exact location. You can switch it off.", "zh-CN": "这里看起来可能是住宅或私人地址，已为你开启“隐藏精确位置”，你也可以关闭。", "zh-TW": "這裡看起來可能是住家或私人地址，已為你開啟「隱藏精確位置」，你也可以關閉。" },
  approximateArea:        { en: "Approximate area", "zh-CN": "大致区域", "zh-TW": "大致區域" },
  approximateAreaDesc:    { en: "The poster hid the exact spot. Shown within about 1 km.", "zh-CN": "发布者隐藏了具体地点，显示范围约 1 公里。", "zh-TW": "發布者隱藏了具體地點，顯示範圍約 1 公里。" },
  // Settings
  settings:               { en: "Settings", "zh-CN": "设置", "zh-TW": "設定" },
  logOut:                 { en: "Log out", "zh-CN": "退出登录", "zh-TW": "登出" },
  loggingOut:             { en: "Logging out…", "zh-CN": "正在退出…", "zh-TW": "正在登出…" },
  deleteAccount:          { en: "Delete account", "zh-CN": "删除账号", "zh-TW": "刪除帳號" },
  deleteAccountDesc:      { en: "Permanently deletes your posts, photos, followers and profile. This can't be undone.", "zh-CN": "将永久删除你的帖子、照片、关注和个人资料，且无法恢复。", "zh-TW": "將永久刪除你的貼文、照片、追蹤和個人資料，且無法復原。" },
  deleteAccountPrompt:    { en: "Type DELETE to confirm", "zh-CN": "输入 DELETE 以确认", "zh-TW": "輸入 DELETE 以確認" },
  deleteAccountButton:    { en: "Delete my account", "zh-CN": "永久删除我的账号", "zh-TW": "永久刪除我的帳號" },
  deletingAccount:        { en: "Deleting…", "zh-CN": "正在删除…", "zh-TW": "正在刪除…" },
  deleteAccountFailed:    { en: "Couldn't delete your account. Please try again.", "zh-CN": "删除账号失败，请重试。", "zh-TW": "刪除帳號失敗，請再試一次。" },
  // Cities
  citiesTitle:            { en: "Cities", "zh-CN": "城市", "zh-TW": "城市" },
  noCitiesYet:            { en: "No cities yet", "zh-CN": "还没有城市", "zh-TW": "還沒有城市" },
  noCitiesYetDesc:        { en: "Upload a post with a location to add your first city.", "zh-CN": "上传带位置的帖子，添加你的第一个城市。", "zh-TW": "上傳帶有位置的貼文，新增你的第一個城市。" },
  postsCount:             { en: "posts", "zh-CN": "篇帖子", "zh-TW": "篇貼文" },
  postCountOne:           { en: "post", "zh-CN": "篇帖子", "zh-TW": "篇貼文" },
  otherPlaces:            { en: "Other", "zh-CN": "其他", "zh-TW": "其他" },
  // Atlas and Guides
  atlasTitle:             { en: "Atlas", "zh-CN": "足迹地图", "zh-TW": "足跡地圖" },
  allCountries:           { en: "All", "zh-CN": "全部", "zh-TW": "全部" },
  nCity:                  { en: "{n} city", "zh-CN": "{n} 个城市", "zh-TW": "{n} 個城市" },
  nCities:                { en: "{n} cities", "zh-CN": "{n} 个城市", "zh-TW": "{n} 個城市" },
  nCountry:               { en: "{n} country", "zh-CN": "{n} 个国家/地区", "zh-TW": "{n} 個國家/地區" },
  nCountries:             { en: "{n} countries", "zh-CN": "{n} 个国家/地区", "zh-TW": "{n} 個國家/地區" },
  nShot:                  { en: "{n} shot", "zh-CN": "{n} 张照片", "zh-TW": "{n} 張照片" },
  nShots:                 { en: "{n} shots", "zh-CN": "{n} 张照片", "zh-TW": "{n} 張照片" },
  nStop:                  { en: "{n} stop", "zh-CN": "{n} 站", "zh-TW": "{n} 站" },
  nStops:                 { en: "{n} stops", "zh-CN": "{n} 站", "zh-TW": "{n} 站" },
  unitM:                  { en: "{n} m", "zh-CN": "{n} 米", "zh-TW": "{n} 公尺" },
  unitKm:                 { en: "{n} km", "zh-CN": "{n} 公里", "zh-TW": "{n} 公里" },
  walkMinutes:            { en: "about {n} min walk", "zh-CN": "步行约 {n} 分钟", "zh-TW": "步行約 {n} 分鐘" },
  guidesTab:              { en: "Guides", "zh-CN": "攻略", "zh-TW": "攻略" },
  postsTab:               { en: "Posts", "zh-CN": "帖子", "zh-TW": "貼文" },
  guideTitle:             { en: "{city} photo walk", "zh-CN": "{city}拍照路线", "zh-TW": "{city}拍照路線" },
  guideBy:                { en: "By {name}", "zh-CN": "{name} 的路线", "zh-TW": "{name} 的路線" },
  saveGuide:              { en: "Save guide", "zh-CN": "收藏路线", "zh-TW": "收藏路線" },
  savingGuide:            { en: "Saving…", "zh-CN": "正在收藏…", "zh-TW": "正在收藏…" },
  guideSaved:             { en: "Saved", "zh-CN": "已收藏", "zh-TW": "已收藏" },
  saveGuideFailed:        { en: "Couldn't save the guide. Please try again.", "zh-CN": "收藏失败，请重试。", "zh-TW": "收藏失敗，請再試一次。" },
  logInToSave:            { en: "Log in to save", "zh-CN": "登录后收藏", "zh-TW": "登入後收藏" },
  startPhotoWalk:         { en: "Start photo walk", "zh-CN": "开始拍照漫步", "zh-TW": "開始拍照漫步" },
  shareGuide:             { en: "Share guide", "zh-CN": "分享路线", "zh-TW": "分享路線" },
  walkTruncated:          { en: "Google Maps opens with the first 11 stops.", "zh-CN": "Google 地图只会打开前 11 站。", "zh-TW": "Google 地圖只會開啟前 11 站。" },
  longWalkHint:           { en: "Long route: you may want to take transit between some stops.", "zh-CN": "路线较长，部分路段可以考虑搭乘交通工具。", "zh-TW": "路線較長，部分路段可以考慮搭乘大眾運輸。" },
  eveningStop:            { en: "Best at sunset", "zh-CN": "适合日落时分", "zh-TW": "適合日落時分" },
  noGuidesYet:            { en: "No guides yet", "zh-CN": "还没有攻略", "zh-TW": "還沒有攻略" },
  noGuidesDesc:           { en: "Post 3 spots in one city and it becomes a photo walk others can follow.", "zh-CN": "在同一个城市发布 3 个地点，就会自动生成一条别人可以跟着走的拍照路线。", "zh-TW": "在同一個城市發布 3 個地點，就會自動生成一條別人可以跟著走的拍照路線。" },
  noUserGuides:           { en: "No city has 3 spots yet.", "zh-CN": "还没有城市满 3 个地点。", "zh-TW": "還沒有城市滿 3 個地點。" },
  guideNotFound:          { en: "This guide isn't available.", "zh-CN": "找不到这条路线。", "zh-TW": "找不到這條路線。" },
  bothShot:               { en: "You've both shot", "zh-CN": "你们都拍过", "zh-TW": "你們都拍過" },
  backToProfile:          { en: "Back to profile", "zh-CN": "返回主页", "zh-TW": "返回個人頁面" },
  // Report and block
  moreOptions:            { en: "More options", "zh-CN": "更多选项", "zh-TW": "更多選項" },
  reportPost:             { en: "Report post", "zh-CN": "举报帖子", "zh-TW": "檢舉貼文" },
  reportUser:             { en: "Report account", "zh-CN": "举报账号", "zh-TW": "檢舉帳號" },
  blockUser:              { en: "Block {name}", "zh-CN": "屏蔽 {name}", "zh-TW": "封鎖 {name}" },
  blockConfirmTitle:      { en: "Block {name}?", "zh-CN": "屏蔽 {name}？", "zh-TW": "封鎖 {name}？" },
  blockConfirmDesc:       { en: "You won't see each other's posts or profiles, and you'll stop following each other. They won't be told.", "zh-CN": "你们将看不到彼此的帖子和主页，并会互相取消关注。对方不会收到通知。", "zh-TW": "你們將看不到彼此的貼文和個人頁面，並會互相取消追蹤。對方不會收到通知。" },
  block:                  { en: "Block", "zh-CN": "屏蔽", "zh-TW": "封鎖" },
  blocking:               { en: "Blocking…", "zh-CN": "正在屏蔽…", "zh-TW": "正在封鎖…" },
  blockFailed:            { en: "Couldn't block. Please try again.", "zh-CN": "屏蔽失败，请重试。", "zh-TW": "封鎖失敗，請再試一次。" },
  unblock:                { en: "Unblock", "zh-CN": "取消屏蔽", "zh-TW": "解除封鎖" },
  blockedAccounts:        { en: "Blocked accounts", "zh-CN": "已屏蔽的账号", "zh-TW": "已封鎖的帳號" },
  noBlockedAccounts:      { en: "You haven't blocked anyone.", "zh-CN": "你还没有屏蔽任何人。", "zh-TW": "你還沒有封鎖任何人。" },
  reportWhy:              { en: "Why are you reporting this?", "zh-CN": "你为什么要举报？", "zh-TW": "你為什麼要檢舉？" },
  reasonSpam:             { en: "Spam or misleading", "zh-CN": "垃圾信息或误导", "zh-TW": "垃圾訊息或誤導" },
  reasonNudity:           { en: "Nudity or sexual content", "zh-CN": "裸露或色情内容", "zh-TW": "裸露或色情內容" },
  reasonHarassment:       { en: "Harassment or hate", "zh-CN": "骚扰或仇恨言论", "zh-TW": "騷擾或仇恨言論" },
  reasonViolence:         { en: "Violence or something dangerous", "zh-CN": "暴力或危险行为", "zh-TW": "暴力或危險行為" },
  reasonPrivacy:          { en: "Shows a private home or someone's location", "zh-CN": "暴露私人住所或他人位置", "zh-TW": "暴露私人住所或他人位置" },
  reasonCopyright:        { en: "Not their photo (copyright)", "zh-CN": "盗用他人照片（版权）", "zh-TW": "盜用他人照片（著作權）" },
  reasonOther:            { en: "Something else", "zh-CN": "其他", "zh-TW": "其他" },
  reportDetails:          { en: "Anything else we should know? (optional)", "zh-CN": "还有其他需要说明的吗？（选填）", "zh-TW": "還有其他需要說明的嗎？（選填）" },
  sendReport:             { en: "Send report", "zh-CN": "提交举报", "zh-TW": "送出檢舉" },
  sendingReport:          { en: "Sending…", "zh-CN": "正在提交…", "zh-TW": "正在送出…" },
  reportThanks:           { en: "Thanks for telling us. We'll review it.", "zh-CN": "感谢告知，我们会尽快审核。", "zh-TW": "感謝告知，我們會盡快審核。" },
  reportFailed:           { en: "Couldn't send the report. Please try again.", "zh-CN": "举报提交失败，请重试。", "zh-TW": "檢舉送出失敗，請再試一次。" },
  signUpToReport:         { en: "Sign up to report or block", "zh-CN": "注册后即可举报或屏蔽", "zh-TW": "註冊後即可檢舉或封鎖" },
  pageNotFound:           { en: "Page not found", "zh-CN": "页面不存在", "zh-TW": "找不到頁面" },
  modClose:               { en: "Close", "zh-CN": "关闭", "zh-TW": "關閉" },
  hiddenPostNotice:       { en: "This post is hidden while we review reports about it. Only you can see it.", "zh-CN": "此帖子因被举报正在审核，已暂时隐藏，只有你能看到。", "zh-TW": "此貼文因被檢舉正在審核，已暫時隱藏，只有你看得到。" },
  vieuuUser:              { en: "Vieuu user", "zh-CN": "Vieuu 用户", "zh-TW": "Vieuu 用戶" },
  // Moderation (admins)
  moderation:             { en: "Moderation", "zh-CN": "内容审核", "zh-TW": "內容審核" },
  modNoReports:           { en: "No open reports.", "zh-CN": "没有待处理的举报。", "zh-TW": "沒有待處理的檢舉。" },
  modHide:                { en: "Hide post", "zh-CN": "隐藏帖子", "zh-TW": "隱藏貼文" },
  modRestore:             { en: "Restore post", "zh-CN": "恢复帖子", "zh-TW": "恢復貼文" },
  modDismiss:             { en: "Dismiss", "zh-CN": "忽略", "zh-TW": "忽略" },
  modHidden:              { en: "Hidden", "zh-CN": "已隐藏", "zh-TW": "已隱藏" },
  modViewPost:            { en: "View post", "zh-CN": "查看帖子", "zh-TW": "查看貼文" },
  modAccountReport:       { en: "Account", "zh-CN": "账号", "zh-TW": "帳號" },
  modReportedBy:          { en: "Reported by {name}", "zh-CN": "举报人：{name}", "zh-TW": "檢舉人：{name}" },
  nReport:                { en: "{n} report", "zh-CN": "{n} 条举报", "zh-TW": "{n} 則檢舉" },
  nReports:               { en: "{n} reports", "zh-CN": "{n} 条举报", "zh-TW": "{n} 則檢舉" },
  // Legal
  legal:                  { en: "Legal", "zh-CN": "法律信息", "zh-TW": "法律資訊" },
  privacyPolicy:          { en: "Privacy policy", "zh-CN": "隐私政策", "zh-TW": "隱私權政策" },
  termsOfUse:             { en: "Terms of use", "zh-CN": "使用条款", "zh-TW": "使用條款" },
  lastUpdated:            { en: "Last updated {date}", "zh-CN": "最后更新：{date}", "zh-TW": "最後更新：{date}" },
  signupAgreeStart:       { en: "By signing up, you agree to the ", "zh-CN": "注册即表示你同意", "zh-TW": "註冊即表示你同意" },
  signupAgreeAnd:         { en: " and the ", "zh-CN": "和", "zh-TW": "和" },
  signupAgreeEnd:         { en: ". You must be 13 or older.", "zh-CN": "。你必须年满 13 岁。", "zh-TW": "。你必須年滿 13 歲。" },
} satisfies Record<string, UIEntry>;

export type UITextKey = keyof typeof UI_TEXT;

export function t(key: UITextKey, lang: Language): string {
  const entry = UI_TEXT[key];
  return entry[lang] ?? entry.en;
}
