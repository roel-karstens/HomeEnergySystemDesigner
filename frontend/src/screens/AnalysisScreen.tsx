import { ChevronLeft, RotateCcw } from "lucide-react";
import { AnalysisNotebook } from "../components/energyos/AnalysisNotebook";
import type { AnalyzeRequest, AnalyzeResponse } from "../services/api";

interface AnalysisScreenProps {
  onPrev: () => void;
  onRestart: () => void;
  analysisResult: AnalyzeResponse | null;
  submittedRequest: AnalyzeRequest | null;
}

export function AnalysisScreen({ onPrev, onRestart, analysisResult, submittedRequest }: AnalysisScreenProps) {
  return (
    <div className="h-screen w-full flex flex-col overflow-y-auto bg-[#F8FAFC]">
      {/* Back button */}
      <div className="flex-shrink-0 border-b border-slate-100 px-4 py-3 sm:px-6 md:px-8">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
          <button onClick={onPrev} className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition">
            <ChevronLeft className="h-4 w-4" />
            Back to Results
          </button>
          <button
            onClick={onRestart}
            className="inline-flex items-center gap-2 rounded-xl border border-[rgba(148,163,184,0.28)] bg-white px-3 py-2 text-sm font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
          >
            <RotateCcw className="h-4 w-4 text-[#059669]" />
            Start New Analysis
          </button>
        </div>
      </div>

      <div className="flex-1 px-4 py-6 sm:px-6 md:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <AnalysisNotebook analysisResult={analysisResult} submittedRequest={submittedRequest} />
        </div>
      </div>
    </div>
  );
}
