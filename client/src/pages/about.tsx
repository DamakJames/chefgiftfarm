
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { Sprout, Users, HeartHandshake, Leaf } from 'lucide-react';

export default function About() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Content */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">About Chef Gift Farms</h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          We are an agro-based business located in Jos, Plateau State, dedicated to supplying quality livestock, grains, fresh produce, and frozen meat to individuals and businesses.
        </p>
      </div>

      {/* Mission/Values Grid */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="bg-secondary/30 p-8 rounded-2xl text-center">
          <div className="bg-background w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm text-primary">
            <Sprout size={32} />
          </div>
          <h3 className="text-xl font-heading font-bold mb-3">Freshness First</h3>
          <p className="text-muted-foreground">
            We prioritize farm-to-table freshness. Our produce is harvested at the peak of perfection to ensure you get the best quality.
          </p>
        </div>

        <div className="bg-secondary/30 p-8 rounded-2xl text-center">
          <div className="bg-background w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm text-primary">
            <HeartHandshake size={32} />
          </div>
          <h3 className="text-xl font-heading font-bold mb-3">Reliability</h3>
          <p className="text-muted-foreground">
            We build trust through transparency and consistency. When you order from us, you can count on quality and timely delivery.
          </p>
        </div>

        <div className="bg-secondary/30 p-8 rounded-2xl text-center">
          <div className="bg-background w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm text-primary">
            <Users size={32} />
          </div>
          <h3 className="text-xl font-heading font-bold mb-3">Community</h3>
          <p className="text-muted-foreground">
            We support local farming communities in Plateau State and strive to make healthy food accessible to everyone.
          </p>
        </div>
      </div>

      {/* Story Section */}
      <div className="bg-primary text-primary-foreground rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 overflow-hidden relative">
        {/* Abstract Pattern Overlay */}
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiNmZmYiLz48L3N2Zz4=')]"></div>

        <div className="relative z-10 flex-1 space-y-6">
          <h2 className="text-3xl md:text-4xl font-heading font-bold">Our Promise to You</h2>
          <p className="text-lg opacity-90 leading-relaxed">
            At Chef Gift Farms, we believe that good food starts with good farming. We handle our livestock and produce with the utmost care to ensure hygiene and quality. Whether you are a household looking for weekly groceries or a restaurant needing bulk supplies, we are here to serve you.
          </p>
          <div className="pt-4">
            <Link href="/shop">
              <Button size="lg" variant="secondary" className="font-bold">
                Experience Our Quality
              </Button>
            </Link>
          </div>
        </div>
        
        <div className="relative z-10 flex-1 flex justify-center">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
                <Leaf size={120} className="text-white opacity-90" />
            </div>
        </div>
      </div>
    </div>
  );
}
