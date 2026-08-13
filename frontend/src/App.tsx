import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Home } from "lucide-react";
import { initialState, WizardState } from "./components/energyos/OnboardingWizard";
import { analyze, type AnalyzeRequest, type AnalyzeResponse } from "./services/api";
import { mapWizardToRequest } from "./services/wizardMapper";

const LandingScreen = lazy(() => import("./screens/LandingScreen").then((module) => ({ default: module.LandingScreen })));
const InputScreen = lazy(() => import("./screens/InputScreen").then((module) => ({ default: module.InputScreen })));
const LoadingScreen = lazy(() => import("./screens/LoadingScreen").then((module) => ({ default: module.LoadingScreen })));
const ResultsScreen = lazy(() => import("./screens/ResultsScreen").then((module) => ({ default: module.ResultsScreen })));
const AnalysisScreen = lazy(() => import("./screens/AnalysisScreen").then((module) => ({ default: module.AnalysisScreen })));

type ScreenId = "landing" | "input" | "loading" | "results" | "analysis";

const screenOrder: ScreenId[] = ["landing", "input", "loading", "results", "analysis"];

export function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>("landing");
  const [wizardState, setWizardState] = useState<WizardState>(initialState);
  const [analysisResult, setAnalysisResult] = useState<AnalyzeResponse | null>(null);
  const [submittedRequest, setSubmittedRequest] = useState<AnalyzeRequest | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const analyzeControllerRef = useRef<AbortController | null>(null);

  const isLanding = currentScreen === "landing";

  const currentIndex = screenOrder.indexOf(currentScreen);

  const goToScreen = (screenId: ScreenId) => {
    setCurrentScreen(screenId);
  };

  const runAnalysis = async () => {
    if (isAnalyzing) {
      return;
    }

    setAnalysisError(null);
    setAnalysisResult(null);
    setIsAnalyzing(true);
    goToScreen("loading");

    const controller = new AbortController();
    analyzeControllerRef.current = controller;
    const timeoutMs = 20000;
    const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

    try {
      const payload = mapWizardToRequest(wizardState);
      setSubmittedRequest(payload);
      const result = await analyze(payload, controller.signal);
      setAnalysisResult(result);
      goToScreen("results");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        setAnalysisError("Analysis request timed out after 20 seconds. Please retry.");
      } else {
        setAnalysisError(error instanceof Error ? error.message : "Analysis failed. Please try again.");
      }
      goToScreen("results");
    } finally {
      window.clearTimeout(timeoutId);
      analyzeControllerRef.current = null;
      setIsAnalyzing(false);
    }
  };

  useEffect(() => {
    if (currentScreen !== "loading" || !isAnalyzing) {
      return undefined;
    }

    const watchdog = window.setTimeout(() => {
      analyzeControllerRef.current?.abort();
      setIsAnalyzing(false);
      setAnalysisResult(null);
      setAnalysisError("Analysis appears stalled. Please retry.");
      goToScreen("results");
    }, 30000);

    return () => {
      window.clearTimeout(watchdog);
    };
  }, [currentScreen, isAnalyzing]);

  const handleForceExitLoading = () => {
    analyzeControllerRef.current?.abort();
    setIsAnalyzing(false);
    setAnalysisResult(null);
    setAnalysisError("Analysis was interrupted. Please retry.");
    goToScreen("results");
  };

  const handleNext = async () => {
    if (currentScreen === "loading" && isAnalyzing) {
      return;
    }

    if (currentScreen === "input") {
      await runAnalysis();
      return;
    }

    if (currentIndex < screenOrder.length - 1) {
      goToScreen(screenOrder[currentIndex + 1]);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0 && currentScreen !== "loading") {
      goToScreen(screenOrder[currentIndex - 1]);
    }
  };

  const handleRestart = () => {
    setWizardState(initialState);
    setAnalysisResult(null);
    setSubmittedRequest(null);
    setAnalysisError(null);
    setIsAnalyzing(false);
    goToScreen("input");
  };

  const handleHome = () => {
    analyzeControllerRef.current?.abort();
    setIsAnalyzing(false);
    goToScreen("landing");
  };

  return (
    <main className={`min-h-screen w-full text-slate-900 ${isLanding ? "overflow-y-auto" : "overflow-hidden"}`}>
      <Suspense fallback={<ScreenFallback />}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className={isLanding ? "min-h-screen w-full" : "h-screen w-full"}
          >
            {currentScreen === "landing" && <LandingScreen onNext={handleNext} />}
            {currentScreen === "input" && <InputScreen onNext={handleNext} onPrev={handlePrev} wizardState={wizardState} setWizardState={setWizardState} />}
            {currentScreen === "loading" && <LoadingScreen isAnalyzing={isAnalyzing} onForceExit={handleForceExitLoading} />}
            {currentScreen === "results" && (
              <ResultsScreen
                onNext={handleNext}
                onPrev={handlePrev}
                onRetry={runAnalysis}
                onRestart={handleRestart}
                isAnalyzing={isAnalyzing}
                analysisResult={analysisResult}
                analysisError={analysisError}
              />
            )}
            {currentScreen === "analysis" && (
              <AnalysisScreen
                onPrev={handlePrev}
                onRestart={handleRestart}
                analysisResult={analysisResult}
                submittedRequest={submittedRequest}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </Suspense>

      {!isLanding && currentScreen !== "input" && (
        <div className="fixed bottom-6 left-4 right-4 z-50 flex items-center justify-between md:left-6 md:right-6">
          <div className="flex gap-1.5">
            {screenOrder.map((id, idx) => (
              <div
                key={id}
                className={`h-1 rounded-full transition-all duration-300 ${
                  idx < currentIndex
                    ? "w-6 bg-[#3F3F46]"
                    : idx === currentIndex
                      ? "w-6 bg-[#18181B]"
                      : "w-1 bg-slate-300"
                }`}
              />
            ))}
          </div>

          {currentScreen !== "loading" && (
            <button
              onClick={handleNext}
              disabled={currentIndex >= screenOrder.length - 1}
              aria-label="Next screen"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-white/[0.08] p-2.5 text-white shadow-[0_1px_2px_rgba(0,0,0,0.4)] transition-all duration-[200ms] [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
              style={{ background: "linear-gradient(180deg, #3F3F46 0%, #18181B 100%)" }}
            >
              <ChevronRight className="h-5 w-5 text-[#10B981]" />
            </button>
          )}
        </div>
      )}

      {!isLanding && (
        <div className="fixed right-4 top-4 z-50 md:right-6 md:top-6">
          <button
            type="button"
            onClick={handleHome}
            className="inline-flex items-center gap-2 rounded-xl border border-[rgba(148,163,184,0.32)] bg-white/92 px-3 py-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0F172A] shadow-[0_16px_32px_-24px_rgba(15,23,42,0.38)] backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
          >
            <Home className="h-4 w-4 text-[#059669]" />
            Home
          </button>
        </div>
      )}
    </main>
  );
}

function ScreenFallback() {
  return (
    <div className="grid h-screen w-full place-items-center bg-[#F8FAFC] px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.03)]">
        <div className="h-3 w-24 animate-pulse rounded bg-slate-200" />
        <div className="mt-4 h-8 w-3/4 animate-pulse rounded bg-slate-200" />
        <div className="mt-3 h-3 w-full animate-pulse rounded bg-slate-100" />
        <div className="mt-2 h-3 w-5/6 animate-pulse rounded bg-slate-100" />
      </div>
    </div>
  );
}
