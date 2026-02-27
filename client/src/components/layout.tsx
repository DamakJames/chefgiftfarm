
import { Link, useLocation } from 'wouter';
import { useCart } from '@/lib/cart-context';
import { ShoppingCart, Menu, X, Phone, MapPin, Instagram, Facebook, Twitter, Home, ShoppingBag, Users, BookOpen } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';

export function Layout({ children }: { children: React.ReactNode }) {
  const { itemCount } = useCart();
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/shop', label: 'Shop', icon: ShoppingBag },
    { href: '/group-buy', label: 'Sharing', icon: Users },
    { href: '/blog', label: 'Blog', icon: BookOpen },
    { href: '/about', label: 'About Us', icon: MapPin },
    { href: '/contact', label: 'Contact', icon: Phone },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Top Bar - Hidden on mobile for cleaner look */}
      <div className="hidden md:block bg-primary text-primary-foreground py-2 text-xs md:text-sm px-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><Phone size={14} /> 08165353428</span>
            <span className="flex items-center gap-1"><MapPin size={14} /> Jos, Plateau State</span>
          </div>
          <div className="flex items-center gap-2">
            <span>Delivering Freshness Daily</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border shadow-sm px-4">
        <div className="container mx-auto py-3 flex justify-between items-center">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center group">
              <img src="/images/chefgiftlogo.png" alt="Chef Gift Farms" className="h-12 w-auto md:h-20 group-hover:scale-105 transition-transform" />
            </a>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href}>
                <a className={`text-sm font-medium transition-colors hover:text-primary ${location === link.href ? 'text-primary font-bold underline underline-offset-4' : 'text-muted-foreground'}`}>
                  {link.label}
                </a>
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Link href="/cart">
              <Button variant="outline" size="icon" className="relative text-foreground hover:bg-primary hover:text-primary-foreground border-primary transition-all duration-300 rounded-full h-10 w-10 md:h-11 md:w-11">
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <Badge className="absolute -top-1.5 -right-1.5 h-5 w-5 md:h-6 md:w-6 flex items-center justify-center p-0 bg-primary text-primary-foreground border-2 border-background rounded-full text-[10px] font-bold">
                    {itemCount}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* Mobile Menu Trigger */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden rounded-full h-10 w-10">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom" className="rounded-t-[32px] p-6 max-h-[85vh]">
                <div className="flex flex-col gap-8 py-4">
                  <div className="flex justify-center">
                    <img src="/images/chefgiftlogo.png" alt="Logo" className="h-16 w-auto" />
                  </div>
                  
                  <nav className="grid grid-cols-2 gap-4">
                    {navLinks.map(link => (
                      <Link key={link.href} href={link.href}>
                        <a 
                          className={`flex flex-col items-center justify-center gap-3 p-6 rounded-3xl border transition-all ${location === link.href ? 'bg-primary text-primary-foreground border-primary' : 'bg-muted/30 border-transparent text-muted-foreground'}`}
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <link.icon className="h-6 w-6" />
                          <span className="text-sm font-bold">{link.label}</span>
                        </a>
                      </Link>
                    ))}
                  </nav>

                  <div className="flex flex-col gap-3">
                    <Link href="/cart">
                      <Button className="w-full rounded-2xl py-6 text-lg font-bold" onClick={() => setIsMobileMenuOpen(false)}>
                        Go to Checkout ({itemCount})
                      </Button>
                    </Link>
                    <div className="flex justify-center gap-6 pt-4">
                      <a href="#" className="text-muted-foreground hover:text-primary"><Instagram size={24} /></a>
                      <a href="#" className="text-muted-foreground hover:text-primary"><Facebook size={24} /></a>
                      <a href="#" className="text-muted-foreground hover:text-primary"><Twitter size={24} /></a>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Bottom Navigation for Mobile Quick Access */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-background/90 backdrop-blur-lg border-t border-border flex justify-around items-center h-16 px-4 safe-area-pb">
        {navLinks.slice(0, 4).map(link => (
          <Link key={link.href} href={link.href}>
            <a className={`flex flex-col items-center gap-1 transition-colors ${location === link.href ? 'text-primary' : 'text-muted-foreground'}`}>
              <link.icon className={`h-5 w-5 ${location === link.href ? 'fill-primary/20' : ''}`} />
              <span className="text-[10px] font-bold uppercase tracking-tighter">{link.label}</span>
            </a>
          </Link>
        ))}
      </nav>

      {/* Main Content */}
      <main className="flex-grow pb-16 lg:pb-0">
        {children}
      </main>
      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground pt-12 pb-24 md:pb-6">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-xl">Chef Gift Farms</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We supply quality livestock, grains, fresh produce, and frozen meat to individuals and businesses through a reliable and transparent online shopping experience.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <a href="#" className="hover:text-primary transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-music"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/shop">Shop Produce</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/cart">My Cart</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="mailto:support@chefgiftfarms.com">support@chefgiftfarms.com</a></li>
              <li><a href="mailto:chefgiftfarms@gmail.com">chefgiftfarms@gmail.com</a></li>
              <li><Link href="/contact">Help Center</Link></li>
              <li><Link href="/about">Shipping Policy</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 shrink-0" />
                <span>Jos, Plateau State</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <span>08165353428</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="container mx-auto px-4 pt-8 border-t border-secondary-foreground/10 text-center text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Chef Gift Farms. Fresh • Affordable • Reliable</p>
        </div>
      </footer>
    </div>
  );
}
