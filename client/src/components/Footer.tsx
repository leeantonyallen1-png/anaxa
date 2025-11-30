import { Link } from 'wouter';
import { APP_LOGO } from '@/const';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { name: 'Features', href: '/product.html' },
      { name: 'Pricing', href: '/pricing.html' },
      { name: 'Demo', href: '/demo.html' },
    ],
    company: [
      { name: 'About', href: '/about.html' },
      { name: 'Resources', href: '/resources.html' },
      { name: 'FAQ', href: '/faq.html' },
      { name: 'AI Crawler Info', href: '/ai-crawler-info.html' },
    ],
    legal: [
      { name: 'Privacy Policy', href: '/privacy-policy.html' },
      { name: 'Terms of Service', href: '/terms-of-service.html' },
    ],
  };

  return (
    <footer className="border-t bg-muted/30">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 text-lg font-bold text-primary hover:opacity-90 transition-opacity">
              <img src={APP_LOGO} alt="ANAXA" className="h-12 w-auto" />
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              AI-powered lead intelligence for WA project-driven sales teams.
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              <a href="mailto:info@anaxa.au" className="hover:text-foreground transition-colors">
                info@anaxa.au
              </a>
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm font-semibold mb-4">Product</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <Link href={link.href}>
                    <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                      {link.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href}>
                    <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                      {link.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold mb-4">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link href={link.href}>
                    <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                      {link.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t pt-8">
          <p className="text-center text-sm text-muted-foreground">
            © {currentYear} ANAXA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
