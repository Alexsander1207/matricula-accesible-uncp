import { createBrowserRouter, Navigate, Outlet, type RouteObject } from 'react-router';
import { useSessionStore } from '../application/sessionStore';
import { AppShell } from './shell/AppShell';
import { LoginView } from './views/LoginView';
import { HomeView } from './views/HomeView';
import { CoursesView } from './views/CoursesView';
import { CourseDetailView } from './views/CourseDetailView';
import { PlanView } from './views/PlanView';
import { ReviewView } from './views/ReviewView';
import { ReceiptView } from './views/ReceiptView';
import { NotFoundView } from './views/NotFoundView';

function RequireSession() {
  const student = useSessionStore((s) => s.student);
  return student ? <Outlet /> : <Navigate to="/ingreso" replace />;
}

function RedirectIfSignedIn() {
  const student = useSessionStore((s) => s.student);
  return student ? <Navigate to="/inicio" replace /> : <LoginView />;
}

/** Rutas de la SPA (ADR-05). Ajustes y avisos son diálogos, no rutas. */
export const routes: RouteObject[] = [
  {
    element: <AppShell />,
    children: [
      { index: true, element: <Navigate to="/inicio" replace /> },
      { path: 'ingreso', element: <RedirectIfSignedIn /> },
      {
        element: <RequireSession />,
        children: [
          { path: 'inicio', element: <HomeView /> },
          { path: 'cursos', element: <CoursesView /> },
          { path: 'cursos/:codigo', element: <CourseDetailView /> },
          { path: 'mi-plan', element: <PlanView /> },
          { path: 'revision', element: <ReviewView /> },
          { path: 'comprobante/:id', element: <ReceiptView /> },
        ],
      },
      { path: '*', element: <NotFoundView /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
