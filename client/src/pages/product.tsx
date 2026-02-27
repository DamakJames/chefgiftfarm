
import { useParams, Link } from 'wouter';
import { products, categories } from '@/lib/data';
import { useCart } from '@/lib/cart-context';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Minus, Plus, ShoppingCart, Truck, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import NotFound from '@/pages/not-found';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const { toast } = useToast();

  if (!product) return <NotFound />;

  const productImages = product.images && product.images.length > 0 ? product.images : [product.image];

  const handleAddToCart = () => {
    for(let i=0; i<quantity; i++) {
        addToCart(product);
    }
    toast({
      title: "Added to Cart",
      description: `${quantity}x ${product.name} added to your basket.`
    });
  };

  const categoryName = categories.find(c => c.id === product.category)?.name;

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/shop">
        <Button variant="ghost" className="mb-6 pl-0 hover:pl-0 hover:bg-transparent hover:text-primary transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Shop
        </Button>
      </Link>

      <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-start">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="rounded-2xl overflow-hidden bg-white aspect-square relative shadow-md border border-border">
            <img 
              src={productImages[activeImage]} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
            {product.featured && (
              <Badge className="absolute top-4 left-4 text-sm py-1 bg-primary">Best Choice</Badge>
            )}
          </div>
          
          {productImages.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {productImages.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-primary shadow-md' : 'border-transparent opacity-70 hover:opacity-100'}`}
                >
                  <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-8">
          <div>
            <div className="text-sm text-primary font-bold tracking-wide uppercase mb-2">
              {categoryName}
            </div>
            <h1 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-4">
              {product.name}
            </h1>
            <div className="flex items-center gap-4 mb-6">
              <span className="text-4xl font-bold text-primary">₦{product.price.toLocaleString()}</span>
              <Badge variant="outline" className="text-lg py-1 px-3 border-primary/20 bg-primary/5">
                Per {product.weight}
              </Badge>
            </div>
            
            <Tabs defaultValue="description" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6 bg-muted/50 rounded-full p-1">
                <TabsTrigger value="description" className="rounded-full data-[state=active]:bg-white data-[state=active]:shadow-sm">What it is</TabsTrigger>
                <TabsTrigger value="benefits" className="rounded-full data-[state=active]:bg-white data-[state=active]:shadow-sm">Benefits</TabsTrigger>
                <TabsTrigger value="ingredients" className="rounded-full data-[state=active]:bg-white data-[state=active]:shadow-sm">Ingredients</TabsTrigger>
              </TabsList>
              
              <TabsContent value="description" className="mt-0">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </TabsContent>
              
              <TabsContent value="benefits" className="mt-0">
                <ul className="space-y-3">
                  {(product.benefits || ['Freshly harvested', 'Organic quality', 'Safe handling']).map((benefit, i) => (
                    <li key={i} className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle2 className="text-primary h-5 w-5 shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </TabsContent>
              
              <TabsContent value="ingredients" className="mt-0">
                <p className="text-muted-foreground">
                  {product.ingredients?.join(', ') || '100% Pure Natural Farm Produce'}
                </p>
              </TabsContent>
            </Tabs>
          </div>

          <div className="h-px bg-border"></div>

          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <div className="flex items-center border border-border rounded-full bg-muted/30 h-14 px-2">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="rounded-full h-10 w-10 hover:bg-white"
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus size={18} />
                </Button>
                <span className="w-12 text-center font-bold text-xl">{quantity}</span>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="rounded-full h-10 w-10 hover:bg-white"
                  onClick={() => setQuantity(q => q + 1)}
                >
                  <Plus size={18} />
                </Button>
              </div>
              <Button size="lg" className="flex-1 rounded-full text-lg h-14 font-bold shadow-lg shadow-primary/20 hover:shadow-xl hover:scale-[1.02] transition-all" onClick={handleAddToCart}>
                <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
              </Button>
            </div>

            <div className="bg-primary/5 p-4 rounded-xl border border-primary/10">
              <p className="text-sm text-primary font-medium italic text-center">
                “Prices are transparent but may adjust with market weight. We confirm exact totals before shipping.”
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-secondary/30 p-4 rounded-2xl flex items-center gap-3 border border-border/50">
                <div className="bg-white p-2.5 rounded-xl text-primary shadow-sm">
                  <Truck size={20} />
                </div>
                <div>
                  <div className="font-bold text-sm">Fast Delivery</div>
                  <div className="text-xs text-muted-foreground tracking-tight">Across Nigeria</div>
                </div>
              </div>
              <div className="bg-secondary/30 p-4 rounded-2xl flex items-center gap-3 border border-border/50">
                <div className="bg-white p-2.5 rounded-xl text-primary shadow-sm">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <div className="font-bold text-sm">Safe Payment</div>
                  <div className="text-xs text-muted-foreground tracking-tight">100% Secure</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
