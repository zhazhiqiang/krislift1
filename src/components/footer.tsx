import Link from "next/link";

const footerLinks = {
  products: [
    { name: "电动托盘车手柄", href: "/products?category=handle" },
    { name: "加速器", href: "/products?category=accelerator" },
  ],
  company: [
    { name: "关于我们", href: "/about" },
    { name: "新闻中心", href: "/news" },
    { name: "联系我们", href: "/contact" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container px-4 py-12 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">K</span>
              </div>
              <div className="ml-3">
                <div className="text-lg font-bold text-white">克里斯机械</div>
                <div className="text-xs text-slate-400">KRISLIFT</div>
              </div>
            </div>
            <p className="text-sm text-slate-400 mb-4 max-w-md">
              克里斯机械专注于电动托盘车手柄和加速器的研发与制造，致力于为物流仓储行业提供高品质、高性能的配件产品。
            </p>
            <div className="text-sm text-slate-400">
              <p>地址：中国·江苏省</p>
              <p>邮箱：info@krislift.com</p>
              <p>网址：www.krislift.com</p>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-white font-semibold mb-4">产品中心</h3>
            <ul className="space-y-2">
              {footerLinks.products.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">关于我们</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} 克里斯机械 Krislift. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="/privacy" className="text-sm text-slate-400 hover:text-white transition-colors">
              隐私政策
            </Link>
            <Link href="/terms" className="text-sm text-slate-400 hover:text-white transition-colors">
              使用条款
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
