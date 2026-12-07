import { useEffect, useState } from 'react';
import { ExternalLink, Monitor, Smartphone, ShieldAlert } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { ModalShell } from './ModalShell';

interface LiveDemoModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function LiveDemoModal({ project, onClose }: LiveDemoModalProps) {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [embedBlocked, setEmbedBlocked] = useState(false);

  useEffect(() => {
    if (!project) return;
    setViewport('desktop');
    setIframeLoaded(false);
    setEmbedBlocked(!project.embedAllowed);
  }, [project]);

  useEffect(() => {
    if (!project || !project.embedAllowed || iframeLoaded || embedBlocked) return;
    const timeoutId = window.setTimeout(() => {
      setEmbedBlocked(true);
    }, 5000);
    return () => window.clearTimeout(timeoutId);
  }, [project, iframeLoaded, embedBlocked]);

  return (
    <ModalShell
      open={project !== null}
      onClose={onClose}
      title={project ? `${project.title} Live Preview` : 'Live Preview'}
      subtitle={project?.category}
      maxWidthClass="max-w-5xl"
    >
      {project && (
        <div className="space-y-5">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#141414]/8 border border-[#141414]/12">
              <button
                type="button"
                onClick={() => setViewport('desktop')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] transition-colors ${
                  viewport === 'desktop'
                    ? 'bg-[#141414] text-[#F3E1D3]'
                    : 'text-[#141414] hover:bg-[#141414]/10'
                }`}
              >
                <Monitor size={14} />
                Desktop
              </button>
              <button
                type="button"
                onClick={() => setViewport('mobile')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] transition-colors ${
                  viewport === 'mobile'
                    ? 'bg-[#141414] text-[#F3E1D3]'
                    : 'text-[#141414] hover:bg-[#141414]/10'
                }`}
              >
                <Smartphone size={14} />
                Mobile
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#141414]/25 text-[13px] text-[#141414] hover:bg-[#141414]/10 transition-colors"
              >
                Source
                <ExternalLink size={13} />
              </a>
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#141414] text-[#F3E1D3] text-[13px] hover:bg-[#2B2623] transition-colors"
              >
                Open in New Tab
                <ExternalLink size={13} />
              </a>
            </div>
          </div>

          {/* Lazy-Mounted Demo Stage */}
          <div className="w-full rounded-2xl border border-[#141414]/15 bg-[#FAF2EB] overflow-hidden">
            {embedBlocked ? (
              <div className="p-4 sm:p-6 space-y-4">
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F3E1D3] border border-[#141414]/15 text-[13px] text-[#3A3532]">
                  <ShieldAlert size={18} className="shrink-0 mt-0.5 text-[#141414]" />
                  <div>
                    <p className="font-semibold text-[#141414]">
                      Embedded iframe restricted by security headers
                    </p>
                    <p className="mt-0.5">
                      Showing static architecture preview instead. Use &ldquo;Open in New Tab&rdquo;
                      above to interact with the full deployment.
                    </p>
                  </div>
                </div>

                <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#141414]/12 bg-[#F3E1D3]">
                  <img
                    src={project.demoFallbackMedia}
                    alt={`${project.title} preview`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            ) : (
              <div className="relative flex justify-center bg-[#EAD5C4]/45 p-3 sm:p-4">
                {!iframeLoaded && (
                  <div className="absolute inset-3 sm:inset-4 rounded-xl bg-[#F3E1D3] border border-[#141414]/10 flex flex-col items-center justify-center gap-3 z-10">
                    <div className="w-10 h-10 rounded-full border-2 border-[#141414]/20 border-t-[#141414] animate-spin" />
                    <p className="text-[13px] text-[#5A524C]">
                      Mounting live sandbox for {project.title}...
                    </p>
                  </div>
                )}
                <iframe
                  key={`${project.id}-${viewport}`}
                  src={project.liveDemoUrl}
                  title={`${project.title} live demo`}
                  loading="lazy"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  onLoad={() => setIframeLoaded(true)}
                  onError={() => setEmbedBlocked(true)}
                  className={`h-[440px] sm:h-[500px] rounded-xl border border-[#141414]/15 bg-white transition-all duration-300 ${
                    viewport === 'mobile' ? 'w-[390px] max-w-full' : 'w-full'
                  }`}
                />
              </div>
            )}
          </div>

          {/* Engineering Tradeoff Callout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="rounded-2xl bg-[#FAF2EB] border border-[#141414]/12 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5A524C]">
                Challenge
              </p>
              <p className="text-[13px] leading-relaxed text-[#141414] mt-1.5">
                {project.challenge}
              </p>
            </div>
            <div className="rounded-2xl bg-[#FAF2EB] border border-[#141414]/12 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5A524C]">
                Architecture Decision
              </p>
              <p className="text-[13px] leading-relaxed text-[#141414] mt-1.5">
                {project.architectureDecision}
              </p>
            </div>
            <div className="rounded-2xl bg-[#FAF2EB] border border-[#141414]/12 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5A524C]">
                Outcome
              </p>
              <p className="text-[13px] leading-relaxed text-[#141414] mt-1.5">
                {project.outcome}
              </p>
            </div>
          </div>
        </div>
      )}
    </ModalShell>
  );
}
