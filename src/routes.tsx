import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from '@/components/layout/RootLayout';
import { RouteError } from '@/components/layout/RouteError';
import { DictionaryPage } from '@/pages/DictionaryPage';
import { ExplainPage } from '@/pages/ExplainPage';
import { HomePage } from '@/pages/HomePage';
import { LessonPage } from '@/pages/LessonPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { QuizPage } from '@/pages/QuizPage';
import { SelfCheckPage } from '@/pages/SelfCheckPage';
import { YearPage } from '@/pages/YearPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'les/:id', element: <LessonPage /> },
      { path: 'les/:id/quiz', element: <QuizPage kind="lesson" /> },
      { path: 'les/:id/uitleggen', element: <ExplainPage /> },
      { path: 'test/:id', element: <QuizPage kind="goal" /> },
      { path: 'cijfers/jaar', element: <YearPage /> },
      { path: 'woordenboek', element: <DictionaryPage /> },
      { path: 'woordenboek/oefenen', element: <QuizPage kind="words" /> },
      { path: 'ken-ik-het', element: <SelfCheckPage /> },
      { path: 'toets/:id', element: <QuizPage kind="exam" /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
