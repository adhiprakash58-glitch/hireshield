'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { 
  Shield, 
  Menu, 
  Home, 
  Search, 
  History, 
  Info,
  ChevronRight
} from 'lucide-react';

const navigation = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Analyze', href: '/?page=analyze', icon: Search },
  { name: 'History', href: '/?page=history', icon: History },
  { name: 'About', href: '/?page=about', icon: Info },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-lg transition-transform group-hover:scale-105">
            <Shield className="h-6 w-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-foreground">
              HireShield
            </span>
            <span className="text-xs text-muted-foreground -mt-1">
              AI Job Detector
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navigation.map((item) => (
            <Link key={item.name} href={item.href}>
              <Button 
                variant="ghost" 
                className="gap-2 text-muted-foreground hover:text-foreground hover:bg-accent transition-all"
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </Button>
            </Link>
          ))}
          <Link href="/?page=analyze">
            <Button className="ml-2 gap-2 bg-primary hover:bg-primary/90 text-primary-foreground shadow-md">
              Start Analysis
              <ChevronRight className="h-4 w-4" />
            </Button>
          </Link>
        </nav>

        {/* Mobile Navigation */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <div className="flex flex-col gap-4 mt-8">
              {/* Logo in mobile menu */}
              <div className="flex items-center gap-2 pb-4 border-b">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Shield className="h-6 w-6" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold">HireShield</span>
                  <span className="text-xs text-muted-foreground">
                    AI Job Detector
                  </span>
                </div>
              </div>

              {/* Mobile nav links */}
              {navigation.map((item) => (
                <Link 
                  key={item.name} 
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                >
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start gap-3 text-left py-4"
                  >
                    <item.icon className="h-5 w-5 text-primary" />
                    <span className="text-base">{item.name}</span>
                  </Button>
                </Link>
              ))}
              
              <div className="mt-4 pt-4 border-t">
                <Link 
                  href="/?page=analyze" 
                  onClick={() => setIsOpen(false)}
                >
                  <Button className="w-full gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
                    Start Analysis
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
