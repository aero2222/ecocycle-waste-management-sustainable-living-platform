import React, { useRef, useState, useCallback, Suspense } from 'react';
import Webcam from 'react-webcam';
import { Camera, Upload, RefreshCw, X, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useDropzone } from 'react-dropzone';
import { toast } from 'sonner';
interface ScannerInterfaceProps {
  onCapture: (imageSrc: string) => void;
}
export function ScannerInterface({ onCapture }: ScannerInterfaceProps) {
  const webcamRef = useRef<Webcam>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const capture = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) {
      onCapture(imageSrc);
    } else {
      toast.error("Failed to capture image. Please try again.");
    }
  }, [webcamRef, onCapture]);
  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        onCapture(result);
      };
      reader.readAsDataURL(file);
    }
  }, [onCapture]);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    maxFiles: 1
  });
  const toggleCamera = () => {
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
  };
  const handleUserMediaError = useCallback((error: string | DOMException) => {
    console.error("Camera error:", error);
    setCameraError("Camera access denied or unavailable. Please use file upload.");
    setIsCameraActive(false);
    toast.error("Could not access camera");
  }, []);
  return (
    <div className="w-full max-w-md mx-auto space-y-6">
      <div className="relative aspect-[3/4] bg-black rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20">
        {isCameraActive && !cameraError ? (
          <>
            <Suspense fallback={<div className="flex items-center justify-center h-full text-white">Loading Camera...</div>}>
              <Webcam
                audio={false}
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                videoConstraints={{ facingMode }}
                className="w-full h-full object-cover"
                onUserMediaError={handleUserMediaError}
              />
            </Suspense>
            <div className="absolute bottom-6 left-0 right-0 flex justify-center items-center gap-6 z-10">
              <Button
                variant="secondary"
                size="icon"
                className="rounded-full w-12 h-12 bg-white/20 backdrop-blur-md border border-white/30 hover:bg-white/30 text-white"
                onClick={toggleCamera}
              >
                <RefreshCw className="w-5 h-5" />
              </Button>
              <Button
                size="icon"
                className="w-20 h-20 rounded-full border-4 border-white bg-transparent hover:bg-white/20 transition-all active:scale-95"
                onClick={capture}
              >
                <div className="w-16 h-16 bg-white rounded-full" />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                className="rounded-full w-12 h-12 bg-white/20 backdrop-blur-md border border-white/30 hover:bg-white/30 text-white"
                onClick={() => setIsCameraActive(false)}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-muted/10 p-6 text-center">
            <div
              {...getRootProps()}
              className={`w-full h-full border-2 border-dashed rounded-2xl flex flex-col items-center justify-center transition-colors cursor-pointer ${
                isDragActive ? 'border-primary bg-primary/5' : 'border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/20'
              }`}
            >
              <input {...getInputProps()} />
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
                <Upload className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">Upload Image</h3>
              <p className="text-white/70 text-sm max-w-xs mb-8">
                Drag & drop an image here, or click to select from your device
              </p>
              {cameraError && (
                <div className="mb-4 p-3 bg-destructive/20 rounded-lg flex items-center gap-2 text-destructive-foreground text-sm max-w-xs mx-auto">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  {cameraError}
                </div>
              )}
              <div className="relative w-full flex items-center justify-center mb-8">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-white/10" />
                </div>
                <span className="relative bg-black px-4 text-xs text-white/50 uppercase">Or</span>
              </div>
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  setCameraError(null);
                  setIsCameraActive(true);
                }}
                className="rounded-full px-8 py-6 text-lg btn-gradient"
              >
                <Camera className="w-5 h-5 mr-2" />
                Open Camera
              </Button>
            </div>
          </div>
        )}
      </div>
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Identify Waste</h2>
        <p className="text-muted-foreground">
          Scan an item to instantly learn how to recycle or dispose of it responsibly.
        </p>
      </div>
    </div>
  );
}