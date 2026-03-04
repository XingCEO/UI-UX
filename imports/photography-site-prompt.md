# Photography Site Pro — 完整重建提示詞

> 使用此提示詞可以從零開始建構一個與 Photography Site Pro 相同功能的攝影作品集 + 電商平台。

---

## 專案概述

請幫我建構一個全端攝影作品集與電商平台，具備以下核心特點：

- **框架**: Next.js 16 App Router + React 19 + TypeScript
- **資料庫**: Supabase (PostgreSQL + Auth + RLS 行級安全)
- **圖片管理**: Cloudinary CDN
- **多金流**: Stripe / ECPay / LINE Pay / 銀行轉帳
- **多語系**: zh-TW（預設）、en、ja、ko
- **預設貨幣**: TWD（新台幣）
- **UI**: Tailwind CSS v4 + shadcn/ui (new-york 風格)
- **深色模式**: next-themes (.dark class variant)
- **部署**: Vercel（推薦）或 Docker

---

## 技術棧完整清單

### 核心框架
- Next.js 16 (App Router, Server Components, Server Actions)
- React 19
- TypeScript 5 (strict mode)

### UI 與樣式
- Tailwind CSS v4（純 CSS 配置，無 tailwind.config 檔案，寫在 globals.css）
- oklch() 色彩空間
- 預設 border-radius: 0rem（銳角風格）
- shadcn/ui (new-york style, 35+ 元件)
- Radix UI (底層無障礙元件)
- Lucide React (圖標)
- Framer Motion (動畫)
- next-themes (深色模式)

### 字體
- Playfair Display → `--font-heading`（標題用）
- Inter → `--font-body`（正文用）
- Noto Sans TC → `--font-cjk`（中日韓文字支援）

### 資料庫與認證
- Supabase (@supabase/ssr + @supabase/supabase-js)
- PostgreSQL + Row Level Security (RLS)
- Supabase Auth (Email/Password + OAuth: Google, LINE)

### 支付
- Stripe (信用卡)
- ECPay (台灣支付: 信用卡/ATM/超商/條碼)
- LINE Pay (行動支付)
- 銀行轉帳（手動）

### 媒體與圖片
- Cloudinary (CDN, 圖片變換)
- next-cloudinary
- react-photo-album (瀑布流/網格圖庫)
- yet-another-react-lightbox (燈箱瀏覽)

### 內容與表單
- TipTap (部落格富文本編輯器)
- React Hook Form + @hookform/resolvers
- Zod (schema 驗證)

### i18n 國際化
- next-intl (4 語言: zh-TW, en, ja, ko)
- `localePrefix: "as-needed"`（預設語言無 URL 前綴）

### 電子郵件
- React Email (模板)
- Resend (寄送服務)

### 圖表
- Recharts (後台分析圖表)

### SEO
- JSON-LD 結構化資料
- 動態 sitemap.xml
- robots.txt
- RSS feed

### 測試
- Vitest (單元/整合測試, jsdom 環境)
- Playwright (E2E 測試, 6 個瀏覽器設定檔)
- @testing-library/react

---

## 路徑別名

唯一的路徑別名：`@/*` → `./src/*`，所有 import 使用 `@/` 前綴。

---

## 目錄結構

```
src/
├── app/
│   ├── layout.tsx                    # 根 layout（字體、metadata、providers）
│   ├── robots.ts                     # robots.txt 生成
│   ├── sitemap.ts                    # sitemap.xml 生成
│   ├── auth/callback/route.ts        # OAuth 回調
│   ├── api/                          # API 路由
│   │   ├── download/
│   │   │   ├── route.ts              # 下載起始
│   │   │   └── [token]/route.ts      # Token 驗證下載
│   │   ├── upload/sign/route.ts      # Cloudinary 簽名
│   │   ├── payment/
│   │   │   ├── ecpay/route.ts        # ECPay 表單跳轉
│   │   │   └── line-pay/confirm/route.ts  # LINE Pay 確認
│   │   └── webhooks/
│   │       ├── stripe/route.ts       # Stripe webhook
│   │       ├── ecpay/route.ts        # ECPay webhook
│   │       └── linepay/route.ts      # LINE Pay webhook
│   └── [locale]/                     # 語言動態路由
│       ├── layout.tsx                # 語言 layout
│       ├── page.tsx                  # 首頁
│       ├── template.tsx              # 路由模板
│       ├── error.tsx                 # 錯誤邊界
│       ├── not-found.tsx             # 404
│       ├── (auth)/                   # 認證路由群組
│       │   ├── login/page.tsx
│       │   ├── register/page.tsx
│       │   └── forgot-password/page.tsx
│       ├── about/page.tsx            # 關於頁面
│       ├── portfolio/page.tsx        # 作品集列表
│       ├── portfolio/[photoId]/page.tsx
│       ├── blog/page.tsx             # 部落格列表
│       ├── blog/[slug]/page.tsx      # 文章詳情
│       ├── blog/rss.xml/route.ts     # RSS feed
│       ├── services/page.tsx         # 服務方案
│       ├── pricing/page.tsx          # 價格頁面
│       ├── booking/page.tsx          # 預約系統
│       ├── shop/page.tsx             # 商店列表
│       ├── shop/[productId]/page.tsx # 商品詳情
│       ├── cart/page.tsx             # 購物車
│       ├── checkout/page.tsx         # 結帳頁面
│       ├── checkout/success/page.tsx # 付款成功
│       ├── contact/page.tsx          # 聯絡頁面
│       ├── search/page.tsx           # 搜尋結果
│       ├── unsubscribe/page.tsx      # 取消訂閱
│       ├── admin/                    # 管理後台（受保護）
│       │   ├── page.tsx              # 儀表板
│       │   ├── photos/              # 作品集管理
│       │   ├── products/            # 商品管理
│       │   ├── bookings/            # 預約管理
│       │   ├── orders/              # 訂單管理
│       │   ├── blog/                # 部落格管理
│       │   ├── blog/comments/       # 留言管理
│       │   ├── users/               # 使用者管理
│       │   ├── delivery/            # 交付管理
│       │   ├── messages/            # 訊息管理
│       │   ├── media/               # 媒體庫
│       │   ├── settings/            # 網站設定
│       │   └── audit/               # 稽核日誌
│       ├── dashboard/               # 客戶儀表板
│       │   ├── page.tsx             # 總覽
│       │   ├── profile/             # 個人資料
│       │   ├── orders/              # 我的訂單
│       │   ├── bookings/            # 我的預約
│       │   ├── gallery/             # 我的相簿
│       │   ├── reviews/             # 我的評價
│       │   └── notifications/       # 通知中心
│       └── sections/                # 首頁區塊元件
│           ├── hero.tsx
│           ├── featured-works.tsx
│           ├── services-overview.tsx
│           ├── stats.tsx
│           ├── testimonials.tsx
│           └── cta-banner.tsx
├── components/
│   ├── ui/                          # shadcn/ui 元件 (35+)
│   ├── layout/
│   │   ├── header.tsx               # 導航列
│   │   ├── header-wrapper.tsx       # Header 包裝（i18n）
│   │   └── footer.tsx               # 頁尾
│   ├── admin/
│   │   ├── admin-sidebar.tsx        # 後台側邊欄
│   │   ├── admin-header.tsx         # 後台頂部
│   │   ├── admin-breadcrumb.tsx     # 麵包屑
│   │   └── permission-guard.tsx     # 角色權限檢查（Server Component）
│   ├── cart/cart-sidebar.tsx         # 購物車側邊欄
│   ├── dashboard/
│   │   ├── profile-edit-form.tsx
│   │   └── change-password-form.tsx
│   ├── shared/
│   │   ├── motion-wrapper.tsx       # Framer Motion 包裝
│   │   ├── scroll-reveal.tsx        # 捲動動畫
│   │   ├── lightbox.tsx             # 燈箱元件
│   │   └── route-error-view.tsx     # 錯誤顯示
│   ├── editor/
│   │   ├── tiptap-editor.tsx        # 富文本編輯器
│   │   └── editor-toolbar.tsx       # 編輯器工具列
│   ├── notifications/notification-center.tsx
│   ├── newsletter/newsletter-form.tsx
│   └── providers/
│       ├── app-providers.tsx        # 全域 Providers 組合
│       └── theme-provider.tsx       # 深色模式 Provider
├── lib/
│   ├── utils.ts                     # cn() 工具函式 (clsx + tailwind-merge)
│   ├── email.ts                     # 郵件工具
│   ├── env-validation.ts            # 環境變數驗證
│   ├── actions/                     # Server Actions
│   ├── dal/                         # 資料存取層 (Data Access Layer)
│   ├── payment/                     # 多金流系統
│   ├── supabase/                    # Supabase 客戶端工廠
│   ├── security/                    # 速率限制
│   ├── seo/                         # SEO 工具
│   ├── orders/state-machine.ts      # 訂單狀態機
│   ├── cart/cart-context.tsx         # 購物車 Context
│   ├── delivery/download-tokens.ts  # 下載 Token 管理
│   ├── logistics/                   # 物流類型
│   └── types/database.ts           # 資料庫類型定義
├── hooks/
│   └── use-parallax.ts             # 視差滾動 Hook
├── emails/                          # React Email 模板
│   ├── components/email-layout.tsx  # 基礎郵件排版
│   ├── welcome.tsx                  # 歡迎郵件
│   ├── booking-confirmation.tsx     # 預約確認
│   ├── order-confirmation.tsx       # 訂單確認
│   ├── password-reset.tsx           # 密碼重設
│   └── shipping-notification.tsx    # 出貨通知
├── i18n/
│   ├── routing.ts                   # 語言路由配置 + 導航匯出
│   └── request.ts                   # Server 端訊息載入
└── test/
    └── setup.ts                     # Vitest 設定
```

---

## 資料庫完整 Schema（Supabase PostgreSQL）

### 核心類型

```sql
-- 角色列舉
CREATE TYPE app_role AS ENUM ('admin', 'photographer', 'client', 'community', 'visitor');

-- 權限列舉
CREATE TYPE app_permission AS ENUM (
  'portfolios.manage', 'bookings.view_all', 'bookings.manage_own',
  'orders.view_all', 'orders.manage_own', 'posts.moderate', 'posts.create',
  'reviews.manage', 'users.manage', 'delivery.manage', 'media.manage',
  'settings.manage', 'analytics.view'
);
```

### 資料表清單

#### 1. 使用者與認證
```sql
-- 使用者角色
user_roles (id UUID PK, user_id UUID FK→auth.users, role app_role, created_at)

-- 角色-權限對應
role_permissions (id UUID PK, role app_role, permission app_permission)

-- 使用者檔案
profiles (
  id UUID PK FK→auth.users,
  email TEXT, full_name TEXT, avatar_url TEXT, bio TEXT,
  website TEXT, phone TEXT, role TEXT DEFAULT 'visitor',
  locale TEXT DEFAULT 'zh-TW',
  created_at TIMESTAMPTZ, updated_at TIMESTAMPTZ
)
```

#### 2. 作品集與照片
```sql
-- 作品集
portfolios (
  id UUID PK, title TEXT, slug TEXT UNIQUE, description TEXT,
  cover_image_url TEXT, is_published BOOLEAN DEFAULT false,
  display_order INT, created_at, updated_at
)

-- 相簿
galleries (
  id UUID PK, portfolio_id UUID FK→portfolios,
  title TEXT, slug TEXT, description TEXT,
  cover_image_url TEXT, is_published BOOLEAN DEFAULT false,
  display_order INT, created_at, updated_at,
  UNIQUE(portfolio_id, slug)
)

-- 照片（含 EXIF 元資料）
photos (
  id UUID PK, gallery_id UUID FK→galleries,
  photographer_id UUID FK→profiles, client_id UUID FK→profiles,
  title TEXT, description TEXT,
  storage_path TEXT, cloudinary_public_id TEXT,
  cloudinary_url TEXT, thumbnail_url TEXT,
  visibility TEXT DEFAULT 'public',  -- public | private | client_only
  watermarked BOOLEAN DEFAULT false,
  license_type TEXT,  -- personal | commercial | editorial | null
  price DECIMAL,
  width INT, height INT,
  camera_model TEXT, lens TEXT, aperture TEXT,
  shutter_speed TEXT, iso INT, focal_length TEXT,
  taken_at TIMESTAMPTZ, display_order INT,
  created_at, updated_at
)
```

#### 3. 預約系統
```sql
-- 預約
bookings (
  id UUID PK, client_id UUID FK→profiles,
  photographer_id UUID FK→profiles,
  package_name TEXT, booking_date DATE,
  duration_hours DECIMAL, location TEXT, notes TEXT,
  status TEXT DEFAULT 'pending',  -- pending | confirmed | completed | cancelled
  total_amount DECIMAL, deposit_amount DECIMAL,
  deposit_paid BOOLEAN DEFAULT false,
  created_at, updated_at
)

-- 客戶相簿（預約交付）
client_galleries (
  id UUID PK, booking_id UUID FK→bookings,
  client_id UUID FK→profiles, title TEXT,
  description TEXT, cover_photo_id UUID FK→photos,
  expires_at TIMESTAMPTZ, created_at, updated_at
)

-- 客戶相簿照片
client_gallery_items (
  id UUID PK, gallery_id UUID FK→client_galleries,
  photo_id UUID FK→photos,
  is_selected BOOLEAN DEFAULT false,
  comment TEXT, created_at,
  UNIQUE(gallery_id, photo_id)
)
```

#### 4. 電商系統
```sql
-- 商品
products (
  id UUID PK,
  type TEXT,  -- digital_photo | preset | print | course | bundle
  status TEXT DEFAULT 'draft',  -- draft | active | archived
  title TEXT, slug TEXT UNIQUE, description TEXT,
  short_description TEXT, base_price DECIMAL,
  currency TEXT DEFAULT 'TWD',
  compare_at_price DECIMAL,
  photo_id UUID FK→photos,
  cover_image_url TEXT, gallery_image_urls TEXT[],
  weight_grams INT, requires_shipping BOOLEAN DEFAULT false,
  track_inventory BOOLEAN DEFAULT false, inventory_count INT DEFAULT 0,
  tags TEXT[], category TEXT, metadata JSONB,
  created_at, updated_at
)

-- 商品規格
product_variants (
  id UUID PK, product_id UUID FK→products,
  name TEXT, sku TEXT,
  license_type TEXT, size TEXT, format TEXT,
  price DECIMAL, compare_at_price DECIMAL,
  track_inventory BOOLEAN, inventory_count INT,
  width INT, height INT, display_order INT,
  is_active BOOLEAN DEFAULT true,
  created_at, updated_at
)

-- 數位資產（可下載檔案）
digital_assets (
  id UUID PK, product_id UUID FK→products,
  variant_id UUID FK→product_variants,
  file_name TEXT, file_size_bytes BIGINT, mime_type TEXT,
  storage_provider TEXT,  -- supabase | cloudinary | external
  storage_path TEXT, cloudinary_public_id TEXT,
  external_url TEXT, version INT DEFAULT 1,
  created_at, updated_at
)

-- 下載 Token
download_tokens (
  id UUID PK, user_id UUID FK→profiles,
  order_id UUID FK→orders, order_item_id UUID FK→order_items,
  digital_asset_id UUID FK→digital_assets,
  token TEXT UNIQUE DEFAULT encode(gen_random_bytes(32), 'hex'),
  expires_at TIMESTAMPTZ DEFAULT NOW() + INTERVAL '72 hours',
  max_downloads INT DEFAULT 5,
  download_count INT DEFAULT 0,
  is_revoked BOOLEAN DEFAULT false,
  last_downloaded_at TIMESTAMPTZ, created_at
)

-- 組合包商品
bundle_items (
  id UUID PK, bundle_id UUID FK→products,
  product_id UUID FK→products,
  quantity INT DEFAULT 1, display_order INT,
  UNIQUE(bundle_id, product_id)
)
```

#### 5. 訂單與付款
```sql
-- 訂單
orders (
  id UUID PK, order_number TEXT UNIQUE,  -- 格式: ORD-{timestamp}-{random}
  customer_id UUID FK→profiles,
  booking_id UUID FK→bookings,
  subscription_id UUID FK→user_subscriptions,
  status TEXT DEFAULT 'pending',
  -- pending | paid | processing | shipped | completed | cancelled | refunded
  payment_method TEXT,  -- stripe | ecpay | line_pay | bank_transfer
  subtotal_amount DECIMAL, total_amount DECIMAL,
  currency TEXT DEFAULT 'TWD',
  shipping_address JSONB,
  created_at, updated_at
)

-- 訂單項目
order_items (
  id UUID PK, order_id UUID FK→orders,
  photo_id UUID FK→photos, product_id UUID FK→products,
  variant_id UUID FK→product_variants,
  title TEXT, license_type TEXT, product_type TEXT,
  quantity INT, unit_price DECIMAL, total_price DECIMAL,
  created_at
)

-- 付款記錄
payments (
  id UUID PK, order_id UUID FK→orders,
  booking_id UUID FK→bookings,
  customer_id UUID FK→profiles,
  gateway TEXT,  -- stripe | ecpay | line_pay | bank_transfer
  gateway_payment_id TEXT,
  amount DECIMAL, currency TEXT DEFAULT 'TWD',
  status TEXT DEFAULT 'pending',  -- pending | succeeded | failed | refunded
  metadata JSONB, paid_at TIMESTAMPTZ,
  created_at, updated_at
)
```

#### 6. 訂閱方案
```sql
-- 訂閱方案定義
subscriptions (
  id UUID PK, name TEXT, slug TEXT UNIQUE,
  description TEXT,
  price_monthly DECIMAL, price_yearly DECIMAL,
  currency TEXT DEFAULT 'TWD',
  downloads_per_month INT,  -- null = 無限
  features JSONB,
  is_featured BOOLEAN DEFAULT false,
  display_order INT, is_active BOOLEAN DEFAULT true,
  stripe_product_id TEXT, stripe_monthly_price_id TEXT,
  stripe_yearly_price_id TEXT,
  created_at, updated_at
)
-- 預設方案: Basic (10 次/月), Pro (50 次/月), Unlimited (無限)

-- 使用者訂閱
user_subscriptions (
  id UUID PK, user_id UUID FK→profiles,
  subscription_id UUID FK→subscriptions,
  interval TEXT,  -- monthly | yearly
  status TEXT DEFAULT 'active',  -- active | past_due | cancelled | expired
  current_period_start TIMESTAMPTZ, current_period_end TIMESTAMPTZ,
  cancel_at_period_end BOOLEAN DEFAULT false,
  cancelled_at TIMESTAMPTZ,
  downloads_used INT DEFAULT 0, downloads_reset_at TIMESTAMPTZ,
  stripe_subscription_id TEXT,
  gateway TEXT,  -- stripe | ecpay | line_pay | bank_transfer
  created_at, updated_at
)
```

#### 7. 部落格與內容
```sql
-- 文章
posts (
  id UUID PK, author_id UUID FK→profiles,
  title TEXT, slug TEXT UNIQUE, excerpt TEXT,
  content TEXT,  -- TipTap JSON/HTML 格式
  cover_image_url TEXT,
  is_published BOOLEAN DEFAULT false,
  published_at TIMESTAMPTZ,
  created_at, updated_at
)

-- 留言（支援巢狀）
comments (
  id UUID PK, post_id UUID FK→posts,
  author_id UUID FK→profiles,
  parent_id UUID FK→comments,  -- 巢狀留言
  content TEXT,
  is_approved BOOLEAN DEFAULT false,
  created_at, updated_at
)

-- 客戶評價
reviews (
  id UUID PK, booking_id UUID FK→bookings,
  client_id UUID FK→profiles,
  rating INT CHECK (1-5), title TEXT, content TEXT,
  is_approved BOOLEAN DEFAULT false,
  is_featured BOOLEAN DEFAULT false,
  created_at, updated_at
)
```

#### 8. 系統功能
```sql
-- 通知
notifications (
  id UUID PK, user_id UUID FK→profiles,
  type TEXT, title TEXT, message TEXT,
  link TEXT, is_read BOOLEAN DEFAULT false,
  created_at
)

-- 聯絡訊息
contact_messages (
  id UUID PK, name TEXT, email TEXT,
  subject TEXT, message TEXT,
  is_read BOOLEAN DEFAULT false, created_at
)

-- 電子報訂閱
newsletter_subscriptions (
  id UUID PK, email TEXT UNIQUE,
  locale TEXT, is_active BOOLEAN DEFAULT true,
  subscribed_at, unsubscribed_at
)

-- 媒體庫
media (
  id UUID PK, uploader_id UUID FK→profiles,
  source TEXT,  -- cloudinary | supabase_storage
  bucket TEXT, path TEXT, public_url TEXT,
  title TEXT, alt_text TEXT,
  width INT, height INT, bytes BIGINT,
  tags TEXT[], created_at, updated_at
)

-- 網站設定（Key-Value）
settings (
  id UUID PK, key TEXT UNIQUE,
  value JSONB, description TEXT,
  created_at, updated_at
)

-- 稽核日誌
audit_logs (
  id UUID PK, actor_id UUID FK→auth.users,
  action TEXT, resource_type TEXT,
  resource_id TEXT, metadata JSONB,
  created_at
)
```

### RLS 政策重點

- **公開讀取**: portfolios, galleries, photos(public), posts(published), settings, media
- **認證用戶**: 各表格需登入才能讀取
- **權限檢查**: 使用 `public.authorize(permission)` 函式查詢 role_permissions
- **客戶隔離**: 客戶只能看自己的 bookings/orders/galleries/notifications
- **管理員完全存取**: admin 角色擁有所有權限
- **Storage buckets**: `portfolio-public`（公開）、`client-delivery`（私有）

---

## 核心架構模式

### 1. Supabase 客戶端工廠（3 種）

```typescript
// src/lib/supabase/server.ts — Server Components/Actions 用，受 RLS 保護
const supabase = await createSupabaseServerClient();

// src/lib/supabase/client.ts — 瀏覽器端，env 缺失時返回 null
const supabase = createSupabaseBrowserClient();

// src/lib/supabase/admin.ts — 繞過 RLS，僅限伺服器端
const { client, error } = getSupabaseAdmin();
```

### 2. 資料存取層 (DAL) 模式

所有資料庫查詢透過 `src/lib/dal/` — 每個 domain 一個檔案，統一從 `index.ts` 匯出。

```typescript
// 所有 DAL 函式回傳 { data, error } 結構
export async function getBookings(options): Promise<{ data: BookingRow[] | null; error: string | null }> {
  const supabase = await createSupabaseServerClient();
  // ... Supabase 查詢 ...
  return { data, error: null };
}
```

**DAL 模組列表**:
- `profiles.ts` — getProfile, updateProfile, getProfilesByRole, getAllProfiles
- `bookings.ts` — getBookings, getBookingById, createBooking, updateBooking, cancelBooking
- `orders.ts` — getOrders, getOrderById, createOrder (含事務回滾), updateOrderStatus, getOrderItems
- `photos.ts` — 作品集/相簿/照片完整 CRUD + getPublicPhotos, getProductPhotos
- `products.ts` — 商品/規格/數位資產/組合包完整 CRUD
- `subscriptions.ts` — 訂閱方案 CRUD + 使用者訂閱管理 + 下載次數追蹤
- `posts.ts` — 文章 CRUD + 留言 + 分頁 + 分類
- `reviews.ts` — 評價 CRUD
- `comments.ts` — 留言 CRUD（含巢狀）
- `client-galleries.ts` — 客戶相簿 + 照片項目
- `notifications.ts` — 通知 CRUD + 標記已讀
- `media.ts` — 媒體庫 CRUD
- `contact-messages.ts` — 聯絡訊息管理
- `settings.ts` — 設定讀寫（含快取）
- `newsletter.ts` — 電子報訂閱/退訂
- `search.ts` — 跨實體搜尋
- `audit-logs.ts` — 稽核日誌記錄
- `user-roles.ts` — 角色管理

### 3. Server Actions 模式

所有 Server Actions 在 `src/lib/actions/`，統一模式：

```typescript
"use server";

import { z } from "zod";
import type { ActionResult } from "@/lib/types/database";

const schema = z.object({ /* Zod 驗證 */ });

export async function someAction(input: unknown): Promise<ActionResult<T>> {
  // 1. Zod 驗證輸入
  const parsed = schema.safeParse(input);
  if (!parsed.success) return { data: null, error: "驗證失敗" };

  // 2. 認證檢查
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  // 3. 商業邏輯
  // ...

  // 4. 回傳 ActionResult
  return { data: result, error: null };
}
```

**Admin Actions**: 使用 `ensureAdminAccess()` helper 驗證 `profiles.role` 是否為 `admin` 或 `photographer`。

**Actions 列表**:
- `auth.ts` — 登入、註冊、登出、密碼重設
- `booking.ts` — 提交預約、取消預約
- `checkout.ts` — 下單（含訂單號生成 ORD-{timestamp}-{random}、金流 session 建立、失敗回滾）
- `payment.ts` — 建立付款 session
- `contact.ts` — 聯絡表單提交
- `newsletter.ts` — 電子報訂閱/退訂
- `comments.ts` — 留言 CRUD
- `notification.ts` — 通知管理
- `upload.ts` — 檔案上傳
- `client-gallery.ts` — 客戶相簿管理
- `audit-log.ts` — 稽核日誌寫入
- `admin-photos.ts` — 作品集/相簿/照片管理
- `admin-products.ts` — 商品/規格/資產管理
- `admin-bookings.ts` — 預約狀態更新
- `admin-orders.ts` — 訂單狀態更新 + 退款
- `admin-users.ts` — 使用者角色管理
- `admin-posts.ts` — 文章管理
- `admin-settings.ts` — 網站設定
- `admin-messages.ts` — 訊息管理
- `admin-media.ts` — 媒體庫管理
- `admin-delivery.ts` — 交付管理

### 4. 多金流 Registry 模式

```typescript
// src/lib/payment/types.ts
interface PaymentProvider {
  createSession(params): Promise<{ gatewayPaymentId: string; redirectUrl?: string }>;
  verify(params): Promise<boolean>;
  refund(params): Promise<{ refundId?: string; refunded: boolean }>;
}

// src/lib/payment/registry.ts — 工廠 + 懶實例化
const providers = {
  stripe: () => new StripeProvider(),
  ecpay: () => new ECPayProvider(),
  line_pay: () => new LinePayProvider(),
  bank_transfer: () => new BankTransferProvider(),
};

// 基於 env var 判斷可用性
function isGatewayEnabled(gateway: string): boolean;
function getPaymentProvider(gateway: string): PaymentProvider;
```

**Stripe 流程**: createSession → Stripe Checkout → webhook checkout.session.completed → 更新 DB
**ECPay 流程**: createSession → 產生表單 HTML → 跳轉 ECPay → webhook 回調驗證 CheckMacValue
**LINE Pay 流程**: createSession → Reserve API → 使用者授權 → confirm API → webhook
**銀行轉帳**: 無外部跳轉，手動確認

### 5. 訂單狀態機

```
pending → paid → processing → shipped → completed
              ↘ cancelled
              ↘ refunded
```

### 6. 速率限制

In-memory 速率限制器 (`src/lib/security/rate-limit.ts`)：
- `/api/upload/sign` — 20 req/min per IP
- `/api/download/[token]` — 30 req/min per IP
- `/api/payment/ecpay` — 30 req/min per IP
- `/api/webhooks/*` — 120 req/min per IP

---

## i18n 路由設定

```typescript
// src/i18n/routing.ts
import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export type AppLocale = "zh-TW" | "en" | "ja" | "ko";

export const routing = defineRouting({
  locales: ["zh-TW", "en", "ja", "ko"],
  defaultLocale: "zh-TW",
  localePrefix: "as-needed",  // 預設語言無 /zh-TW/ 前綴
});

// 使用以下匯出取代 next/link 和 next/navigation
export const { Link, useRouter, usePathname, redirect } = createNavigation(routing);
```

**翻譯 JSON 命名空間**（在 `messages/{locale}.json`）:
```
home, nav, footer, pricing, newsletter, blog, portfolio,
services, about, contact, booking, shop, checkout, cart,
auth, dashboard, admin, admin.products, admin.bookings,
admin.orders, admin.blog, admin.users, admin.delivery,
admin.messages, admin.media, admin.settings, common, search
```

---

## Middleware 流程

```typescript
// middleware.ts
// 1. next-intl 語言路由處理
// 2. Supabase session 刷新
// 3. 未登入用戶存取 /dashboard 或 /admin → 重導向 /{locale}/login
// 4. /admin 路由額外查詢 profiles.role，非 admin/photographer → 重導向首頁
```

---

## 頁面功能詳述

### 首頁 (`/`)
- Hero 區塊（動態標題/描述來自 settings）
- 精選作品（瀑布流展示）
- 服務概覽（6 個服務類別卡片）
- 數據統計（照片數/客戶數/婚禮數/年資）
- 客戶評價（輪播）
- CTA 行動呼籲橫幅
- JSON-LD 結構化資料

### 作品集 (`/portfolio`)
- 已發布的作品集列表
- 瀑布流網格排版 (react-photo-album)
- 燈箱瀏覽 (yet-another-react-lightbox)
- 分類篩選
- 麵包屑導航

### 部落格 (`/blog`)
- 文章列表（每頁 12 篇）+ 分頁
- 分類篩選
- 文章卡片（摘要、封面、日期）
- 文章詳情頁 + TipTap 富文本渲染
- 留言系統（巢狀）
- 相關文章推薦
- 社群分享連結
- RSS feed (`/blog/rss.xml`)

### 預約系統 (`/booking`)
多步驟精靈 (Wizard)：
1. Step 1: 資訊 — 選擇方案（Basic/Standard/Premium）
2. Step 2: 日期時間 — 日曆選擇 + 時段選擇
3. Step 3: 訂金 — 費用計算 + 付款資訊
4. Step 4: 確認 — 預約摘要 + 提交

### 商店 (`/shop`)
- 商品網格 + 篩選
- 商品詳情頁（圖片、描述、價格）
- 加入購物車
- 商品類型: digital_photo | preset | print | course | bundle

### 購物車 (`/cart`)
- 購物車項目顯示
- 數量調整
- 小計計算
- 前往結帳

### 結帳 (`/checkout`)
- 訂單摘要
- 付款方式選擇（Stripe/ECPay/LINE Pay/銀行轉帳）
- 收件地址
- 付款成功頁面 (`/checkout/success`)

### 管理後台 (`/admin`)
- **儀表板**: 4 個統計卡片 + 7 天營收圖表 + 近期活動
- **作品集管理**: Portfolio → Gallery → Photo 三層 CRUD + Cloudinary 上傳
- **商品管理**: 商品 CRUD + 規格/定價
- **預約管理**: 全部預約表格 + 狀態更新 + 詳情對話框
- **訂單管理**: 全部訂單 + 狀態流轉 + 退款
- **部落格管理**: 文章 CRUD + TipTap 編輯器 + 留言審核
- **使用者管理**: 角色分配（admin/photographer/client/community/visitor）
- **交付管理**: 建立客戶相簿 + 上傳照片 + 關聯預約
- **訊息管理**: 聯絡表單訊息 + 已讀標記
- **媒體庫**: 所有上傳媒體管理
- **設定**: 網站名稱/描述/社群連結/頁尾
- **稽核日誌**: 管理員操作追蹤

### 客戶儀表板 (`/dashboard`)
- **總覽**: 歡迎訊息 + 4 個統計卡 + 近期預約 + 快速操作
- **我的預約**: 預約列表 + 狀態 + 詳情
- **我的訂單**: 訂單歷史 + 消費統計
- **我的相簿**: 客戶交付相簿 + 下載
- **我的評價**: 提交評價（星級 + 文字）
- **通知**: 訂單/預約/相簿 通知 + 已讀標記
- **個人資料**: 編輯資訊 + 修改密碼

---

## 環境變數

### Server-Only（絕不暴露到前端）
```env
SUPABASE_SERVICE_ROLE_KEY=        # 必要：管理員操作
STRIPE_SECRET_KEY=                # Stripe 處理
STRIPE_WEBHOOK_SECRET=            # Stripe webhook 驗證
ECPAY_MERCHANT_ID=                # ECPay 商家
ECPAY_HASH_KEY=                   # ECPay 簽名
ECPAY_HASH_IV=                    # ECPay IV
CLOUDINARY_API_KEY=               # Cloudinary 簽名
CLOUDINARY_API_SECRET=            # Cloudinary 密鑰
LINE_PAY_CHANNEL_ID=              # LINE Pay
LINE_PAY_CHANNEL_SECRET=          # LINE Pay 簽名
LINE_PAY_SANDBOX=true             # true=測試, false=正式
RESEND_API_KEY=                   # Resend 郵件
```

### Public（建置時注入）
```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_APP_URL=
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
```

### 環境變數解析策略
- Supabase: 優先使用 runtime `SUPABASE_*`，回退到 `NEXT_PUBLIC_SUPABASE_*`
- `isSupabaseConfigured()`: 偵測佔位符值（placeholder），CI/test 時靜默失敗

---

## Docker 部署

3 階段建置：
```dockerfile
# Stage 1: 安裝依賴
FROM node:22-alpine AS deps
RUN npm ci

# Stage 2: 建置
FROM node:22-alpine AS builder
ARG NEXT_PUBLIC_SUPABASE_URL
ARG NEXT_PUBLIC_SUPABASE_ANON_KEY
# ... 其他 NEXT_PUBLIC_* ARG
RUN npm run build

# Stage 3: 生產運行
FROM node:22-alpine AS runner
USER nextjs (UID 1001, 非 root)
COPY --from=builder .next/standalone + static
EXPOSE 3000
CMD ["node", "server.js"]
```

---

## Next.js 設定重點

```typescript
// next.config.ts
const nextConfig = {
  output: "standalone",           // Docker 獨立產出
  images: {
    remotePatterns: [{ hostname: "res.cloudinary.com" }],
  },
  headers: [
    // X-Frame-Options: SAMEORIGIN
    // X-Content-Type-Options: nosniff
    // CSP (report-only)
    // Permissions-Policy: camera=(), microphone=(), geolocation=()
    // Referrer-Policy: strict-origin-when-cross-origin
  ],
};

// 透過 next-intl plugin 包裝
export default createNextIntlPlugin("./src/i18n/request.ts")(nextConfig);
```

---

## 測試策略

### 單元/整合測試 (Vitest)
- 環境: jsdom, globals 啟用
- Setup: `src/test/setup.ts` 匯入 `@testing-library/jest-dom/vitest`
- 測試檔案: `src/**/*.test.{ts,tsx}` 共置
- 覆蓋範圍: DAL 函式、Server Actions、Payment Registry、Rate Limiter、SEO 工具

### E2E 測試 (Playwright)
- 路徑: `tests/e2e/`
- 預設 Base URL: `localhost:3400`
- 6 個瀏覽器設定: Chromium, Firefox, WebKit, Edge, Pixel 5, iPhone 12
- CI: 1 worker, 2 retries, forbidOnly: true
- 測試場景: 頁面渲染、認證流程、管理後台、電商流程、客戶交付

---

## 電子郵件模板

使用 React Email + Resend 發送：
1. **Welcome** — 新用戶歡迎
2. **Booking Confirmation** — 預約確認（ID、日期、金額）
3. **Order Confirmation** — 訂單確認（訂單號、項目、總額）
4. **Password Reset** — 密碼重設連結
5. **Shipping Notification** — 出貨通知（追蹤資訊）

共用 `email-layout.tsx` 作為基礎排版。

---

## SEO 功能

- `src/lib/seo/json-ld.ts` — JSON-LD 結構化資料生成（LocalBusiness、Product 等）
- `src/lib/seo/url.ts` — Canonical URL 工具
- `src/app/sitemap.ts` — 動態 sitemap.xml
- `src/app/robots.ts` — robots.txt
- `src/app/[locale]/blog/rss.xml/route.ts` — RSS feed
- 每頁動態 metadata (title, description, og:image)

---

## 安全機制

1. **RLS**: Supabase Row Level Security 保護所有資料表
2. **速率限制**: In-memory rate limiter（IP 層級）
3. **Webhook 驗證**: Stripe HMAC、ECPay CheckMacValue、LINE Pay HMAC
4. **CSP Headers**: Content-Security-Policy (report-only 模式)
5. **Auth Middleware**: 路由保護 + 角色檢查
6. **下載 Token**: 72 小時過期 + 最多 5 次下載
7. **Admin Guard**: Server Component 角色檢查 + 稽核日誌
8. **輸入驗證**: 所有 Server Actions 使用 Zod schema 驗證

---

## 功能總覽清單

- [x] 專業攝影作品集（瀑布流/網格展示 + 燈箱）
- [x] 多步驟預約系統（方案選擇 + 日曆 + 訂金）
- [x] 電商商品目錄（數位照片/預設/印刷品/課程/組合包）
- [x] 多金流整合（Stripe/ECPay/LINE Pay/銀行轉帳）
- [x] 購物車 + 結帳流程
- [x] 客戶交付入口（私有相簿 + 下載）
- [x] 部落格平台（TipTap 編輯器 + 留言 + 分類）
- [x] 完整管理後台（12 個管理頁面）
- [x] 客戶儀表板（預約/訂單/相簿/通知）
- [x] 多語系支援（zh-TW/en/ja/ko）
- [x] 深色模式
- [x] RBAC 角色權限控制（5 個角色）
- [x] SEO 優化（JSON-LD/Sitemap/RSS/Meta）
- [x] 電子郵件通知（5 種模板）
- [x] 照片 EXIF 元資料管理
- [x] 數位資產下載（Token 保護）
- [x] 訂閱方案系統（月付/年付 + 下載配額）
- [x] 電子報訂閱系統
- [x] 聯絡表單 + 訊息管理
- [x] 媒體庫管理
- [x] 稽核日誌追蹤
- [x] 速率限制保護
- [x] 響應式設計（桌面/平板/手機）
- [x] Cloudinary 圖片 CDN
- [x] Docker 容器化部署
- [x] 完整測試覆蓋（Vitest + Playwright）


希望是動作大片 動畫感十足 連動動畫 下滑會有互動感的那種