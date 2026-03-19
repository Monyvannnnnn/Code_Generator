import { useState } from "react";
import StarBackground from "@/components/StarBackground";
import Navbar from "@/components/Navbar";
import AnnouncementBar from "@/components/AnnouncementBar";
import HeroSection from "@/components/HeroSection";
import CodeInput from "@/components/CodeInput";
import CodeOutput from "@/components/CodeOutput";

const Index = () => {
  const [loading, setLoading] = useState(false);
  const [showOutput, setShowOutput] = useState(false);

  const handleGenerate = (prompt: string) => {
    if (!prompt.trim()) return;
    setLoading(true);
    setShowOutput(false);
    setTimeout(() => {
      setLoading(false);
      setShowOutput(true);
    }, 2000);
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      <StarBackground />
      <Navbar />

      <main className="relative z-10 flex flex-1 flex-col items-center gap-6 sm:gap-8 lg:gap-10 px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 lg:pb-24 w-full max-w-7xl mx-auto">
        <AnnouncementBar />
        <HeroSection />
        <CodeInput onGenerate={handleGenerate} loading={loading} />
        <CodeOutput visible={showOutput} />
      </main>
    </div>
  );
};

export default Index;
