import { useState } from "react";
import { Settings, Globe, Share2, Save } from "lucide-react";
import { toast } from "sonner";
import { siteSettings, SiteSettings } from "../../data/mockData";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../components/ui/tabs";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Switch } from "../../components/ui/switch";
import { Textarea } from "../../components/ui/textarea";

export default function AdminSettings() {
  const [settings, setSettings] = useState<SiteSettings>({
    ...siteSettings,
    socialLinks: siteSettings.socialLinks.map((link) => ({ ...link })),
  });

  const updateField = <K extends keyof SiteSettings>(
    key: K,
    value: SiteSettings[K]
  ) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const updateSocialLink = (
    index: number,
    field: "platform" | "url",
    value: string
  ) => {
    setSettings((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.map((link, i) =>
        i === index ? { ...link, [field]: value } : link
      ),
    }));
  };

  const handleSave = () => {
    toast.success("設定已儲存");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1
          className="text-2xl mb-1"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          網站設定
        </h1>
        <p className="text-sm text-muted-foreground">
          管理網站基本資訊、SEO 設定及社群連結
        </p>
      </div>

      <Tabs defaultValue="general" className="w-full">
        <TabsList>
          <TabsTrigger value="general" className="gap-1.5">
            <Settings className="w-4 h-4" />
            一般設定
          </TabsTrigger>
          <TabsTrigger value="seo" className="gap-1.5">
            <Globe className="w-4 h-4" />
            SEO 設定
          </TabsTrigger>
          <TabsTrigger value="social" className="gap-1.5">
            <Share2 className="w-4 h-4" />
            社群連結
          </TabsTrigger>
        </TabsList>

        {/* 一般設定 */}
        <TabsContent value="general">
          <div className="bg-card border border-border rounded-xl p-6 space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="siteName">網站名稱</Label>
                <Input
                  id="siteName"
                  value={settings.siteName}
                  onChange={(e) => updateField("siteName", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contactEmail">聯絡信箱</Label>
                <Input
                  id="contactEmail"
                  type="email"
                  value={settings.contactEmail}
                  onChange={(e) => updateField("contactEmail", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contactPhone">聯絡電話</Label>
                <Input
                  id="contactPhone"
                  value={settings.contactPhone}
                  onChange={(e) => updateField("contactPhone", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">地址</Label>
                <Input
                  id="address"
                  value={settings.address}
                  onChange={(e) => updateField("address", e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="siteDescription">網站描述</Label>
              <Textarea
                id="siteDescription"
                value={settings.siteDescription}
                onChange={(e) => updateField("siteDescription", e.target.value)}
                rows={3}
              />
            </div>

            <div className="flex items-center justify-between rounded-lg border border-border p-4">
              <div className="space-y-0.5">
                <Label htmlFor="maintenanceMode">維護模式</Label>
                <p className="text-sm text-muted-foreground">
                  啟用後前台將顯示維護中頁面，僅管理員可存取
                </p>
              </div>
              <Switch
                id="maintenanceMode"
                checked={settings.maintenanceMode}
                onCheckedChange={(checked) =>
                  updateField("maintenanceMode", checked)
                }
              />
            </div>

            <div className="flex justify-end">
              <Button onClick={handleSave} className="gap-1.5">
                <Save className="w-4 h-4" />
                儲存設定
              </Button>
            </div>
          </div>
        </TabsContent>

        {/* SEO 設定 */}
        <TabsContent value="seo">
          <div className="bg-card border border-border rounded-xl p-6 space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="seoTitle">SEO 標題</Label>
                <Input
                  id="seoTitle"
                  value={settings.seoTitle}
                  onChange={(e) => updateField("seoTitle", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="analytics">Analytics ID</Label>
                <Input
                  id="analytics"
                  value={settings.analytics}
                  onChange={(e) => updateField("analytics", e.target.value)}
                  placeholder="GA-XXXXXXXXX"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="seoDescription">SEO 描述</Label>
              <Textarea
                id="seoDescription"
                value={settings.seoDescription}
                onChange={(e) => updateField("seoDescription", e.target.value)}
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="seoKeywords">SEO 關鍵字</Label>
              <Input
                id="seoKeywords"
                value={settings.seoKeywords}
                onChange={(e) => updateField("seoKeywords", e.target.value)}
                placeholder="以逗號分隔關鍵字"
              />
            </div>

            <div className="flex justify-end">
              <Button onClick={handleSave} className="gap-1.5">
                <Save className="w-4 h-4" />
                儲存設定
              </Button>
            </div>
          </div>
        </TabsContent>

        {/* 社群連結 */}
        <TabsContent value="social">
          <div className="bg-card border border-border rounded-xl p-6 space-y-6">
            <div className="space-y-4">
              {settings.socialLinks.map((link, index) => (
                <div
                  key={index}
                  className="grid gap-4 sm:grid-cols-2 items-end"
                >
                  <div className="space-y-2">
                    <Label htmlFor={`platform-${index}`}>平台名稱</Label>
                    <Input
                      id={`platform-${index}`}
                      value={link.platform}
                      onChange={(e) =>
                        updateSocialLink(index, "platform", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor={`url-${index}`}>連結網址</Label>
                    <Input
                      id={`url-${index}`}
                      value={link.url}
                      onChange={(e) =>
                        updateSocialLink(index, "url", e.target.value)
                      }
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end">
              <Button onClick={handleSave} className="gap-1.5">
                <Save className="w-4 h-4" />
                儲存設定
              </Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
