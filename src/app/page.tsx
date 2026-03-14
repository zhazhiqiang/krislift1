import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowRight, 
  Shield, 
  Zap, 
  Award, 
  Users,
  ChevronRight,
  Cog,
  Gauge,
  TrendingUp,
  Clock
} from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "品质保证",
    description: "严格的质量控制体系，确保每一件产品都符合国际标准",
  },
  {
    icon: Zap,
    title: "技术创新",
    description: "持续的研发投入，引领行业技术发展方向",
  },
  {
    icon: Award,
    title: "专业认证",
    description: "通过ISO9001等多项国际认证，品质值得信赖",
  },
  {
    icon: Users,
    title: "优质服务",
    description: "专业团队提供全方位的技术支持和售后服务",
  },
];

const productCategories = [
  {
    name: "电动托盘车手柄",
    description: "人体工程学设计，操作舒适，响应灵敏",
    icon: Cog,
    href: "/products?category=handle",
    features: ["人体工程学设计", "IP65防护等级", "多种控制模式"],
  },
  {
    name: "加速器",
    description: "精准控制，安全可靠，使用寿命长",
    icon: Gauge,
    href: "/products?category=accelerator",
    features: ["精准速度控制", "过载保护", "长寿命设计"],
  },
];

const stats = [
  { value: "15+", label: "年行业经验" },
  { value: "500+", label: "合作客户" },
  { value: "50+", label: "专利技术" },
  { value: "99%", label: "客户满意度" },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
        <div className="container px-4 py-24 mx-auto max-w-7xl relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1.5 text-sm text-blue-300">
                <span className="mr-2">🏭</span>
                专业电动托盘车配件制造商
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                克里斯机械
                <span className="block text-blue-400 mt-2">Krislift</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-300 max-w-xl">
                专注于电动托盘车手柄和加速器的研发与制造，为全球物流仓储行业提供高品质、高性能的配件产品。
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700" asChild>
                  <Link href="/products">
                    查看产品
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-slate-500 text-white hover:bg-slate-800" asChild>
                  <Link href="/contact">联系我们</Link>
                </Button>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-transparent rounded-3xl" />
              <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-8 border border-slate-700">
                <div className="grid grid-cols-2 gap-4">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center p-4">
                      <div className="text-3xl md:text-4xl font-bold text-blue-400">{stat.value}</div>
                      <div className="text-sm text-slate-400 mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-50">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">为什么选择我们</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              克里斯机械凭借多年的行业经验和技术积累，为客户提供最优质的产品和服务
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">产品中心</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              我们提供全系列的电动托盘车配件，满足不同场景的使用需求
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {productCategories.map((category, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md overflow-hidden">
                <CardContent className="p-0">
                  <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-8 text-white">
                    <div className="flex items-center justify-between mb-4">
                      <category.icon className="w-12 h-12" />
                      <ChevronRight className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                    <p className="text-blue-100">{category.description}</p>
                  </div>
                  <div className="p-6">
                    <ul className="space-y-3">
                      {category.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-center text-sm text-slate-600">
                          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button variant="link" className="mt-4 p-0 text-blue-600 hover:text-blue-700" asChild>
                      <Link href={category.href}>
                        了解更多 <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* News Preview Section */}
      <section className="py-20 bg-slate-50">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">新闻动态</h2>
              <p className="text-slate-600">了解行业最新资讯和公司动态</p>
            </div>
            <Button variant="outline" asChild className="hidden sm:inline-flex">
              <Link href="/news">
                查看全部 <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="overflow-hidden hover:shadow-lg transition-shadow border-0 shadow-md">
                <div className="aspect-video bg-gradient-to-br from-slate-200 to-slate-300 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <TrendingUp className="w-12 h-12 text-slate-400" />
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="secondary">公司新闻</Badge>
                    <span className="text-xs text-slate-500 flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      2024-01-{i + 10}
                    </span>
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2 line-clamp-2">
                    克里斯机械参加2024国际物流设备展览会
                  </h3>
                  <p className="text-sm text-slate-600 line-clamp-3">
                    本次展会我们展出了最新研发的智能手柄系统，获得了现场客户的广泛关注...
                  </p>
                  <Button variant="link" className="mt-3 p-0 text-blue-600" asChild>
                    <Link href="/news/1">
                      阅读全文 <ArrowRight className="ml-1 h-3 w-3" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Button variant="outline" asChild>
              <Link href="/news">
                查看全部 <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container px-4 mx-auto max-w-7xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">准备开始合作了吗？</h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            无论您有任何关于产品或服务的问题，我们的专业团队随时为您解答
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-blue-50" asChild>
              <Link href="/contact">联系我们</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
              <Link href="/products">浏览产品</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
