/**
 * Generic placeholder for admin sub-pages.
 * In a full implementation, each page would have full CRUD functionality.
 */
import { useLocation } from "react-router";
import { Construction } from "lucide-react";

const PAGE_META: Record<string, { title: string; desc: string }> = {
  "/admin/photos": { title: "作品集管理", desc: "管理所有作品集、相簿和照片。支援 Cloudinary 上傳。" },
  "/admin/products": { title: "商品管理", desc: "管理數位商品、Preset、實體印刷品和課程。" },
  "/admin/bookings": { title: "預約管理", desc: "查看和管理所有攝影預約，更新預約狀態。" },
  "/admin/orders": { title: "訂單管理", desc: "查看所有訂單，處理退款和狀態更新。" },
  "/admin/blog": { title: "部落格管理", desc: "撰寫和管理部落格文章，審核留言。" },
  "/admin/users": { title: "使用者管理", desc: "管理所有用戶帳號和角色分配。" },
  "/admin/delivery": { title: "交付管理", desc: "建立客戶私人相簿，管理照片交付。" },
  "/admin/messages": { title: "訊息管理", desc: "查看和回覆客戶聯絡表單訊息。" },
  "/admin/media": { title: "媒體庫", desc: "管理所有上傳的圖片和媒體文件。" },
  "/admin/settings": { title: "網站設定", desc: "修改網站名稱、SEO、社群連結等設定。" },
  "/admin/audit": { title: "稽核日誌", desc: "查看所有管理員操作紀錄。" },
};

export default function AdminSubPage() {
  const { pathname } = useLocation();
  const meta = PAGE_META[pathname] || { title: "頁面", desc: "此頁面正在建構中。" };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center mx-auto mb-5">
        <Construction className="w-8 h-8 text-amber-500" />
      </div>
      <h1 className="text-2xl mb-2" style={{ fontFamily: "var(--font-heading)" }}>{meta.title}</h1>
      <p className="text-sm text-muted-foreground max-w-sm mb-6">{meta.desc}</p>
      <div className="bg-card border border-border rounded-xl px-6 py-4 text-sm text-muted-foreground max-w-sm">
        <p>此頁面在完整版本中具備完整的 CRUD 功能。</p>
        <p className="mt-1">連接 Supabase 後即可啟用所有功能。</p>
      </div>
    </div>
  );
}
