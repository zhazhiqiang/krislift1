import type { Metadata } from 'next';
import { Inspector } from 'react-dev-inspector';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export const metadata: Metadata = {
  title: {
    default: '克里斯机械 | 专业电动托盘车配件制造商',
    template: '%s | 克里斯机械',
  },
  description: '克里斯机械专注于电动托盘车手柄和加速器的研发与制造，致力于为物流仓储行业提供高品质、高性能的配件产品。',
  keywords: [
    '克里斯机械',
    'Krislift',
    '电动托盘车',
    '手柄',
    '加速器',
    '物流设备',
    '仓储设备',
    '叉车配件',
  ],
  authors: [{ name: '克里斯机械', url: 'https://krislift.com' }],
  generator: 'Next.js',
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: '克里斯机械 | 专业电动托盘车配件制造商',
    description: '专注于电动托盘车手柄和加速器的研发与制造，为物流仓储行业提供高品质配件产品。',
    url: 'https://krislift.com',
    siteName: '克里斯机械',
    locale: 'zh_CN',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isDev = process.env.NODE_ENV === 'development';

  return (
    <html lang="zh-CN">
      <body className="antialiased min-h-screen flex flex-col">
        {isDev && <Inspector />}
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
