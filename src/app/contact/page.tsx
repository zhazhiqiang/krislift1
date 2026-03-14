"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send,
  CheckCircle
} from "lucide-react";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // 模拟提交
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white py-20">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">联系我们</h1>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              我们期待与您的合作，欢迎随时联系我们
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">发送消息</h2>
                
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">
                      提交成功！
                    </h3>
                    <p className="text-slate-600">
                      感谢您的留言，我们会尽快与您联系。
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">姓名 *</Label>
                        <Input id="name" placeholder="您的姓名" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="company">公司名称</Label>
                        <Input id="company" placeholder="您的公司" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">邮箱 *</Label>
                        <Input id="email" type="email" placeholder="您的邮箱" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">电话</Label>
                        <Input id="phone" type="tel" placeholder="您的电话" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">主题</Label>
                      <Input id="subject" placeholder="咨询主题" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">留言内容 *</Label>
                      <Textarea
                        id="message"
                        placeholder="请输入您的留言..."
                        rows={5}
                        required
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full" 
                      size="lg"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        "发送中..."
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          发送消息
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div className="space-y-8">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-6">联系方式</h2>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 mb-1">公司地址</h3>
                        <p className="text-slate-600">中国·江苏省</p>
                        <p className="text-sm text-slate-500">详细地址请致电咨询</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 mb-1">联系电话</h3>
                        <p className="text-slate-600">+86 123-4567-8900</p>
                        <p className="text-sm text-slate-500">工作日 9:00-18:00</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 mb-1">电子邮箱</h3>
                        <p className="text-slate-600">info@krislift.com</p>
                        <p className="text-sm text-slate-500">24小时内回复</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Clock className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 mb-1">工作时间</h3>
                        <p className="text-slate-600">周一至周五: 9:00 - 18:00</p>
                        <p className="text-sm text-slate-500">周六日及节假日休息</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-600 to-blue-800 text-white">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold mb-4">需要技术支持？</h3>
                  <p className="text-blue-100 mb-6">
                    我们的专业技术团队随时为您提供产品咨询和技术支持服务。
                  </p>
                  <Button variant="secondary" className="w-full bg-white text-blue-600 hover:bg-blue-50">
                    查看技术文档
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-slate-50">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">公司位置</h2>
            <p className="text-slate-600">欢迎莅临参观指导</p>
          </div>
          <div className="aspect-video bg-slate-200 rounded-lg flex items-center justify-center">
            <div className="text-center text-slate-500">
              <MapPin className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>地图加载中...</p>
              <p className="text-sm">中国·江苏省</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
