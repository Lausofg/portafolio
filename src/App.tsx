import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Download, Mail, Sparkles } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { SectionHeading } from './components/SectionHeading';
import { SkillCard } from './components/SkillCard';
import { ProjectCard } from './components/ProjectCard';
import { AboutTimeline } from './components/AboutTimeline';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { projects, skills, sections } from './lib/content';

export default function App() {
  return (
    <AnimatePresence mode="wait">
      <main className="min-h-screen bg-background text-text">
        <Navbar sections={sections} />

        <section id="home" className="relative overflow-hidden bg-background">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(245,183,210,0.25),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(255,220,235,0.35),_transparent_30%)]" />
          <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-16 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:items-center"
            >
              <div className="max-w-3xl">
                <p className="mb-4 inline-flex items-center rounded-full border border-borderSoft bg-pinkLight px-4 py-2 text-sm font-medium text-text/80 shadow-soft">
                  <Sparkles className="mr-2 h-4 w-4 text-accent" />
                  Product Designer • UX Researcher • UI Designer • Front-End Developer
                </p>
                <h1 className="mt-6 text-5xl font-semibold tracking-tight text-text sm:text-6xl">
                  Laura Sofía Guerrero Ante
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
                  I am an Interactive Media Design student passionate about creating digital products through research, design, and development.
                  I enjoy understanding people before designing solutions. Research is one of the most important parts of my design process,
                  helping me transform insights into intuitive and meaningful digital experiences.
                </p>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <a
                    href="#projects"
                    className="inline-flex items-center justify-center rounded-2xl bg-text px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-900"
                  >
                    View Projects
                    <ChevronDown className="ml-2 h-4 w-4" />
                  </a>
                  <a
                    href="/resume.pdf"
                    className="inline-flex items-center justify-center rounded-2xl border border-borderSoft bg-white px-6 py-3 text-sm font-semibold text-text transition hover:bg-pinkLight"
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Download Resume
                  </a>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <div className="relative flex h-full w-full max-w-[360px] items-center justify-center rounded-[2rem] border border-borderSoft bg-surface p-6 shadow-soft">
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-[1.75rem] border-2 border-dashed border-accentSoft bg-white/80 p-8 text-center">
                    <span className="text-xs uppercase tracking-[0.24em] text-muted">Foto de Laura</span>
                    <div className="mt-6 flex h-28 w-28 items-center justify-center rounded-full bg-pinkLight text-sm font-semibold text-text shadow-soft">
                      <img src="/default-photo.svg" alt="Photo of Laura" className="h-full w-full rounded-full p-2" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="border-t border-borderSoft bg-surface py-24">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <SectionHeading number="01" title="About Me" />
                <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
                  My design philosophy blends human-centered research, creative clarity, and problem-solving rigor. I lean on discovery, testing, and synthesis to build thoughtful experiences that feel intuitive,
                  polished, and purposeful.
                </p>
                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                  {[
                    { title: 'Research', description: 'Insights drive every decision, from interviews to usability.' },
                    { title: 'Creativity', description: 'Elegant systems are born from bold simplicity and restraint.' },
                    { title: 'Problem Solving', description: 'I define challenges clearly and design with measurable outcomes.' },
                    { title: 'Development', description: 'Building polished interfaces with HTML, CSS, and React.' },
                  ].map((item) => (
                    <article key={item.title} className="rounded-3xl border border-borderSoft bg-white p-6 shadow-soft">
                      <h3 className="text-lg font-semibold text-text">{item.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p>
                    </article>
                  ))}
                </div>
              </div>
              <div>
                <SectionHeading number="02" title="Timeline" />
                <AboutTimeline />
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="bg-background py-24">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <SectionHeading number="03" title="Skills" description="Product design, research, and front-end skills I use to create polished digital experiences." />
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {skills.map((skill) => (
                <SkillCard key={skill.title} skill={skill} />
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="border-t border-borderSoft bg-surface py-24">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <SectionHeading number="04" title="Featured Projects" description="Premium case studies that blend design strategy, interaction, and front-end execution." />
            <div className="mt-10 space-y-8">
              {projects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-background py-24">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <SectionHeading number="05" title="Contact" description="Let’s connect and create meaningful digital experiences together." />
                <div className="mt-8 rounded-[1.75rem] border border-borderSoft bg-white p-8 shadow-soft">
                  <ContactForm />
                </div>
              </div>
              <div className="rounded-[2rem] border border-borderSoft bg-gradient-to-br from-white via-pinkLight to-accentSoft p-8 shadow-soft">
                <div className="flex h-full flex-col justify-between rounded-[1.75rem] bg-white p-8">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-muted">Contact details</p>
                    <h2 className="mt-4 text-3xl font-semibold text-text">Stay in touch</h2>
                    <p className="mt-4 text-sm leading-7 text-muted">
                      I’m available for freelance projects, product design roles, and research collaborations. Reach out and I’ll respond quickly.
                    </p>
                  </div>
                  <div className="mt-10 space-y-6 rounded-3xl bg-surface p-6 text-sm text-text/80">
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-muted">Email</p>
                      <a href="mailto:Lauraante31@gmail.com" className="mt-2 block text-base font-semibold text-text hover:text-accent">
                        Lauraante31@gmail.com
                      </a>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-muted">Phone</p>
                      <a href="tel:+573134362775" className="mt-2 block text-base font-semibold text-text hover:text-accent">
                        +57 313 436 2775
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </AnimatePresence>
  );
}
