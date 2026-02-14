import Home from './pages/Home';
import Analysis from './pages/Analysis';
import History from './pages/History';
import type { ComponentType } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  component: ComponentType;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Home',
    path: '/',
    component: Home,
  },
  {
    name: 'Analysis',
    path: '/analysis',
    component: Analysis,
    visible: false,
  },
  {
    name: 'History',
    path: '/history',
    component: History,
  },
];

export default routes;
