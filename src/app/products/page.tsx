import { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Cog, Gauge, ArrowRight, CheckCircle } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "产品介绍",
  description: "克里斯机械专业提供电动托盘车手柄和加速器，品质卓越，性能可靠。",
};

const products = {
  handle: [
    {
      id: 1,
      name: "KLS-100 标准型手柄",
      description: "适用于常规电动托盘车，操作简便，性能稳定",
      features: ["IP65防护等级", "多功能按键布局", "紧急停止按钮", "符合人体工程学"],
      specifications: {
        "工作电压": "24V DC",
        "防护等级": "IP65",
        "工作温度": "-20°C ~ +50°C",
        "材质": "高强度工程塑料",
      },
    },
    {
      id: 2,
      name: "KLS-200 增强型手柄",
      description: "高端配置，支持多种操作模式，适用于复杂作业环境",
      features: ["多种操作模式", "高精度控制", "蓝牙连接", "智能显示屏"],
      specifications: {
        "工作电压": "24V/48V DC",
        "防护等级": "IP67",
        "工作温度": "-30°C ~ +60°C",
        "材质": "铝合金+工程塑料",
      },
    },
    {
      id: 3,
      name: "KLS-300 智能型手柄",
      description: "新一代智能手柄，集成物联网功能，支持远程监控",
      features: ["物联网集成", "远程监控", "故障诊断", "数据记录"],
      specifications: {
        "工作电压": "24V/48V DC",
        "防护等级": "IP67",
        "连接方式": "WiFi/4G/蓝牙",
        "显示屏": "3.5寸彩色触控屏",
      },
    },
  ],
  accelerator: [
    {
      id: 1,
      name: "KLA-100 电子加速器",
      description: "高精度电子控制，响应迅速，控制精准",
      features: ["高精度控制", "快速响应", "过载保护", "使用寿命长"],
      specifications: {
        "工作电压": "24V DC",
        "输出信号": "0-5V/0-10V",
        "响应时间": "<50ms",
        "使用寿命": ">100万次",
      },
    },
    {
      id: 2,
      name: "KLA-200 双路加速器",
      description: "双通道设计，支持正反转控制，适用于高负载场景",
      features: ["双通道输出", "正反转控制", "软启动功能", "故障自检"],
      specifications: {
        "工作电压": "24V/48V DC",
        "输出通道": "双路",
        "最大电流": "20A",
        "防护等级": "IP65",
      },
    },
    {
      id: 3,
      name: "KLA-300 智能加速器",
      description: "集成智能控制算法，自适应负载，节能环保",
      features: ["智能控制算法", "自适应负载", "能耗优化", "CAN总线通讯"],
      specifications: {
        "工作电压": "24V/48V DC",
        "通讯接口": "CAN/RS485",
        "控制模式": "速度/扭矩/位置",
        "能效等级": "IE4",
      },
    },
  ],
};

export default function ProductsPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white py-20">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">产品中心</h1>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              克里斯机械提供全系列的电动托盘车配件，满足不同场景的使用需求
            </p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16">
        <div className="container px-4 mx-auto max-w-7xl">
          <Tabs defaultValue="handle" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
              <TabsTrigger value="handle" className="flex items-center gap-2">
                <Cog className="w-4 h-4" />
                电动托盘车手柄
              </TabsTrigger>
              <TabsTrigger value="accelerator" className="flex items-center gap-2">
                <Gauge className="w-4 h-4" />
                加速器
              </TabsTrigger>
            </TabsList>

            {/* Handle Products */}
            <TabsContent value="handle" className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.handle.map((product) => (
                  <Card key={product.id} className="overflow-hidden hover:shadow-xl transition-shadow border-0 shadow-lg">
                    <div className="aspect-video bg-gradient-to-br from-blue-100 to-blue-200 relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Cog className="w-20 h-20 text-blue-600 opacity-50" />
                      </div>
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-blue-600">手柄</Badge>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{product.name}</h3>
                      <p className="text-slate-600 mb-4">{product.description}</p>
                      
                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-slate-900 mb-2">产品特性</h4>
                        <ul className="space-y-1">
                          {product.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center text-sm text-slate-600">
                              <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-slate-900 mb-2">技术参数</h4>
                        <div className="space-y-1">
                          {Object.entries(product.specifications).map(([key, value]) => (
                            <div key={key} className="flex justify-between text-sm">
                              <span className="text-slate-500">{key}</span>
                              <span className="text-slate-900 font-medium">{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <Button className="w-full mt-4" asChild>
                        <Link href={`/products/${product.id}`}>
                          了解详情 <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Accelerator Products */}
            <TabsContent value="accelerator" className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.accelerator.map((product) => (
                  <Card key={product.id} className="overflow-hidden hover:shadow-xl transition-shadow border-0 shadow-lg">
                    <div className="aspect-video bg-gradient-to-br from-purple-100 to-purple-200 relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Gauge className="w-20 h-20 text-purple-600 opacity-50" />
                      </div>
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-purple-600">加速器</Badge>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{product.name}</h3>
                      <p className="text-slate-600 mb-4">{product.description}</p>
                      
                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-slate-900 mb-2">产品特性</h4>
                        <ul className="space-y-1">
                          {product.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center text-sm text-slate-600">
                              <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-slate-900 mb-2">技术参数</h4>
                        <div className="space-y-1">
                          {Object.entries(product.specifications).map(([key, value]) => (
                            <div key={key} className="flex justify-between text-sm">
                              <span className="text-slate-500">{key}</span>
                              <span className="text-slate-900 font-medium">{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <Button className="w-full mt-4" asChild>
                        <Link href={`/products/${product.id}`}>
                          了解详情 <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-slate-50">
        <div className="container px-4 mx-auto max-w-7xl text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
            需要定制化解决方案？
          </h2>
          <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
            我们的工程师团队可以根据您的具体需求，提供定制化的产品和解决方案
          </p>
          <Button size="lg" asChild>
            <Link href="/contact">
              联系我们 <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
