import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory('/'),
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0, behavior: 'smooth' }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      // lazy-loaded via defineAsyncComponent pattern at route level
      component: () => import('@/views/HomeView.vue'),
      meta: { title: 'Home — The Dispatch' },
    },
    {
      path: '/posts/:slug',
      name: 'post-detail',
      component: () => import('@/views/PostDetailView.vue'),
      meta: { title: 'Post — The Dispatch' },
      props: true,
    },
    {
      // catch-all 404
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
      meta: { title: '404 — The Dispatch' },
    },
  ],
})

// update document title per route
router.afterEach((to) => {
  document.title = (to.meta.title as string) ?? 'The Dispatch'
})

export default router
