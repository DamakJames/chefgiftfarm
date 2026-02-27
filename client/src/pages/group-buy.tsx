
import { groupBuyPackages } from '@/lib/data';
import { Card, CardContent, CardHeader, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, ShieldCheck, TrendingDown, Calendar, Wallet } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function GroupBuy() {
  const { toast } = useToast();

  const handleJoinGroup = (pkg: any) => {
    const message = `*GROUP BUY INTEREST - Chef Gift Farms*%0A%0A` +
      `*Plan:* ${pkg.name} (${pkg.groupType})%0A` +
      `*Share:* ₦${pkg.splitPrice.toLocaleString()}%0A` +
      `*Monthly:* ₦${pkg.monthlyPayment.toLocaleString()}%0A` +
      `*Duration:* ${pkg.months} Months%0A%0A` +
      `I am interested in joining this cow sharing group. Please provide more details on how to proceed.`;
    
    window.open(`https://wa.me/2348165353428?text=${message}`, '_blank');
    
    toast({
      title: "WhatsApp Redirect",
      description: `Opening WhatsApp to register interest in the ${pkg.name}.`,
    });
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="relative rounded-3xl overflow-hidden mb-16">
        <img 
          src="/images/hero-farm.png" 
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          alt="Cow Sharing"
        />
        <div className="relative z-10 p-8 md:p-16 text-center bg-primary/10 backdrop-blur-sm">
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6 text-primary">Cow Sharing !!</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-medium">
            Join a group today and get premium farm meat at a fraction of the cost. 
            Split payments over 10 months!
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 text-left max-w-5xl mx-auto">
            <div className="bg-background/80 p-6 rounded-2xl shadow-sm border border-primary/20">
              <Users className="text-primary mb-4" size={32} />
              <h3 className="font-bold text-lg mb-2">Group Buying</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Multiple persons split the cost of one whole cow. No waste, just great value.</p>
            </div>
            <div className="bg-background/80 p-6 rounded-2xl shadow-sm border border-primary/20">
              <Wallet className="text-primary mb-4" size={32} />
              <h3 className="font-bold text-lg mb-2">10 Month Split</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Convenient payment plans to help you budget for your premium meat.</p>
            </div>
            <div className="bg-background/80 p-6 rounded-2xl shadow-sm border border-primary/20">
              <ShieldCheck className="text-primary mb-4" size={32} />
              <h3 className="font-bold text-lg mb-2">Bank Secured</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">All payments processed securely through our Union Bank account.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-16">
        <h2 className="text-3xl font-heading font-bold mb-8 text-center">Active Sharing Groups</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {groupBuyPackages.map((pkg) => (
            <Card key={pkg.id} className="overflow-hidden border-2 border-primary/10 hover:border-primary/30 transition-all shadow-md">
              <CardHeader className="bg-primary/5 text-center p-6 border-b border-primary/10">
                <span className="text-xs font-bold tracking-widest text-primary uppercase mb-2 block">{pkg.groupType}</span>
                <h3 className="text-2xl font-heading font-bold">{pkg.name}</h3>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground flex items-center gap-2"><Users size={16}/> Group Size</span>
                  <span className="font-bold">{pkg.members} Persons</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground flex items-center gap-2"><Wallet size={16}/> Total Value</span>
                  <span className="font-bold">₦{pkg.totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-primary/10 rounded-xl border border-primary/20">
                  <span className="font-medium">Your Share</span>
                  <span className="text-xl font-bold text-primary">₦{pkg.splitPrice.toLocaleString()}</span>
                </div>
                <div className="pt-4 border-t border-dashed border-border">
                  <div className="text-sm font-semibold mb-2 flex items-center gap-2">
                    <Calendar size={16} className="text-primary" /> Payment Plan
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Split into {pkg.months} months: <span className="font-bold text-foreground">₦{pkg.monthlyPayment.toLocaleString()} per month</span>
                  </p>
                </div>
              </CardContent>
              <CardFooter className="p-6 bg-muted/30">
                <Button 
                  className="w-full rounded-full font-bold h-12" 
                  onClick={() => handleJoinGroup(pkg)}
                >
                  Join Group Share
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      <div className="bg-secondary rounded-3xl p-8 md:p-12 border border-border">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-heading font-bold mb-6 text-foreground">Important Note for Sharing Groups</h2>
          <p className="text-muted-foreground leading-relaxed italic">
            “Once the group is fully subscribed, we proceed with slaughtering, processing, and hygienic packaging. 
            Final delivery confirmation will be provided after the split is complete.”
          </p>
        </div>
      </div>
    </div>
  );
}
