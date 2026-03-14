import { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Clock, ArrowRight, TrendingUp, Building } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "新闻中心",
  description: "了解克里斯机械最新动态和行业资讯",
};

const newsData = {
  company: [
    {
      id: 1,
      title: "克里斯机械参加2024国际物流设备展览会",
      summary: "本次展会我们展出了最新研发的智能手柄系统，获得了现场客户的广泛关注和好评。",
      date: "2024-01-15",
      category: "company",
      content: "2024年1月15日，克里斯机械参加了在上海举办的国际物流设备展览会...",
    },
    {
      id: 2,
      title: "公司荣获江苏省高新技术企业认定",
      summary: "凭借多年的技术积累和创新能力，克里斯机械成功通过高新技术企业认定。",
      date: "2024-01-10",
      category: "company",
      content: "经过严格的评审和审核，克里斯机械正式获得江苏省高新技术企业认定...",
    },
    {
      id: 3,
      title: "新生产线正式投产，产能提升50%",
      summary: "随着新生产线的投入使用，我们的产能得到显著提升，更好地满足客户需求。",
      date: "2024-01-05",
      category: "company",
      content: "经过半年的建设和调试，我们的新生产线已经正式投入使用...",
    },
  ],
  industry: [
    {
      id: 4,
      title: "智能仓储设备市场规模预计2025年突破千亿",
      summary: "随着电商行业的快速发展，智能仓储设备市场需求持续增长。",
      date: "2024-01-14",
      category: "industry",
      source: "新浪财经",
      content: "根据最新市场研究报告显示，智能仓储设备市场规模预计在2025年突破千亿元...",
    },
    {
      id: 5,
      title: "新能源叉车成为行业发展新趋势",
      summary: "环保政策推动下，新能源叉车市场份额逐年提升，锂电叉车成为主流选择。",
      date: "2024-01-12",
      category: "industry",
      source: "物流周刊",
      content: "在国家双碳政策的推动下，新能源叉车正在成为行业发展的新趋势...",
    },
    {
      id: 6,
      title: "物流自动化程度提升，对配件品质要求更高",
      summary: "随着物流仓储自动化程度不断提升，对电动叉车配件的性能和品质提出了更高要求。",
      date: "2024-01-08",
      category: "industry",
      source: "中国物流报",
      content: "物流仓储行业的快速发展推动了对高性能配件的需求...",
    },
  ],
};

export default function NewsPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white py-20">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">新闻中心</h1>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              了解克里斯机械最新动态和行业资讯
            </p>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-16">
        <div className="container px-4 mx-auto max-w-7xl">
          <Tabs defaultValue="company" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
              <TabsTrigger value="company" className="flex items-center gap-2">
                <Building className="w-4 h-4" />
                公司新闻
              </TabsTrigger>
              <TabsTrigger value="industry" className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                行业新闻
              </TabsTrigger>
            </TabsList>

            {/* Company News */}
            <TabsContent value="company" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {newsData.company.map((news) => (
                  <Card key={news.id} className="overflow-hidden hover:shadow-xl transition-shadow border-0 shadow-lg">
                    <div className="aspect-video bg-gradient-to-br from-blue-100 to-blue-200 relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Building className="w-16 h-16 text-blue-600 opacity-50" />
                      </div>
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-blue-600">公司新闻</Badge>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center text-sm text-slate-500 mb-3">
                        <Clock className="w-4 h-4 mr-1" />
                        {news.date}
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2">
                        {news.title}
                      </h3>
                      <p className="text-sm text-slate-600 mb-4 line-clamp-3">
                        {news.summary}
                      </p>
                      <Button variant="link" className="p-0 text-blue-600" asChild>
                        <Link href={`/news/${news.id}`}>
                          阅读全文 <ArrowRight className="ml-1 h-4 w-4" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Industry News */}
            <TabsContent value="industry" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {newsData.industry.map((news) => (
                  <Card key={news.id} className="overflow-hidden hover:shadow-xl transition-shadow border-0 shadow-lg">
                    <div className="aspect-video bg-gradient-to-br from-purple-100 to-purple-200 relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <TrendingUp className="w-16 h-16 text-purple-600 opacity-50" />
                      </div>
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-purple-600">行业新闻</Badge>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between text-sm text-slate-500 mb-3">
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {news.date}
                        </div>
                        {news.source && (
                          <span className="text-xs">来源：{news.source}</span>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2">
                        {news.title}
                      </h3>
                      <p className="text-sm text-slate-600 mb-4 line-clamp-3">
                        {news.summary}
                      </p>
                      <Button variant="link" className="p-0 text-blue-600" asChild>
                        <Link href={`/news/${news.id}`}>
                          阅读全文 <ArrowRight className="ml-1 h-4 w-4" />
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
            订阅我们的新闻通讯
          </h2>
          <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
            获取最新产品资讯和行业动态，第一时间了解我们的最新动态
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
