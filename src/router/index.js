import { createRouter, createWebHistory } from '@ionic/vue-router';
import { authService } from '../services/authService';

// Lazy load pages
const Login = () => import('../pages/Login.vue');
const Dashboard = () => import('../pages/Dashboard.vue');
const Logs = () => import('../pages/Logs.vue');
const Docs = () => import('../pages/Docs.vue');
const Health = () => import('../pages/Health.vue');

const routes = [
  {
    path: '/',
    redirect: '/dashboard'
  },
  {
    path: '/login',
    component: Login,
    meta: { public: true }
  },
  {
    path: '/dashboard',
    component: Dashboard,
  },
  {
    path: '/logs',
    component: Logs,
  },
  {
    path: '/docs',
    component: Docs,
  },
  {
    path: '/health',
    component: Health,
  }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

router.beforeEach((to, from, next) => {
  const isPublic = to.meta.public;
  const isAuthenticated = authService.isAuthenticated.value;

  if (!isPublic && !isAuthenticated) {
    next('/login');
  } else if (to.path === '/login' && isAuthenticated) {
    next('/dashboard');
  } else {
    next();
  }
});

export default router;
