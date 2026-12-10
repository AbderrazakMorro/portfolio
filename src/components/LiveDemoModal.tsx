'use client';

import { useEffect, useState } from 'react';
import { ExternalLink, Monitor, Smartphone, ShieldAlert } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';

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

  if (!project) return null;

  return (
    <Modal
      open={true}
      onClose={onClose}
      title={`${project.title} Live Preview`}
      description={project.category}
      maxWidth="xl"
    >
      <div className="space-y-6">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-surface border border-subtle" role="group" aria-label="Viewport selector">
            <Button
              type="button"
              variant={viewport === 'desktop' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setViewport('desktop')}
              className="gap-1.5"
            >
              <Monitor size={15} />
              Desktop
            </Button>
            <Button
              type="button"
              variant={viewport === 'mobile' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setViewport('mobile')}
              className="gap-1.5"
            >
              <Smartphone size={15} />
              Mobile
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline gap-2"
            >
              Source
              <ExternalLink size={15} />
            </a>
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary gap-2"
            >
              Open in New Tab
              <ExternalLink size={15} />
            </a>
          </div>
        </div>

        {/* Demo Stage */}
        <div className="w-full rounded-xl border border-subtle bg-surface overflow-hidden">
          {embedBlocked ? (
            <div className="p-6 space-y-5">
              <div className="flex items-start gap-4 p-4 rounded-lg bg-primary/5 border border-subtle">
                <ShieldAlert size={20} className="shrink-0 mt-0.5 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-primary">
                    Embedded iframe restricted by security headers
                  </p>
                  <p className="text-body-sm text-primary/70 mt-1">
                    Showing static architecture preview instead. Use &ldquo;Open in New Tab&rdquo;
                    above to interact with the full deployment.
                  </p>
                </div>
              </div>

              <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-subtle bg-surface">
                <img
                  src={project.demoFallbackMedia}
                  alt={`${project.title} preview`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ) : (
            <div className="relative flex justify-center bg-primary/5 p-4">
              {!iframeLoaded && (
                <div className="absolute inset-4 rounded-lg bg-surface border border-subtle flex flex-col items-center justify-center gap-3 z-10">
                  <div className="w-10 h-10 rounded-full border-2 border-subtle border-t-primary animate-spin" aria-label="Loading live demo" />
                  <p className="text-body-sm text-secondary">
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
                className={`rounded-lg border border-subtle bg-white transition-all duration-300 ease-out ${
                  viewport === 'mobile' ? 'w-[390px] max-w-full' : 'w-full'
                }`}
                style={{
                  height: viewport === 'mobile' ? '560px' : '500px',
                }}
              />
            </div>
          )}
        </div>

        {/* Engineering Tradeoff Callout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="card p-5">
            <p className="text-caption font-semibold tracking-wider text-secondary mb-2">
              Challenge
            </p>
            <p className="text-body-sm leading-relaxed text-primary">
              {project.challenge}
            </p>
          </div>
          <div className="card p-5">
            <p className="text-caption font-semibold tracking-wider text-secondary mb-2">
              Architecture Decision
            </p>
            <p className="text-body-sm leading-relaxed text-primary">
              {project.architectureDecision}
            </p>
          </div>
          <div className="card p-5">
            <p className="text-caption font-semibold tracking-wider text-secondary mb-2">
              Outcome
            </p>
            <p className="text-body-sm leading-relaxed text-primary">
              {project.outcome}
            </p>
          </div>
        </div>
      </div>
    </Modal>
  );
}