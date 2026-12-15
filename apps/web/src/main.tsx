import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router/dom';
import '@uncp/tokens/tokens.css';
import './ui/styles/global.css';
import { usePlanStore } from './application/planStore';
import { useSessionStore } from './application/sessionStore';
import { Announcer } from './ui/a11y/Announcer';
import { SettingsApplier } from './ui/a11y/SettingsApplier';
import { router } from './ui/router';

const student = useSessionStore.getState().student;
if (student) usePlanStore.getState().load(student.code);

const root = document.getElementById('root');
if (!root) throw new Error('Falta #root');
createRoot(root).render(
  <StrictMode>
    <SettingsApplier />
    <Announcer />
    <RouterProvider router={router} />
  </StrictMode>,
);
