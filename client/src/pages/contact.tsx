
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, Mail, MapPin, Clock, Instagram } from 'lucide-react';

export default function Contact() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-heading font-bold mb-4">Contact Us</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Need help with an order or have questions about our products? Reach out to us anytime.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <Card className="border-border shadow-sm h-full">
          <CardContent className="p-8 flex flex-col gap-6">
            <h2 className="text-2xl font-bold font-heading">Get in Touch</h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Phone / WhatsApp</h3>
                  <p className="text-muted-foreground">08165353428</p>
                  <p className="text-xs text-muted-foreground mt-1">Available 8am - 6pm</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Email</h3>
                  <p className="text-muted-foreground">info@chefgiftfarms.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Location</h3>
                  <p className="text-muted-foreground">Jos, Plateau State</p>
                  <p className="text-xs text-muted-foreground mt-1">Delivery available city-wide</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                  <Instagram size={24} />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Social Media</h3>
                  <p className="text-muted-foreground">@chefgiftfarms</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border shadow-sm h-full">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold font-heading mb-6">Send a Message</h2>
            <form className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Name</label>
                <input type="text" className="w-full px-3 py-2 border border-input rounded-md bg-background" placeholder="Your name" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <input type="email" className="w-full px-3 py-2 border border-input rounded-md bg-background" placeholder="Your email" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Message</label>
                <textarea className="w-full px-3 py-2 border border-input rounded-md bg-background min-h-[120px]" placeholder="How can we help?"></textarea>
              </div>
              <Button type="button" className="w-full">Send Message</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
