
import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Camera, RefreshCw, X, Upload, Image as ImageIcon } from 'lucide-react';
import { Button } from './Button';

interface CameraViewProps {
  onCapture: (base64: string) => void;
  onCancel: () => void;
}

export const CameraView: React.FC<CameraViewProps> = ({ onCapture, onCancel }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let stream: MediaStream | null = null;

    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } } 
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setIsReady(true);
        }
      } catch (err) {
        setError("Không thể truy cập camera. Bạn có thể sử dụng tính năng tải ảnh lên.");
        console.error(err);
      }
    };

    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const capture = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        onCapture(dataUrl);
      }
    }
  }, [onCapture]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onCapture(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center p-4">
      <div className="relative w-full max-w-lg aspect-[3/4] rounded-3xl overflow-hidden border-4 border-slate-800 bg-slate-900 shadow-2xl">
        <video 
          ref={videoRef} 
          autoPlay 
          playsInline 
          className="w-full h-full object-cover mirror"
        />
        
        {/* Face Guide Overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-64 h-80 border-2 border-dashed border-sky-400/50 rounded-[100px] flex items-center justify-center">
            <div className="text-sky-400/50 text-xs font-bold uppercase tracking-widest text-center mt-64">
              Căn chỉnh khuôn mặt vào khung
            </div>
          </div>
        </div>

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="scanner-line absolute w-full opacity-30" />
        </div>

        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 p-8 text-center text-rose-400">
            <p className="mb-4">{error}</p>
            <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
              <Upload className="w-5 h-5" /> Tải ảnh lên ngay
            </Button>
          </div>
        )}
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Button variant="secondary" onClick={onCancel} className="!p-4">
          <X className="w-6 h-6" />
        </Button>
        
        <Button 
          variant="primary" 
          onClick={capture} 
          disabled={!isReady} 
          className="px-8 py-4"
        >
          <Camera className="w-6 h-6" />
          Chụp ảnh ngay
        </Button>

        <Button 
          variant="outline" 
          onClick={() => fileInputRef.current?.click()}
          className="px-8 py-4"
        >
          <ImageIcon className="w-6 h-6" />
          Chọn từ máy
        </Button>
      </div>

      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileUpload} 
        accept="image/*" 
        className="hidden" 
      />
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};
