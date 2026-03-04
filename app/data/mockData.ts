// ─── New Interfaces ─────────────────────────────────────────────────────────

export interface Review {
  id: string;
  userId: string;
  userName: string;
  avatar: string;
  rating: number;
  title: string;
  content: string;
  createdAt: string;
  helpful: number;
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  avatar: string;
  content: string;
  createdAt: string;
  replies?: Comment[];
}

export interface WishlistItem {
  productId: string;
  addedAt: string;
}

export interface Notification {
  id: string;
  type: "order" | "booking" | "system" | "promotion";
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  link?: string;
}

// ─── Photography Portfolio Mock Data ───────────────────────────────────────

export const HERO_IMAGES = {
  main: "https://images.unsplash.com/photo-1676302530087-0ce57512155c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFtYXRpYyUyMGxhbmRzY2FwZSUyMHBob3RvZ3JhcGh5JTIwZ29sZGVuJTIwaG91cnxlbnwxfHx8fDE3NzI1OTgyMTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
  about: "https://images.unsplash.com/photo-1587403098488-f1fc1149b1b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90b2dyYXBoZXIlMjBjYW1lcmElMjBwcm9mZXNzaW9uYWwlMjB3b3JrfGVufDF8fHx8MTc3MjU5ODIxOXww&ixlib=rb-4.1.0&q=80&w=1080",
};

export type PhotoCategory = "全部" | "婚禮" | "人像" | "風景" | "街拍" | "美食" | "建築" | "新生兒";

export interface Photo {
  id: string;
  title: string;
  category: PhotoCategory;
  url: string;
  width: number;
  height: number;
  camera: string;
  lens: string;
  aperture: string;
  shutter: string;
  iso: number;
  location: string;
  takenAt: string;
  price?: number;
  description?: string;
}

export const portfolioPhotos: Photo[] = [
  {
    id: "p1",
    title: "黃昏婚禮",
    category: "婚禮",
    url: "https://images.unsplash.com/photo-1766910699280-a11e240dcd67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcGhvdG9ncmFwaHklMjBjb3VwbGUlMjByb21hbnRpY3xlbnwxfHx8fDE3NzI1MDcyNzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    width: 1080, height: 720,
    camera: "Sony A7R V", lens: "85mm f/1.4", aperture: "f/1.4", shutter: "1/500s", iso: 200,
    location: "台北大安區", takenAt: "2024-10-15", price: 2800,
    description: "夕陽西下，最美的時刻。"
  },
  {
    id: "p2",
    title: "都市人像",
    category: "人像",
    url: "https://images.unsplash.com/photo-1706824261828-6127b3beb64d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHBob3RvZ3JhcGh5JTIwc3R1ZGlvJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3MjUzNDc2Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    width: 1080, height: 1350,
    camera: "Canon R5", lens: "50mm f/1.2", aperture: "f/1.2", shutter: "1/200s", iso: 400,
    location: "台北信義區", takenAt: "2024-11-02", price: 1500,
    description: "光影交錯的都市美感。"
  },
  {
    id: "p3",
    title: "晨霧山嵐",
    category: "風景",
    url: "https://images.unsplash.com/photo-1683221704109-acdeb0883037?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBsYW5kc2NhcGUlMjBtb3VudGFpbnMlMjBmb2d8ZW58MXx8fHwxNzcyNTk4MjE5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    width: 1080, height: 720,
    camera: "Nikon Z9", lens: "24-70mm f/2.8", aperture: "f/8", shutter: "1/60s", iso: 100,
    location: "阿里山國家風景區", takenAt: "2024-09-20", price: 3200,
    description: "台灣山林最純粹的美。"
  },
  {
    id: "p4",
    title: "街頭漫步",
    category: "街拍",
    url: "https://images.unsplash.com/photo-1665173676725-bddde19cd5fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXQlMjBwaG90b2dyYXBoeSUyMHVyYmFuJTIwYmxhY2slMjB3aGl0ZXxlbnwxfHx8fDE3NzI1MTkwMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    width: 1080, height: 810,
    camera: "Fuji X-T5", lens: "35mm f/2", aperture: "f/5.6", shutter: "1/1000s", iso: 800,
    location: "台北萬華區", takenAt: "2024-08-05", price: 1200,
    description: "城市的脈搏，人的故事。"
  },
  {
    id: "p5",
    title: "花卉儀式",
    category: "婚禮",
    url: "https://images.unsplash.com/photo-1759954644705-66847f630337?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG9yYWwlMjBhcnJhbmdlbWVudCUyMGNlcmVtb255JTIwZGVjb3JhdGlvbnxlbnwxfHx8fDE3NzI1OTgyMjF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    width: 1080, height: 720,
    camera: "Sony A7R V", lens: "24mm f/1.4", aperture: "f/2.8", shutter: "1/250s", iso: 320,
    location: "新竹煙波大飯店", takenAt: "2024-12-01", price: 2200,
    description: "繁花似錦，愛在此刻。"
  },
  {
    id: "p6",
    title: "新生喜悅",
    category: "新生兒",
    url: "https://images.unsplash.com/photo-1760633549190-6f184e88d640?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXdib3JuJTIwYmFieSUyMHBob3RvZ3JhcGh5JTIwc29mdCUyMGxpZ2h0fGVufDF8fHx8MTc3MjU5ODIyMnww&ixlib=rb-4.1.0&q=80&w=1080",
    width: 1080, height: 1080,
    camera: "Canon R5", lens: "85mm f/1.8", aperture: "f/1.8", shutter: "1/160s", iso: 640,
    location: "台中攝影棚", takenAt: "2024-11-18", price: 1800,
    description: "生命中最美的開始。"
  },
  {
    id: "p7",
    title: "美饌藝術",
    category: "美食",
    url: "https://images.unsplash.com/photo-1757358976795-280d3b44bc41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcGhvdG9ncmFwaHklMjByZXN0YXVyYW50JTIwZ291cm1ldHxlbnwxfHx8fDE3NzI1NDU1OTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    width: 1080, height: 810,
    camera: "Nikon Z9", lens: "Macro 105mm", aperture: "f/4", shutter: "1/125s", iso: 200,
    location: "台北大安區", takenAt: "2024-07-25", price: 980,
    description: "視覺與味覺的雙重饗宴。"
  },
  {
    id: "p8",
    title: "夜城光語",
    category: "建築",
    url: "https://images.unsplash.com/photo-1765219311015-31ba1c260e83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5c2NhcGUlMjBuaWdodCUyMGxpZ2h0cyUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NzI1OTgyMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    width: 1080, height: 720,
    camera: "Sony A7R V", lens: "16-35mm f/2.8", aperture: "f/11", shutter: "15s", iso: 100,
    location: "高雄85大樓", takenAt: "2024-06-10", price: 2500,
    description: "城市在夜幕下閃耀。"
  },
  {
    id: "p9",
    title: "金色草原",
    category: "風景",
    url: "https://images.unsplash.com/photo-1676302530087-0ce57512155c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFtYXRpYyUyMGxhbmRzY2FwZSUyMHBob3RvZ3JhcGh5JTIwZ29sZGVuJTIwaG91cnxlbnwxfHx8fDE3NzI1OTgyMTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    width: 1920, height: 1080,
    camera: "Nikon Z9", lens: "70-200mm f/2.8", aperture: "f/5.6", shutter: "1/400s", iso: 200,
    location: "台東池上", takenAt: "2024-10-05", price: 3500,
    description: "秋天最後的溫柔。"
  },
];

// ─── Blog Posts ──────────────────────────────────────────────────────────────

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  authorAvatar: string;
  publishedAt: string;
  readTime: number;
  tags: string[];
  category: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "b1",
    title: "如何在婚禮攝影中捕捉最真實的情感",
    slug: "how-to-capture-emotions-in-wedding-photography",
    excerpt: "婚禮攝影不僅是記錄，更是感受。本文分享十年婚禮攝影的心得，教你如何在最重要的時刻按下快門。",
    content: `婚禮攝影是一門藝術，也是一份責任。每一對新人都期待著那一天被完美記錄。

## 事前準備的重要性

在婚禮當天，時間就是一切。提前與新人見面，了解他們的故事、偏好和婚禮流程，是成功的第一步。

## 光線的掌握

婚禮場地各異，從金碧輝煌的宴會廳到戶外的自然草地。學會在不同光線條件下工作，是專業婚禮攝影師必備的技能。

## 抓住情感瞬間

最珍貴的照片往往不是擺拍的，而是那些自然流露的情感瞬間——新郎看到新娘的第一眼、父親牽著女兒走向禮堂、賓客們真心的笑容。

## 後製的哲學

好的後製應該是加分，而非改變照片的本質。保留色彩的真實感，讓照片自然地說故事。`,
    coverImage: "https://images.unsplash.com/photo-1766910699280-a11e240dcd67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcGhvdG9ncmFwaHklMjBjb3VwbGUlMjByb21hbnRpY3xlbnwxfHx8fDE3NzI1MDcyNzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    author: "陳光影",
    authorAvatar: "https://images.unsplash.com/photo-1587403098488-f1fc1149b1b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100",
    publishedAt: "2024-11-15",
    readTime: 8,
    tags: ["婚禮攝影", "攝影技巧", "情感"],
    category: "攝影技巧",
  },
  {
    id: "b2",
    title: "2024 最推薦的旅拍目的地：台灣篇",
    slug: "2024-best-travel-photography-destinations-taiwan",
    excerpt: "從北到南，台灣有無數讓攝影師心動的場景。這份精選清單幫你在下次旅行中找到最佳拍攝地點。",
    content: `台灣是個寶藏，每個角落都值得拿起相機。

## 北部推薦

**九份老街**：雨後的石階、紅燈籠與茶館，是電影感場景的絕佳選擇。
**北投溫泉**：晨霧中的溫泉區，夢幻而神秘。

## 中部推薦

**清境農場**：雲霧繚繞的歐式風情，讓人忘記身在台灣。
**日月潭**：四季皆宜，清晨的湖面倒映最為迷人。

## 南部推薦

**墾丁**：藍天白雲與碧海，是風景攝影的天堂。
**高雄港**：夜晚的燈光倒影，展現了這座城市的活力。`,
    coverImage: "https://images.unsplash.com/photo-1683221704109-acdeb0883037?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBsYW5kc2NhcGUlMjBtb3VudGFpbnMlMjBmb2d8ZW58MXx8fHwxNzcyNTk4MjE5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    author: "陳光影",
    authorAvatar: "https://images.unsplash.com/photo-1587403098488-f1fc1149b1b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100",
    publishedAt: "2024-10-28",
    readTime: 6,
    tags: ["旅行攝影", "台灣", "拍攝地點"],
    category: "旅行攝影",
  },
  {
    id: "b3",
    title: "人像攝影：自然光的100種用法",
    slug: "portrait-photography-natural-light-guide",
    excerpt: "自然光是最美麗也最難掌握的光源。掌握黃金時段、窗光與反光板的技巧，讓你的人像作品大幅提升。",
    content: `光是攝影的靈魂，人像攝影尤其如此。

## 黃金時段的魔力

日出後一小時和日落前一小時，光線柔和而溫暖，是拍攝人像的最佳時機。

## 窗光的運用

在室內，窗光是最好的天然柔光箱。側光可以營造戲劇感，正面柔光則顯得清新自然。

## 陰天是好天氣

很多攝影師害怕陰天，但陰天的漫射光均勻柔和，非常適合拍攝細膩的人像。

## 反光板的技巧

一塊簡單的反光板就能解決很多光線問題。白色面柔和，銀色面有力，金色面溫暖。`,
    coverImage: "https://images.unsplash.com/photo-1706824261828-6127b3beb64d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHBob3RvZ3JhcGh5JTIwc3R1ZGlvJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3MjUzNDc2Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    author: "陳光影",
    authorAvatar: "https://images.unsplash.com/photo-1587403098488-f1fc1149b1b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100",
    publishedAt: "2024-09-12",
    readTime: 10,
    tags: ["人像攝影", "光線技巧", "自然光"],
    category: "攝影技巧",
  },
  {
    id: "b4",
    title: "Lightroom Presets 使用指南：讓你的照片風格統一",
    slug: "lightroom-presets-guide-consistent-style",
    excerpt: "Presets 是快速建立個人風格的利器。這篇文章帶你了解如何選擇和自訂適合自己的 Presets。",
    content: `使用 Lightroom Presets 可以大幅提升後製效率，同時保持作品的風格一致性。

## 什麼是 Presets？

Presets 是預設的後製設定，一鍵套用即可達到特定的色調效果。

## 如何選擇適合的 Presets？

首先確定你想要的風格：是清新的日系風、溫暖的電影感、還是冷酷的城市風？

## 自訂你的 Presets

好的 Presets 只是起點，根據每張照片的具體情況微調，才能達到最好的效果。

## 建立個人風格包

整理出屬於自己的 10-15 個核心 Presets，覆蓋各種場景，就是你的個人風格包。`,
    coverImage: "https://images.unsplash.com/photo-1621784680822-4b05e46b2c66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90b2dyYXBoeSUyMHByZXNldCUyMGxpZ2h0cm9vbSUyMGVkaXRpbmd8ZW58MXx8fHwxNzcyNTk4MjIzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    author: "陳光影",
    authorAvatar: "https://images.unsplash.com/photo-1587403098488-f1fc1149b1b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100",
    publishedAt: "2024-08-30",
    readTime: 7,
    tags: ["Lightroom", "Presets", "後製技巧"],
    category: "後製技巧",
  },
  {
    id: "b5",
    title: "商業攝影的報價藝術",
    slug: "commercial-photography-pricing-guide",
    excerpt: "不知道如何定價一直是攝影師的痛點。本文提供一套系統化的報價方法，讓你自信面對商業案件。",
    content: `定價是攝影師最頭痛的問題之一，但只要掌握正確的方法，就能做到公平且有競爭力的報價。

## 了解成本結構

設備折舊、軟體訂閱、工作室租金、交通費用——把所有成本列清楚，才能確保不虧本。

## 計算時間價值

拍攝時間只是整個工作流程的一部分，前期溝通、拍攝準備、後製時間都需要計入。

## 市場定位

了解你的競爭對手定價，找到自己的市場定位：是高端精品服務，還是大眾市場？

## 差異化溢價

你的獨特風格、豐富經驗和優質服務，都是定價的依據。不要害怕收取應得的費用。`,
    coverImage: "https://images.unsplash.com/photo-1552983622-247316524b99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwYXJ0JTIwcHJpbnQlMjB3YWxsJTIwZ2FsbGVyeSUyMG11c2V1bXxlbnwxfHx8fDE3NzI1OTgyMjN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    author: "陳光影",
    authorAvatar: "https://images.unsplash.com/photo-1587403098488-f1fc1149b1b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100",
    publishedAt: "2024-07-20",
    readTime: 9,
    tags: ["商業攝影", "定價", "攝影經營"],
    category: "攝影經營",
  },
  {
    id: "b6",
    title: "街拍的美學：從無形中尋找有形",
    slug: "street-photography-aesthetics",
    excerpt: "街拍不需要設備最好，需要的是敏銳的觀察力和按下快門的勇氣。這篇分享街拍的核心美學。",
    content: `街拍是最純粹的攝影形式，沒有模特、沒有布景，只有你和這個真實的世界。

## 觀察先於拍攝

在舉起相機之前，先花時間觀察你的環境。光線、陰影、人流，都是你的素材。

## 幾何與構圖

城市是幾何形狀的集合。找到有趣的線條、對稱與對比，是構圖的核心。

## 與陌生人的距離

靠近你的拍攝對象，但要尊重他們。一個真誠的微笑往往能打開很多門。

## 故事性

最好的街拍照片能讓人感受到一個故事，哪怕只是一瞬間的情緒流露。`,
    coverImage: "https://images.unsplash.com/photo-1665173676725-bddde19cd5fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXQlMjBwaG90b2dyYXBoeSUyMHVyYmFuJTIwYmxhY2slMjB3aGl0ZXxlbnwxfHx8fDE3NzI1MTkwMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    author: "陳光影",
    authorAvatar: "https://images.unsplash.com/photo-1587403098488-f1fc1149b1b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100",
    publishedAt: "2024-06-18",
    readTime: 5,
    tags: ["街拍", "攝影美學", "城市"],
    category: "攝影技巧",
  },
];

// ─── Products ─────────────────────────────────────────────────────────────────

export type ProductType = "digital_photo" | "preset" | "print" | "course" | "bundle";

export interface ProductVariant {
  id: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  license?: string;
  size?: string;
  format?: string;
}

export interface Product {
  id: string;
  type: ProductType;
  title: string;
  shortDescription: string;
  description: string;
  coverImage: string;
  images: string[];
  basePrice: number;
  compareAtPrice?: number;
  currency: string;
  tags: string[];
  category: string;
  variants: ProductVariant[];
  isNew?: boolean;
  isFeatured?: boolean;
  rating: number;
  reviewCount: number;
}

export const products: Product[] = [
  {
    id: "prod1",
    type: "digital_photo",
    title: "婚禮黃昏組圖（5張）",
    shortDescription: "精選5張婚禮黃昏最美瞬間，高解析度數位檔案",
    description: "這組照片包含婚禮當天最動人的5個黃昏瞬間，每張照片均以最高解析度輸出，適合輸出成大型掛畫或作為數位典藏。",
    coverImage: "https://images.unsplash.com/photo-1766910699280-a11e240dcd67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcGhvdG9ncmFwaHklMjBjb3VwbGUlMjByb21hbnRpY3xlbnwxfHx8fDE3NzI1MDcyNzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    images: [
      "https://images.unsplash.com/photo-1766910699280-a11e240dcd67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcGhvdG9ncmFwaHklMjBjb3VwbGUlMjByb21hbnRpY3xlbnwxfHx8fDE3NzI1MDcyNzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1759954644705-66847f630337?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG9yYWwlMjBhcnJhbmdlbWVudCUyMGNlcmVtb255JTIwZGVjb3JhdGlvbnxlbnwxfHx8fDE3NzI1OTgyMjF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    basePrice: 4800,
    currency: "TWD",
    tags: ["婚禮", "數位照片", "黃昏"],
    category: "數位照片",
    variants: [
      { id: "v1a", name: "個人授權", price: 4800, license: "personal" },
      { id: "v1b", name: "商業授權", price: 9600, compareAtPrice: 12000, license: "commercial" },
    ],
    isFeatured: true,
    rating: 4.9,
    reviewCount: 23,
  },
  {
    id: "prod2",
    type: "preset",
    title: "台灣風景 Lightroom Preset Pack",
    shortDescription: "20個專為台灣自然風光設計的Lightroom預設",
    description: "這套 Preset 包含20個精心調製的風格，涵蓋晨霧山嵐、黃昏金時、夜色霓虹等台灣經典場景。支援 Lightroom Classic 及 Lightroom CC。",
    coverImage: "https://images.unsplash.com/photo-1621784680822-4b05e46b2c66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90b2dyYXBoeSUyMHByZXNldCUyMGxpZ2h0cm9vbSUyMGVkaXRpbmd8ZW58MXx8fHwxNzcyNTk4MjIzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    images: [
      "https://images.unsplash.com/photo-1621784680822-4b05e46b2c66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90b2dyYXBoeSUyMHByZXNldCUyMGxpZ2h0cm9vbSUyMGVkaXRpbmd8ZW58MXx8fHwxNzcyNTk4MjIzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1683221704109-acdeb0883037?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBsYW5kc2NhcGUlMjBtb3VudGFpbnMlMjBmb2d8ZW58MXx8fHwxNzcyNTk4MjE5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    basePrice: 1200,
    compareAtPrice: 1800,
    currency: "TWD",
    tags: ["Lightroom", "Preset", "風景"],
    category: "Presets",
    variants: [
      { id: "v2a", name: "標準版 (20 Presets)", price: 1200, format: "XMP+DNG" },
      { id: "v2b", name: "完整版 (20 Presets + 教學影片)", price: 1800, compareAtPrice: 2400, format: "XMP+DNG+MP4" },
    ],
    isNew: true,
    isFeatured: true,
    rating: 4.8,
    reviewCount: 47,
  },
  {
    id: "prod3",
    type: "print",
    title: "山嵐Fine Art 藝術輸出",
    shortDescription: "頂級藝術紙輸出，呈現台灣山林最純粹的美",
    description: "使用德國 Hahnemühle 藝術紙張，以顏料墨水輸出，色彩深邃耐久，適合作為居家裝飾或收藏品。每幅作品均附有作者簽名證書。",
    coverImage: "https://images.unsplash.com/photo-1552983622-247316524b99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwYXJ0JTIwcHJpbnQlMjB3YWxsJTIwZ2FsbGVyeSUyMG11c2V1bXxlbnwxfHx8fDE3NzI1OTgyMjN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    images: [
      "https://images.unsplash.com/photo-1552983622-247316524b99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwYXJ0JTIwcHJpbnQlMjB3YWxsJTIwZ2FsbGVyeSUyMG11c2V1bXxlbnwxfHx8fDE3NzI1OTgyMjN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1683221704109-acdeb0883037?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBsYW5kc2NhcGUlMjBtb3VudGFpbnMlMjBmb2d8ZW58MXx8fHwxNzcyNTk4MjE5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    basePrice: 3200,
    currency: "TWD",
    tags: ["藝術輸出", "掛畫", "風景"],
    category: "實體商品",
    variants: [
      { id: "v3a", name: '20×30cm', price: 3200, size: "20x30" },
      { id: "v3b", name: '40×60cm', price: 5800, compareAtPrice: 6500, size: "40x60" },
      { id: "v3c", name: '60×90cm', price: 9800, size: "60x90" },
    ],
    isFeatured: true,
    rating: 5.0,
    reviewCount: 12,
  },
  {
    id: "prod4",
    type: "course",
    title: "婚禮攝影實戰課程",
    shortDescription: "從新手到職業攝影師的完整婚禮攝影課程",
    description: "這套課程包含12小時的影片教學，涵蓋婚禮攝影的完整流程：前期溝通、拍攝技巧、後製工作流程、客戶交付。適合有基礎攝影知識的學員。",
    coverImage: "https://images.unsplash.com/photo-1759954644705-66847f630337?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG9yYWwlMjBhcnJhbmdlbWVudCUyMGNlcmVtb255JTIwZGVjb3JhdGlvbnxlbnwxfHx8fDE3NzI1OTgyMjF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    images: [
      "https://images.unsplash.com/photo-1759954644705-66847f630337?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG9yYWwlMjBhcnJhbmdlbWVudCUyMGNlcmVtb255JTIwZGVjb3JhdGlvbnxlbnwxfHx8fDE3NzI1OTgyMjF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    basePrice: 6800,
    compareAtPrice: 9800,
    currency: "TWD",
    tags: ["課程", "婚禮攝影", "教學"],
    category: "課程",
    variants: [
      { id: "v4a", name: "基礎版（影片+講義）", price: 6800, format: "MP4+PDF" },
      { id: "v4b", name: "進階版（含一對一線上指導）", price: 12800, compareAtPrice: 16800, format: "MP4+PDF+線上諮詢" },
    ],
    isNew: true,
    rating: 4.7,
    reviewCount: 31,
  },
  {
    id: "prod5",
    type: "digital_photo",
    title: "城市夜景系列（3張）",
    shortDescription: "台灣城市夜景，光與影的完美對話",
    description: "精選台灣三大城市（台北、台中、高雄）的夜景作品，每張均以RAW格式後製，色彩還原精準，適合作為辦公室或公共空間裝飾。",
    coverImage: "https://images.unsplash.com/photo-1765219311015-31ba1c260e83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5c2NhcGUlMjBuaWdodCUyMGxpZ2h0cyUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NzI1OTgyMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    images: [
      "https://images.unsplash.com/photo-1765219311015-31ba1c260e83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5c2NhcGUlMjBuaWdodCUyMGxpZ2h0cyUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NzI1OTgyMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    basePrice: 2800,
    currency: "TWD",
    tags: ["夜景", "城市", "數位照片"],
    category: "數位照片",
    variants: [
      { id: "v5a", name: "個人授權", price: 2800, license: "personal" },
      { id: "v5b", name: "商業授權", price: 5600, license: "commercial" },
    ],
    rating: 4.6,
    reviewCount: 18,
  },
  {
    id: "prod6",
    type: "bundle",
    title: "攝影師全套資源包",
    shortDescription: "Presets + 課程 + 素材一次擁有，最超值的選擇",
    description: "包含台灣風景 Preset Pack、婚禮攝影課程精華版、以及5張精選數位照片個人授權，是性價比最高的攝影師資源包。",
    coverImage: "https://images.unsplash.com/photo-1676302530087-0ce57512155c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFtYXRpYyUyMGxhbmRzY2FwZSUyMHBob3RvZ3JhcGh5JTIwZ29sZGVuJTIwaG91cnxlbnwxfHx8fDE3NzI1OTgyMTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    images: [
      "https://images.unsplash.com/photo-1676302530087-0ce57512155c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFtYXRpYyUyMGxhbmRzY2FwZSUyMHBob3RvZ3JhcGh5JTIwZ29sZGVuJTIwaG91cnxlbnwxfHx8fDE3NzI1OTgyMTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    basePrice: 7800,
    compareAtPrice: 12800,
    currency: "TWD",
    tags: ["組合包", "超值", "攝影師"],
    category: "組合包",
    variants: [
      { id: "v6a", name: "全套資源包", price: 7800, compareAtPrice: 12800 },
    ],
    isFeatured: true,
    isNew: true,
    rating: 4.9,
    reviewCount: 8,
  },
];

// ─── Product Reviews ─────────────────────────────────────────────────────────

export const productReviews: Record<string, Review[]> = {
  prod1: [
    { id: "rv1", userId: "u2", userName: "林小雅", avatar: "https://i.pravatar.cc/100?img=47", rating: 5, title: "超美的婚禮照片", content: "照片品質非常高，每一張都充滿故事感。色調溫暖自然，完全超出預期。", createdAt: "2024-11-20", helpful: 8 },
    { id: "rv2", userId: "u3", userName: "張建宏", avatar: "https://i.pravatar.cc/100?img=52", rating: 5, title: "值得購買", content: "解析度很高，放大輸出後依然清晰。非常適合作為家中掛畫。", createdAt: "2024-11-15", helpful: 5 },
    { id: "rv3", userId: "u4", userName: "王怡君", avatar: "https://i.pravatar.cc/100?img=32", rating: 4, title: "很棒的作品", content: "照片整體很滿意，只是希望能多幾張不同角度的。", createdAt: "2024-10-28", helpful: 3 },
  ],
  prod2: [
    { id: "rv4", userId: "u4", userName: "王怡君", avatar: "https://i.pravatar.cc/100?img=32", rating: 5, title: "超好用的Preset", content: "調色效果非常自然，特別適合台灣的風景。教學影片也很詳細，新手也能快速上手。", createdAt: "2024-10-15", helpful: 12 },
    { id: "rv5", userId: "u5", userName: "陳志明", avatar: "https://i.pravatar.cc/100?img=68", rating: 5, title: "CP值超高", content: "20個Preset每個都很實用，風格統一又各有特色。", createdAt: "2024-09-20", helpful: 9 },
    { id: "rv6", userId: "u6", userName: "吳美玲", avatar: "https://i.pravatar.cc/100?img=23", rating: 4, title: "不錯的選擇", content: "整體品質很好，部分Preset在室內照片效果稍弱。", createdAt: "2024-09-10", helpful: 4 },
  ],
  prod3: [
    { id: "rv7", userId: "u2", userName: "林小雅", avatar: "https://i.pravatar.cc/100?img=47", rating: 5, title: "藝術品等級", content: "紙張質感非常好，色彩還原度高。掛在客廳每天看都很療癒。", createdAt: "2024-11-01", helpful: 6 },
    { id: "rv8", userId: "u3", userName: "張建宏", avatar: "https://i.pravatar.cc/100?img=52", rating: 5, title: "送禮首選", content: "買了40×60cm送父母，他們非常喜歡。包裝也很用心。", createdAt: "2024-10-20", helpful: 7 },
  ],
  prod4: [
    { id: "rv9", userId: "u5", userName: "陳志明", avatar: "https://i.pravatar.cc/100?img=68", rating: 5, title: "改變了我的職業", content: "課程內容非常扎實，從入門到進階都有涵蓋。上完課後接到了第一個婚禮案子！", createdAt: "2024-08-28", helpful: 15 },
    { id: "rv10", userId: "u6", userName: "吳美玲", avatar: "https://i.pravatar.cc/100?img=23", rating: 4, title: "內容豐富", content: "教學品質很高，老師很有耐心。希望未來能出進階版課程。", createdAt: "2024-08-15", helpful: 8 },
  ],
  prod5: [
    { id: "rv11", userId: "u3", userName: "張建宏", avatar: "https://i.pravatar.cc/100?img=52", rating: 5, title: "夜景超美", content: "三張城市夜景都很有意境，掛在辦公室同事都稱讚。", createdAt: "2024-11-05", helpful: 4 },
    { id: "rv12", userId: "u4", userName: "王怡君", avatar: "https://i.pravatar.cc/100?img=32", rating: 4, title: "品質不錯", content: "照片清晰度很高，光影效果很棒。", createdAt: "2024-10-10", helpful: 2 },
  ],
  prod6: [
    { id: "rv13", userId: "u5", userName: "陳志明", avatar: "https://i.pravatar.cc/100?img=68", rating: 5, title: "超值組合包", content: "一次擁有Preset、課程和照片，CP值爆表！", createdAt: "2024-12-01", helpful: 10 },
    { id: "rv14", userId: "u2", userName: "林小雅", avatar: "https://i.pravatar.cc/100?img=47", rating: 5, title: "強力推薦", content: "所有資源品質都很高，省了很多分開買的錢。", createdAt: "2024-11-28", helpful: 6 },
  ],
};

// ─── Blog Comments ──────────────────────────────────────────────────────────

export const blogComments: Record<string, Comment[]> = {
  b1: [
    {
      id: "c1", userId: "u2", userName: "林小雅", avatar: "https://i.pravatar.cc/100?img=47",
      content: "非常實用的文章！我正在準備婚禮，這些建議讓我對攝影師的工作有更深的了解。",
      createdAt: "2024-11-18T10:30:00Z",
      replies: [
        { id: "c1r1", userId: "u1", userName: "陳光影", avatar: "https://i.pravatar.cc/100?img=11", content: "謝謝你的留言！祝你婚禮順利，如果有攝影方面的問題歡迎隨時聯絡。", createdAt: "2024-11-18T14:00:00Z" },
      ],
    },
    {
      id: "c2", userId: "u5", userName: "陳志明", avatar: "https://i.pravatar.cc/100?img=68",
      content: "上完老師的課程後再看這篇文章，更有感觸了。情感瞬間真的是婚禮攝影的精髓。",
      createdAt: "2024-11-20T09:15:00Z",
      replies: [],
    },
    {
      id: "c3", userId: "u4", userName: "王怡君", avatar: "https://i.pravatar.cc/100?img=32",
      content: "後製哲學那段說得太好了！保持真實感確實是最重要的。",
      createdAt: "2024-11-22T16:45:00Z",
    },
  ],
  b2: [
    {
      id: "c4", userId: "u3", userName: "張建宏", avatar: "https://i.pravatar.cc/100?img=52",
      content: "九份老街確實是拍照聖地！推薦清晨去，人少光線又美。",
      createdAt: "2024-11-01T08:20:00Z",
      replies: [
        { id: "c4r1", userId: "u1", userName: "陳光影", avatar: "https://i.pravatar.cc/100?img=11", content: "完全同意！清晨的九份有種獨特的寧靜美感。", createdAt: "2024-11-01T11:30:00Z" },
      ],
    },
    {
      id: "c5", userId: "u6", userName: "吳美玲", avatar: "https://i.pravatar.cc/100?img=23",
      content: "期待出日本篇和韓國篇！",
      createdAt: "2024-11-05T14:10:00Z",
    },
  ],
  b3: [
    {
      id: "c6", userId: "u5", userName: "陳志明", avatar: "https://i.pravatar.cc/100?img=68",
      content: "窗光運用那段我試了幾次，效果真的很棒！謝謝老師的分享。",
      createdAt: "2024-09-15T13:00:00Z",
      replies: [
        { id: "c6r1", userId: "u1", userName: "陳光影", avatar: "https://i.pravatar.cc/100?img=11", content: "很開心對你有幫助！窗光是最經濟實惠的柔光箱，多練習就會越來越上手。", createdAt: "2024-09-15T18:00:00Z" },
      ],
    },
    {
      id: "c7", userId: "u2", userName: "林小雅", avatar: "https://i.pravatar.cc/100?img=47",
      content: "陰天拍出來的人像真的超好看，以前都不知道！",
      createdAt: "2024-09-18T10:45:00Z",
    },
  ],
  b4: [
    {
      id: "c8", userId: "u4", userName: "王怡君", avatar: "https://i.pravatar.cc/100?img=32",
      content: "買了Preset Pack後來看這篇文章，學到好多自訂技巧。",
      createdAt: "2024-09-05T11:30:00Z",
    },
    {
      id: "c9", userId: "u3", userName: "張建宏", avatar: "https://i.pravatar.cc/100?img=52",
      content: "建立個人風格包這個概念很好，我也來整理一下自己常用的。",
      createdAt: "2024-09-08T15:20:00Z",
    },
  ],
  b5: [
    {
      id: "c10", userId: "u5", userName: "陳志明", avatar: "https://i.pravatar.cc/100?img=68",
      content: "定價一直是我最頭痛的問題，這篇文章解答了很多疑惑。謝謝！",
      createdAt: "2024-07-25T09:00:00Z",
      replies: [
        { id: "c10r1", userId: "u1", userName: "陳光影", avatar: "https://i.pravatar.cc/100?img=11", content: "加油！合理定價是尊重自己的專業，相信你能找到適合的市場定位。", createdAt: "2024-07-25T14:00:00Z" },
      ],
    },
  ],
  b6: [
    {
      id: "c11", userId: "u6", userName: "吳美玲", avatar: "https://i.pravatar.cc/100?img=23",
      content: "「觀察先於拍攝」這句話真的是街拍的精髓！",
      createdAt: "2024-06-22T12:00:00Z",
    },
    {
      id: "c12", userId: "u3", userName: "張建宏", avatar: "https://i.pravatar.cc/100?img=52",
      content: "推薦萬華區和大稻埕，街拍素材超多。",
      createdAt: "2024-06-25T16:30:00Z",
      replies: [
        { id: "c12r1", userId: "u1", userName: "陳光影", avatar: "https://i.pravatar.cc/100?img=11", content: "大稻埕是我最喜歡的街拍地點之一！老建築配上新生活，很有故事感。", createdAt: "2024-06-25T20:00:00Z" },
      ],
    },
  ],
};

// ─── Mock Notifications (expanded) ──────────────────────────────────────────

export const mockNotifications: Notification[] = [
  { id: "mn1", type: "order", title: "訂單已完成", message: "您的訂單 ORD-001 婚禮攝影照片已準備好下載", isRead: false, createdAt: "2024-12-05T10:00:00Z", link: "/dashboard/orders" },
  { id: "mn2", type: "booking", title: "預約確認", message: "您的婚禮攝影預約 BK-001 已確認，日期：2025-02-14", isRead: false, createdAt: "2024-12-04T14:30:00Z", link: "/dashboard/bookings" },
  { id: "mn3", type: "promotion", title: "新年特惠", message: "2025新年限定！全站商品85折優惠，活動期間：1/1-1/15", isRead: false, createdAt: "2024-12-03T09:00:00Z", link: "/shop" },
  { id: "mn4", type: "order", title: "出貨通知", message: "您的藝術輸出商品已出貨，預計3-5個工作天送達", isRead: true, createdAt: "2024-12-02T16:00:00Z", link: "/dashboard/orders" },
  { id: "mn5", type: "system", title: "歡迎加入", message: "感謝您使用光影工作室，有任何問題請隨時聯絡我們", isRead: true, createdAt: "2024-10-01T09:00:00Z" },
  { id: "mn6", type: "promotion", title: "新品上架", message: "攝影師全套資源包已上架！Presets + 課程 + 素材一次擁有", isRead: true, createdAt: "2024-11-28T10:00:00Z", link: "/shop/prod6" },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  content: string;
  service: string;
  date: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "林小雅",
    role: "新娘",
    avatar: "https://i.pravatar.cc/100?img=47",
    rating: 5,
    content: "陳攝影師真的太厲害了！婚禮當天拍的照片每一張都好美，捕捉到了很多我們自己都沒注意到的感動瞬間。收到照片的時候哭了，感謝有這麼好的紀錄留下來。",
    service: "婚禮攝影",
    date: "2024-11-20",
  },
  {
    id: "t2",
    name: "張建宏",
    role: "品牌負責人",
    avatar: "https://i.pravatar.cc/100?img=52",
    rating: 5,
    content: "為公司新產品線拍攝商業照片，陳攝影師完全理解我們的品牌風格，拍出的照片超越預期。專業、有效率，下次一定繼續合作！",
    service: "商業攝影",
    date: "2024-10-05",
  },
  {
    id: "t3",
    name: "王怡君",
    role: "攝影愛好者",
    avatar: "https://i.pravatar.cc/100?img=32",
    rating: 5,
    content: "買了台灣風景Preset包，真的讓我的照片質感提升很多！說明清楚、設計精良，而且還有教學影片，非常值得購買。",
    service: "Preset 商品",
    date: "2024-09-15",
  },
  {
    id: "t4",
    name: "陳志明",
    role: "新手攝影師",
    avatar: "https://i.pravatar.cc/100?img=68",
    rating: 5,
    content: "報名了婚禮攝影課程，老師講解深入淺出，配合實際案例教學，讓我對婚禮攝影有全新的認識。現在已經接到了第一個婚禮案子了！",
    service: "婚禮攝影課程",
    date: "2024-08-28",
  },
  {
    id: "t5",
    name: "吳美玲",
    role: "媽媽",
    avatar: "https://i.pravatar.cc/100?img=23",
    rating: 5,
    content: "寶寶的新生兒寫真，每一張都超可愛！攝影師很有耐心，整個拍攝過程非常順利，照片的光線和構圖都很專業。強力推薦！",
    service: "新生兒攝影",
    date: "2024-12-01",
  },
];

// ─── Services ─────────────────────────────────────────────────────────────────

export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  startingPrice: number;
  features: string[];
}

export const services: Service[] = [
  {
    id: "s1",
    icon: "Heart",
    title: "婚禮攝影",
    description: "完整記錄你最重要的一天，從準備到宴席，每個感動瞬間都不遺漏。",
    startingPrice: 25000,
    features: ["8-12小時拍攝", "200+精修照片", "線上相簿", "RAW檔交付"],
  },
  {
    id: "s2",
    icon: "User",
    title: "人像攝影",
    description: "個人形象、家庭紀念、商業頭像，展現你最好的一面。",
    startingPrice: 5000,
    features: ["2小時拍攝", "30張精修照片", "多場景拍攝", "快速交件"],
  },
  {
    id: "s3",
    icon: "Mountain",
    title: "風景攝影",
    description: "台灣山川大地的壯麗之美，透過鏡頭留下永恆記憶。",
    startingPrice: 8000,
    features: ["整日拍攝", "50張精修照片", "特定地點", "高解析輸出"],
  },
  {
    id: "s4",
    icon: "Building",
    title: "商業攝影",
    description: "品牌產品、企業宣傳、室內空間，提升你的品牌形象。",
    startingPrice: 12000,
    features: ["半天/全天拍攝", "版權商業授權", "後製精修", "快速交件"],
  },
  {
    id: "s5",
    icon: "Baby",
    title: "新生兒攝影",
    description: "寶寶最珍貴的最初記憶，溫柔記錄生命中最美好的開始。",
    startingPrice: 6800,
    features: ["3小時拍攝", "25張精修照片", "攝影棚提供道具", "安全第一"],
  },
  {
    id: "s6",
    icon: "Utensils",
    title: "美食攝影",
    description: "讓食物看起來更美味，提升餐廳或食品品牌的視覺魅力。",
    startingPrice: 4800,
    features: ["商業使用授權", "造型協助", "高質感輸出", "快速交件"],
  },
];

// ─── Booking Packages ─────────────────────────────────────────────────────────

export const bookingPackages = [
  {
    id: "bp1",
    name: "基礎方案 Basic",
    price: 15000,
    duration: 4,
    features: ["4小時拍攝", "100張精修", "線上相簿", "1個拍攝地點"],
    description: "適合輕婚禮或小型派對",
    popular: false,
  },
  {
    id: "bp2",
    name: "標準方案 Standard",
    price: 25000,
    duration: 8,
    features: ["8小時拍攝", "200張精修", "線上相簿", "RAW檔", "2個拍攝地點", "婚前輕拍"],
    description: "最受歡迎的婚禮方案",
    popular: true,
  },
  {
    id: "bp3",
    name: "頂級方案 Premium",
    price: 45000,
    duration: 12,
    features: ["12小時拍攝", "350張精修", "線上相簿", "RAW檔", "無限拍攝地點", "婚前輕拍", "婚禮紀錄影片", "相本1本"],
    description: "最完整的婚禮記錄體驗",
    popular: false,
  },
];

// ─── Stats ────────────────────────────────────────────────────────────────────

export const stats = [
  { label: "精修照片", value: 50000, suffix: "+" },
  { label: "幸福客戶", value: 800, suffix: "+" },
  { label: "婚禮記錄", value: 300, suffix: "+" },
  { label: "攝影資歷", value: 10, suffix: " 年" },
];

// ─── Admin Mock Data ───────────────────────────────────────────────────────────

export const revenueData = [
  { date: "2/26", revenue: 32000 },
  { date: "2/27", revenue: 45000 },
  { date: "2/28", revenue: 28000 },
  { date: "3/1", revenue: 67000 },
  { date: "3/2", revenue: 52000 },
  { date: "3/3", revenue: 89000 },
  { date: "3/4", revenue: 71000 },
];

export const orderStatusData = [
  { name: "已完成", value: 45, color: "#22c55e" },
  { name: "處理中", value: 23, color: "#3b82f6" },
  { name: "待付款", value: 12, color: "#f59e0b" },
  { name: "已取消", value: 5, color: "#ef4444" },
];

export const mockOrders = [
  { id: "ORD-001", customer: "林小雅", amount: 25000, status: "completed", date: "2024-12-01", product: "婚禮攝影" },
  { id: "ORD-002", customer: "張建宏", amount: 12000, status: "processing", date: "2024-12-02", product: "商業攝影" },
  { id: "ORD-003", customer: "王怡君", amount: 1200, status: "completed", date: "2024-12-03", product: "Preset Pack" },
  { id: "ORD-004", customer: "陳志明", amount: 6800, status: "paid", date: "2024-12-04", product: "攝影課程" },
  { id: "ORD-005", customer: "吳美玲", amount: 6800, status: "pending", date: "2024-12-05", product: "新生兒攝影" },
];

export const mockBookings = [
  { id: "BK-001", client: "林小雅 & 陳建宏", date: "2025-02-14", package: "頂級方案", status: "confirmed", amount: 45000 },
  { id: "BK-002", client: "吳明志 & 李佳韻", date: "2025-03-08", package: "標準方案", status: "pending", amount: 25000 },
  { id: "BK-003", client: "黃家豪 & 陳詩涵", date: "2025-04-20", package: "標準方案", status: "confirmed", amount: 25000 },
  { id: "BK-004", client: "劉偉誠 & 張雅玲", date: "2025-05-01", package: "基礎方案", status: "pending", amount: 15000 },
];

// ─── Dashboard Mock Data ───────────────────────────────────────────────────────

export const clientOrders = [
  { id: "ORD-001", product: "婚禮攝影 - 頂級方案", amount: 45000, status: "completed", date: "2024-11-20", canDownload: true },
  { id: "ORD-002", product: "台灣風景 Preset Pack", amount: 1200, status: "completed", date: "2024-10-15", canDownload: true },
  { id: "ORD-003", product: "山嵐Fine Art 輸出 40×60cm", amount: 5800, status: "processing", date: "2024-12-01", canDownload: false },
];

export const clientBookings = [
  { id: "BK-001", package: "婚禮攝影 - 標準方案", date: "2025-02-14", status: "confirmed", location: "台北文華東方酒店", amount: 25000 },
  { id: "BK-002", package: "人像攝影 - 個人寫真", date: "2025-01-20", status: "completed", location: "台北信義區", amount: 5000 },
];

export const notifications = [
  { id: "n1", type: "order", title: "訂單已完成", message: "您的訂單 ORD-001 婚禮攝影照片已準備好下載", isRead: false, createdAt: "2024-12-01T10:00:00Z" },
  { id: "n2", type: "booking", title: "預約確認", message: "您的婚禮攝影預約 BK-001 已確認，日期：2025-02-14", isRead: false, createdAt: "2024-11-28T14:30:00Z" },
  { id: "n3", type: "system", title: "歡迎加入", message: "感謝您使用光影工作室，有任何問題請隨時聯絡我們", isRead: true, createdAt: "2024-10-01T09:00:00Z" },
];

// ─── Status Config ───────────────────────────────────────────────────────────

export const STATUS_CONFIG: Record<string, { label: string; color: string }> = {
  completed: { label: "已完成", color: "bg-green-500/10 text-green-600" },
  processing: { label: "處理中", color: "bg-blue-500/10 text-blue-600" },
  paid: { label: "已付款", color: "bg-indigo-500/10 text-indigo-600" },
  pending: { label: "待處理", color: "bg-amber-500/10 text-amber-600" },
  cancelled: { label: "已取消", color: "bg-red-500/10 text-red-600" },
  confirmed: { label: "已確認", color: "bg-green-500/10 text-green-600" },
  draft: { label: "草稿", color: "bg-gray-500/10 text-gray-600" },
  published: { label: "已發佈", color: "bg-green-500/10 text-green-600" },
  archived: { label: "已封存", color: "bg-gray-500/10 text-gray-600" },
  active: { label: "啟用中", color: "bg-green-500/10 text-green-600" },
  suspended: { label: "已停用", color: "bg-red-500/10 text-red-600" },
  unread: { label: "未讀", color: "bg-blue-500/10 text-blue-600" },
  read: { label: "已讀", color: "bg-gray-500/10 text-gray-600" },
  replied: { label: "已回覆", color: "bg-green-500/10 text-green-600" },
  delivered: { label: "已交付", color: "bg-green-500/10 text-green-600" },
  preparing: { label: "準備中", color: "bg-blue-500/10 text-blue-600" },
  shipped: { label: "已出貨", color: "bg-indigo-500/10 text-indigo-600" },
  refunded: { label: "已退款", color: "bg-orange-500/10 text-orange-600" },
};

// ─── Admin Users ─────────────────────────────────────────────────────────────

export interface AdminUser {
  id: string;
  fullName: string;
  email: string;
  avatar: string;
  role: "admin" | "client" | "visitor";
  status: "active" | "suspended";
  createdAt: string;
  lastLogin: string;
  orderCount: number;
}

export const adminUsers: AdminUser[] = [
  { id: "u1", fullName: "陳光影", email: "admin@photo.tw", avatar: "https://i.pravatar.cc/100?img=11", role: "admin", status: "active", createdAt: "2023-01-01", lastLogin: "2024-12-05", orderCount: 0 },
  { id: "u2", fullName: "林小雅", email: "client@photo.tw", avatar: "https://i.pravatar.cc/100?img=47", role: "client", status: "active", createdAt: "2024-03-15", lastLogin: "2024-12-04", orderCount: 3 },
  { id: "u3", fullName: "張建宏", email: "jhzhang@email.com", avatar: "https://i.pravatar.cc/100?img=52", role: "client", status: "active", createdAt: "2024-05-20", lastLogin: "2024-11-30", orderCount: 2 },
  { id: "u4", fullName: "王怡君", email: "yijun.w@email.com", avatar: "https://i.pravatar.cc/100?img=32", role: "client", status: "active", createdAt: "2024-06-10", lastLogin: "2024-12-01", orderCount: 1 },
  { id: "u5", fullName: "陳志明", email: "zmchen@email.com", avatar: "https://i.pravatar.cc/100?img=68", role: "client", status: "active", createdAt: "2024-07-08", lastLogin: "2024-11-25", orderCount: 1 },
  { id: "u6", fullName: "吳美玲", email: "meiling.wu@email.com", avatar: "https://i.pravatar.cc/100?img=23", role: "client", status: "active", createdAt: "2024-08-01", lastLogin: "2024-12-03", orderCount: 2 },
  { id: "u7", fullName: "黃家豪", email: "jh.huang@email.com", avatar: "https://i.pravatar.cc/100?img=60", role: "client", status: "suspended", createdAt: "2024-04-12", lastLogin: "2024-09-15", orderCount: 0 },
  { id: "u8", fullName: "劉偉誠", email: "wc.liu@email.com", avatar: "https://i.pravatar.cc/100?img=53", role: "visitor", status: "active", createdAt: "2024-11-01", lastLogin: "2024-12-02", orderCount: 0 },
];

// ─── Contact Messages ────────────────────────────────────────────────────────

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "unread" | "read" | "replied" | "archived";
  createdAt: string;
  reply?: string;
}

export const contactMessages: ContactMessage[] = [
  { id: "msg1", name: "李佳韻", email: "jiayun@email.com", subject: "婚禮攝影檔期詢問", message: "您好，想詢問2025年5月有空檔嗎？預計在台北舉辦婚禮。", status: "unread", createdAt: "2024-12-05T09:30:00Z" },
  { id: "msg2", name: "陳詩涵", email: "shihan.c@email.com", subject: "商業攝影報價", message: "我們公司想拍攝新產品的形象照，想了解報價和拍攝流程。", status: "unread", createdAt: "2024-12-04T14:20:00Z" },
  { id: "msg3", name: "黃小明", email: "xm.huang@email.com", subject: "Preset 使用問題", message: "購買了台灣風景Preset Pack，但在Lightroom CC上無法匯入，請問有解決方法嗎？", status: "replied", createdAt: "2024-12-03T11:00:00Z", reply: "您好，CC版本請先確認是否更新到最新版本，XMP檔案需透過「設定」>「預設集」匯入。如仍有問題請附上截圖，我會進一步協助。" },
  { id: "msg4", name: "張雅玲", email: "yaling.z@email.com", subject: "婚紗照片交付時間", message: "上週拍的婚紗照大概什麼時候可以收到呢？很期待看到成果！", status: "read", createdAt: "2024-12-02T16:45:00Z" },
  { id: "msg5", name: "劉先生", email: "mr.liu@email.com", subject: "合作邀約", message: "我是某婚禮雜誌編輯，想邀請您參與下一期專題拍攝，不知是否有興趣？", status: "read", createdAt: "2024-11-28T10:15:00Z" },
  { id: "msg6", name: "王小姐", email: "ms.wang@email.com", subject: "課程退款申請", message: "購買了婚禮攝影課程基礎版，但因時間因素無法完成學習，想詢問是否可以退款？", status: "archived", createdAt: "2024-11-20T09:00:00Z", reply: "您好，課程在購買後14天內可申請全額退款。已為您處理退款事宜，款項將在3-5個工作天內退回。" },
];

// ─── Client Delivery ─────────────────────────────────────────────────────────

export interface ClientDelivery {
  id: string;
  clientName: string;
  clientEmail: string;
  albumTitle: string;
  photoCount: number;
  status: "preparing" | "delivered" | "pending";
  deliveredAt?: string;
  createdAt: string;
  expiresAt: string;
  downloadCount: number;
}

export const clientDeliveries: ClientDelivery[] = [
  { id: "del1", clientName: "林小雅", clientEmail: "client@photo.tw", albumTitle: "林小雅 & 陳建宏 婚禮紀錄", photoCount: 280, status: "delivered", deliveredAt: "2024-11-25", createdAt: "2024-11-20", expiresAt: "2025-02-25", downloadCount: 3 },
  { id: "del2", clientName: "張建宏", clientEmail: "jhzhang@email.com", albumTitle: "品牌形象攝影", photoCount: 45, status: "delivered", deliveredAt: "2024-12-01", createdAt: "2024-11-28", expiresAt: "2025-03-01", downloadCount: 1 },
  { id: "del3", clientName: "吳美玲", clientEmail: "meiling.wu@email.com", albumTitle: "新生兒寶寶寫真", photoCount: 60, status: "preparing", createdAt: "2024-12-03", expiresAt: "2025-03-03", downloadCount: 0 },
  { id: "del4", clientName: "黃家豪", clientEmail: "jh.huang@email.com", albumTitle: "黃家豪 & 陳詩涵 婚禮紀錄", photoCount: 350, status: "pending", createdAt: "2024-12-05", expiresAt: "2025-03-05", downloadCount: 0 },
  { id: "del5", clientName: "劉偉誠", clientEmail: "wc.liu@email.com", albumTitle: "個人形象照", photoCount: 30, status: "delivered", deliveredAt: "2024-11-15", createdAt: "2024-11-10", expiresAt: "2025-02-10", downloadCount: 5 },
];

// ─── Media Library ───────────────────────────────────────────────────────────

export interface MediaItem {
  id: string;
  filename: string;
  url: string;
  type: "image" | "video" | "document";
  size: number; // bytes
  width?: number;
  height?: number;
  uploadedAt: string;
  folder: string;
}

export const mediaItems: MediaItem[] = [
  { id: "m1", filename: "wedding-sunset-01.jpg", url: "https://images.unsplash.com/photo-1766910699280-a11e240dcd67?w=400", type: "image", size: 2450000, width: 1080, height: 720, uploadedAt: "2024-12-01", folder: "婚禮" },
  { id: "m2", filename: "portrait-urban-01.jpg", url: "https://images.unsplash.com/photo-1706824261828-6127b3beb64d?w=400", type: "image", size: 1850000, width: 1080, height: 1350, uploadedAt: "2024-11-28", folder: "人像" },
  { id: "m3", filename: "landscape-mountain-01.jpg", url: "https://images.unsplash.com/photo-1683221704109-acdeb0883037?w=400", type: "image", size: 3200000, width: 1080, height: 720, uploadedAt: "2024-11-25", folder: "風景" },
  { id: "m4", filename: "street-walk-01.jpg", url: "https://images.unsplash.com/photo-1665173676725-bddde19cd5fa?w=400", type: "image", size: 1650000, width: 1080, height: 810, uploadedAt: "2024-11-20", folder: "街拍" },
  { id: "m5", filename: "ceremony-flowers-01.jpg", url: "https://images.unsplash.com/photo-1759954644705-66847f630337?w=400", type: "image", size: 2100000, width: 1080, height: 720, uploadedAt: "2024-11-18", folder: "婚禮" },
  { id: "m6", filename: "newborn-joy-01.jpg", url: "https://images.unsplash.com/photo-1760633549190-6f184e88d640?w=400", type: "image", size: 1420000, width: 1080, height: 1080, uploadedAt: "2024-11-15", folder: "新生兒" },
  { id: "m7", filename: "food-art-01.jpg", url: "https://images.unsplash.com/photo-1757358976795-280d3b44bc41?w=400", type: "image", size: 980000, width: 1080, height: 810, uploadedAt: "2024-11-10", folder: "美食" },
  { id: "m8", filename: "cityscape-night-01.jpg", url: "https://images.unsplash.com/photo-1765219311015-31ba1c260e83?w=400", type: "image", size: 2780000, width: 1080, height: 720, uploadedAt: "2024-11-05", folder: "建築" },
  { id: "m9", filename: "golden-field-01.jpg", url: "https://images.unsplash.com/photo-1676302530087-0ce57512155c?w=400", type: "image", size: 3500000, width: 1920, height: 1080, uploadedAt: "2024-10-30", folder: "風景" },
  { id: "m10", filename: "preset-guide-cover.jpg", url: "https://images.unsplash.com/photo-1621784680822-4b05e46b2c66?w=400", type: "image", size: 1250000, width: 1080, height: 720, uploadedAt: "2024-10-25", folder: "部落格" },
  { id: "m11", filename: "fine-art-print.jpg", url: "https://images.unsplash.com/photo-1552983622-247316524b99?w=400", type: "image", size: 2900000, width: 1080, height: 720, uploadedAt: "2024-10-20", folder: "商品" },
  { id: "m12", filename: "brand-video-intro.mp4", url: "", type: "video", size: 45000000, uploadedAt: "2024-10-15", folder: "影片" },
];

// ─── Site Settings ───────────────────────────────────────────────────────────

export interface SiteSettings {
  siteName: string;
  siteDescription: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  socialLinks: { platform: string; url: string }[];
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  analytics: string;
  maintenanceMode: boolean;
}

export const siteSettings: SiteSettings = {
  siteName: "光影工作室 Photography Studio",
  siteDescription: "專業攝影服務 — 婚禮、人像、風景、商業攝影",
  contactEmail: "hello@photo.tw",
  contactPhone: "02-2345-6789",
  address: "台北市大安區信義路四段100號5樓",
  socialLinks: [
    { platform: "Instagram", url: "https://instagram.com/photostudio" },
    { platform: "Facebook", url: "https://facebook.com/photostudio" },
    { platform: "YouTube", url: "https://youtube.com/@photostudio" },
    { platform: "LINE", url: "https://line.me/photostudio" },
  ],
  seoTitle: "光影工作室 | 台灣專業攝影服務",
  seoDescription: "提供婚禮攝影、人像攝影、風景攝影、商業攝影等專業服務。十年攝影經驗，為您捕捉每一個珍貴時刻。",
  seoKeywords: "攝影, 婚禮攝影, 人像攝影, 台灣攝影師, 風景攝影",
  analytics: "GA-XXXXXXXXX",
  maintenanceMode: false,
};

// ─── Audit Log ───────────────────────────────────────────────────────────────

export interface AuditLogEntry {
  id: string;
  userId: string;
  userName: string;
  action: string;
  target: string;
  detail: string;
  ip: string;
  createdAt: string;
}

export const auditLogs: AuditLogEntry[] = [
  { id: "log1", userId: "u1", userName: "陳光影", action: "更新", target: "網站設定", detail: "修改了網站描述", ip: "203.145.12.34", createdAt: "2024-12-05T16:30:00Z" },
  { id: "log2", userId: "u1", userName: "陳光影", action: "新增", target: "作品集", detail: "上傳了「金色草原」", ip: "203.145.12.34", createdAt: "2024-12-05T15:00:00Z" },
  { id: "log3", userId: "u1", userName: "陳光影", action: "更新", target: "訂單 ORD-005", detail: "狀態變更：待付款 → 已付款", ip: "203.145.12.34", createdAt: "2024-12-05T14:20:00Z" },
  { id: "log4", userId: "u1", userName: "陳光影", action: "交付", target: "相簿 del3", detail: "新生兒寶寶寫真開始準備", ip: "203.145.12.34", createdAt: "2024-12-04T11:00:00Z" },
  { id: "log5", userId: "u1", userName: "陳光影", action: "刪除", target: "媒體", detail: "刪除了 test-upload.jpg", ip: "203.145.12.34", createdAt: "2024-12-04T10:30:00Z" },
  { id: "log6", userId: "u1", userName: "陳光影", action: "新增", target: "部落格", detail: "發佈了「街拍的美學」", ip: "203.145.12.34", createdAt: "2024-12-03T09:00:00Z" },
  { id: "log7", userId: "u1", userName: "陳光影", action: "更新", target: "使用者 u7", detail: "帳號狀態變更：啟用 → 停用", ip: "203.145.12.34", createdAt: "2024-12-02T16:15:00Z" },
  { id: "log8", userId: "u1", userName: "陳光影", action: "回覆", target: "訊息 msg3", detail: "回覆了黃小明的Preset使用問題", ip: "203.145.12.34", createdAt: "2024-12-02T14:00:00Z" },
  { id: "log9", userId: "u1", userName: "陳光影", action: "新增", target: "商品", detail: "新增了「攝影師全套資源包」", ip: "118.233.45.67", createdAt: "2024-12-01T10:00:00Z" },
  { id: "log10", userId: "u1", userName: "陳光影", action: "登入", target: "系統", detail: "管理員登入", ip: "118.233.45.67", createdAt: "2024-12-01T09:30:00Z" },
];

// ─── Client Albums & Gallery Photos ──────────────────────────────────────────

export interface GalleryPhoto {
  id: string;
  url: string;
  thumbnail: string;
  filename: string;
  width: number;
  height: number;
}

export interface ClientAlbum {
  id: string;
  title: string;
  coverImage: string;
  photoCount: number;
  createdAt: string;
  photos: GalleryPhoto[];
}

export const clientAlbums: ClientAlbum[] = [
  {
    id: "album1",
    title: "婚禮紀錄 — 2024.11.20",
    coverImage: "https://images.unsplash.com/photo-1766910699280-a11e240dcd67?w=600",
    photoCount: 5,
    createdAt: "2024-11-25",
    photos: [
      { id: "gp1", url: "https://images.unsplash.com/photo-1766910699280-a11e240dcd67?w=1200", thumbnail: "https://images.unsplash.com/photo-1766910699280-a11e240dcd67?w=400", filename: "wedding-001.jpg", width: 1080, height: 720 },
      { id: "gp2", url: "https://images.unsplash.com/photo-1759954644705-66847f630337?w=1200", thumbnail: "https://images.unsplash.com/photo-1759954644705-66847f630337?w=400", filename: "wedding-002.jpg", width: 1080, height: 720 },
      { id: "gp3", url: "https://images.unsplash.com/photo-1706824261828-6127b3beb64d?w=1200", thumbnail: "https://images.unsplash.com/photo-1706824261828-6127b3beb64d?w=400", filename: "wedding-003.jpg", width: 1080, height: 1350 },
      { id: "gp4", url: "https://images.unsplash.com/photo-1683221704109-acdeb0883037?w=1200", thumbnail: "https://images.unsplash.com/photo-1683221704109-acdeb0883037?w=400", filename: "wedding-004.jpg", width: 1080, height: 720 },
      { id: "gp5", url: "https://images.unsplash.com/photo-1665173676725-bddde19cd5fa?w=1200", thumbnail: "https://images.unsplash.com/photo-1665173676725-bddde19cd5fa?w=400", filename: "wedding-005.jpg", width: 1080, height: 810 },
    ],
  },
  {
    id: "album2",
    title: "個人寫真 — 2025.01.20",
    coverImage: "https://images.unsplash.com/photo-1706824261828-6127b3beb64d?w=600",
    photoCount: 3,
    createdAt: "2025-01-22",
    photos: [
      { id: "gp6", url: "https://images.unsplash.com/photo-1706824261828-6127b3beb64d?w=1200", thumbnail: "https://images.unsplash.com/photo-1706824261828-6127b3beb64d?w=400", filename: "portrait-001.jpg", width: 1080, height: 1350 },
      { id: "gp7", url: "https://images.unsplash.com/photo-1760633549190-6f184e88d640?w=1200", thumbnail: "https://images.unsplash.com/photo-1760633549190-6f184e88d640?w=400", filename: "portrait-002.jpg", width: 1080, height: 1080 },
      { id: "gp8", url: "https://images.unsplash.com/photo-1757358976795-280d3b44bc41?w=1200", thumbnail: "https://images.unsplash.com/photo-1757358976795-280d3b44bc41?w=400", filename: "portrait-003.jpg", width: 1080, height: 810 },
    ],
  },
];

// ─── Client Reviews ──────────────────────────────────────────────────────────

export interface ClientReview {
  id: string;
  service: string;
  rating: number;
  content: string;
  createdAt: string;
  status: "published" | "draft";
}

export const clientReviews: ClientReview[] = [
  { id: "cr1", service: "婚禮攝影", rating: 5, content: "攝影師真的太厲害了！每一張照片都好美，捕捉到了很多感動瞬間。", createdAt: "2024-11-25", status: "published" },
  { id: "cr2", service: "個人寫真", rating: 4, content: "拍攝過程很輕鬆愉快，照片效果超出預期。", createdAt: "2025-01-25", status: "draft" },
];
