
import { blogPosts } from '@/lib/data';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { Calendar, User, ArrowRight } from 'lucide-react';

export default function Blog() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Farm Journal</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Stay updated with farm news, healthy living tips, and the best agro-practices from Chef Gift Farms.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post) => (
          <Card key={post.id} className="group overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow">
            <div className="aspect-video overflow-hidden">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <CardHeader className="p-6 pb-2">
              <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
              </div>
              <h2 className="text-xl font-heading font-bold group-hover:text-primary transition-colors">
                {post.title}
              </h2>
            </CardHeader>
            <CardContent className="p-6 pt-0">
              <p className="text-muted-foreground text-sm mb-6 line-clamp-3">
                {post.excerpt}
              </p>
              <Button variant="link" className="p-0 h-auto gap-2 group/btn">
                Read Full Story <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-1" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
