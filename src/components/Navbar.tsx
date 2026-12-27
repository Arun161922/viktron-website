import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  BriefcaseBusiness,
  Building2,
  ChevronDown,
  Factory,
  House,
  LayoutGrid,
  Mail,
  Menu,
  MessageCircle,
  X,
  type LucideIcon,
} from 'lucide-react';
import { ViktronLogo } from './ViktronLogo';
import { ServiceIcon } from './ServiceIcon';
import { Dock, DockIcon } from './ui/dock';
import { useSiteData } from '../context/SiteDataContext';
import { buildWhatsAppUrl, defaultWhatsAppEnquiryMessage } from '../lib/whatsapp';
import { cn } from '../lib/utils';

interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
}

const leadingLinks: NavItem[] = [
  { label: 'Home', to: '/', icon: House },
  { label: 'About', to: '/about', icon: Building2 },
];

const trailingLinks: NavItem[] = [
  { label: 'Industries', to: '/industries', icon: Factory },
  { label: 'Portfolio', to: '/portfolio', icon: BriefcaseBusiness },
  { label: 'Contact', to: '/contact', icon: Mail },
];

/** Dock geometry: resting icon size, peak size under the cursor, and reach of the effect (px). */
const DOCK_ICON_SIZE = 40;
const DOCK_MAGNIFICATION = 54;
const DOCK_DISTANCE = 140;

function isActivePath(pathname: string, to: string) {
  return to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`);
}

function dockIconClass(active: boolean) {
  return cn(
    'border transition-colors duration-200',
    active
      ? 'border-[#C6F432] bg-[#C6F432] text-[#0B0B0C]'
      : 'border-white/10 bg-white/[0.05] text-white/70 hover:border-white/20 hover:bg-white/[0.12] hover:text-white',
  );
}

/** Label that appears under a dock icon on hover or keyboard focus. */
function DockTooltip({ label, hidden = false }: { label: string; hidden?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-[#151517] px-2.5 py-1 font-display text-[11.5px] font-semibold text-white opacity-0 shadow-[0_8px_24px_rgba(0,0,0,0.5)] transition-opacity duration-150 group-hover/dock:opacity-100 group-focus-within/dock:opacity-100',
        hidden && 'hidden',
      )}
    >
      {label}
    </span>
  );
}

const dockGlyph = 'pointer-events-none h-full w-full p-[2px]';

export function Navbar() {
  const { services, company } = useSiteData();
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const whatsappUrl = buildWhatsAppUrl(company.contact.whatsappNumber, defaultWhatsAppEnquiryMessage);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const openDropdown = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setServicesOpen(true);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setServicesOpen(false), 140);
  };

  // With a mouse the menu has already opened on hover, so a click must not snap it shut.
  // Keyboard activation (detail 0) and touch still toggle it.
  const onServicesClick = (event: ReactMouseEvent<HTMLButtonElement>) => {
    if (event.detail > 0 && window.matchMedia('(hover: hover)').matches) openDropdown();
    else setServicesOpen((prev) => !prev);
  };

  const solid = scrolled || mobileOpen;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
      <div className="container-viktron">
        <div className="pointer-events-auto relative">
          {/* Open bar at the top of the page; gathers into a floating dock pill once scrolled */}
          <div
            className={cn(
              'relative flex h-[62px] items-center justify-between gap-3 rounded-full border pl-4 pr-2 transition-[background-color,box-shadow,border-color,padding] duration-300 sm:pl-5',
              solid
                ? 'border-white/12 bg-[#0B0B0C]/80 shadow-[0_18px_46px_rgba(0,0,0,0.55)] backdrop-blur-md'
                : 'border-transparent bg-transparent',
            )}
          >
            <Link to="/" className="shrink-0 rounded-[8px]" aria-label="VIKTRON Home">
              <ViktronLogo variant="light" />
            </Link>

            {/* Desktop navigation: a magnifying icon dock, centred in the bar */}
            <nav
              aria-label="Primary navigation"
              className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
            >
              <Dock iconSize={DOCK_ICON_SIZE} iconMagnification={DOCK_MAGNIFICATION} iconDistance={DOCK_DISTANCE}>
                {leadingLinks.map(({ label, to, icon: Icon }) => (
                  <DockIcon key={to} className={dockIconClass(isActivePath(pathname, to))}>
                    <NavLink to={to} end={to === '/'} aria-label={label} className="absolute inset-0 rounded-full" />
                    <Icon aria-hidden="true" strokeWidth={1.75} className={dockGlyph} />
                    <DockTooltip label={label} />
                  </DockIcon>
                ))}

                <DockIcon
                  className={dockIconClass(pathname.startsWith('/services') || servicesOpen)}
                  onMouseEnter={openDropdown}
                  onMouseLeave={scheduleCloseDropdown}
                >
                  <div ref={dropdownRef} className="absolute inset-0">
                    <button
                      type="button"
                      onClick={onServicesClick}
                      aria-label="Services"
                      aria-expanded={servicesOpen}
                      aria-haspopup="menu"
                      className="absolute inset-0 cursor-pointer rounded-full"
                    />

                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          role="menu"
                          // Keep the dock still while the pointer travels over the menu
                          onMouseMove={(e) => e.stopPropagation()}
                          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-1/2 top-full w-[620px] -translate-x-1/2 cursor-default pt-5"
                        >
                          <div className="rounded-[18px] border border-white/10 bg-[#151517] p-3 shadow-[0_20px_50px_rgba(0,0,0,0.56)]">
                            <div className="grid grid-cols-2 gap-1">
                              {services.map((service) => (
                                <Link
                                  key={service.slug}
                                  to={`/services/${service.slug}`}
                                  role="menuitem"
                                  className="group flex items-start gap-3 rounded-[10px] p-3 transition-colors hover:bg-white/6"
                                >
                                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/4 text-white transition-colors group-hover:border-[#C6F432]/40 group-hover:bg-[#C6F432] group-hover:text-[#0B0B0C]">
                                    <ServiceIcon name={service.icon} className="h-4 w-4" />
                                  </span>
                                  <span className="min-w-0">
                                    <span className="block font-display text-[14px] font-semibold text-white group-hover:text-[#C6F432]">
                                      {service.shortTitle}
                                    </span>
                                    <span className="mt-0.5 block line-clamp-1 text-[12.5px] text-white/50">
                                      {service.offerings.slice(0, 2).join(', ')}
                                    </span>
                                  </span>
                                </Link>
                              ))}
                            </div>
                            <div className="mt-2 flex items-center justify-between border-t border-white/10 px-3 pt-2.5 pb-1">
                              <span className="text-[12.5px] text-white/50">
                                Custom architecture tailored to your requirements
                              </span>
                              <Link
                                to="/services"
                                className="font-display text-[13px] font-semibold text-[#C6F432] hover:text-white"
                              >
                                View all services
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <LayoutGrid aria-hidden="true" strokeWidth={1.75} className={dockGlyph} />
                  <DockTooltip label="Services" hidden={servicesOpen} />
                </DockIcon>

                {trailingLinks.map(({ label, to, icon: Icon }) => (
                  <DockIcon key={to} className={dockIconClass(isActivePath(pathname, to))}>
                    <NavLink to={to} aria-label={label} className="absolute inset-0 rounded-full" />
                    <Icon aria-hidden="true" strokeWidth={1.75} className={dockGlyph} />
                    <DockTooltip label={label} />
                  </DockIcon>
                ))}
              </Dock>
            </nav>

            {/* Quick actions + mobile toggle */}
            <div className="flex items-center gap-2">
              <div className="hidden items-center gap-1 rounded-full border border-white/15 bg-[#0B0B0C]/40 p-1 sm:flex">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whitespace-nowrap rounded-full px-3.5 py-1.5 font-display text-[13px] font-semibold text-white/80 transition-colors hover:text-white"
                >
                  WhatsApp
                </a>
                <Link
                  to="/contact?intent=quote"
                  className="whitespace-nowrap rounded-full bg-white px-4 py-1.5 font-display text-[13px] font-bold text-[#0B0B0C] transition-colors duration-200 hover:bg-[#C6F432]"
                >
                  Get a Quote
                </Link>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-white/10 lg:hidden"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile navigation panel, opening out of the dock */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-0 top-full mt-2 max-h-[calc(100dvh-96px)] overflow-y-auto rounded-[24px] border border-white/10 bg-[#151517] shadow-[0_24px_60px_rgba(0,0,0,0.6)] lg:hidden"
              >
                <nav aria-label="Mobile navigation" className="flex flex-col px-5 py-4">
                  {leadingLinks.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `border-b border-white/10 py-3.5 font-display text-[16px] font-semibold ${
                          isActive ? 'text-[#C6F432]' : 'text-white'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}

                  <div className="border-b border-white/10">
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      aria-expanded={mobileServicesOpen}
                      className="flex w-full items-center justify-between py-3.5 font-display text-[16px] font-semibold text-white"
                    >
                      <span>Services</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    <AnimatePresence>
                      {mobileServicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden pb-3"
                        >
                          <Link
                            to="/services"
                            className="block py-2 pl-3 text-[14px] font-semibold text-[#C6F432]"
                          >
                            All Services Overview
                          </Link>
                          {services.map((service) => (
                            <Link
                              key={service.slug}
                              to={`/services/${service.slug}`}
                              className="flex items-center gap-2.5 py-2 pl-3 text-[14.5px] text-white/60 hover:text-white"
                            >
                              <ServiceIcon name={service.icon} className="h-4 w-4 text-[#C6F432]" />
                              {service.title}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {trailingLinks.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={({ isActive }) =>
                        `border-b border-white/10 py-3.5 font-display text-[16px] font-semibold ${
                          isActive ? 'text-[#C6F432]' : 'text-white'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}

                  <NavLink
                    to="/careers"
                    className={({ isActive }) =>
                      `border-b border-white/10 py-3.5 font-display text-[16px] font-semibold ${
                        isActive ? 'text-[#C6F432]' : 'text-white'
                      }`
                    }
                  >
                    Careers
                  </NavLink>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Link
                      to="/contact?intent=quote"
                      className="inline-flex w-full items-center justify-center rounded-full bg-[#C6F432] px-5 py-3.5 text-[15px] font-semibold text-[#0B0B0C] transition-colors hover:bg-white"
                    >
                      Get a Quote
                    </Link>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
                    >
                      <MessageCircle className="h-4 w-4 text-[#C6F432]" />
                      Chat on WhatsApp
                    </a>
                  </div>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
