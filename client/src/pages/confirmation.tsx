
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { CheckCircle2, ShoppingBag } from 'lucide-react';

export default function Confirmation() {
  return (
    <div className="container mx-auto px-4 py-20 flex flex-col items-center text-center max-w-2xl">
      <div className="bg-primary/10 p-6 rounded-full mb-8 animate-in zoom-in duration-500">
        <CheckCircle2 size={64} className="text-primary" />
      </div>
      
      <h1 className="text-4xl font-heading font-bold mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
        Order Received!
      </h1>
      
      <p className="text-xl text-muted-foreground mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
        Thank you for your order. We have received your request and are processing it. Our team will contact you shortly to confirm delivery details.
      </p>
      
      <div className="bg-muted p-6 rounded-xl w-full max-w-md mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
        <p className="font-medium text-foreground">Order Number: #ORD-{Math.floor(100000 + Math.random() * 900000)}</p>
        <p className="text-sm text-muted-foreground mt-2">
          An email confirmation has been sent to your inbox.
        </p>
      </div>
      
      <Link href="/shop">
        <Button size="lg" className="rounded-full animate-in fade-in slide-in-from-bottom-4 duration-700 delay-400">
          <ShoppingBag className="mr-2 h-5 w-5" /> Continue Shopping
        </Button>
      </Link>
    </div>
  );
}
