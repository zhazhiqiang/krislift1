import { NextRequest, NextResponse } from "next/server";
import { SearchClient, Config, HeaderUtils } from "coze-coding-dev-sdk";

export async function POST(request: NextRequest) {
  try {
    const { keywords, count = 10 } = await request.json();

    if (!keywords || !Array.isArray(keywords) || keywords.length === 0) {
      return NextResponse.json(
        { error: "请提供至少一个关键词" },
        { status: 400 }
      );
    }

    // 提取请求头
    const customHeaders = HeaderUtils.extractForwardHeaders(request.headers);
    
    // 初始化搜索客户端
    const config = new Config();
    const client = new SearchClient(config, customHeaders);

    // 搜索每个关键词的新闻
    const allResults = [];
    
    for (const keyword of keywords) {
      try {
        // 使用 webSearch 搜索新闻
        const response = await client.webSearch(
          `${keyword} 物流 仓储 设备`,
          Math.ceil(count / keywords.length),
          true // 需要 AI 摘要
        );

        if (response.web_items && response.web_items.length > 0) {
          const newsItems = response.web_items.map((item) => ({
            title: item.title,
            summary: item.summary || item.snippet,
            content: item.content || item.snippet,
            source: item.site_name,
            sourceUrl: item.url,
            publishDate: item.publish_time || new Date().toISOString(),
            keyword: keyword,
          }));
          allResults.push(...newsItems);
        }
      } catch (error) {
        console.error(`搜索关键词 "${keyword}" 失败:`, error);
      }
    }

    // 去重（根据标题）
    const uniqueResults = allResults.filter((item, index, self) => 
      index === self.findIndex((t) => t.title === item.title)
    );

    return NextResponse.json({
      success: true,
      data: uniqueResults.slice(0, count),
      total: uniqueResults.length,
    });
  } catch (error) {
    console.error("新闻采集失败:", error);
    return NextResponse.json(
      { error: "新闻采集失败，请稍后重试" },
      { status: 500 }
    );
  }
}
