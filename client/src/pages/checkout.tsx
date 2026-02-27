
import { useForm } from 'react-hook-form';
import { useCart } from '@/lib/cart-context';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

interface CheckoutFormData {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  notes: string;
  paymentMethod: 'transfer' | 'card' | 'delivery';
}

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { register, handleSubmit, formState: { errors } } = useForm<CheckoutFormData>({
    defaultValues: {
      paymentMethod: 'transfer'
    }
  });

  if (items.length === 0) {
    setLocation('/cart');
    return null;
  }

  const deliveryFee = 1500; // Flat rate for demo
  const finalTotal = total + deliveryFee;

  const onSubmit = async (data: CheckoutFormData) => {
    setIsSubmitting(true);
    
    // Construct WhatsApp message
    const orderItems = items.map(item => `- ${item.quantity}x ${item.name} (₦${(item.price * item.quantity).toLocaleString()})`).join('%0A');
    const message = `*NEW ORDER - Chef Gift Farms*%0A%0A` +
      `*Customer:* ${data.fullName}%0A` +
      `*Phone:* ${data.phone}%0A` +
      `*Email:* ${data.email}%0A` +
      `*Address:* ${data.address}%0A` +
      `*Payment:* ${data.paymentMethod}%0A` +
      `*Notes:* ${data.notes || 'None'}%0A%0A` +
      `*Items:*%0A${orderItems}%0A%0A` +
      `*Total:* ₦${finalTotal.toLocaleString()}`;

    // Wait a bit for effect
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    clearCart();
    setIsSubmitting(false);
    
    // Redirect to WhatsApp
    window.open(`https://wa.me/2348165353428?text=${message}`, '_blank');
    setLocation('/confirmation');
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <h1 className="text-3xl font-heading font-bold mb-8">Checkout</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          
          {/* Shipping Info */}
          <section>
            <h2 className="text-xl font-bold mb-4">Shipping Information</h2>
            <Card className="border-border shadow-sm">
              <CardContent className="p-6 grid gap-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input id="fullName" {...register('fullName', { required: true })} placeholder="John Doe" />
                    {errors.fullName && <span className="text-xs text-destructive">Required</span>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" {...register('phone', { required: true })} placeholder="080..." />
                    {errors.phone && <span className="text-xs text-destructive">Required</span>}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" {...register('email', { required: true })} placeholder="john@example.com" />
                  {errors.email && <span className="text-xs text-destructive">Required</span>}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="address">Delivery Address</Label>
                  <Textarea id="address" {...register('address', { required: true })} placeholder="Street address, apartment, etc." />
                  {errors.address && <span className="text-xs text-destructive">Required</span>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Order Notes (Optional)</Label>
                  <Textarea id="notes" {...register('notes')} placeholder="Any special instructions for delivery?" />
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Payment Method */}
          <section>
            <h2 className="text-xl font-bold mb-4">Payment Method</h2>
            <Card className="border-border shadow-sm">
              <CardContent className="p-6">
                <RadioGroup defaultValue="transfer" className="gap-4">
                  <div className="flex items-center space-x-2 border border-border p-4 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                    <RadioGroupItem value="transfer" id="transfer" {...register('paymentMethod')} />
                    <Label htmlFor="transfer" className="flex-grow cursor-pointer font-medium">Bank Transfer</Label>
                  </div>
                  <div className="flex items-center space-x-2 border border-border p-4 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                    <RadioGroupItem value="card" id="card" {...register('paymentMethod')} />
                    <Label htmlFor="card" className="flex-grow cursor-pointer font-medium">Online Payment (Card / USSD)</Label>
                  </div>
                  <div className="flex items-center space-x-2 border border-border p-4 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                    <RadioGroupItem value="delivery" id="delivery" {...register('paymentMethod')} />
                    <Label htmlFor="delivery" className="flex-grow cursor-pointer font-medium">Pay on Delivery</Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>
          </section>
        </div>

        {/* Order Summary Sidebar */}
        <div>
          <Card className="sticky top-24 border-border shadow-sm bg-muted/30">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold mb-6">Your Order</h2>
              
              <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {item.quantity}x {item.name}
                    </span>
                    <span className="font-medium">₦{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              
              <Separator className="my-4" />
              
              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>₦{total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Delivery Fee</span>
                  <span>₦{deliveryFee.toLocaleString()}</span>
                </div>
                <Separator className="my-2" />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>₦{finalTotal.toLocaleString()}</span>
                </div>
              </div>
              
              <Button type="submit" size="lg" className="w-full rounded-full font-bold" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing...
                  </>
                ) : (
                  'Place Order'
                )}
              </Button>
            </CardContent>
          </Card>
        </div>
      </form>
    </div>
  );
}
