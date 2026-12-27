import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Cloud, Cpu, Globe, Layers, ShieldCheck } from 'lucide-react';
import { BorderBeam } from './ui/border-beam';

interface SystemLayer {
  id: string;
  label: string;
  subtitle: string;
  detail: string;
  icon: typeof Globe;
  accent: string;
  yOffset: number;
}

const layers: SystemLayer[] = [
  {
    id: 'experience',
    label: 'Web & Mobile Interfaces',
    subtitle: 'React · TypeScript · Cross-platform',
    detail: 'Responsive customer experiences engineered for clarity, speed, and accessibility across every device.',
    icon: Globe,
    accent: '#C6F432',
    yOffset: -64,
  },
  {
    id: 'intelligence',
    label: 'AI & Workflow Automation',
    subtitle: 'APIs · Chatbots · WhatsApp Ops',
    detail: 'Practical intelligent workflows connecting customer intake, CRM updates, and automated notifications.',
    icon: Cpu,
    accent: '#C6F432',
    yOffset: -32,
  },
  {
    id: 'software',
    label: 'Core Business Software',
    subtitle: 'ERP · CRM · Billing · Inventory',
    detail: 'Custom modular applications modeled directly on your operational rules, roles, and reporting needs.',
    icon: Layers,
    accent: '#C6F432',
    yOffset: 0,
  },
  {
    id: 'security',
    label: 'Security & Hardening',
    subtitle: 'Validation · Auth · Assessments',
    detail: 'Defense-in-depth protections built in early: strict validation, rate limiting, and hardened headers.',
    icon: ShieldCheck,
    accent: '#C6F432',
    yOffset: 32,
  },
  {
    id: 'cloud',
    label: 'Cloud & Data Foundation',
    subtitle: 'PostgreSQL · APIs · Maintenance',
    detail: 'Structured databases, HTTPS-ready deployments, monitoring, and ongoing technical support.',
    icon: Cloud,
    accent: '#C6F432',
    yOffset: 64,
  },
];

export function HeroNetworkVisual() {
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeId, setActiveId] = useState<string>('software');

  const activeLayer = layers.find((layer) => layer.id === activeId) ?? layers[2];

  // Subtle animated blue particle network behind the isometric stack
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId = 0;
    let width = 0;
    let height = 0;

    const particles = Array.from({ length: 28 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      vx: (((i % 5) - 2) * 0.00018) || 0.00012,
      vy: ((((i + 2) % 5) - 2) * 0.00015) || -0.00011,
      r: (i % 3) * 0.6 + 1.2,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0.03 || p.x > 0.97) p.vx *= -1;
        if (p.y < 0.03 || p.y > 0.97) p.vy *= -1;
      }

      // Draw connecting lines between close nodes
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        const ax = a.x * width;
        const ay = a.y * height;
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const bx = b.x * width;
          const by = b.y * height;
          const dist = Math.hypot(ax - bx, ay - by);
          if (dist < 115) {
            const alpha = (1 - dist / 115) * 0.16;
            ctx.strokeStyle = `rgba(198, 244, 50, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }
        ctx.fillStyle = 'rgba(198, 244, 50, 0.42)';
        ctx.beginPath();
        ctx.arc(ax, ay, a.r, 0, Math.PI * 2);
        ctx.fill();
      }

      frameId = window.requestAnimationFrame(draw);
    };

    frameId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReducedMotion]);

  return (
    <div className="relative mx-auto w-full max-w-[540px]">
      {/* Main architectural glass frame */}
      <div className="relative overflow-hidden rounded-[12px] border border-white/11 bg-[#141416]/80 p-5 sm:p-7 shadow-[0_32px_80px_rgba(0,0,0,0.55)]">
        <BorderBeam size={180} duration={9} colorFrom="#FFFFFF" colorTo="#C6F432" borderWidth={1.5} />
        {/* Subtle blue radial glow (restrained) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#C6F432]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-[#C6F432]/12 blur-3xl"
        />

        {/* Animated particle canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {/* Top chrome header */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3.5 text-[12px]">
          <span className="font-medium text-white/80">Digital Systems Architecture</span>
          <span className="text-[#C6F432]">Interactive Blueprint</span>
        </div>

        {/* Isometric stacked architectural plane SVG */}
        <div className="relative z-10 mt-4 flex flex-col items-center">
          <svg
            viewBox="0 0 460 280"
            className="h-auto w-full max-w-[440px]"
            role="img"
            aria-label="Interactive five-layer digital architecture diagram for VIKTRON solutions"
          >
            <defs>
              <linearGradient id="planeActive" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3A4517" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#1B2009" stopOpacity="0.95" />
              </linearGradient>
              <linearGradient id="planeInactive" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1E1E21" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#121214" stopOpacity="0.92" />
              </linearGradient>
            </defs>

            {/* Central vertical data spine */}
            <line
              x1="230"
              y1="26"
              x2="230"
              y2="254"
              stroke="rgba(198,244,50,0.28)"
              strokeWidth="1.5"
              strokeDasharray="4 5"
            />

            {/* Orbiting side signal rails */}
            <path
              d="M72 138 C72 78, 128 52, 165 44"
              fill="none"
              stroke="rgba(198,244,50,0.2)"
              strokeWidth="1.2"
            />
            <path
              d="M388 142 C388 202, 332 228, 295 236"
              fill="none"
              stroke="rgba(198,244,50,0.2)"
              strokeWidth="1.2"
            />

            {/* Render layers bottom-to-top so upper planes sit cleanly on top */}
            {[...layers].reverse().map((layer, revIdx) => {
              const idx = layers.length - 1 - revIdx;
              const isActive = layer.id === activeId;
              const centerY = 140 + layer.yOffset * 1.15;
              const offsetLift = isActive ? -6 : 0;

              return (
                <g
                  key={layer.id}
                  transform={`translate(0, ${offsetLift})`}
                  onClick={() => setActiveId(layer.id)}
                  onMouseEnter={() => setActiveId(layer.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${layer.label}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveId(layer.id);
                    }
                  }}
                  style={{
                    cursor: 'pointer',
                    transition: prefersReducedMotion
                      ? 'none'
                      : 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  {/* Isometric diamond plane */}
                  <polygon
                    points={`230,${centerY - 34} 366,${centerY} 230,${centerY + 34} 94,${centerY}`}
                    fill={isActive ? 'url(#planeActive)' : 'url(#planeInactive)'}
                    stroke={isActive ? '#C6F432' : 'rgba(255,255,255,0.16)'}
                    strokeWidth={isActive ? '1.8' : '1'}
                  />
                  {/* Bottom extrusion rim */}
                  <polygon
                    points={`94,${centerY} 230,${centerY + 34} 230,${centerY + 41} 94,${centerY + 7}`}
                    fill={isActive ? '#4A5A16' : '#0E0E10'}
                    opacity="0.95"
                  />
                  <polygon
                    points={`366,${centerY} 230,${centerY + 34} 230,${centerY + 41} 366,${centerY + 7}`}
                    fill={isActive ? '#36420F' : '#0B0B0C'}
                    opacity="0.95"
                  />

                  {/* Subtle architectural grid mark on active plane */}
                  {isActive && (
                    <g stroke="rgba(255,255,255,0.22)" strokeWidth="0.9">
                      <line x1="162" y1={centerY - 17} x2="298" y2={centerY + 17} />
                      <line x1="298" y1={centerY - 17} x2="162" y2={centerY + 17} />
                    </g>
                  )}

                  {/* Layer index node on right rail */}
                  <circle
                    cx="388"
                    cy={centerY}
                    r={isActive ? '5' : '3.5'}
                    fill={isActive ? '#C6F432' : '#2A2A2E'}
                    stroke={isActive ? '#FFFFFF' : 'rgba(198,244,50,0.4)'}
                    strokeWidth="1.2"
                  />
                  <line
                    x1="366"
                    y1={centerY}
                    x2="383"
                    y2={centerY}
                    stroke={isActive ? 'rgba(198,244,50,0.75)' : 'rgba(198,244,50,0.2)'}
                    strokeWidth="1"
                  />
                  <text
                    x="402"
                    y={centerY + 4}
                    fill={isActive ? '#FFFFFF' : 'rgba(255,255,255,0.52)'}
                    fontSize="11"
                    fontWeight={isActive ? '600' : '400'}
                    fontFamily="Inter, system-ui, sans-serif"
                  >
                    L{idx + 1}
                  </text>

                  {/* Center label inside plane when active or gently readable */}
                  <text
                    x="230"
                    y={centerY + 4}
                    textAnchor="middle"
                    fill={isActive ? '#FFFFFF' : 'rgba(255,255,255,0.68)'}
                    fontSize={isActive ? '12' : '11'}
                    fontWeight={isActive ? '600' : '500'}
                    fontFamily="Plus Jakarta Sans, Inter, sans-serif"
                  >
                    {layer.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Active Layer Detail Readout */}
        <motion.div
          key={activeLayer.id}
          initial={prefersReducedMotion ? false : { opacity: 0.6, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="relative z-10 mt-3 rounded-[8px] border border-white/12 bg-[#0B0B0C]/85 p-4"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] bg-[#C6F432]/20 text-[#C6F432]">
              <activeLayer.icon className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-[14px] font-semibold text-white">{activeLayer.label}</p>
                <span className="text-[11.5px] text-[#C6F432]">{activeLayer.subtitle}</span>
              </div>
              <p className="mt-1.5 text-[13px] leading-relaxed text-white/70">
                {activeLayer.detail}
              </p>
            </div>
          </div>

          {/* Layer switcher chips for mobile/touch accessibility */}
          <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
            {layers.map((layer, index) => {
              const active = layer.id === activeId;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveId(layer.id)}
                  className={`rounded-[4px] px-2.5 py-1 text-[11.5px] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#C6F432] text-[#0B0B0C]'
                      : 'bg-white/6 text-white/65 hover:bg-white/12 hover:text-white'
                  }`}
                >
                  L{index + 1} · {layer.label.split(' ')[0]}
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

