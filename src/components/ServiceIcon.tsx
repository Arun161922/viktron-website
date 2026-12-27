import {
  Cloud,
  Code2,
  Cpu,
  Globe,
  PenTool,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
} from 'lucide-react';
import type { ServiceIconKey } from '../types/site';

interface ServiceIconProps {
  name: ServiceIconKey;
  className?: string;
  strokeWidth?: number;
}

export function ServiceIcon({ name, className = 'h-5 w-5', strokeWidth = 1.75 }: ServiceIconProps) {
  switch (name) {
    case 'globe':
      return <Globe className={className} strokeWidth={strokeWidth} />;
    case 'code':
      return <Code2 className={className} strokeWidth={strokeWidth} />;
    case 'smartphone':
      return <Smartphone className={className} strokeWidth={strokeWidth} />;
    case 'cpu':
      return <Cpu className={className} strokeWidth={strokeWidth} />;
    case 'shield':
      return <ShieldCheck className={className} strokeWidth={strokeWidth} />;
    case 'shopping-bag':
      return <ShoppingBag className={className} strokeWidth={strokeWidth} />;
    case 'pen-tool':
      return <PenTool className={className} strokeWidth={strokeWidth} />;
    case 'cloud':
      return <Cloud className={className} strokeWidth={strokeWidth} />;
  }
}

