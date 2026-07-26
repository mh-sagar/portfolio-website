export const SectionEyebrow = ({ children }) => (
  <p className="font-mono text-xs uppercase tracking-widest text-signal-dim mb-3">{children}</p>
);

export const SectionHeading = ({ eyebrow, title, description }) => (
  <div className="max-w-2xl mb-12">
    {eyebrow && <SectionEyebrow>{eyebrow}</SectionEyebrow>}
    <h2 className="font-display text-3xl md:text-4xl font-bold text-ink">{title}</h2>
    {description && <p className="text-slate mt-4 leading-relaxed">{description}</p>}
  </div>
);

export const Loader = () => (
  <div className="flex items-center justify-center py-24">
    <div className="w-8 h-8 border-2 border-ink/15 border-t-signal-dim rounded-full animate-spin" />
  </div>
);

export const EmptyState = ({ message }) => (
  <div className="text-center py-24 border border-dashed border-ink/15 rounded-2xl">
    <p className="text-slate font-mono text-sm">{message}</p>
  </div>
);

export const Badge = ({ children }) => (
  <span className="inline-block text-xs font-mono px-3 py-1 rounded-full bg-ink/5 text-ink/70 border border-ink/10">
    {children}
  </span>
);
