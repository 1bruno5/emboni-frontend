<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useCars } from '../composables/useCars'
import PlateTag from '../components/PlateTag.vue'

const { formatRWF } = useCars()
const bookings = ref(JSON.parse(localStorage.getItem('imboni_bookings') || '[]').reverse())
</script>

<template>
  <section class="container-page py-12 md:py-16">
    <PlateTag variant="outline" class="mb-3">Your activity</PlateTag>
    <h1 class="font-display font-800 text-3xl md:text-4xl mb-8">My Bookings</h1>

    <div v-if="bookings.length" class="space-y-4">
      <div
        v-for="b in bookings"
        :key="b.orderId"
        class="border-2 border-ink/10 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
      >
        <div>
          <p class="font-display font-bold text-lg">{{ b.carName }}</p>
          <p class="text-stone-500 text-sm">
            {{ b.intent === 'rent' ? `Rental \u00b7 ${b.days} day(s)` : 'Purchase' }}
            &middot; {{ new Date(b.createdAt).toLocaleDateString() }}
          </p>
        </div>
        <div class="flex items-center gap-3">
          <span class="font-mono font-bold text-ember">{{ formatRWF(b.total) }}</span>
          <PlateTag variant="dark">Pending confirmation</PlateTag>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-24 text-stone-500">
      <p class="font-display font-bold text-lg">No bookings yet.</p>
      <RouterLink to="/cars" class="text-ember font-bold hover:underline mt-2 inline-block">
        Browse the fleet &rarr;
      </RouterLink>
    </div>
  </section>
</template>
