"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, Plus, Trash2, Download, ExternalLink, Loader2 } from "lucide-react";

interface NewsItem {
  title: string;
  summary: string;
  content: string;
  source: string;
  sourceUrl: string;
  publishDate: string;
  keyword: string;
}

export default function CrawlerAdminPage() {
  const [keywords, setKeywords] = useState<string[]>(["电动叉车", "物流设备", "智能仓储"]);
  const [newKeyword, setNewKeyword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<NewsItem[]>([]);
  const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set());

  const addKeyword = () => {
    if (newKeyword && !keywords.includes(newKeyword)) {
      setKeywords([...keywords, newKeyword]);
      setNewKeyword("");
    }
  };

  const removeKeyword = (keyword: string) => {
    setKeywords(keywords.filter((k) => k !== keyword));
  };

  const crawlNews = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/crawler", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keywords, count: 15 }),
      });

      const data = await response.json();
      if (data.success) {
        setResults(data.data);
      }
    } catch (error) {
      console.error("采集失败:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleSelect = (index: number) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(index)) {
      newSelected.delete(index);
    } else {
      newSelected.add(index);
    }
    setSelectedItems(newSelected);
  };

  const toggleSelectAll = () => {
    if (selectedItems.size === results.length) {
      setSelectedItems(new Set());
    } else {
      setSelectedItems(new Set(results.map((_, i) => i)));
    }
  };

  const publishSelected = async () => {
    const selected = results.filter((_, i) => selectedItems.has(i));
    console.log("发布选中新闻:", selected);
    alert(`已选择 ${selected.length} 条新闻待发布（实际项目中会调用API保存到数据库）`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">新闻采集</h1>
        <p className="text-slate-500">从新浪新闻等媒体采集行业新闻</p>
      </div>

      {/* Keywords Management */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="text-lg">关键词管理</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <Input
              placeholder="输入关键词"
              value={newKeyword}
              onChange={(e) => setNewKeyword(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && addKeyword()}
              className="flex-1"
            />
            <Button onClick={addKeyword}>
              <Plus className="w-4 h-4 mr-2" />
              添加
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {keywords.map((keyword) => (
              <Badge key={keyword} variant="secondary" className="px-3 py-1">
                {keyword}
                <button
                  onClick={() => removeKeyword(keyword)}
                  className="ml-2 hover:text-red-600"
                >
                  ×
                </button>
              </Badge>
            ))}
          </div>
          <div className="pt-4">
            <Button onClick={crawlNews} disabled={isLoading || keywords.length === 0} size="lg">
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  采集中...
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 mr-2" />
                  开始采集
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Crawl Results */}
      {results.length > 0 && (
        <Card className="border-0 shadow-md">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">采集结果 ({results.length} 条)</CardTitle>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={publishSelected}
                  disabled={selectedItems.size === 0}
                >
                  <Download className="w-4 h-4 mr-2" />
                  发布选中 ({selectedItems.size})
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <Checkbox
                      checked={selectedItems.size === results.length}
                      onCheckedChange={toggleSelectAll}
                    />
                  </TableHead>
                  <TableHead>标题</TableHead>
                  <TableHead>来源</TableHead>
                  <TableHead>关键词</TableHead>
                  <TableHead>发布时间</TableHead>
                  <TableHead className="text-right">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {results.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Checkbox
                        checked={selectedItems.has(index)}
                        onCheckedChange={() => toggleSelect(index)}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="max-w-md">
                        <p className="font-medium text-slate-900 truncate">{item.title}</p>
                        <p className="text-sm text-slate-500 truncate">{item.summary}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{item.source}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{item.keyword}</Badge>
                    </TableCell>
                    <TableCell className="text-sm text-slate-500">
                      {new Date(item.publishDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end space-x-2">
                        {item.sourceUrl && (
                          <Button variant="ghost" size="sm" asChild>
                            <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          </Button>
                        )}
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
