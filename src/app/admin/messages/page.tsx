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
import { Eye, Trash2, CheckCircle } from "lucide-react";

const messages = [
  {
    id: 1,
    name: "张先生",
    email: "zhang@example.com",
    phone: "138****1234",
    company: "XX物流公司",
    message: "您好，我对贵公司的KLS-200手柄很感兴趣，想了解更多技术参数和价格信息。",
    isRead: false,
    createdAt: "2024-01-15 14:30",
  },
  {
    id: 2,
    name: "李女士",
    email: "li@example.com",
    phone: "139****5678",
    company: "YY仓储设备",
    message: "请问贵公司是否提供定制化服务？我们需要一批特殊规格的加速器。",
    isRead: false,
    createdAt: "2024-01-14 10:20",
  },
  {
    id: 3,
    name: "王总",
    email: "wang@example.com",
    phone: "137****9012",
    company: "ZZ集团",
    message: "希望与贵公司建立长期合作关系，期待商务洽谈。",
    isRead: true,
    createdAt: "2024-01-13 16:45",
  },
];

export default function MessagesAdminPage() {
  const [selectedMessage, setSelectedMessage] = useState<typeof messages[0] | null>(null);

  const markAsRead = (id: number) => {
    console.log("标记为已读:", id);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">留言管理</h1>
        <p className="text-slate-500">查看和管理客户留言</p>
      </div>

      <Card className="border-0 shadow-md">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">状态</TableHead>
                <TableHead>姓名</TableHead>
                <TableHead>公司</TableHead>
                <TableHead>联系方式</TableHead>
                <TableHead>留言内容</TableHead>
                <TableHead>时间</TableHead>
                <TableHead className="text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {messages.map((msg) => (
                <TableRow key={msg.id} className={!msg.isRead ? "bg-blue-50" : ""}>
                  <TableCell>
                    {msg.isRead ? (
                      <Badge variant="outline" className="text-slate-500">
                        已读
                      </Badge>
                    ) : (
                      <Badge className="bg-blue-600">未读</Badge>
                    )}
                  </TableCell>
                  <TableCell className="font-medium">{msg.name}</TableCell>
                  <TableCell>{msg.company || "-"}</TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{msg.email}</div>
                      <div className="text-slate-500">{msg.phone}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <p className="max-w-xs truncate text-sm">{msg.message}</p>
                  </TableCell>
                  <TableCell className="text-sm text-slate-500">{msg.createdAt}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm" onClick={() => setSelectedMessage(msg)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-lg">
                          <DialogHeader>
                            <DialogTitle>留言详情</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4 py-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm text-slate-500">姓名</p>
                                <p className="font-medium">{msg.name}</p>
                              </div>
                              <div>
                                <p className="text-sm text-slate-500">公司</p>
                                <p className="font-medium">{msg.company || "-"}</p>
                              </div>
                              <div>
                                <p className="text-sm text-slate-500">邮箱</p>
                                <p className="font-medium">{msg.email}</p>
                              </div>
                              <div>
                                <p className="text-sm text-slate-500">电话</p>
                                <p className="font-medium">{msg.phone}</p>
                              </div>
                            </div>
                            <div>
                              <p className="text-sm text-slate-500 mb-2">留言内容</p>
                              <p className="p-3 bg-slate-50 rounded-lg">{msg.message}</p>
                            </div>
                            <div className="flex space-x-2">
                              {!msg.isRead && (
                                <Button onClick={() => markAsRead(msg.id)} className="flex-1">
                                  <CheckCircle className="w-4 h-4 mr-2" />
                                  标记为已读
                                </Button>
                              )}
                              <Button variant="outline" className="flex-1" asChild>
                                <a href={`mailto:${msg.email}`}>回复邮件</a>
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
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
