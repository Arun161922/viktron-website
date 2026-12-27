import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, ExternalLink, Info, X } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ProjectMockup } from '../components/ProjectMockup';
import { ConversionBand } from '../components/ConversionBand';
import { ProjectStats } from '../components/ProjectStats';
import { useSiteData } from '../context/SiteDataContext';
import { projectCategories } from '../data/portfolio';
import { usePageMeta } from '../lib/seo';
import type { PortfolioProject, ProjectCategory } from '../types/site';

export function PortfolioPage() {
  const { projects } = useSiteData();
  const [searchParams, setSearchParams] = useSearchParams();
  const prefersReducedMotion = useReducedMotion();

  const [category, setCategory] = useState<'All' | ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);

  usePageMeta({
    title: 'Our Projects & Portfolio',
    description:
      'Browse concept demo architectures and technology projects across Web Development, Software Development, Automation, E-commerce, and AI Solutions.',
    path: '/portfolio',
  });

  useEffect(() => {
    const slugParam = searchParams.get('project');
    if (slugParam) {
      const found = projects.find((p) => p.slug === slugParam);
      if (found) setActiveProject(found);
    } else {
      setActiveProject(null);
    }
  }, [searchParams, projects]);

  const openProject = (project: PortfolioProject) => {
    setActiveProject(project);
    setSearchParams({ project: project.slug });
  };

  const closeProject = () => {
    setActiveProject(null);
    setSearchParams({});
  };

  const filtered =
    category === 'All' ? projects : projects.filter((p) => p.category === category);

  return (
    <>
      <PageHero
        title="Projects & Reference Architectures."
        description="Explore modular web platforms, custom business software, AI workflows, and e-commerce builds. Demo concepts are clearly labeled to maintain full transparency."
        kicker="Portfolio"
      >
        <ProjectStats tone="dark" className="pt-2" />
      </PageHero>

      <section className="bg-white/[0.018] py-16 lg:py-22">
        <div className="container-viktron">
          {/* Transparency note */}
          <div className="flex items-start gap-3 rounded-[8px] border border-[#C6F432]/25 bg-[#151517] px-5 py-4 text-[14px] text-white/60">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C6F432]" />
            <p>
              Entries marked <strong className="text-white">Concept Demo</strong> are
              reference builds illustrating VIKTRON&apos;s technical capabilities and
              design standards—not fabricated client engagements. Official commercial
              projects can be added or edited anytime in{' '}
              <code className="rounded bg-white/4 px-1.5 py-0.5 text-[12.5px] text-white">
                src/data/portfolio.ts
              </code>{' '}
              or via the <Link to="/admin" className="font-semibold text-[#C6F432] hover:underline">Admin Dashboard</Link>.
            </p>
          </div>

          {/* Filter tabs */}
          <div className="mt-8 flex flex-wrap gap-2">
            {projectCategories.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-[6px] px-4 py-2 text-[13.5px] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-[#0B0B0C]'
                      : 'border border-white/10 bg-[#151517] text-white/60 hover:border-[#C6F432] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="mt-12 rounded-[10px] border border-white/10 bg-[#151517] p-12 text-center">
              <p className="text-[16px] text-white/60">
                No projects match this category yet.
              </p>
              <button
                type="button"
                onClick={() => setCategory('All')}
                className="mt-4 rounded-full bg-white px-4 py-2 text-[14px] font-semibold text-[#0B0B0C] cursor-pointer"
              >
                Show all projects
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-[10px] border border-white/10 bg-[#151517] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C6F432]/45 hover:shadow-[0_16px_36px_rgba(0,0,0,0.32)]"
                >
                  <ProjectMockup variant={project.visualVariant} title={project.title} />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-medium">
                      <span className="text-[#C6F432]">{project.category}</span>
                      <span className="text-white/50">
                        {project.isDemo ? 'Concept Demo · ' : ''}
                        {project.industry}
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-[20px] font-semibold leading-snug text-white">
                      {project.title}
                    </h2>
                    <p className="mt-2.5 text-[14px] leading-[1.65] text-white/60">
                      {project.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-white/4 px-2 py-1 text-[11.5px] font-medium text-white/70"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto pt-6">
                      <button
                        type="button"
                        onClick={() => openProject(project)}
                        className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-white hover:text-[#C6F432] cursor-pointer"
                      >
                        View Project
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0B0B0C]/75 p-4 backdrop-blur-xs"
            onClick={closeProject}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-[12px] bg-[#151517] shadow-2xl"
            >
              <button
                type="button"
                onClick={closeProject}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#0B0B0C]/80 text-white hover:bg-[#C6F432] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <ProjectMockup variant={activeProject.visualVariant} title={activeProject.title} />

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3 text-[12.5px] font-medium">
                  <span className="rounded-[4px] bg-[#C6F432]/12 px-2.5 py-1 text-[#C6F432]">
                    {activeProject.category}
                  </span>
                  <span className="text-white/50">{activeProject.industry}</span>
                  {activeProject.isDemo && (
                    <span className="rounded-[4px] bg-white/4 border border-white/10 px-2.5 py-1 text-white/85">
                      Concept Demo
                    </span>
                  )}
                </div>

                <h2
                  id="project-modal-title"
                  className="mt-4 font-display text-[26px] font-bold text-white sm:text-[30px]"
                >
                  {activeProject.title}
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.7] text-white/60">
                  {activeProject.description}
                </p>

                <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="rounded-[8px] bg-white/4 p-5 border border-white/10">
                    <h3 className="text-[13px] font-semibold text-white">
                      Problem Addressed
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-white/60">
                      {activeProject.challenge}
                    </p>
                  </div>
                  <div className="rounded-[8px] bg-white/4 p-5 border border-white/10">
                    <h3 className="text-[13px] font-semibold text-white">
                      Solution Approach
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-white/60">
                      {activeProject.solution}
                    </p>
                  </div>
                </div>

                <div className="mt-7">
                  <h3 className="text-[14px] font-semibold text-white">
                    Key Architectural Highlights
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {activeProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[14.5px] text-white/85"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C6F432]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <h3 className="text-[13px] font-semibold text-white/50">
                    Technologies
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-[5px] border border-white/10 bg-white/4 px-3 py-1 text-[12.5px] font-medium text-white/70"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                  <Link
                    to={`/contact?service=${encodeURIComponent(activeProject.category)}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C6F432] px-5 py-3 text-[14px] font-semibold text-[#0B0B0C] hover:bg-white"
                  >
                    Build Something Similar
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-4 py-3 text-[14px] font-medium text-white/85 hover:border-[#C6F432]"
                    >
                      Live Preview
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ConversionBand
        title="Have a Project You Want to Bring to Life?"
        description="Tell us what you are planning and we will share how we would architect and deliver it."
      />
    </>
  );
}

