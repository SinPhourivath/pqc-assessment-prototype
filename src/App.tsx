import { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';

// Lazy load pages for code splitting
const Dashboard = lazy(() => import('@/pages/Dashboard'));
const PerformanceBenchmarking = lazy(() => import('@/pages/PerformanceBenchmarking'));
const SecurityValidation = lazy(() => import('@/pages/SecurityValidation'));
const TlsInspection = lazy(() => import('@/pages/TlsInspection'));
const CorrectnessChecking = lazy(() => import('@/pages/CorrectnessChecking'));
const Settings = lazy(() => import('@/pages/Settings'));

// Loading fallback component
const PageLoader = () => (
  <div className="flex h-[400px] w-full items-center justify-center">
    <div className="h-8 w-8 animate-spin rounded-full border-2 border-cyan-500 border-t-transparent" />
  </div>
);

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<Layout darkMode={darkMode} onToggleDarkMode={() => setDarkMode(!darkMode)} />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/performance" element={<PerformanceBenchmarking />} />
            <Route path="/security" element={<SecurityValidation />} />
            <Route path="/tls-inspection" element={<TlsInspection />} />
            <Route path="/correctness" element={<CorrectnessChecking />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
