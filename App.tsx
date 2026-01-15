
import React, { useState, useCallback } from 'react';
import { AppState, AnalysisResult } from './types';
import { CameraView } from './components/CameraView';
import { AnalysisResultView } from './components/AnalysisResultView';
import { Button } from './components/Button';
import { analyzeFace } from './services/geminiService';
import { 
  Scan, 
  ShieldCheck, 
  Dna, 
  Cpu, 
  Fingerprint,
  ChevronRight,
  Loader2,
  BookOpen
} from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.HOME);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [loadingStep, setLoadingStep] = useState(0);

  const loadingMessages = [
    "Đang xác định các điểm mốc trên khuôn mặt...",
    "Quét cấu trúc xương và cơ năng...",
    "Đối chiếu với học thuyết Hy Trương...",
    "Phân tích Thần, Khí và Sắc diện...",
    "Tổng hợp luận giải hậu vận..."
  ];

  const handleCapture = useCallback(async (base64: string) => {
    setCapturedImage(base64);
    setState(AppState.ANALYZING);
    
    const interval = setInterval(() => {
      setLoadingStep(prev => (prev < loadingMessages.length - 1 ? prev + 1 : prev));
    }, 2500);

    try {
      const result = await analyzeFace(base64);
      setAnalysisResult(result);
      setState(AppState.RESULT);
    } catch (error) {
      console.error("Phân tích thất bại:", error);
      alert("Quá trình phân tích gặp lỗi. Vui lòng thử lại.");
      setState(AppState.CAPTURE);
    } finally {
      clearInterval(interval);
      setLoadingStep(0);
    }
  }, []);

  const reset = () => {
    setState(AppState.HOME);
    setCapturedImage(null);
    setAnalysisResult(null);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 selection:bg-sky-500/30">
      <header className="p-6 flex items-center justify-between glass border-b border-white/5 sticky top-0 z-40">
        <div className="flex items-center gap-2 cursor-pointer" onClick={reset}>
          <div className="w-10 h-10 bg-sky-500 rounded-xl flex items-center justify-center shadow-lg shadow-sky-500/20">
            <Scan className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-tight">Hy Trương <span className="text-sky-400">AI</span></h1>
            <p className="text-[10px] text-slate-500 font-medium uppercase tracking-[0.2em]">Nhân Tướng Học Chuyên Nghiệp</p>
          </div>
        </div>
        <div className="hidden sm:flex gap-6 text-sm font-medium text-slate-400">
          <a href="#" className="hover:text-sky-400 transition-colors">Phương Pháp</a>
          <a href="#" className="hover:text-sky-400 transition-colors">Bảo Mật</a>
        </div>
      </header>

      <main className="container mx-auto px-4 pt-12">
        {state === AppState.HOME && (
          <div className="max-w-4xl mx-auto text-center space-y-8 py-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 text-xs font-bold uppercase tracking-widest border border-sky-500/20 mb-4">
              <BookOpen className="w-3 h-3" />
              Dựa trên nguyên lý cổ truyền
            </div>
            
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
              Giải Mã Bí Mật <br />
              <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Ẩn Giấu Qua Diện Mạo
              </span>
            </h2>
            
            <p className="text-lg text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
              Kết hợp tinh hoa nghìn năm của Nhân Tướng Học Á Đông với Trí Tuệ Nhân Tạo hiện đại. Luận giải sâu sắc về tính cách, hậu vận và tình duyên một cách khoa học.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
              <Button 
                variant="primary" 
                className="px-12 py-5 text-lg group"
                onClick={() => setState(AppState.CAPTURE)}
              >
                Bắt Đầu Phân Tích
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="secondary" className="px-10 py-5 text-lg">
                Xem Bài Mẫu
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-20 text-left">
              <div className="p-6 glass rounded-3xl border-sky-500/10 hover:border-sky-500/30 transition-all group">
                <div className="p-3 bg-sky-500/10 rounded-2xl w-fit mb-4 group-hover:bg-sky-500 group-hover:text-white transition-colors text-sky-400">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">Độ Chính Xác Cao</h3>
                <p className="text-sm text-slate-500">Sử dụng dữ liệu từ các nghiên cứu tương quan tâm lý và tướng diện học truyền thống.</p>
              </div>
              <div className="p-6 glass rounded-3xl border-sky-500/10 hover:border-sky-500/30 transition-all group">
                <div className="p-3 bg-sky-500/10 rounded-2xl w-fit mb-4 group-hover:bg-sky-500 group-hover:text-white transition-colors text-sky-400">
                  <Cpu className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">Phân Tích 13 Bộ Vị</h3>
                <p className="text-sm text-slate-500">AI nhận diện hơn 128 đặc điểm vi mô để xây dựng hồ sơ vận mệnh đa chiều.</p>
              </div>
              <div className="p-6 glass rounded-3xl border-sky-500/10 hover:border-sky-500/30 transition-all group">
                <div className="p-3 bg-sky-500/10 rounded-2xl w-fit mb-4 group-hover:bg-sky-500 group-hover:text-white transition-colors text-sky-400">
                  <Fingerprint className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">Quyền Riêng Tư</h3>
                <p className="text-sm text-slate-500">Dữ liệu sinh trắc học của bạn được xử lý tức thời và không bao giờ lưu trữ vĩnh viễn.</p>
              </div>
            </div>
          </div>
        )}

        {state === AppState.CAPTURE && (
          <CameraView 
            onCapture={handleCapture} 
            onCancel={() => setState(AppState.HOME)} 
          />
        )}

        {state === AppState.ANALYZING && (
          <div className="fixed inset-0 z-50 bg-[#020617] flex flex-col items-center justify-center p-8">
            <div className="relative w-48 h-48 mb-12">
              <div className="absolute inset-0 rounded-full border-4 border-slate-800" />
              <div className="absolute inset-0 rounded-full border-4 border-t-sky-500 animate-spin" />
              
              {capturedImage && (
                <img 
                  src={capturedImage} 
                  className="absolute inset-4 rounded-full object-cover grayscale opacity-50" 
                  alt="Đang phân tích" 
                />
              )}
              <div className="absolute inset-0 flex items-center justify-center">
                <Loader2 className="w-10 h-10 text-sky-400 animate-pulse" />
              </div>
            </div>

            <div className="text-center space-y-4">
              <h3 className="text-2xl font-bold text-white glow-text tracking-tight">AI Đang Luận Giải...</h3>
              <p className="text-sky-400/80 font-mono text-sm h-6">
                {loadingMessages[loadingStep]}
              </p>
            </div>

            <div className="mt-20 w-full max-w-xs h-1 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-sky-500 transition-all duration-1000 ease-linear shadow-[0_0_10px_#38bdf8]"
                style={{ width: `${((loadingStep + 1) / loadingMessages.length) * 100}%` }}
              />
            </div>
          </div>
        )}

        {state === AppState.RESULT && analysisResult && capturedImage && (
          <AnalysisResultView 
            result={analysisResult} 
            image={capturedImage} 
            onReset={reset}
          />
        )}
      </main>

      <footer className="mt-20 py-10 glass border-t border-white/5 text-center">
        <div className="container mx-auto px-4">
          <p className="text-slate-500 text-sm">
            © 2024 Hy Trương AI. Phòng Thí Nghiệm Nhân Tướng Học Hiện Đại.
          </p>
          <p className="text-slate-600 text-xs mt-2 max-w-lg mx-auto italic">
            Lưu ý: Ứng dụng này phục vụ mục đích chiêm nghiệm và tìm hiểu văn hóa. Kết quả dựa trên học thuyết cổ điển và không nên dùng thay thế cho các quyết định đời thực.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
