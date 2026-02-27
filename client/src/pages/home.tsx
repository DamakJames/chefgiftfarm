
import { categories, products } from '@/lib/data';
import { ProductCard } from '@/components/product-card';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Badge } from '@/components/ui/badge';

export default function Home() {
  const featuredProducts = products.filter(p => p.featured);

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative h-[85vh] md:h-[600px] w-full overflow-hidden flex items-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-farm.png" 
            alt="Farm Fresh" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80 md:bg-gradient-to-r md:from-black/80 md:via-black/40 md:to-transparent"></div>
        </div>

        {/* Hero Content */}
        <div className="container mx-auto px-6 relative z-10 text-white">
          <div className="max-w-2xl text-center md:text-left mx-auto md:mx-0">
            <Badge className="mb-6 bg-primary/20 text-primary-foreground border-primary/50 backdrop-blur-md px-4 py-1.5 text-sm rounded-full md:hidden">
              Fresh From Jos, Plateau State
            </Badge>
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6 leading-[1.1] animate-in fade-in slide-in-from-bottom-4 duration-700">
              Shop Fresh Farm <br className="hidden md:block"/>
              <span className="text-primary-foreground">Produce & Livestock</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-lg mx-auto md:mx-0 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100 leading-relaxed">
              Quality livestock, grains, vegetables, and frozen meat — delivered fresh from our farm directly to your home.
            </p>
            <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
              <Link href="/shop">
                <Button size="lg" className="rounded-full text-lg font-bold px-10 py-7 shadow-xl shadow-primary/20 bg-primary hover:scale-105 transition-transform">
                  Shop All Products
                </Button>
              </Link>
              <Link href="/shop">
                <Button size="lg" variant="outline" className="rounded-full text-lg font-bold px-10 py-7 border-white/30 text-white hover:bg-white hover:text-black backdrop-blur-md">
                  Categories
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Mobile Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 md:hidden animate-bounce text-white/50">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7 13 5 5 5-5M7 6l5 5 5-5"/></svg>
        </div>
      </section>

      {/* Categories Section - List Form */}
      <section className="container mx-auto px-4">
        <div className="mb-8">
          <h2 className="text-3xl font-heading font-bold text-foreground">Our Categories</h2>
          <p className="text-muted-foreground mt-2">Browse our range of farm-fresh products</p>
        </div>

        <div className="bg-white rounded-3xl border border-border shadow-sm overflow-hidden">
          <div className="divide-y divide-border">
            {categories.map((category) => (
              <Link key={category.id} href={`/shop?category=${category.id}`}>
                <div className="group flex items-center justify-between p-4 md:p-6 hover:bg-muted/50 transition-colors cursor-pointer">
                  <div className="flex items-center gap-4 md:gap-6">
                    <div className="h-12 w-12 md:h-16 md:w-16 rounded-full overflow-hidden border-2 border-primary/10">
                      <img 
                        src={category.image} 
                        alt={category.name} 
                        className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <h3 className="text-lg md:text-xl font-heading font-bold">{category.name}</h3>
                  </div>
                  <ArrowRight className="h-5 w-5 md:h-6 md:w-6 text-muted-foreground group-hover:text-primary transition-colors group-hover:translate-x-1 duration-300" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Fresh From Farm - Sliding Form */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-heading font-bold text-foreground">Fresh From Farm</h2>
            <p className="text-muted-foreground mt-2">The very best from our latest harvest</p>
          </div>
          <Link href="/shop">
            <Button variant="outline" className="hidden md:flex gap-2">View Shop</Button>
          </Link>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {featuredProducts.map((product) => (
              <CarouselItem key={product.id} className="pl-4 basis-full sm:basis-1/2 lg:basis-1/4">
                <ProductCard product={product} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-end gap-2 mt-4 md:absolute md:-top-16 md:right-0">
            <CarouselPrevious className="static translate-y-0" />
            <CarouselNext className="static translate-y-0" />
          </div>
        </Carousel>
      </section>

      {/* Promo Sales Flyer Section */}
      <section className="container mx-auto px-4">
        <div className="bg-orange-50 rounded-3xl overflow-hidden border border-orange-200 shadow-xl">
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-16 flex flex-col justify-center">
              <span className="inline-block bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full w-fit mb-6 animate-bounce">MEGA PROMO SALES</span>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-orange-950 mb-6">Don't Miss This Opportunity!</h2>
              <p className="text-lg text-orange-900/80 mb-8 leading-relaxed">
                Check our limited-time package deals. From free rice with your ram to baby cows with camels, 
                our Mega Promo Sales are designed to give you the best value.
              </p>
              <Link href="/shop?category=promo">
                <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white rounded-full px-8 py-6 text-lg font-bold">
                  View Promo Packages
                </Button>
              </Link>
            </div>
            <div className="relative aspect-square md:aspect-auto">
              <img 
                src="/images/WhatsApp_Image_2026-02-02_at_7.43.48_AM_1770724743718.jpeg" 
                alt="Mega Promo Sales" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/2348165353428" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform animate-bounce"
      >
        <MessageSquare className="h-6 w-6" fill="white" />
      </a>

      {/* Bulk Deals Banner */}
      <section className="container mx-auto px-4">
        <div className="bg-primary rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('/images/cat-grains.png')] bg-cover bg-center mix-blend-overlay"></div>
          
          <div className="relative z-10 max-w-xl">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Bulk Orders & Special Packages</h2>
            <p className="text-primary-foreground/90 text-lg mb-6">
              Looking to buy in bulk for events, restaurants, or resale? We offer flexible pricing for large orders.
            </p>
            <Link href="/contact">
              <Button variant="secondary" size="lg" className="font-semibold">
                Request Bulk Quote
              </Button>
            </Link>
          </div>
          
          <div className="relative z-10 hidden md:block">
            {/* Visual element or icon could go here */}
          </div>
        </div>
      </section>
    </div>
  );
}
