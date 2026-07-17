<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useCars } from '../composables/useCars'
import PlateTag from '../components/PlateTag.vue'

const props = defineProps({ id: { type: String, required: true } })
const router = useRouter()
const { getCarById, formatRWF } = useCars()

const car = computed(() => getCarById(props.id))
const activeImage = ref(0)
const intent = ref('rent') // rent | sale -- which action the customer wants

function goToCheckout() {
  router.push({ name: 'checkout', params: { id: props.id }, query: { intent: intent.value } })
}
</script>

<template>
  <section v-if="car" class="container-page py-10 md:py-16">
    <RouterLink to="/cars" class="text-sm font-display font-bold text-stone-500 hover:text-ember">
      &larr; Back to fleet
    </RouterLink>

    <div class="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-10">
      <!-- Gallery -->
      <div>
        <div class="aspect-[4/3] rounded-2xl overflow-hidden bg-ink/5">
          <img :src="car.gallery[activeImage]" :alt="car.name" class="w-full h-full object-cover" />
        </div>
        <div v-if="car.gallery.length > 1" class="flex gap-2 mt-3">
          <button
            v-for="(img, i) in car.gallery"
            :key="i"
            @click="activeImage = i"
            class="w-16 h-16 rounded-lg overflow-hidden border-2"
            :class="activeImage === i ? 'border-ember' : 'border-transparent'"
          >
            <img :src="img" class="w-full h-full object-cover" />
          </button>
        </div>
      </div>

      <!-- Details -->
      <div>
        <div class="flex gap-2 mb-4">
          <PlateTag>{{ car.category }}</PlateTag>
          <PlateTag :variant="car.status === 'available' ? 'default' : 'dark'">
            {{ car.status }}
          </PlateTag>
        </div>

        <h1 class="font-display font-800 text-3xl md:text-4xl">{{ car.name }}</h1>
        <p class="text-stone-500 mt-2">{{ car.description }}</p>

        <dl class="grid grid-cols-2 gap-4 mt-6 font-mono text-sm">
          <div><dt class="text-stone-500">Year</dt><dd class="font-bold">{{ car.year }}</dd></div>
          <div><dt class="text-stone-500">Transmission</dt><dd class="font-bold">{{ car.transmission }}</dd></div>
          <div><dt class="text-stone-500">Fuel</dt><dd class="font-bold">{{ car.fuel }}</dd></div>
          <div><dt class="text-stone-500">Seats</dt><dd class="font-bold">{{ car.seats }}</dd></div>
        </dl>

        <!-- Pricing / intent -->
        <div class="mt-8 border-2 border-ink/10 rounded-2xl p-5">
          <div v-if="car.listingType === 'both'" class="flex gap-2 mb-4">
            <button
              @click="intent = 'rent'"
              class="flex-1 font-display font-bold text-xs uppercase tracking-wide px-4 py-2.5 rounded-xl border-2"
              :class="intent === 'rent' ? 'bg-ink text-cream border-ink' : 'border-ink/20 text-ink'"
            >
              Rent
            </button>
            <button
              @click="intent = 'sale'"
              class="flex-1 font-display font-bold text-xs uppercase tracking-wide px-4 py-2.5 rounded-xl border-2"
              :class="intent === 'sale' ? 'bg-ink text-cream border-ink' : 'border-ink/20 text-ink'"
            >
              Buy
            </button>
          </div>

          <p v-if="(intent === 'rent' || car.listingType === 'rent') && car.rentPricePerDay" class="font-mono text-2xl font-bold text-ember">
            {{ formatRWF(car.rentPricePerDay) }} <span class="text-sm text-stone-500 font-body">/ day</span>
          </p>
          <p v-else-if="(intent === 'sale' || car.listingType === 'sale') && car.salePrice" class="font-mono text-2xl font-bold text-ink">
            {{ formatRWF(car.salePrice) }}
          </p>

          <button
            @click="goToCheckout"
            :disabled="car.status !== 'available'"
            class="btn-primary w-full mt-5 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {{ car.status === 'available' ? (intent === 'rent' ? 'Rent This Car' : 'Buy This Car') : 'Currently Unavailable' }}
          </button>
        </div>
      </div>
    </div>
  </section>

  <section v-else class="container-page py-24 text-center">
    <p class="font-display font-bold text-xl">Car not found.</p>
    <RouterLink to="/cars" class="text-ember font-bold hover:underline mt-2 inline-block">Back to fleet</RouterLink>
  </section>
</template>
