import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { ScannerInterface } from '@/components/scanner/ScannerInterface';
import { ScanResult } from '@/components/scanner/ScanResult';
import { ScanResult as ScanResultType } from '../../worker/entities';
import { Loader2 } from 'lucide-react';
import { api } from '@/lib/api-client';
import { toast } from 'sonner';
import { useAppStore } from '@/lib/store';
export function ScannerPage() {
  const [step, setStep] = useState<'scan' | 'analyzing' | 'result'>('scan');
  const [result, setResult] = useState<ScanResultType | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const user = useAppStore(s => s.user);
  const handleCapture = async (imageSrc: string) => {
    setStep('analyzing');
    // Simulate AI Analysis Delay
    setTimeout(() => {
      // Mock AI Logic based on random chance for demo purposes
      // In a real app, we would send `imageSrc` to an AI endpoint
      const mockResults: Partial<ScanResultType>[] = [
        {
          detectedItem: "Plastic Water Bottle",
          category: "Recyclable",
          confidence: 0.98,
          disposalMethod: "Empty contents, crush to save space, and place in the blue recycling bin. Keep cap on."
        },
        {
          detectedItem: "Banana Peel",
          category: "Compostable",
          confidence: 0.95,
          disposalMethod: "Place in your green compost bin or home compost pile. Do not put in plastic bags."
        },
        {
          detectedItem: "Pizza Box (Greasy)",
          category: "Compostable",
          confidence: 0.88,
          disposalMethod: "Greasy parts go in compost. Clean lid can be recycled. Do not recycle grease-soaked cardboard."
        },
        {
          detectedItem: "Battery",
          category: "Hazardous",
          confidence: 0.99,
          disposalMethod: "Do NOT throw in trash. Take to a designated e-waste drop-off point or battery recycling center."
        },
        {
          detectedItem: "Chip Bag",
          category: "Trash",
          confidence: 0.92,
          disposalMethod: "Multi-layer material cannot be recycled curbside. Place in general trash or look for specialized TerraCycle programs."
        }
      ];
      const randomResult = mockResults[Math.floor(Math.random() * mockResults.length)];
      setResult({
        id: crypto.randomUUID(),
        userId: user?.id || 'guest',
        timestamp: Date.now(),
        imageUrl: imageSrc, // In real app, upload to storage and get URL
        ...randomResult
      } as ScanResultType);
      setStep('result');
    }, 2000);
  };
  const handleSave = async () => {
    if (!result) return;
    try {
      setIsSaving(true);
      await api('/api/scan-history', {
        method: 'POST',
        body: JSON.stringify(result)
      });
      toast.success("Scan saved to your dashboard!");
    } catch (error) {
      console.error("Failed to save scan:", error);
      toast.error("Failed to save scan history");
    } finally {
      setIsSaving(false);
    }
  };
  const handleReset = () => {
    setResult(null);
    setStep('scan');
  };
  return (
    <AppLayout container>
      <div className="max-w-2xl mx-auto py-8">
        {step === 'scan' && (
          <ScannerInterface onCapture={handleCapture} />
        )}
        {step === 'analyzing' && (
          <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-6 text-center">
            <div className="relative">
              <div className="w-24 h-24 rounded-full border-4 border-muted border-t-primary animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-primary animate-pulse" />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-2">Analyzing Item...</h2>
              <p className="text-muted-foreground">Our AI is identifying the material and checking local recycling rules.</p>
            </div>
          </div>
        )}
        {step === 'result' && result && (
          <ScanResult 
            result={result} 
            onReset={handleReset} 
            onSave={handleSave}
            isSaving={isSaving}
          />
        )}
      </div>
    </AppLayout>
  );
}