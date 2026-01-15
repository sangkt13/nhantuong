
import React, { useRef } from 'react';
import { AnalysisResult } from '../types';
import { Button } from './Button';
import { 
  History, 
  Heart, 
  Zap, 
  Share2, 
  CheckCircle2,
  Brain,
  Sparkles,
  TrendingUp,
  FileDown,
  RefreshCw
} from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

interface AnalysisResultViewProps {
  result: AnalysisResult;
  image: string;
  onReset: () => void;
}

export const AnalysisResultView: React.FC<AnalysisResultViewProps> = ({ result, image, onReset }) => {
  const reportRef = useRef<HTMLDivElement>(null);

  const chartData = [
    { subject: 'Trí Tuệ', A: 85 },
    { subject: 'Phúc Khí', A: 90 },
    { subject: 'Tài Lộc', A: 75 },
    { subject: 'Sức Khỏe', A: 80 },
    { subject: 'Tình Duyên', A: 95 },
  ];

  const exportToPDF = async () => {
    if (!reportRef.current) return;
    
    try {
      const canvas = await html2canvas(reportRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#020617'
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save("Luan-Giai-Nhan-Tuong-Hoc.pdf");
    } catch (error) {
      console.error("Lỗi xuất PDF:", error);
      alert("Không thể xuất PDF. Vui lòng thử lại.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-20 px-4">
      {/* Container to capture for PDF */}
      <div ref={reportRef} id="pdf-content" className="p-6 rounded-3xl">
        {/* Header Profile Section */}
        <div className="flex flex-col md:flex-row gap-8 items-center md:items-start mb-12">
          <div className="relative">
            <img 
              src={image} 
              alt="Profile" 
              className="w-48 h-48 rounded-2xl object-cover border-4 border-slate-800 shadow-xl" 
            />
            <div className="absolute -bottom-3 -right-3 bg-sky-500 rounded-full p-2 shadow-lg">
              <CheckCircle2 className="w-6 h-6 text-white" />
            </div>
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
              Báo Cáo Nhân Tướng Học AI
            </h2>
            <p className="text-slate-400 mt-2 mb-4 leading-relaxed">
              {result.personality.description}
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-2">
              {result.personality.traits.map((trait, i) => (
                <span key={i} className="px-3 py-1 rounded-full bg-slate-800 text-sky-300 text-xs font-semibold border border-sky-900/50">
                  {trait}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Personality Section */}
          <div className="glass rounded-3xl p-6 border border-white/5">
            <div className="flex items-center gap-3 mb-4">
              <Brain className="w-6 h-6 text-sky-400" />
              <h3 className="text-xl font-bold">Tâm Tính & Khí Chất</h3>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Đặc điểm chính</p>
                <ul className="space-y-2">
                  {result.personality.strengths.map((s, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                      <Zap className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Visual Chart */}
          <div className="glass rounded-3xl p-6 border border-white/5 flex flex-col items-center justify-center min-h-[250px]">
            <ResponsiveContainer width="100%" height={200}>
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <Radar
                  name="Phân Tích"
                  dataKey="A"
                  stroke="#38bdf8"
                  fill="#38bdf8"
                  fillOpacity={0.4}
                />
              </RadarChart>
            </ResponsiveContainer>
            <p className="text-[10px] text-slate-500 mt-2 uppercase tracking-widest font-bold">Thần Khí & Ngũ Hành</p>
          </div>

          {/* Destiny Section */}
          <div className="glass rounded-3xl p-6 col-span-1 md:col-span-2 border border-white/5">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-6 h-6 text-indigo-400" />
              <h3 className="text-xl font-bold">Hậu Vận & Tiền Tài</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="p-4 bg-slate-900/40 rounded-2xl border border-white/5">
                <p className="text-xs font-bold text-slate-500 uppercase mb-2">Sự Nghiệp</p>
                <p className="text-sm leading-relaxed text-slate-200">{result.destiny.career}</p>
              </div>
              <div className="p-4 bg-slate-900/40 rounded-2xl border border-white/5">
                <p className="text-xs font-bold text-slate-500 uppercase mb-2">Tài Lộc</p>
                <p className="text-sm leading-relaxed text-slate-200">{result.destiny.wealth}</p>
              </div>
              <div className="p-4 bg-slate-900/40 rounded-2xl border border-white/5">
                <p className="text-xs font-bold text-slate-500 uppercase mb-2">Sức Khỏe</p>
                <p className="text-sm leading-relaxed text-slate-200">{result.destiny.health}</p>
              </div>
            </div>
            <div className="mt-4 p-4 bg-indigo-500/10 rounded-2xl border border-indigo-500/20">
              <p className="text-sm text-indigo-100">{result.destiny.overview}</p>
            </div>
          </div>

          {/* Romance & Past */}
          <div className="glass rounded-3xl p-6 border border-white/5">
            <div className="flex items-center gap-3 mb-4">
              <Heart className="w-6 h-6 text-rose-400" />
              <h3 className="text-xl font-bold">Tình Duyên</h3>
            </div>
            <p className="text-sm italic text-slate-300 mb-2">"{result.romance.relationshipStyle}"</p>
            <p className="text-sm text-slate-400">{result.romance.advice}</p>
          </div>

          <div className="glass rounded-3xl p-6 border border-white/5">
            <div className="flex items-center gap-3 mb-4">
              <History className="w-6 h-6 text-slate-400" />
              <h3 className="text-xl font-bold">Quá Khứ & Cố Nhân</h3>
            </div>
            <p className="text-sm text-slate-300 mb-4">{result.past.summary}</p>
            <div className="flex flex-wrap gap-2">
              {result.past.keyMilestones.map((m, i) => (
                <span key={i} className="text-[10px] px-2 py-1 bg-slate-800 rounded text-slate-400 border border-white/5 uppercase">
                  {m}
                </span>
              ))}
            </div>
          </div>

          {/* Feature Breakdown */}
          <div className="glass rounded-3xl p-6 col-span-1 md:col-span-2 border border-white/5">
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="w-6 h-6 text-amber-400" />
              <h3 className="text-xl font-bold">Chi Tiết Bộ Vị (Thần & Sắc)</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              <FeatureItem label="Mắt (Thần)" value={result.facialFeatures.eyes} />
              <FeatureItem label="Mũi (Tài)" value={result.facialFeatures.nose} />
              <FeatureItem label="Miệng (Lộc)" value={result.facialFeatures.mouth} />
              <FeatureItem label="Trán (Phúc)" value={result.facialFeatures.forehead} />
              <FeatureItem label="Cằm (Thọ)" value={result.facialFeatures.jaw} />
            </div>
          </div>
        </div>
        
        <div className="mt-8 text-center text-[10px] text-slate-600 italic">
          Báo cáo được trích xuất dựa trên phương pháp luận Hy Trương & Ngô Hùng Diễn.
        </div>
      </div>

      {/* Action Buttons (Not included in PDF) */}
      <div className="mt-12 flex flex-wrap justify-center gap-4">
        <Button variant="outline" onClick={onReset}>
          <RefreshCw className="w-4 h-4 mr-2" /> Làm lại
        </Button>
        <Button variant="primary" onClick={exportToPDF}>
          <FileDown className="w-4 h-4 mr-2" /> Tải PDF Luận Giải
        </Button>
      </div>
    </div>
  );
};

const FeatureItem = ({ label, value }: { label: string; value: string }) => (
  <div className="text-center p-3 rounded-xl bg-slate-800/40 border border-white/5">
    <div className="text-[10px] font-bold text-slate-500 uppercase mb-1">{label}</div>
    <div className="text-[11px] leading-tight text-slate-300">{value}</div>
  </div>
);
