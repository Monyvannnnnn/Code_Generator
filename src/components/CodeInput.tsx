import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";

interface CodeInputProps {
  onGenerate: (prompt: string) => void;
  loading: boolean;
}

const CodeInput = ({ onGenerate, loading }: CodeInputProps) => {
  const [prompt, setPrompt] = useState("");

  return (
    <div className="w-full max-w-sm sm:max-w-lg md:max-w-xl lg:max-w-2xl space-y-4 opacity-0 animate-fade-in-up-delay-3">
      <div className="rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm p-1 transition-all focus-within:border-glow focus-within:glow-primary">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe what you want to build..."
          rows={4}
          className="w-full resize-none bg-transparent px-3 sm:px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none"
        />
        <div className="flex justify-end px-2 pb-2">
          <button
            onClick={() => onGenerate(prompt)}
            disabled={loading || !prompt.trim()}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles size={16} />
                Generate Code
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CodeInput;
