import { DashboardOverview } from "../components/energyos/DashboardOverview";
import type { AnalyzeResponse } from "../services/api";

interface ResultsScreenProps {
  onNext: () => void;
  onPrev: () => void;
  onRetry: () => void;
  onRestart: () => void;
  isAnalyzing: boolean;
  analysisResult: AnalyzeResponse | null;
  analysisError: string | null;
}

export function ResultsScreen({ onNext, onPrev, onRetry, onRestart, isAnalyzing, analysisResult, analysisError }: ResultsScreenProps) {
  return (
    <div className="h-screen w-full overflow-y-auto bg-[#F8FAFC]">
      <DashboardOverview
        onOpenAnalysis={onNext}
        onBack={onPrev}
        onRetry={onRetry}
        onRestart={onRestart}
        isAnalyzing={isAnalyzing}
        analysisResult={analysisResult}
        analysisError={analysisError}
      />
    </div>
  );
}
