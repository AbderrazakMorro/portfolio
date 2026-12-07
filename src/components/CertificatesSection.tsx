import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Award, ExternalLink, Eye } from 'lucide-react';
import { CERTIFICATES, type CertificateItem } from '../data/certificates';
import { ModalShell } from './ModalShell';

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
      className="relative z-10 px-6 sm:px-10 md:px-14 pb-28 pt-10 max-w-6xl mx-auto"
    >
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: 'easeOut' }}
        className="space-y-8"
      >
        <div>
          <p className="text-[13px] font-medium text-[#5A524C] mb-1.5">
            08 / Verified Credentials
          </p>
          <h2 className="text-[28px] sm:text-[36px] font-semibold tracking-tight text-[#141414] leading-tight">
            Certificates &amp; Academic Credentials
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#5A524C] mt-2 max-w-2xl">
            Formal academic foundation and specialized engineering credentials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CERTIFICATES.map((cert) => (
            <div
              key={cert.id}
              className="bg-[#F3E1D3]/85 backdrop-blur-md border border-[#141414]/15 rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-[#141414]/40 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11.5px] font-medium bg-[#141414]/8 text-[#141414]">
                    <Award size={13} />
                    {cert.category}
                  </span>
                  <span className="text-[12.5px] font-medium text-[#5A524C]">
                    {cert.issueDate}
                  </span>
                </div>

                <div>
                  <h3 className="text-[18px] font-semibold text-[#141414] leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-[13.5px] text-[#5A524C] mt-1">{cert.issuer}</p>
                  <p className="text-[12px] text-[#5A524C] mt-0.5">
                    ID: {cert.credentialId}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[11.5px] px-2.5 py-0.5 rounded-full bg-[#FAF2EB] border border-[#141414]/12 text-[#141414]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#141414]/10">
                <button
                  type="button"
                  onClick={() => setPreviewCert(cert)}
                  onMouseEnter={onInteractiveEnter}
                  onMouseLeave={onInteractiveLeave}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#141414] text-[#F3E1D3] text-[12.5px] hover:bg-[#2B2623] transition-colors md:cursor-none"
                >
                  <Eye size={13} />
                  Preview Certificate
                </button>
                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noreferrer"
                  onMouseEnter={onInteractiveEnter}
                  onMouseLeave={onInteractiveLeave}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#141414]/25 text-[12.5px] text-[#141414] hover:bg-[#141414]/8 transition-colors md:cursor-none"
                >
                  Verify Credential
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <ModalShell
        open={previewCert !== null}
        onClose={() => setPreviewCert(null)}
        title={previewCert?.title ?? ''}
        subtitle={
          previewCert
            ? `${previewCert.issuer} · Issued ${previewCert.issueDate} · ID ${previewCert.credentialId}`
            : ''
        }
        maxWidthClass="max-w-3xl"
      >
        {previewCert && (
          <div className="space-y-4">
            <div className="aspect-[900/620] w-full overflow-hidden rounded-2xl border border-[#141414]/15 bg-[#FAF2EB]">
              <img
                src={previewCert.previewImage}
                alt={`${previewCert.title} credential`}
                width={900}
                height={620}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {previewCert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-[12px] px-2.5 py-0.5 rounded-full bg-[#FAF2EB] border border-[#141414]/15 text-[#141414]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              <a
                href={previewCert.verificationUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#141414] text-[#F3E1D3] text-[13px] hover:bg-[#2B2623] transition-colors"
              >
                Verify Credential
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        )}
      </ModalShell>
    </section>
  );
}
