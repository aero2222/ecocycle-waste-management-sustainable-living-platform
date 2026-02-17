import React, { useState, useEffect, useMemo } from 'react';
import { Search, SlidersHorizontal, Loader2 } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { CreationCard } from '@/components/creations/CreationCard';
import { FilterSidebar, FilterState } from '@/components/creations/FilterSidebar';
import { api } from '@/lib/api-client';
import { RecyclingCard } from '../../worker/entities';
import { motion, AnimatePresence } from 'framer-motion';
export function CreationsPage() {
  const [items, setItems] = useState<RecyclingCard[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    difficulty: [],
    materials: []
  });
  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const res = await api<{ items: RecyclingCard[] }>('/api/creations?limit=50');
        setItems(res.items);
      } catch (error) {
        console.error('Failed to load creations:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);
  const filteredItems = useMemo(() => {
    return items.filter(item => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch = 
          item.title.toLowerCase().includes(query) || 
          item.description.toLowerCase().includes(query) ||
          item.materials.some(m => m.toLowerCase().includes(query));
        if (!matchesSearch) return false;
      }
      // Category filter
      if (filters.categories.length > 0 && !filters.categories.includes(item.category)) {
        return false;
      }
      // Difficulty filter
      if (filters.difficulty.length > 0 && !filters.difficulty.includes(item.difficulty)) {
        return false;
      }
      // Material filter
      if (filters.materials.length > 0) {
        const hasMaterial = item.materials.some(m => 
          filters.materials.some(fm => m.toLowerCase().includes(fm.toLowerCase()))
        );
        if (!hasMaterial) return false;
      }
      return true;
    });
  }, [items, searchQuery, filters]);
  return (
    <AppLayout container>
      <div className="flex flex-col space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">Recycled Creations</h1>
            <p className="text-muted-foreground mt-1">Explore thousands of eco-friendly DIY projects.</p>
          </div>
          <div className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search projects, materials..." 
                className="pl-9 rounded-full bg-background"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            {/* Mobile Filter Trigger */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden shrink-0 rounded-full">
                  <SlidersHorizontal className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                <div className="h-full py-6">
                  <h2 className="text-lg font-bold mb-4">Filters</h2>
                  <FilterSidebar filters={filters} onFilterChange={setFilters} />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
        <div className="flex gap-8 items-start">
          {/* Desktop Sidebar */}
          <aside className="hidden md:block w-64 shrink-0 sticky top-24 h-[calc(100vh-8rem)]">
            <FilterSidebar filters={filters} onFilterChange={setFilters} />
          </aside>
          {/* Main Grid */}
          <div className="flex-1 min-h-[500px]">
            {isLoading ? (
              <div className="flex items-center justify-center h-64">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : filteredItems.length > 0 ? (
              <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
                <AnimatePresence mode="popLayout">
                  {filteredItems.map((item) => (
                    <CreationCard key={item.id} item={item} />
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-center p-8 border-2 border-dashed rounded-3xl bg-muted/30">
                <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mb-4">
                  <Search className="w-6 h-6 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-medium">No projects found</h3>
                <p className="text-muted-foreground max-w-xs mt-2">
                  Try adjusting your filters or search terms to find what you're looking for.
                </p>
                <Button 
                  variant="link" 
                  onClick={() => {
                    setSearchQuery('');
                    setFilters({ categories: [], difficulty: [], materials: [] });
                  }}
                  className="mt-4"
                >
                  Clear all filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}