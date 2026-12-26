import { useEffect, useState, type MouseEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  Github,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';

const PROJECT_FILTERS: ProjectCategory[] = ['All', 'Full-Stack', 'IoT', 'Frontend'];

interface SpotlightProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

function SpotlightProjectCard({
  project,
  index,
  onSelect,
}: SpotlightProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(0, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(0, { stiffness: 220, damping: 24 });

  const spotlightBackground = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(127, 140, 141, 0.18), transparent 75%)`;

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);

    const normX = x / rect.width - 0.5;
    const normY = y / rect.height - 0.5;
    rotateX.set(-normY * 4);
    rotateY.set(normX * 4);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, delay: index * 0.06 }}
      style={
        prefersReducedMotion
          ? undefined
          : { rotateX, rotateY, transformPerspective: 1100 }
      }
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Open details for ${project.title}`}
      className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-6 shadow-sm backdrop-blur-md transition-shadow hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#7F8C8D] ${
        project.isFlagship
          ? 'border-[#2C3E50] bg-white md:col-span-2 xl:col-span-2 dark:border-[#BDC3C7] dark:bg-[#34495E]/85'
          : 'border-[#BDC3C7]/70 bg-white hover:border-[#7F8C8D] dark:border-white/10 dark:bg-[#34495E]/75 dark:hover:border-[#BDC3C7]'
      }`}
    >
      {/* Cursor-following radial spotlight */}
      {!prefersReducedMotion && (
        <motion.div
          style={{ background: spotlightBackground }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />
      )}

      <div className="relative z-10">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {project.featuredLabel && (
              <span className="inline-flex items-center gap-1 rounded-md bg-[#2C3E50] px-2.5 py-0.5 text-xs font-semibold text-[#ECF0F1] dark:bg-[#ECF0F1] dark:text-[#2C3E50]">
                {project.isFlagship && <Sparkles className="h-3 w-3" />}
                <span>{project.featuredLabel}</span>
              </span>
            )}
            {project.categories.map((cat) => (
              <span
                key={cat}
                className="rounded-md border border-[#BDC3C7] bg-[#ECF0F1] px-2.5 py-0.5 text-xs font-semibold text-[#2C3E50] dark:border-[#7F8C8D] dark:bg-[#2C3E50] dark:text-[#ECF0F1]"
              >
                {cat}
              </span>
            ))}
          </div>
          <ArrowUpRight className="h-4 w-4 text-[#7F8C8D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2C3E50] dark:text-[#BDC3C7] dark:group-hover:text-[#ECF0F1]" />
        </div>

        <h3 className="text-xl font-bold text-[#2C3E50] sm:text-2xl dark:text-[#ECF0F1]">
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-[#5A6B73] dark:text-[#BDC3C7]">
          {project.subtitle}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#34495E] sm:text-base dark:text-[#ECF0F1]/90">
          {project.description}
        </p>
      </div>

      <div className="relative z-10 mt-5 flex flex-col gap-4 border-t border-[#BDC3C7]/60 pt-4 dark:border-[#7F8C8D]/40">
        <div className="flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <span
              key={item}
              className="rounded-md bg-[#ECF0F1] px-2.5 py-1 text-xs font-medium text-[#34495E] dark:bg-[#2C3E50] dark:text-[#BDC3C7]"
            >
              {item}
            </span>
          ))}
        </div>

        {(project.liveUrl || project.githubUrl) && (
          <div className="flex flex-wrap items-center gap-2.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#2C3E50] px-3.5 py-1.5 text-xs font-semibold text-[#ECF0F1] transition-colors hover:bg-[#34495E] dark:bg-[#ECF0F1] dark:text-[#2C3E50] dark:hover:bg-[#BDC3C7]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Live Demo</span>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#BDC3C7] bg-[#ECF0F1] px-3.5 py-1.5 text-xs font-semibold text-[#2C3E50] transition-colors hover:border-[#7F8C8D] dark:border-[#7F8C8D] dark:bg-[#2C3E50] dark:text-[#ECF0F1] dark:hover:border-[#BDC3C7]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(selectedCategory));

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="relative w-full overflow-hidden border-b border-[#BDC3C7]/70 bg-gradient-to-b from-[#DEE6EB] to-[#E8EEF2] py-16 sm:py-24 dark:border-[#34495E] dark:from-[#2C3E50] dark:to-[#202e3c]"
    >
      {/* Large subtle blurred gradient blobs behind glass cards */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-24 top-12 h-96 w-96 rounded-full bg-[#34495E]/10 blur-3xl dark:bg-[#34495E]/70" />
        <div className="absolute bottom-8 right-0 h-[28rem] w-[28rem] rounded-full bg-[#7F8C8D]/15 blur-3xl dark:bg-[#7F8C8D]/15" />
      </div>

      <div className="relative mx-auto w-full max-w-[1600px] px-6 md:px-12 lg:px-20 xl:px-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45 }}
        >
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2C3E50] text-[#ECF0F1] dark:bg-[#34495E]">
                <FolderGit2 className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#2C3E50] sm:text-3xl dark:text-[#ECF0F1]">
                  Featured Projects
                </h2>
                <p className="text-sm text-[#5A6B73] dark:text-[#BDC3C7]">
                  Click any project card to view architecture &amp; details
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Project categories">
              {PROJECT_FILTERS.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`relative rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                      active
                        ? 'text-[#ECF0F1] dark:text-[#2C3E50]'
                        : 'border border-[#BDC3C7] bg-white/85 text-[#34495E] hover:border-[#7F8C8D] dark:border-[#7F8C8D] dark:bg-[#34495E] dark:text-[#ECF0F1] dark:hover:border-[#BDC3C7]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="projectFilterPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-lg bg-[#2C3E50] dark:bg-[#ECF0F1]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project, idx) => (
              <SpotlightProjectCard
                key={project.id}
                project={project}
                index={idx}
                onSelect={setActiveProject}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C3E50]/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#BDC3C7] bg-[#ECF0F1] p-6 shadow-2xl sm:p-8 dark:border-[#7F8C8D] dark:bg-[#2C3E50]"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-[#BDC3C7] bg-white text-[#2C3E50] transition-colors hover:bg-[#BDC3C7]/40 dark:border-[#7F8C8D] dark:bg-[#34495E] dark:text-[#ECF0F1] dark:hover:bg-[#34495E]/80"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-3 flex flex-wrap gap-2 pr-10">
                {activeProject.featuredLabel && (
                  <span className="rounded-md bg-[#2C3E50] px-2.5 py-0.5 text-xs font-semibold text-[#ECF0F1] dark:bg-[#ECF0F1] dark:text-[#2C3E50]">
                    {activeProject.featuredLabel}
                  </span>
                )}
                {activeProject.categories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-md border border-[#BDC3C7] bg-white px-2.5 py-0.5 text-xs font-semibold text-[#2C3E50] dark:border-[#7F8C8D] dark:bg-[#34495E] dark:text-[#ECF0F1]"
                  >
                    {cat}
                  </span>
                ))}
              </div>

              <h3
                id="project-modal-title"
                className="text-2xl font-bold text-[#2C3E50] dark:text-[#ECF0F1]"
              >
                {activeProject.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#7F8C8D] dark:text-[#BDC3C7]">
                {activeProject.subtitle}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#2C3E50] sm:text-base dark:text-[#ECF0F1]/90">
                {activeProject.description}
              </p>

              <div className="mt-6">
                <h4 className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7F8C8D] dark:text-[#BDC3C7]">
                  <Layers className="h-3.5 w-3.5" />
                  <span>Key Highlights</span>
                </h4>
                <ul className="space-y-2 text-sm text-[#34495E] dark:text-[#ECF0F1]/90">
                  {activeProject.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2C3E50] dark:bg-[#ECF0F1]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#7F8C8D] dark:text-[#BDC3C7]">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeProject.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-[#BDC3C7] bg-white px-3 py-1 text-xs font-semibold text-[#2C3E50] dark:border-[#7F8C8D] dark:bg-[#34495E] dark:text-[#ECF0F1]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-[#BDC3C7] pt-4 dark:border-[#34495E]">
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#2C3E50] px-4 py-2.5 text-sm font-semibold text-[#ECF0F1] transition-colors hover:bg-[#34495E] dark:bg-[#ECF0F1] dark:text-[#2C3E50] dark:hover:bg-[#BDC3C7]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Visit Live Site</span>
                  </a>
                )}
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#BDC3C7] bg-white px-4 py-2.5 text-sm font-semibold text-[#2C3E50] transition-colors hover:bg-[#BDC3C7]/40 dark:border-[#7F8C8D] dark:bg-[#34495E] dark:text-[#ECF0F1]"
                  >
                    <Github className="h-4 w-4" />
                    <span>View on GitHub</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="rounded-xl border border-[#BDC3C7] bg-white px-4 py-2.5 text-sm font-semibold text-[#2C3E50] transition-colors hover:bg-[#BDC3C7]/40 dark:border-[#7F8C8D] dark:bg-[#34495E] dark:text-[#ECF0F1]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
