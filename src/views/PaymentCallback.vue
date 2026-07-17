<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { Loader2, CheckCircle2, XCircle } from 'lucide-vue-next'
import { usePayment } from '../composables/usePayment'
import PlateTag from '../components/PlateTag.vue'

const route = useRoute()
const router = useRouter()
const { pollStatus } = usePayment()

const state = ref('checking') // checking | confirmed | failed

onMounted(async () => {
  // Pesapal appends these when it redirects the customer back to us.
  const orderId = route.query.OrderMerchantReference
  if (!orderId) {
    state.value = 'failed'
    return
  }

  try {
    const finalStatus = await pollStatus(orderId)

    if (finalStatus === 'SUCCESSFUL') {
      const pending = JSON.parse(localStorage.getItem('imboni_pending_orders') || '{}')
      const details = pending[orderId]

      if (details) {
        const bookings = JSON.parse(localStorage.getItem('imboni_bookings') || '[]')
        bookings.push({ ...details, createdAt: new Date().toISOString() })
        localStorage.setItem('imboni_bookings', JSON.stringify(bookings))
        delete pending[orderId]
        localStorage.setItem('imboni_pending_orders', JSON.stringify(pending))
      }

      state.value = 'confirmed'
      setTimeout(() => router.push({ name: 'bookings' }), 1500)
    } else {
      state.value = 'failed'
    }
  } catch {
    state.value = 'failed'
  }
})
</script>

<template>
  <section class="container-page py-16 md:py-24 max-w-md text-center">
    <PlateTag variant="outline" class="mb-6">Payment status</PlateTag>

    <div v-if="state === 'checking'">
      <Loader2 class="w-10 h-10 text-ember mx-auto mb-4 animate-spin" />
      <p class="font-display font-bold text-lg">Confirming your payment...</p>
      <p class="text-sm text-stone-500 mt-1">This should only take a moment.</p>
    </div>

    <div v-else-if="state === 'confirmed'">
      <CheckCircle2 class="w-10 h-10 text-signal mx-auto mb-4" />
      <p class="font-display font-bold text-lg">Payment confirmed!</p>
      <p class="text-sm text-stone-500 mt-1">Taking you to your bookings...</p>
    </div>

    <div v-else>
      <XCircle class="w-10 h-10 text-red-500 mx-auto mb-4" />
      <p class="font-display font-bold text-lg">We couldn't confirm this payment</p>
      <p class="text-sm text-stone-500 mt-1 mb-6">
        If money left your account, contact us and we'll sort it out. Otherwise, feel free to try again.
      </p>
      <RouterLink to="/cars" class="btn-secondary inline-flex">Back to fleet</RouterLink>
    </div>
  </section>
</template>
