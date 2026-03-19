const HeroSection = () => (
  <div className="text-center space-y-4 sm:space-y-6 px-2">
    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight opacity-0 animate-fade-in-up-delay-1">
      The AI-powered{" "}
      <span className="text-gradient-primary">Code Generator</span>
    </h1>
    <p className="mx-auto max-w-xl sm:max-w-2xl text-base sm:text-lg text-muted-foreground opacity-0 animate-fade-in-up-delay-2">
      Generate full frontend and backend code using simple prompts.
    </p>
    <p className="text-[10px] sm:text-xs text-muted-foreground/60 tracking-widest uppercase opacity-0 animate-fade-in-up-delay-3">
      Supports GPT · Gemini · Claude and more
    </p>
  </div>
);

export default HeroSection;
