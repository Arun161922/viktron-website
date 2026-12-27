import type { ProjectVisualVariant } from '../types/site';

interface ProjectMockupProps {
  variant: ProjectVisualVariant;
  title: string;
}

/**
 * Bespoke coded UI mockup thumbnails for concept/demo projects.
 * Eliminates stock photo dependencies and renders razor-sharp on retina displays.
 */
export function ProjectMockup({ variant, title }: ProjectMockupProps) {
  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0B0C] border-b border-white/10 select-none"
      role="img"
      aria-label={`Concept interface preview for ${title}`}
    >
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-arch-grid-dark opacity-70" />

      {/* Browser / app frame */}
      <div className="relative flex h-full w-full items-center justify-center p-5 sm:p-6">
        <div className="h-full w-full overflow-hidden rounded-[8px] border border-white/12 bg-[#161618] shadow-[0_18px_40px_rgba(0,0,0,0.45)] flex flex-col">
          {/* Top window bar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#121214] px-3 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-[#C6F432]" />
            </div>
            <div className="h-2 w-24 rounded-full bg-white/12" />
            <div className="text-[9px] font-medium text-[#C6F432]">DEMO UI</div>
          </div>

          {/* Content per variant */}
          <div className="flex-1 p-3.5 text-white/80">
            {variant === 'erp' && (
              <div className="grid h-full grid-cols-12 gap-2.5">
                <div className="col-span-3 flex flex-col gap-1.5 rounded-[4px] bg-white/5 p-2">
                  <div className="h-2 w-10 rounded bg-[#C6F432]" />
                  <div className="mt-1 h-1.5 w-full rounded bg-white/15" />
                  <div className="h-1.5 w-4/5 rounded bg-white/10" />
                  <div className="h-1.5 w-full rounded bg-white/10" />
                  <div className="h-1.5 w-3/4 rounded bg-white/10" />
                </div>
                <div className="col-span-9 flex flex-col gap-2">
                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-[4px] border border-white/10 bg-white/5 p-2">
                      <div className="h-1.5 w-8 rounded bg-[#C6F432]/70" />
                      <div className="mt-2 h-3 w-12 rounded bg-white/75" />
                    </div>
                    <div className="rounded-[4px] border border-white/10 bg-white/5 p-2">
                      <div className="h-1.5 w-10 rounded bg-white/30" />
                      <div className="mt-2 h-3 w-10 rounded bg-white/75" />
                    </div>
                    <div className="rounded-[4px] border border-white/10 bg-white/5 p-2">
                      <div className="h-1.5 w-9 rounded bg-white/30" />
                      <div className="mt-2 h-3 w-14 rounded bg-[#C6F432]" />
                    </div>
                  </div>
                  <div className="flex-1 rounded-[4px] border border-white/10 bg-[#111113] p-2.5 flex flex-col justify-between">
                    {[1, 2, 3, 4].map((row) => (
                      <div key={row} className="flex items-center justify-between gap-2">
                        <div className="h-1.5 w-20 rounded bg-white/35" />
                        <div className="h-1.5 w-12 rounded bg-white/15" />
                        <div
                          className={`h-2 w-8 rounded-full ${
                            row === 2 ? 'bg-[#C6F432]/75' : 'bg-[#C6F432]/65'
                          }`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {variant === 'commerce' && (
              <div className="flex h-full flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <div className="h-2.5 w-24 rounded bg-white/70" />
                  <div className="flex gap-1.5">
                    <div className="h-4 w-12 rounded bg-white/10" />
                    <div className="h-4 w-16 rounded bg-[#C6F432]" />
                  </div>
                </div>
                <div className="grid flex-1 grid-cols-3 gap-2">
                  {[0, 1, 2].map((item) => (
                    <div
                      key={item}
                      className="flex flex-col rounded-[4px] border border-white/10 bg-white/5 p-2"
                    >
                      <div
                        className={`flex-1 rounded-[3px] ${
                          item === 1
                            ? 'bg-[#C6F432]/30'
                            : 'bg-gradient-to-br from-white/20 to-[#0B0B0C]'
                        }`}
                      />
                      <div className="mt-2 h-1.5 w-4/5 rounded bg-white/60" />
                      <div className="mt-1 flex items-center justify-between">
                        <div className="h-1.5 w-8 rounded bg-[#C6F432]/80" />
                        <div className="h-3 w-3 rounded bg-white/15" />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between rounded-[4px] border border-white/14 bg-[#111113] px-2.5 py-1.5">
                  <div className="h-1.5 w-28 rounded bg-white/45" />
                  <div className="h-3.5 w-20 rounded bg-[#C6F432]" />
                </div>
              </div>
            )}

            {variant === 'ai-workflow' && (
              <div className="flex h-full items-center justify-between gap-2 px-1">
                <div className="flex-1 rounded-[5px] border border-white/12 bg-white/6 p-2.5">
                  <div className="h-1.5 w-10 rounded bg-[#C6F432]" />
                  <div className="mt-2 space-y-1.5">
                    <div className="h-1.5 w-full rounded bg-white/25" />
                    <div className="h-1.5 w-3/4 rounded bg-white/15" />
                  </div>
                </div>
                <div className="h-[2px] w-4 shrink-0 bg-[#C6F432]" />
                <div className="flex-1 rounded-[5px] border border-[#C6F432]/65 bg-[#C6F432]/18 p-2.5">
                  <div className="h-1.5 w-12 rounded bg-white/85" />
                  <div className="mt-2 h-5 w-full rounded bg-[#0B0B0C]/70 border border-white/16 flex items-center px-1.5">
                    <div className="h-1.5 w-2/3 rounded bg-[#C6F432]" />
                  </div>
                  <div className="mt-1.5 h-1.5 w-2/3 rounded bg-white/35" />
                </div>
                <div className="h-[2px] w-4 shrink-0 bg-[#C6F432]" />
                <div className="flex-1 space-y-1.5">
                  <div className="rounded-[4px] border border-white/12 bg-white/6 p-2">
                    <div className="h-1.5 w-10 rounded bg-[#C6F432]/80" />
                  </div>
                  <div className="rounded-[4px] border border-white/12 bg-white/6 p-2">
                    <div className="h-1.5 w-12 rounded bg-white/35" />
                  </div>
                </div>
              </div>
            )}

            {variant === 'whatsapp-ops' && (
              <div className="grid h-full grid-cols-12 gap-2.5">
                <div className="col-span-5 flex flex-col gap-1.5 rounded-[5px] border border-white/10 bg-[#111113] p-2.5">
                  <div className="h-1.5 w-12 rounded bg-[#C6F432]" />
                  <div className="mt-1 self-start rounded bg-white/10 px-2 py-1.5 w-4/5">
                    <div className="h-1.5 w-full rounded bg-white/40" />
                  </div>
                  <div className="self-end rounded bg-[#C6F432]/55 px-2 py-1.5 w-4/5">
                    <div className="h-1.5 w-3/4 rounded bg-white/85" />
                  </div>
                  <div className="self-start rounded bg-white/10 px-2 py-1.5 w-3/4">
                    <div className="h-1.5 w-full rounded bg-white/40" />
                  </div>
                </div>
                <div className="col-span-7 flex flex-col justify-between gap-2">
                  {[0, 1, 2].map((step) => (
                    <div
                      key={step}
                      className="flex items-center gap-2 rounded-[4px] border border-white/10 bg-white/5 px-2.5 py-2"
                    >
                      <span
                        className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                          step === 1 ? 'bg-[#C6F432]' : 'bg-[#C6F432]/80'
                        }`}
                      />
                      <div className="flex-1 space-y-1">
                        <div className="h-1.5 w-3/5 rounded bg-white/60" />
                        <div className="h-1 w-4/5 rounded bg-white/20" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {variant === 'analytics-web' && (
              <div className="flex h-full flex-col justify-between gap-2">
                <div className="grid grid-cols-12 gap-2.5 flex-1 items-center">
                  <div className="col-span-7 space-y-2">
                    <div className="h-3 w-4/5 rounded bg-white/80" />
                    <div className="h-3 w-3/5 rounded bg-[#C6F432]/80" />
                    <div className="pt-1 space-y-1">
                      <div className="h-1.5 w-full rounded bg-white/25" />
                      <div className="h-1.5 w-5/6 rounded bg-white/20" />
                    </div>
                    <div className="pt-1.5 flex gap-1.5">
                      <div className="h-4 w-16 rounded bg-[#C6F432]" />
                      <div className="h-4 w-14 rounded border border-white/25" />
                    </div>
                  </div>
                  <div className="col-span-5 h-full rounded-[4px] border border-white/11 bg-white/5 p-2 flex flex-col justify-end gap-1.5">
                    <div className="flex items-end justify-between gap-1 h-16">
                      {[35, 58, 46, 76, 64, 90].map((h, idx) => (
                        <div
                          key={idx}
                          className="flex-1 rounded-t-[2px] bg-[#C6F432]"
                          style={{ height: `${h}%`, opacity: 0.45 + idx * 0.1 }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {[0, 1, 2, 3].map((b) => (
                    <div key={b} className="h-5 rounded-[3px] border border-white/10 bg-white/5" />
                  ))}
                </div>
              </div>
            )}

            {variant === 'security-portal' && (
              <div className="flex h-full flex-col gap-2">
                <div className="flex items-center justify-between rounded-[4px] border border-white/14 bg-[#111113] px-2.5 py-2">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded bg-[#C6F432]" />
                    <div className="h-2 w-24 rounded bg-white/75" />
                  </div>
                  <div className="h-2 w-12 rounded bg-[#C6F432]" />
                </div>
                <div className="grid flex-1 grid-cols-2 gap-2">
                  {['Headers', 'Validation', 'Access Control', 'Dependencies'].map((item, i) => (
                    <div
                      key={item}
                      className="flex flex-col justify-between rounded-[4px] border border-white/10 bg-white/5 p-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[9.5px] font-medium text-white/70">{item}</span>
                        <span
                          className={`h-2 w-2 rounded-full ${
                            i === 2 ? 'bg-[#C6F432]' : 'bg-[#C6F432]'
                          }`}
                        />
                      </div>
                      <div className="h-1.5 w-full rounded bg-white/10 overflow-hidden">
                        <div
                          className="h-full bg-[#C6F432]"
                          style={{ width: `${72 + i * 7}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

