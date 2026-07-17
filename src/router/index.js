import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('../views/Home.vue') },
  { path: '/cars', name: 'cars', component: () => import('../views/Cars.vue') },
  { path: '/cars/:id', name: 'car-detail', component: () => import('../views/CarDetail.vue'), props: true },
  { path: '/checkout/:id', name: 'checkout', component: () => import('../views/Checkout.vue'), props: true },
  { path: '/payment-callback', name: 'payment-callback', component: () => import('../views/PaymentCallback.vue') },
  { path: '/bookings', name: 'bookings', component: () => import('../views/Bookings.vue') },
  { path: '/about', name: 'about', component: () => import('../views/About.vue') },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
