/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { useEffect, useState } from 'react';
import { BlogPage } from './components/BlogPage';
import { Footer } from './components/Footer';
import { InteractiveBackground } from './components/InteractiveBackground';
import { LandingPage } from './components/LandingPage';
import { Navbar } from './components/Navbar';
import { ProjectDossierModal } from './components/ProjectDossierModal';
import { ProjectsPage } from './components/ProjectsPage';
import { ResumeModal } from './components/ResumeModal';
import { ScrollProgressBar } from './components/ScrollReveal';
import { PageRoute, ProjectFile } from './types/portfolio';

export default function App() {
  const [route, setRoute] = useState<PageRoute>('home');
  const [activeSection, setActiveSection] = useState<string>('about');
  const [pendingSection, setPendingSection] = useState<string | null>(null);
  const [selectedBlogPostId, setSelectedBlogPostId] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectFile | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  // Reliably scroll to target section once 'home' route finishes rendering
  useEffect(() => {
    if (route === 'home' && pendingSection) {
      const targetId = pendingSection;
      const frame = window.requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
        setPendingSection(null);
      });
      return () => window.cancelAnimationFrame(frame);
    }
  }, [route, pendingSection]);

  const handleNavigatePage = (nextRoute: PageRoute) => {
    setRoute(nextRoute);
    setPendingSection(null);
    setSelectedBlogPostId(null);
    if (nextRoute === 'home') {
      setActiveSection('about');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBlogPost = (postId: string) => {
    setPendingSection(null);
    setSelectedBlogPostId(postId);
    setRoute('blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateSection = (sectionId: string) => {
    setActiveSection(sectionId);
    setSelectedBlogPostId(null);
    if (route !== 'home') {
      setPendingSection(sectionId);
      setRoute('home');
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col bg-canvas text-ink">
        <InteractiveBackground />
        <ScrollProgressBar />

        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar
            activeRoute={route}
            activeSection={activeSection}
            onNavigatePage={handleNavigatePage}
            onNavigateSection={handleNavigateSection}
            onOpenResume={() => setResumeOpen(true)}
          />

          <main className="flex-1">
            {route === 'home' && (
              <LandingPage
                onNavigatePage={handleNavigatePage}
                onOpenBlogPost={handleOpenBlogPost}
                onOpenResume={() => setResumeOpen(true)}
                onSelectProject={setSelectedProject}
              />
            )}
            {route === 'projects' && (
              <ProjectsPage
                onSelectProject={setSelectedProject}
                onBackHome={() => handleNavigatePage('home')}
              />
            )}
            {route === 'blog' && (
              <BlogPage
                key={selectedBlogPostId ?? 'list'}
                initialPostId={selectedBlogPostId}
                onBackHome={() => handleNavigatePage('home')}
              />
            )}
          </main>

          <Footer
            onNavigatePage={handleNavigatePage}
            onNavigateSection={handleNavigateSection}
          />
        </div>

        <ProjectDossierModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}
