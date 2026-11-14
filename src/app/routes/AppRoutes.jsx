import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { HomePage } from '../../features/home/pages/HomePage';
const ProjectDetailPage = lazy(() => import('../../features/projects/pages/ProjectDetailPage').then((module) => ({ default: module.ProjectDetailPage })));
const BlogDetailPage = lazy(() => import('../../features/blog/pages/BlogDetailPage').then((module) => ({ default: module.BlogDetailPage })));

const RouteLoading = () => <div role="status" aria-busy="true" className="min-h-[50vh]">Chargement de la page…</div>;
import { NotFoundPage } from '../../features/notfound/pages/NotFoundPage';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/projects/:id" element={<Suspense fallback={<RouteLoading />}><ProjectDetailPage /></Suspense>} />
      <Route path="/blog/:id" element={<Suspense fallback={<RouteLoading />}><BlogDetailPage /></Suspense>} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

