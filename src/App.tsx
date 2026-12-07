import { lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './Layout';
import { hideLoader } from './loader';
import Home from './pages/Home';

// Home paints first, so it ships in the main bundle; every other page is lazy.
const loaders = {
  projects: () => import('./pages/Projects'),
  project: () => import('./pages/ProjectPage'),
  experience: () => import('./pages/Experience'),
  about: () => import('./pages/About'),
  education: () => import('./pages/Education'),
  contact: () => import('./pages/Contact'),
};
const Projects = lazy(loaders.projects);
const ProjectPage = lazy(loaders.project);
const Experience = lazy(loaders.experience);
const About = lazy(loaders.about);
const Education = lazy(loaders.education);
const Contact = lazy(loaders.contact);

/** Fetch the other pages once the browser is idle, so navigation is instant. */
function usePrefetchPages() {
  useEffect(() => {
    const run = () => Object.values(loaders).forEach((load) => void load());
    if ('requestIdleCallback' in window) {
      const id = requestIdleCallback(run, { timeout: 4000 });
      return () => cancelIdleCallback(id);
    }
    const t = setTimeout(run, 2000);
    return () => clearTimeout(t);
  }, []);
}

export default function App() {
  usePrefetchPages();
  // The app has mounted: let the loading screen fade out.
  useEffect(hideLoader, []);
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:slug" element={<ProjectPage />} />
          <Route path="experience" element={<Experience />} />
          <Route path="about" element={<About />} />
          <Route path="education" element={<Education />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
