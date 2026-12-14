import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from '@/components/layout/RootLayout';
import { RouteError } from '@/components/layout/RouteError';
import { HomePage } from '@/pages/HomePage';
import { LessonPage } from '@/pages/LessonPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { QuizPage } from '@/pages/QuizPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'les/:id', element: <LessonPage /> },
      { path: 'les/:id/quiz', element: <QuizPage kind="lesson" /> },
      { path: 'toets/:id', element: <QuizPage kind="exam" /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
