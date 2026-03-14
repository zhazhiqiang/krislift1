"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Edit, Trash2, Eye, ExternalLink } from "lucide-react";

const news = [
  {
    id: 1,
    title: "克里斯机械参加2024国际物流设备展览会",
    category: "company",
    status: "published",
    publishDate: "2024-01-15",
    source: null,
  },
  {
    id: 2,
    title: "公司荣获江苏省高新技术企业认定",
    category: "company",
    status: "published",
    publishDate: "2024-01-10",
    source: null,
  },
  {
    id: 3,
    title: "新生产线正式投产，产能提升50%",
    category: "company",
    status: "published",
    publishDate: "2024-01-05",
    source: null,
  },
  {
    id: 4,
    title: "智能仓储设备市场规模预计2025年突破千亿",
    category: "industry",
    status: "published",
    publishDate: "2024-01-14",
    source: "新浪财经",
  },
  {
    id: 5,
    title: "新能源叉车成为行业发展新趋势",
    category: "industry",
    status: "published",
    publishDate: "2024-01-12",
    source: "物流周刊",
  },
];

export default function NewsAdminPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">新闻管理</h1>
          <p className="text-slate-500">管理公司新闻和行业新闻</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              发布新闻
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>发布新闻</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label>新闻标题</Label>
                <Input placeholder="输入新闻标题" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>新闻分类</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="选择分类" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="company">公司新闻</SelectItem>
                      <SelectItem value="industry">行业新闻</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>发布日期</Label>
                  <Input type="date" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>新闻摘要</Label>
                <Textarea placeholder="输入新闻摘要" rows={2} />
              </div>
              <div className="space-y-2">
                <Label>新闻内容</Label>
                <Textarea placeholder="输入新闻内容" rows={6} />
              </div>
              <div className="space-y-2">
                <Label>来源（行业新闻必填）</Label>
                <Input placeholder="输入新闻来源" />
              </div>
              <Button className="w-full">发布新闻</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-0 shadow-md">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">ID</TableHead>
                <TableHead>标题</TableHead>
                <TableHead>分类</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>发布日期</TableHead>
                <TableHead>来源</TableHead>
                <TableHead className="text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {news.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.id}</TableCell>
                  <TableCell className="max-w-xs truncate">{item.title}</TableCell>
                  <TableCell>
                    <Badge variant={item.category === "company" ? "default" : "secondary"}>
                      {item.category === "company" ? "公司新闻" : "行业新闻"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      已发布
                    </Badge>
                  </TableCell>
                  <TableCell>{item.publishDate}</TableCell>
                  <TableCell>
                    {item.source ? (
                      <span className="text-sm text-slate-600">{item.source}</span>
                    ) : (
                      <span className="text-sm text-slate-400">-</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
