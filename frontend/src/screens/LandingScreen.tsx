import { HeroSection } from "../components/energyos/HeroSection";

interface LandingScreenProps {
  onNext: () => void;
}

export function LandingScreen({ onNext }: LandingScreenProps) {
  return (
    <div className="min-h-screen w-full snap-y snap-mandatory bg-white">
      <HeroSection onStart={onNext} />
    </div>
  );
}
