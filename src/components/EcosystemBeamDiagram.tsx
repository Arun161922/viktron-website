import { useRef } from 'react';
import {
  Cloud,
  Code2,
  Cpu,
  Globe,
  MessageCircle,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { AnimatedBeam } from './ui/animated-beam';
import { BorderBeam } from './ui/border-beam';
import { ViktronLogo } from './ViktronLogo';

interface NodeCardProps {
  icon: typeof Globe;
  label: string;
  caption: string;
}

function EcosystemNode({
  innerRef,
  icon: Icon,
  label,
  caption,
}: NodeCardProps & { innerRef: React.RefObject<HTMLDivElement | null> }) {
  return (
    <div
      ref={innerRef}
      className="relative z-10 flex items-center gap-3 rounded-[10px] border border-white/12 bg-white/8 px-4 py-3 shadow-[0_10px_28px_rgba(0,0,0,0.42)] backdrop-blur-sm transition-colors hover:border-[#C6F432]/55"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[7px] bg-[#0B0B0C] border border-white/14 text-[#C6F432]">
        <Icon className="h-4 w-4" strokeWidth={1.8} />
      </span>
      <div className="min-w-0">
        <p className="truncate font-display text-[13.5px] font-semibold text-white">
          {label}
        </p>
        <p className="truncate text-[11.5px] text-white/60">{caption}</p>
      </div>
    </div>
  );
}

export function EcosystemBeamDiagram() {
  const containerRef = useRef<HTMLDivElement>(null);
  const webRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const commerceRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const aiRef = useRef<HTMLDivElement>(null);
  const securityRef = useRef<HTMLDivElement>(null);
  const cloudRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full max-w-5xl overflow-hidden rounded-[14px] border border-white/11 bg-[#121214]/85 px-5 py-10 sm:px-9 sm:py-12 shadow-[0_28px_70px_rgba(0,0,0,0.48)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-50"
      />

      {/* 3-column connected topology */}
      <div className="relative z-10 grid grid-cols-1 items-center gap-8 md:grid-cols-11 md:gap-4">
        {/* Left Inputs */}
        <div className="flex flex-col gap-4 md:col-span-4">
          <EcosystemNode
            innerRef={webRef}
            icon={Globe}
            label="Web & Storefronts"
            caption="Corporate sites & portals"
          />
          <EcosystemNode
            innerRef={mobileRef}
            icon={Smartphone}
            label="Mobile Applications"
            caption="Android, iOS & cross-platform"
          />
          <EcosystemNode
            innerRef={commerceRef}
            icon={MessageCircle}
            label="WhatsApp & Ordering"
            caption="Conversational workflows"
          />
        </div>

        {/* Central Hub */}
        <div className="flex items-center justify-center md:col-span-3">
          <div
            ref={coreRef}
            className="relative z-10 flex h-32 w-32 flex-col items-center justify-center gap-2 overflow-hidden rounded-[16px] border border-[#C6F432]/65 bg-[#0B0B0C] text-center shadow-[0_0_48px_rgba(198,244,50,0.28)]"
          >
            <BorderBeam size={72} duration={5} colorFrom="#FFFFFF" colorTo="#C6F432" borderWidth={2} />
            <BorderBeam size={72} duration={5} delay={2.5} reverse colorFrom="#C6F432" colorTo="#FFFFFF" borderWidth={2} />
            <ViktronLogo variant="light" compact />
            <div className="leading-tight">
              <p className="font-display text-[12px] font-bold tracking-[0.04em] text-white">
                CORE ENGINE
              </p>
              <p className="mt-0.5 flex items-center justify-center gap-1 text-[10px] text-[#C6F432]">
                <Code2 className="h-3 w-3" /> APIs &amp; Logic
              </p>
            </div>
          </div>
        </div>

        {/* Right Outputs */}
        <div className="flex flex-col gap-4 md:col-span-4">
          <EcosystemNode
            innerRef={aiRef}
            icon={Cpu}
            label="AI & Automation"
            caption="Routing, triage & integrations"
          />
          <EcosystemNode
            innerRef={securityRef}
            icon={ShieldCheck}
            label="Security Layer"
            caption="Auth, validation & hardening"
          />
          <EcosystemNode
            innerRef={cloudRef}
            icon={Cloud}
            label="Cloud & Databases"
            caption="PostgreSQL, TLS & support"
          />
        </div>
      </div>

      {/* Animated beams converging from left channels -> center hub */}
      <div className="hidden md:block">
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={webRef}
          toRef={coreRef}
          curvature={28}
          duration={3.8}
          delay={0}
          gradientStartColor="#C6F432"
          gradientStopColor="#FFFFFF"
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={mobileRef}
          toRef={coreRef}
          curvature={0}
          duration={3.4}
          delay={0.5}
          gradientStartColor="#C6F432"
          gradientStopColor="#FFFFFF"
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={commerceRef}
          toRef={coreRef}
          curvature={-28}
          duration={4.1}
          delay={1.0}
          gradientStartColor="#C6F432"
          gradientStopColor="#FFFFFF"
        />

        {/* Animated beams flowing outward from center hub -> right platforms */}
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={coreRef}
          toRef={aiRef}
          curvature={28}
          duration={3.6}
          delay={0.4}
          gradientStartColor="#FFFFFF"
          gradientStopColor="#C6F432"
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={coreRef}
          toRef={securityRef}
          curvature={0}
          duration={3.3}
          delay={0.9}
          gradientStartColor="#FFFFFF"
          gradientStopColor="#C6F432"
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={coreRef}
          toRef={cloudRef}
          curvature={-28}
          duration={3.9}
          delay={1.3}
          gradientStartColor="#FFFFFF"
          gradientStopColor="#C6F432"
        />
      </div>
    </div>
  );
}
