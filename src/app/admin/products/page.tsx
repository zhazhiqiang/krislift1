"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Plus, Edit, Trash2, Eye } from "lucide-react";

const products = [
  {
    id: 1,
    name: "KLS-100 标准型手柄",
    category: "handle",
    status: "active",
    createdAt: "2024-01-10",
  },
  {
    id: 2,
    name: "KLS-200 增强型手柄",
    category: "handle",
    status: "active",
    createdAt: "2024-01-11",
  },
  {
    id: 3,
    name: "KLS-300 智能型手柄",
    category: "handle",
    status: "active",
    createdAt: "2024-01-12",
  },
  {
    id: 4,
    name: "KLA-100 电子加速器",
    category: "accelerator",
    status: "active",
    createdAt: "2024-01-13",
  },
  {
    id: 5,
    name: "KLA-200 双路加速器",
    category: "accelerator",
    status: "active",
    createdAt: "2024-01-14",
  },
  {
    id: 6,
    name: "KLA-300 智能加速器",
    category: "accelerator",
    status: "active",
    createdAt: "2024-01-15",
  },
];

export default function ProductsAdminPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">产品管理</h1>
          <p className="text-slate-500">管理所有产品信息</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              添加产品
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>添加产品</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <Label>产品名称</Label>
                <Input placeholder="输入产品名称" />
              </div>
              <div className="space-y-2">
                <Label>产品分类</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="选择分类" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="handle">手柄</SelectItem>
                    <SelectItem value="accelerator">加速器</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="col-span-2 space-y-2">
                <Label>产品描述</Label>
                <Textarea placeholder="输入产品描述" rows={3} />
              </div>
              <div className="col-span-2 space-y-2">
                <Label>产品特性（每行一个）</Label>
                <Textarea placeholder="输入产品特性" rows={4} />
              </div>
              <div className="col-span-2">
                <Button className="w-full">保存产品</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-0 shadow-md">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>产品名称</TableHead>
                <TableHead>分类</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>创建时间</TableHead>
                <TableHead className="text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.id}</TableCell>
                  <TableCell>{product.name}</TableCell>
                  <TableCell>
                    <Badge variant={product.category === "handle" ? "default" : "secondary"}>
                      {product.category === "handle" ? "手柄" : "加速器"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      已上架
                    </Badge>
                  </TableCell>
                  <TableCell>{product.createdAt}</TableCell>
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
