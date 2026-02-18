import React, { useEffect, useState } from 'react';
import { ArrowRight, Leaf, Recycle, Search, Sparkles, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAppStore } from '@/lib/store';
import { api } from '@/lib/api-client';
import { RecyclingCard } from '../../worker/entities';
import { motion } from 'framer-motion';
export function HomePage() {
  const settings = useAppStore((s) => s.settings);
  const [creations, setCreations] = useState<RecyclingCard[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const loadCreations = async () => {
      try {
        const res = await api<{ items: RecyclingCard[] }>('/api/creations?limit=3');
        setCreations(res.items);
      } catch (error) {
        console.error('Failed to load creations:', error);
        // Set empty array to prevent UI crash if API fails
        setCreations([]);
      } finally {
        setIsLoading(false);
      }
    };
    loadCreations();
  }, []);
  return (
    <AppLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-24 lg:pb-32">
        {/* Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none z-0">
          <div className="absolute top-20 right-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-0 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        </div>
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Text Content */}
            <div className="text-center lg:text-left space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Badge variant="outline" className="mb-4 px-4 py-1.5 text-sm border-primary/20 bg-primary/5 text-primary rounded-full">
                  <Sparkles className="w-3.5 h-3.5 mr-2 fill-primary" />
                  #1 Sustainable Living Platform
                </Badge>
                <h1 className="text-display text-balance">
                  {settings?.heroTitle || 'Waste to Wonder'}
                </h1>
                <p className="mt-6 text-xl text-muted-foreground text-pretty max-w-2xl mx-auto lg:mx-0">
                  {settings?.heroSubtitle || 'Join the EcoLoop movement to transform everyday waste into extraordinary creations. Track your impact, find inspiration, and build a sustainable future.'}
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <div className="relative w-full max-w-md">
                  <Search className="absolute left-3.5 top-3.5 h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder="What do you want to recycle? (e.g., plastic bottles)"
                    className="pl-11 h-12 rounded-full border-primary/20 shadow-sm focus-visible:ring-primary text-base"
                  />
                </div>
                <Button size="lg" className="rounded-full h-12 px-8 btn-gradient">
                  Explore Ideas
                </Button>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex items-center justify-center lg:justify-start gap-8 text-sm font-medium text-muted-foreground pt-4"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span>10k+ Ideas</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <span>Active Community</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-yellow-500" />
                  <span>Free Forever</span>
                </div>
              </motion.div>
            </div>
            {/* Hero Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative lg:h-[600px] flex items-center justify-center"
            >
              <div className="relative w-full aspect-square max-w-[500px] lg:max-w-none">
                {/* Main Image Card */}
                <div className="absolute inset-4 bg-white rounded-[2.5rem] shadow-2xl overflow-hidden transform rotate-3 transition-transform hover:rotate-0 duration-500 z-20">
                  <img
                    src="https://images.unsplash.com/photo-1530587191325-3db32d826c18?q=80&w=1000&auto=format&fit=crop"
                    alt="Sustainable Living"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-8 text-white">
                    <p className="font-medium text-lg">Featured Project</p>
                    <h3 className="text-2xl font-bold">Vertical Garden from Pallets</h3>
                  </div>
                </div>
                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 bg-white p-4 rounded-2xl shadow-xl z-30 animate-soft-bounce">
                  <div className="flex items-center gap-3">
                    <div className="bg-green-100 p-2 rounded-full text-green-600">
                      <Recycle className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Waste Saved</p>
                      <p className="font-bold text-lg">12.5 kg</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-8 -left-8 bg-white p-4 rounded-2xl shadow-xl z-30 animate-soft-bounce" style={{ animationDelay: '1.5s' }}>
                  <div className="flex items-center gap-3">
                    <div className="bg-yellow-100 p-2 rounded-full text-yellow-600">
                      <Star className="w-6 h-6 fill-yellow-600" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Community Rating</p>
                      <p className="font-bold text-lg">4.9/5.0</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* Featured Creations Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">Recycled Creations</h2>
              <p className="text-muted-foreground text-lg max-w-xl">
                Discover trending DIY projects from our community of eco-creators.
              </p>
            </div>
            <Button variant="outline" className="rounded-full group">
              View All Projects
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-[400px] rounded-3xl bg-muted animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {creations.length > 0 ? creations.map((item) => (
                <motion.div
                  key={item.id}
                  whileHover={{ y: -8 }}
                  className="group relative bg-card rounded-3xl overflow-hidden shadow-soft border border-border/50 flex flex-col h-full"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className={
                        item.difficulty === 'Easy' ? 'bg-green-500 hover:bg-green-600' :
                        item.difficulty === 'Medium' ? 'bg-yellow-500 hover:bg-yellow-600' :
                        'bg-red-500 hover:bg-red-600'
                      }>
                        {item.difficulty}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="text-xs font-medium text-primary mb-2 uppercase tracking-wider">{item.category}</div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                    <p className="text-muted-foreground text-sm line-clamp-2 mb-4 flex-1">{item.description}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-border/50">
                      <div className="text-xs text-muted-foreground">
                        {item.materials.length} Materials
                      </div>
                      <div className="flex items-center gap-1 text-xs font-medium text-foreground">
                        <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                        {item.likes}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )) : (
                <div className="col-span-full text-center py-12 text-muted-foreground">
                  <p>No featured creations available at the moment.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </AppLayout>
  );
}