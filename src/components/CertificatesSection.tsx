'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Award, ExternalLink, Eye } from 'lucide-react';
import { CERTIFICATES, type CertificateItem } from '../data/certificates';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';

interface CertificatesSectionProps {
  onInteractiveEnter?: () => void;
  onInteractiveLeave?: () => void;
}

export function CertificatesSection({
  onInteractiveEnter,
  onInteractiveLeave,
}: CertificatesSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);

  return (
    <section
      id="certificates"
      className="relative z-10 px-6 sm:px-10 md:px-14 py-20 max-w-6xl mx-auto"
    >
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: 'easeOut' }}
        className="space-y-10"
      >
        <div>
          <p className="text-caption font-medium text-secondary mb-2">08 / Verified Credentials</p>
          <h2 className="text-heading-xl font-semibold tracking-tight text-primary leading-tight">
            Certificates &amp; Academic Credentials
          </h2>
          <p className="text-body text-secondary mt-2 max-w-2xl">
            Formal academic foundation and specialized engineering credentials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CERTIFICATES.map((cert) => (
            <div
              key={cert.id}
              className="card card-elevated p-6 flex flex-col"
            >
              <div className="flex-1 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-caption font-medium bg-primary/10 text-primary">
                    <Award size={14} />
                    {cert.category}
                  </span>
                  <span className="text-caption font-medium text-secondary">{cert.issueDate}</span>
                </div>

                <div>
                  <h3 className="text-heading-sm font-semibold text-primary leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-body-sm text-secondary mt-1">{cert.issuer}</p>
                  <p className="text-caption text-secondary mt-0.5">
                    ID: {cert.credentialId}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-caption px-2.5 py-0.5 rounded-full bg-primary/10 text-primary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 mt-4 pt-4 border-t border-subtle">
                <Button
                  type="button"
                  onClick={() => setPreviewCert(cert)}
                  onMouseEnter={onInteractiveEnter}
                  onMouseLeave={onInteractiveLeave}
                  className="btn-primary gap-2"
                >
                  <Eye size={15} />
                  Preview Certificate
                </Button>
                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noreferrer"
                  onMouseEnter={onInteractiveEnter}
                  onMouseLeave={onInteractiveLeave}
                  className="btn btn-outline gap-2"
                >
                  Verify Credential
                  <ExternalLink size={15} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <Modal
        open={previewCert !== null}
        onClose={() => setPreviewCert(null)}
        title={previewCert?.title ?? ''}
        description={
          previewCert
            ? `${previewCert.issuer} · Issued ${previewCert.issueDate} · ID ${previewCert.credentialId}`
            : ''
        }
        maxWidth="xl"
      >
        {previewCert && (
          <div className="space-y-5">
            <div className="aspect-[900/620] w-full overflow-hidden rounded-xl border border-subtle bg-surface">
              <img
                src={previewCert.previewImage}
                alt={`${previewCert.title} credential`}
                width={900}
                height={620}
                className="w-full h-full object-contain p-4"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {previewCert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-caption px-2.5 py-0.5 rounded-full bg-primary/10 text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              <a
                href={previewCert.verificationUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary gap-2"
              >
                Verify Credential
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}