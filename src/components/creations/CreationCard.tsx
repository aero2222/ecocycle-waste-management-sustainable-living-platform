import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Heart, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { RecyclingCard } from '../../../worker/entities';
interface CreationCardProps {
  item: RecyclingCard;
  onClick?: () => void;
}
export function CreationCard({ item, onClick }: CreationCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="group relative bg-card rounded-3xl overflow-hidden shadow-soft border border-border/50 flex flex-col h-full mb-6 break-inside-avoid"
      onClick={onClick}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.imageUrl}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute top-3 right-3 flex gap-2">
          <Badge className={
            item.difficulty === 'Easy' ? 'bg-green-500/90 hover:bg-green-600 backdrop-blur-sm' :
            item.difficulty === 'Medium' ? 'bg-yellow-500/90 hover:bg-yellow-600 backdrop-blur-sm' :
            'bg-red-500/90 hover:bg-red-600 backdrop-blur-sm'
          }>
            {item.difficulty}
          </Badge>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
          <Button size="sm" variant="secondary" className="rounded-full opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75">
            View Guide <ArrowRight className="w-3 h-3 ml-1" />
          </Button>
        </div>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-primary uppercase tracking-wider">{item.category}</span>
          <div className="flex items-center text-xs text-muted-foreground">
            <Clock className="w-3 h-3 mr-1" />
            {item.timeMinutes}m
          </div>
        </div>
        <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors leading-tight">
          {item.title}
        </h3>
        <p className="text-muted-foreground text-sm line-clamp-2 mb-4 flex-1">
          {item.description}
        </p>
        <div className="flex items-center justify-between pt-4 border-t border-border/50 mt-auto">
          <div className="text-xs text-muted-foreground font-medium">
            {item.materials.length} Materials
          </div>
          <Button variant="ghost" size="sm" className="h-8 px-2 text-muted-foreground hover:text-red-500 hover:bg-red-50 rounded-full">
            <Heart className="w-4 h-4 mr-1" />
            <span className="text-xs">{item.likes}</span>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}