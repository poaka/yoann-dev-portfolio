import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { HomePage } from '../../features/home/pages/HomePage';
import { NotFoundPage } from '../../features/notfound/pages/NotFoundPage';

const AllProjectsPage = lazy(() =>
  import('../../features/projects/pages/AllProjectsPage').then((m) => ({ default: m.AllProjectsPage }))
);
const ProjectDetailPage = lazy(() =>
  import('../../features/projects/pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
const BlogDetailPage = lazy(() =>
  import('../../features/blog/pages/BlogDetailPage').then((m) => ({ default: m.BlogDetailPage }))
);

const RouteLoading = () => (
  <div role="status" aria-busy="true" className="min-h-[50vh] flex items-center justify-center text-sm font-mono text-slate-500">
    Chargement…
  </div>
);

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route
        path="/projects"
        element={
          <Suspense fallback={<RouteLoading />}>
            <AllProjectsPage />
          </Suspense>
        }
      />
      <Route
        path="/projects/:id"
        element={
          <Suspense fallback={<RouteLoading />}>
            <ProjectDetailPage />
          </Suspense>
        }
      />
      <Route
        path="/blog/:id"
        element={
          <Suspense fallback={<RouteLoading />}>
            <BlogDetailPage />
          </Suspense>
        }
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};
