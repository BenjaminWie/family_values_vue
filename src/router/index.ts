import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import { findValue } from '@/content/values'

// Hash history: GitHub Pages has no server-side fallback for deep links.
export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    {
      path: '/wert/:slug',
      name: 'value',
      component: () => import('@/views/ValueView.vue'),
      props: true,
      beforeEnter: (to) => (findValue(String(to.params.slug)) ? true : { name: 'home' })
    },
    { path: '/:pathMatch(.*)*', redirect: { name: 'home' } }
  ],
  scrollBehavior: (_to, _from, savedPosition) => savedPosition ?? { top: 0 }
})
