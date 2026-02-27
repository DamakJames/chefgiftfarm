
import { useCart } from '@/lib/cart-context';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';

export default function Cart() {
  const { items, removeFromCart, updateQuantity, total, itemCount } = useCart();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="mb-6 flex justify-center">
          <div className="bg-secondary p-6 rounded-full">
            <Trash2 size={48} className="text-muted-foreground opacity-50" />
          </div>
        </div>
        <h1 className="text-3xl font-heading font-bold mb-4">Your cart is empty</h1>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          Looks like you haven't added anything to your cart yet. Browse our fresh products to get started.
        </p>
        <Link href="/shop">
          <Button size="lg" className="rounded-full">Start Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-heading font-bold mb-8">Shopping Cart ({itemCount})</h1>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
        {/* Cart Items List */}
        <div className="flex-grow space-y-6">
          {items.map((item) => (
            <div key={item.id} className="flex gap-4 sm:gap-6 items-start p-4 bg-card rounded-xl border border-border shadow-sm">
              <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-lg overflow-hidden bg-muted">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-grow flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <h3 className="font-heading font-bold text-lg">{item.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">Unit: {item.weight}</p>
                  <div className="font-bold text-primary">₦{item.price.toLocaleString()}</div>
                </div>

                <div className="flex items-center gap-6 sm:self-center">
                  <div className="flex items-center border border-border rounded-lg">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <Minus size={14} />
                    </Button>
                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus size={14} />
                    </Button>
                  </div>
                  
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-muted-foreground hover:text-destructive"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash2 size={18} />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-96 shrink-0">
          <div className="bg-card p-6 rounded-2xl border border-border shadow-sm sticky top-24">
            <h2 className="font-heading font-bold text-xl mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>₦{total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Delivery Estimate</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="h-px bg-border my-2"></div>
              <div className="flex justify-between font-bold text-lg text-foreground">
                <span>Total</span>
                <span>₦{total.toLocaleString()}</span>
              </div>
            </div>

            <Link href="/checkout">
              <Button size="lg" className="w-full rounded-full font-bold">
                Proceed to Checkout <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            
            <p className="text-xs text-center text-muted-foreground mt-4">
              Secure checkout. Satisfaction guaranteed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
