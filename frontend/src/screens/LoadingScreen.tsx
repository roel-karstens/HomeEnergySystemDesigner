import { OptimizationLoader } from "../components/energyos/OptimizationLoader";

interface LoadingScreenProps {
  isAnalyzing: boolean;
  onForceExit: () => void;
}

export function LoadingScreen({ isAnalyzing, onForceExit }: LoadingScreenProps) {
  return (
    <div className="h-screen w-full overflow-y-auto bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl">
        <OptimizationLoader isAnalyzing={isAnalyzing} onForceExit={onForceExit} />
      </div>
    </div>
  );
}
