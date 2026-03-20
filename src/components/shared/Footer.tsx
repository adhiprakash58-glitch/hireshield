import Link from 'next/link';
import { Shield, Github, Twitter, Linkedin, Mail, Heart } from 'lucide-react';

const footerLinks = {
  product: [
    { name: 'Features', href: '/?page=about' },
    { name: 'How It Works', href: '/?page=about#how-it-works' },
    { name: 'API Access', href: '/?page=about#api' },
    { name: 'Pricing', href: '/?page=about#pricing' },
  ],
  resources: [
    { name: 'Documentation', href: '/?page=about#docs' },
    { name: 'Blog', href: '/?page=about#blog' },
    { name: 'FAQ', href: '/?page=about#faq' },
    { name: 'Support', href: '/?page=about#support' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/?page=about#privacy' },
    { name: 'Terms of Service', href: '/?page=about#terms' },
    { name: 'Cookie Policy', href: '/?page=about#cookies' },
  ],
};

const socialLinks = [
  { name: 'GitHub', icon: Github, href: 'https://github.com' },
  { name: 'Twitter', icon: Twitter, href: 'https://twitter.com' },
  { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com' },
  { name: 'Email', icon: Mail, href: 'mailto:contact@hireshield.com' },
];

export default function Footer() {
  return (
    <footer className="w-full border-t bg-card/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Shield className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold">HireShield</span>
                <span className="text-xs text-muted-foreground">AI Job Detector</span>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm max-w-md mb-6">
              Protect yourself from job scams with our advanced AI-powered detection system. 
              HireShield uses machine learning to analyze job postings and identify potential fraud indicators.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <item.icon className="h-4 w-4" />
                  <span className="sr-only">{item.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Product</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Resources</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} HireShield. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Made with <Heart className="h-4 w-4 text-red-500 fill-red-500" /> for job seekers worldwide
          </p>
        </div>
      </div>
    </footer>
  );
}
