"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Save } from "lucide-react";

export default function SettingsAdminPage() {
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
    alert("设置已保存");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">网站设置</h1>
          <p className="text-slate-500">管理网站基本信息和配置</p>
        </div>
      </div>

      <Tabs defaultValue="basic" className="space-y-4">
        <TabsList>
          <TabsTrigger value="basic">基本信息</TabsTrigger>
          <TabsTrigger value="contact">联系方式</TabsTrigger>
          <TabsTrigger value="seo">SEO设置</TabsTrigger>
        </TabsList>

        <TabsContent value="basic">
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle>网站基本信息</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>网站名称</Label>
                  <Input defaultValue="克里斯机械" />
                </div>
                <div className="space-y-2">
                  <Label>网站域名</Label>
                  <Input defaultValue="krislift.com" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>网站描述</Label>
                <Textarea
                  defaultValue="克里斯机械专注于电动托盘车手柄和加速器的研发与制造，为全球物流仓储行业提供高品质、高性能的配件产品。"
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label>关键词（用逗号分隔）</Label>
                <Input defaultValue="电动托盘车,手柄,加速器,物流设备,仓储设备,叉车配件" />
              </div>
              <Button onClick={handleSave} disabled={isSaving}>
                <Save className="w-4 h-4 mr-2" />
                {isSaving ? "保存中..." : "保存设置"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contact">
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle>联系方式</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>公司名称</Label>
                  <Input defaultValue="克里斯机械有限公司" />
                </div>
                <div className="space-y-2">
                  <Label>联系电话</Label>
                  <Input defaultValue="+86 123-4567-8900" />
                </div>
                <div className="space-y-2">
                  <Label>电子邮箱</Label>
                  <Input defaultValue="info@krislift.com" />
                </div>
                <div className="space-y-2">
                  <Label>传真号码</Label>
                  <Input defaultValue="+86 123-4567-8901" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>公司地址</Label>
                <Input defaultValue="中国·江苏省" />
              </div>
              <div className="space-y-2">
                <Label>工作时间</Label>
                <Input defaultValue="周一至周五: 9:00 - 18:00" />
              </div>
              <Button onClick={handleSave} disabled={isSaving}>
                <Save className="w-4 h-4 mr-2" />
                {isSaving ? "保存中..." : "保存设置"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="seo">
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle>SEO 设置</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>网站标题（Title）</Label>
                <Input defaultValue="克里斯机械 | 专业电动托盘车配件制造商" />
              </div>
              <div className="space-y-2">
                <Label>网站描述（Description）</Label>
                <Textarea
                  defaultValue="克里斯机械专注于电动托盘车手柄和加速器的研发与制造，为全球物流仓储行业提供高品质配件产品。"
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label>Open Graph 标题</Label>
                <Input defaultValue="克里斯机械 | 专业电动托盘车配件制造商" />
              </div>
              <div className="space-y-2">
                <Label>Open Graph 描述</Label>
                <Textarea
                  defaultValue="专注于电动托盘车手柄和加速器的研发与制造，为物流仓储行业提供高品质配件产品。"
                  rows={2}
                />
              </div>
              <Button onClick={handleSave} disabled={isSaving}>
                <Save className="w-4 h-4 mr-2" />
                {isSaving ? "保存中..." : "保存设置"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
