import React from 'react';
import { Filter, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
export interface FilterState {
  categories: string[];
  difficulty: string[];
  materials: string[];
}
interface FilterSidebarProps {
  filters: FilterState;
  onFilterChange: (newFilters: FilterState) => void;
  className?: string;
}
const CATEGORIES = ['Gardening', 'Decor', 'Pets', 'Fashion', 'Organization', 'Furniture', 'Kids'];
const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
const MATERIALS = ['Plastic Bottle', 'Cardboard', 'Glass Jar', 'Tin Can', 'Paper', 'Wood', 'Fabric'];
export function FilterSidebar({ filters, onFilterChange, className }: FilterSidebarProps) {
  const handleCategoryChange = (category: string, checked: boolean) => {
    const newCategories = checked
      ? [...filters.categories, category]
      : filters.categories.filter((c) => c !== category);
    onFilterChange({ ...filters, categories: newCategories });
  };
  const handleDifficultyChange = (diff: string, checked: boolean) => {
    const newDifficulty = checked
      ? [...filters.difficulty, diff]
      : filters.difficulty.filter((d) => d !== diff);
    onFilterChange({ ...filters, difficulty: newDifficulty });
  };
  const handleMaterialChange = (material: string, checked: boolean) => {
    const newMaterials = checked
      ? [...filters.materials, material]
      : filters.materials.filter((m) => m !== material);
    onFilterChange({ ...filters, materials: newMaterials });
  };
  const clearFilters = () => {
    onFilterChange({ categories: [], difficulty: [], materials: [] });
  };
  const activeCount = filters.categories.length + filters.difficulty.length + filters.materials.length;
  return (
    <div className={`flex flex-col h-full ${className}`}>
      <div className="flex items-center justify-between py-4 px-1">
        <div className="flex items-center gap-2 font-semibold">
          <Filter className="w-4 h-4" />
          Filters
          {activeCount > 0 && (
            <span className="bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {activeCount}
            </span>
          )}
        </div>
        {activeCount > 0 && (
          <Button variant="ghost" size="sm" onClick={clearFilters} className="h-8 px-2 text-xs text-muted-foreground hover:text-foreground">
            Clear all
            <X className="w-3 h-3 ml-1" />
          </Button>
        )}
      </div>
      <ScrollArea className="flex-1 pr-4 -mr-4">
        <Accordion type="multiple" defaultValue={['categories', 'difficulty']} className="w-full">
          <AccordionItem value="categories" className="border-none">
            <AccordionTrigger className="text-sm font-medium hover:no-underline py-3">
              Categories
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-3 pt-1 pb-2">
                {CATEGORIES.map((category) => (
                  <div key={category} className="flex items-center space-x-2">
                    <Checkbox 
                      id={`cat-${category}`} 
                      checked={filters.categories.includes(category)}
                      onCheckedChange={(checked) => handleCategoryChange(category, checked as boolean)}
                    />
                    <Label htmlFor={`cat-${category}`} className="text-sm font-normal cursor-pointer">
                      {category}
                    </Label>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
          <Separator className="my-2" />
          <AccordionItem value="difficulty" className="border-none">
            <AccordionTrigger className="text-sm font-medium hover:no-underline py-3">
              Difficulty
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-3 pt-1 pb-2">
                {DIFFICULTIES.map((diff) => (
                  <div key={diff} className="flex items-center space-x-2">
                    <Checkbox 
                      id={`diff-${diff}`}
                      checked={filters.difficulty.includes(diff)}
                      onCheckedChange={(checked) => handleDifficultyChange(diff, checked as boolean)}
                    />
                    <Label htmlFor={`diff-${diff}`} className="text-sm font-normal cursor-pointer">
                      {diff}
                    </Label>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
          <Separator className="my-2" />
          <AccordionItem value="materials" className="border-none">
            <AccordionTrigger className="text-sm font-medium hover:no-underline py-3">
              Materials
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-3 pt-1 pb-2">
                {MATERIALS.map((material) => (
                  <div key={material} className="flex items-center space-x-2">
                    <Checkbox 
                      id={`mat-${material}`}
                      checked={filters.materials.includes(material)}
                      onCheckedChange={(checked) => handleMaterialChange(material, checked as boolean)}
                    />
                    <Label htmlFor={`mat-${material}`} className="text-sm font-normal cursor-pointer">
                      {material}
                    </Label>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </ScrollArea>
    </div>
  );
}