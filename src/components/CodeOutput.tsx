import { useState } from "react";
import { Check, Copy, Download, Eye, Code2 } from "lucide-react";

const TABS = ["HTML", "Tailwind", "JavaScript", "Backend"] as const;

const SAMPLE_CODE: Record<string, string> = {
  HTML: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Generated App</title>
</head>
<body>
  <div id="app">
    <header class="navbar">
      <h1>My App</h1>
      <nav>
        <a href="#home">Home</a>
        <a href="#about">About</a>
      </nav>
    </header>
    <main class="hero">
      <h2>Welcome to your generated app</h2>
      <p>Built with AI in seconds.</p>
    </main>
  </div>
</body>
</html>`,
  Tailwind: `<div class="min-h-screen bg-gray-950 text-white">
  <nav class="flex items-center justify-between px-6 py-4">
    <span class="text-xl font-bold">My App</span>
    <div class="flex gap-4">
      <a href="#">Home</a>
      <a href="#">About</a>
    </div>
  </nav>
  <main class="flex flex-col items-center py-24 gap-4">
    <h1 class="text-5xl font-bold">Welcome</h1>
    <p class="text-gray-400">Built with Tailwind CSS</p>
    <button class="bg-cyan-500 px-6 py-2 rounded-lg">
      Get Started
    </button>
  </main>
</div>`,
  JavaScript: `const app = {
  init() {
    this.bindEvents();
    this.render();
  },

  bindEvents() {
    document.querySelectorAll('[data-action]')
      .forEach(el => {
        el.addEventListener('click', (e) => {
          this.handleAction(e.target.dataset.action);
        });
      });
  },

  render() {
    document.getElementById('app').innerHTML = 
      '<h1>Hello, World!</h1>';
  }
};

app.init();`,
  Backend: `import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/generate', async (req, res) => {
  const { prompt } = req.body;
  if (!prompt) {
    return res.status(400).json({ error: 'Prompt required' });
  }
  const result = await generateCode(prompt);
  res.json({ code: result });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});`,
};

const FILE_EXTENSIONS: Record<string, string> = {
  HTML: "html",
  Tailwind: "html",
  JavaScript: "js",
  Backend: "js",
};

interface CodeOutputProps {
  visible: boolean;
}

const CodeOutput = ({ visible }: CodeOutputProps) => {
  const [activeTab, setActiveTab] = useState<string>("HTML");
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState<"code" | "preview">("code");

  const handleCopy = async () => {
    await navigator.clipboard.writeText(SAMPLE_CODE[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const ext = FILE_EXTENSIONS[activeTab];
    const blob = new Blob([SAMPLE_CODE[activeTab]], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `generated-${activeTab.toLowerCase()}.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadAll = () => {
    // Download all files as individual downloads
    for (const tab of TABS) {
      const ext = FILE_EXTENSIONS[tab];
      const blob = new Blob([SAMPLE_CODE[tab]], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `generated-${tab.toLowerCase()}.${ext}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  const getPreviewContent = () => {
    if (activeTab === "HTML") return SAMPLE_CODE.HTML;
    if (activeTab === "Tailwind") {
      return `<!DOCTYPE html>
<html><head>
<script src="https://cdn.tailwindcss.com"></script>
</head><body>${SAMPLE_CODE.Tailwind}</body></html>`;
    }
    if (activeTab === "JavaScript") {
      return `<!DOCTYPE html>
<html><head></head><body>
<div id="app"></div>
<script>${SAMPLE_CODE.JavaScript}</script>
</body></html>`;
    }
    // Backend can't be previewed
    return `<!DOCTYPE html><html><body style="background:#0a0a0f;color:#78dcd2;font-family:monospace;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;">
<div style="text-align:center"><p style="font-size:14px;opacity:0.7;">Backend code cannot be previewed in the browser.</p></div>
</body></html>`;
  };

  if (!visible) return null;

  return (
    <div className="w-full max-w-sm sm:max-w-lg md:max-w-2xl lg:max-w-3xl opacity-0 animate-fade-in-up">
      <div className="rounded-xl border border-border/60 bg-card/60 backdrop-blur-sm overflow-hidden">
        {/* Tab bar */}
        <div className="flex items-center justify-between border-b border-border/40 px-1 overflow-x-auto">
          <div className="flex shrink-0">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => { setActiveTab(tab); setViewMode("code"); }}
                className={`px-3 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-xs font-medium whitespace-nowrap transition-colors ${
                  activeTab === tab
                    ? "text-primary border-b-2 border-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex shrink-0 items-center gap-1 mr-1">
            {/* Preview / Code toggle */}
            <button
              onClick={() => setViewMode(viewMode === "code" ? "preview" : "code")}
              className="flex items-center gap-1.5 rounded-md px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs text-muted-foreground transition-colors hover:text-foreground hover:bg-secondary"
              title={viewMode === "code" ? "Preview" : "Code"}
            >
              {viewMode === "code" ? <Eye size={14} /> : <Code2 size={14} />}
              <span className="hidden sm:inline">{viewMode === "code" ? "Preview" : "Code"}</span>
            </button>

            {/* Copy */}
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 rounded-md px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs text-muted-foreground transition-colors hover:text-foreground hover:bg-secondary"
              title="Copy"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span className="hidden sm:inline">{copied ? "Copied!" : "Copy"}</span>
            </button>

            {/* Download current */}
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 rounded-md px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs text-muted-foreground transition-colors hover:text-foreground hover:bg-secondary"
              title="Download file"
            >
              <Download size={14} />
              <span className="hidden lg:inline">Download</span>
            </button>
          </div>
        </div>

        {/* Content */}
        {viewMode === "code" ? (
          <pre className="overflow-x-auto p-4 sm:p-5 text-[11px] sm:text-[13px] leading-relaxed text-muted-foreground/90 max-h-[50vh]">
            <code>{SAMPLE_CODE[activeTab]}</code>
          </pre>
        ) : (
          <div className="relative bg-background">
            <iframe
              srcDoc={getPreviewContent()}
              title="Preview"
              className="w-full border-0 bg-background"
              style={{ height: "360px" }}
              sandbox="allow-scripts"
            />
          </div>
        )}

        {/* Download all bar */}
        <div className="flex items-center justify-between border-t border-border/40 px-4 py-2.5">
          <span className="text-[10px] sm:text-[11px] text-muted-foreground/60">
            {activeTab.toLowerCase()}.{FILE_EXTENSIONS[activeTab]}
          </span>
          <button
            onClick={handleDownloadAll}
            className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[11px] sm:text-xs font-medium text-primary transition-colors hover:bg-primary/10"
          >
            <Download size={13} />
            Download All
          </button>
        </div>
      </div>
    </div>
  );
};

export default CodeOutput;
