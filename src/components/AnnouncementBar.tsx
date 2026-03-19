const AnnouncementBar = () => (
  <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 opacity-0 animate-fade-in-up px-2 text-center">
    <span className="shrink-0 rounded-full bg-primary/15 border border-primary/30 px-3 py-0.5 text-xs font-semibold text-primary">
      New
    </span>
    <span className="text-xs sm:text-sm text-muted-foreground">
      AI Code Generator now supports React, Tailwind, and Node.js
    </span>
  </div>
);

export default AnnouncementBar;
