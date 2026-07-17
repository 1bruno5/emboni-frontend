<script setup>
import { RouterLink } from 'vue-router'
import { Gauge, Cog, Fuel, Users } from 'lucide-vue-next'
import { useCars } from '../composables/useCars'

const props = defineProps({ car: { type: Object, required: true } })
const { formatRWF, formatKm } = useCars()
</script>

<template>
  <RouterLink
    :to="`/cars/${car.id}`"
    class="group block bg-white rounded-2xl border border-ink/5 shadow-sm hover:shadow-lg transition-shadow duration-200 overflow-hidden"
  >
    <!-- Photo -->
    <div class="relative aspect-[16/10] overflow-hidden bg-ink/5">
      <img
        :src="car.image"
        :alt="car.name"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        loading="lazy"
      />
      <span
        v-if="car.status !== 'available'"
        class="absolute top-3 left-3 bg-ink/90 text-cream text-xs font-display font-bold uppercase tracking-wide px-2.5 py-1 rounded-md"
      >
        {{ car.status }}
      </span>
    </div>

    <!-- Content -->
    <div class="p-5">
      <div class="flex items-start justify-between gap-3">
        <div>
          <h3 class="font-display font-bold text-lg text-ink leading-tight">{{ car.name }}</h3>
          <p class="text-stone-500 text-sm mt-1">{{ car.year }} &middot; {{ car.color }}</p>
        </div>
        <div class="text-right shrink-0">
          <p v-if="car.rentPricePerDay" class="text-ember font-bold text-base whitespace-nowrap">
            {{ formatRWF(car.rentPricePerDay) }}<span class="text-xs font-medium text-stone-500">/day</span>
          </p>
          <p v-else-if="car.salePrice" class="text-ember font-bold text-base whitespace-nowrap">
            {{ formatRWF(car.salePrice) }}
          </p>
        </div>
      </div>

      <!-- Spec grid -->
      <div class="grid grid-cols-2 gap-x-4 gap-y-3 bg-stone-50 rounded-xl p-4 mt-4">
        <div class="flex items-center gap-2">
          <Gauge class="w-4 h-4 text-ember shrink-0" />
          <span class="text-sm text-ink/80">{{ formatKm(car.mileageKm) }}</span>
        </div>
        <div class="flex items-center gap-2">
          <Cog class="w-4 h-4 text-ember shrink-0" />
          <span class="text-sm text-ink/80">{{ car.transmission }}</span>
        </div>
        <div class="flex items-center gap-2">
          <Fuel class="w-4 h-4 text-ember shrink-0" />
          <span class="text-sm text-ink/80">{{ car.fuel }}</span>
        </div>
        <div class="flex items-center gap-2">
          <Users class="w-4 h-4 text-ember shrink-0" />
          <span class="text-sm text-ink/80">{{ car.seats }} Seats</span>
        </div>
      </div>

      <!-- CTA -->
      <div class="mt-4 bg-stone-50 group-hover:bg-ink group-hover:text-cream text-ink font-display font-bold text-sm text-center py-3 rounded-xl transition-colors">
        View Details
      </div>
    </div>
  </RouterLink>
</template>
