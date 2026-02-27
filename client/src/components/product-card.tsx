
import { Product } from '@/lib/data';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useCart } from '@/lib/cart-context';
import { Link } from 'wouter';
import { ShoppingCart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <Card className="group overflow-hidden border border-border/50 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-500 flex flex-col h-full bg-white rounded-3xl">
      <Link href={`/product/${product.id}`}>
        <div className="relative aspect-square overflow-hidden bg-muted cursor-pointer">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          {product.featured && (
            <Badge className="absolute top-4 left-4 bg-primary text-white font-bold px-3 py-1 rounded-full shadow-lg">
              Fresh
            </Badge>
          )}
          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </Link>
      
      <CardContent className="p-5 flex-grow flex flex-col gap-3">
        <div className="flex justify-between items-start">
          <div className="text-[10px] text-primary font-bold uppercase tracking-wider bg-primary/5 px-2 py-0.5 rounded-full border border-primary/10">
            {product.category}
          </div>
          <span className="text-xs text-muted-foreground font-medium">Qty: {product.weight}</span>
        </div>
        
        <Link href={`/product/${product.id}`}>
          <h3 className="font-heading font-bold text-xl leading-snug cursor-pointer group-hover:text-primary transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {product.description}
        </p>
      </CardContent>
      
      <CardFooter className="p-5 pt-0 flex flex-col gap-4 mt-auto">
        <div className="flex items-center justify-between w-full">
          <span className="font-bold text-2xl text-foreground">₦{product.price.toLocaleString()}</span>
        </div>
        
        <Button 
          onClick={() => addToCart(product)} 
          className="w-full rounded-full h-12 font-bold bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 transition-all active:scale-[0.98] group/btn"
        >
          <ShoppingCart className="mr-2 h-5 w-5 group-hover/btn:animate-bounce" /> Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
