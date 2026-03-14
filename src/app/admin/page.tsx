"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Newspaper, MessageSquare, Eye, TrendingUp } from "lucide-react";

const stats = [
  {
    title: "产品总数",
    value: "6",
    icon: Package,
    color: "bg-blue-500",
    change: "+2 本月新增",
  },
  {
    title: "新闻总数",
    value: "12",
    icon: Newspaper,
    color: "bg-purple-500",
    change: "+5 本月新增",
  },
  {
    title: "未读留言",
    value: "3",
    icon: MessageSquare,
    color: "bg-orange-500",
    change: "需要处理",
  },
  {
    title: "网站访问",
    value: "1,234",
    icon: Eye,
    color: "bg-green-500",
    change: "+15% 较上周",
  },
];

const recentActivities = [
  { action: "新增产品", item: "KLS-300 智能型手柄", time: "2小时前" },
  { action: "发布新闻", item: "克里斯机械参加2024国际物流设备展览会", time: "5小时前" },
  { action: "收到留言", item: "来自张先生的咨询", time: "1天前" },
  { action: "更新产品", item: "KLA-200 双路加速器", time: "2天前" },
  { action: "采集新闻", item: "智能仓储设备市场规模预计2025年突破千亿", time: "3天前" },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">仪表盘</h1>
        <p className="text-slate-500">欢迎回来，查看您的网站概况</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="border-0 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{stat.title}</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
                  <p className="text-xs text-slate-400 mt-1">{stat.change}</p>
                </div>
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="text-lg">最近活动</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start space-x-4 pb-4 border-b last:border-0 last:pb-0">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900">{activity.action}</p>
                    <p className="text-sm text-slate-600">{activity.item}</p>
                    <p className="text-xs text-slate-400 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="text-lg">访问趋势</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center h-48 text-slate-400">
              <div className="text-center">
                <TrendingUp className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>访问趋势图表</p>
                <p className="text-xs">（需要集成数据分析）</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
