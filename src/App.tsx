import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from '@/components/layout/Layout';

// Các trang giao diện chính
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import ServicesPage from '@/pages/ServicesPage';
import ProjectsPage from '@/pages/ProjectsPage';
import RecruitmentPage from '@/pages/RecruitmentPage';
import ConsultingPage from '@/pages/ConsultingPage';
import ContactPage from '@/pages/ContactPage';
import CategoryPage from '@/pages/CategoryPage';
import SearchPage from '@/pages/SearchPage';
import EntryPage from '@/pages/EntryPage';
import NotFoundPage from '@/pages/NotFoundPage';

/**
 * Cấu hình hệ thống Router của ứng dụng
 */
const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <HomePage />,
      },
      {
        path: '/ve-chung-toi',
        element: <AboutPage />,
      },
      {
        path: '/dich-vu',
        element: <ServicesPage />,
      },
      {
        path: '/du-an',
        element: <ProjectsPage />,
      },
      {
        path: '/tuyen-dung',
        element: <RecruitmentPage />,
      },
      {
        path: '/tu-van',
        element: <ConsultingPage />,
      },
      {
        path: '/lien-he',
        element: <ContactPage />,
      },
      {
        path: '/category/:slug',
        element: <CategoryPage />,
      },
      {
        path: '/tim-kiem',
        element: <SearchPage />,
      },
      {
        path: '/:slug',
        element: <EntryPage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
