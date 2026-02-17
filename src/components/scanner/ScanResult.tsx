import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Recycle, Trash2, Leaf, AlertTriangle, ArrowRight, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScanResult as ScanResultType } from '../../../worker/entities';
interface ScanResultProps {
  result: ScanResultType;
  onReset: () => void;
  onSave: () => void;
  isSaving: boolean;
}
export function ScanResult({ result, onReset, onSave, isSaving }: ScanResultProps) {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Recyclable': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'Compostable': return 'text-green-600 bg-green-50 border-green-200';
      case 'Hazardous': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };
  const getIcon = (category: string) => {
    switch (category) {
      case 'Recyclable': return <Recycle className="w-12 h-12 text-blue-600" />;
      case 'Compostable': return <Leaf className="w-12 h-12 text-green-600" />;
      case 'Hazardous': return <AlertTriangle className="w-12 h-12 text-red-600" />;
      default: return <Trash2 className="w-12 h-12 text-gray-600" />;
    }
  };
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-md mx-auto"
    >
      <Card className="overflow-hidden border-2 shadow-lg">
        <div className={`h-2 w-full ${
          result.category === 'Recyclable' ? 'bg-blue-500' :
          result.category === 'Compostable' ? 'bg-green-500' :
          result.category === 'Hazardous' ? 'bg-red-500' : 'bg-gray-500'
        }`} />
        <CardHeader className="text-center pb-2">
          <div className="mx-auto mb-4 bg-background p-4 rounded-full shadow-sm border inline-flex items-center justify-center">
            {getIcon(result.category)}
          </div>
          <CardTitle className="text-2xl font-bold">{result.detectedItem}</CardTitle>
          <Badge variant="outline" className={`mx-auto mt-2 ${getCategoryColor(result.category)}`}>
            {result.category} • {Math.round(result.confidence * 100)}% Confidence
          </Badge>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          <div className="bg-muted/30 p-4 rounded-xl border border-border/50">
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-primary" />
              Disposal Method
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {result.disposalMethod}
            </p>
          </div>
          {result.category === 'Recyclable' && (
            <div className="space-y-3">
              <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">
                Upcycling Ideas
              </h4>
              <Button variant="outline" className="w-full justify-between h-auto py-3 px-4 bg-background hover:bg-accent/50">
                <span className="font-medium">DIY {result.detectedItem} Planter</span>
                <ArrowRight className="w-4 h-4 text-muted-foreground" />
              </Button>
              <Button variant="outline" className="w-full justify-between h-auto py-3 px-4 bg-background hover:bg-accent/50">
                <span className="font-medium">Creative Storage Solution</span>
                <ArrowRight className="w-4 h-4 text-muted-foreground" />
              </Button>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex flex-col gap-3 bg-muted/20 pt-6">
          <Button onClick={onSave} disabled={isSaving} className="w-full btn-gradient h-12 text-lg shadow-md">
            {isSaving ? 'Saving...' : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save to Dashboard
              </>
            )}
          </Button>
          <Button variant="ghost" onClick={onReset} className="w-full">
            Scan Another Item
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}