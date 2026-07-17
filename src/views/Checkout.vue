<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { Loader2, CheckCircle2, XCircle, Clock } from 'lucide-vue-next'
import { useCars } from '../composables/useCars'
import { usePayment } from '../composables/usePayment'
import PlateTag from '../components/PlateTag.vue'

const props = defineProps({ id: { type: String, required: true } })
const route = useRoute()
const router = useRouter()
const { getCarById, formatRWF } = useCars()
const { status, error, requestPayment } = usePayment()

const car = computed(() => getCarById(props.id))
const intent = computed(() => route.query.intent || 'rent')
const amount = computed(() => (intent.value === 'rent' ? car.value?.rentPricePerDay : car.value?.salePrice))

const provider = ref('momo') // momo | airtel
const payerPhone = ref('')
const rentDays = ref(1)
const orderIdRef = ref(null)

const total = computed(() => (intent.value === 'rent' ? amount.value * rentDays.value : amount.value))
const isBusy = computed(() => status.value === 'pending' || status.value === 'redirecting')

async function submitPayment() {
  const orderId = `${car.value.id}-${Date.now()}`
  orderIdRef.value = orderId

  // Save the booking details now, keyed by orderId -- if the customer gets
  // redirected to Pesapal's page and back, /payment-callback needs this to
  // finish creating the booking (we can't rely on Vue state surviving a
  // full page navigation away and back).
  const pending = JSON.parse(localStorage.getItem('imboni_pending_orders') || '{}')
  pending[orderId] = {
    orderId,
    carId: car.value.id,
    carName: car.value.name,
    intent: intent.value,
    days: intent.value === 'rent' ? rentDays.value : null,
    total: total.value,
    provider: provider.value,
  }
  localStorage.setItem('imboni_pending_orders', JSON.stringify(pending))

  try {
    const result = await requestPayment({
      provider: provider.value,
      phone: payerPhone.value,
      amount: total.value,
      orderId,
    })

    if (result?.redirectUrl) {
      window.location.href = result.redirectUrl
      return
    }

    if (status.value === 'confirmed') {
      const bookings = JSON.parse(localStorage.getItem('imboni_bookings') || '[]')
      bookings.push({ ...pending[orderId], createdAt: new Date().toISOString() })
      localStorage.setItem('imboni_bookings', JSON.stringify(bookings))
      delete pending[orderId]
      localStorage.setItem('imboni_pending_orders', JSON.stringify(pending))
      router.push({ name: 'bookings' })
    }
  } catch {
    // error is already surfaced via the `error` ref from usePayment
  }
}
</script>

<template>
  <section v-if="car" class="container-page py-12 md:py-16 max-w-xl">
    <RouterLink :to="`/cars/${car.id}`" class="text-sm font-display font-bold text-stone-500 hover:text-ember">
      &larr; Back to car
    </RouterLink>

    <PlateTag variant="outline" class="mt-6 mb-3">Checkout</PlateTag>
    <h1 class="font-display font-800 text-3xl mb-1">{{ car.name }}</h1>
    <p class="text-stone-500 mb-8">{{ intent === 'rent' ? 'Rental booking' : 'Purchase' }}</p>

    <!-- Order summary -->
    <div class="border-2 border-ink/10 rounded-2xl p-5 mb-6">
      <div v-if="intent === 'rent'" class="flex items-center justify-between mb-3">
        <label class="font-display font-bold text-sm">Number of days</label>
        <input
          v-model.number="rentDays"
          type="number"
          min="1"
          :disabled="isBusy"
          class="w-20 text-center font-mono font-bold border-2 border-ink/20 rounded-xl py-1.5 disabled:opacity-50"
        />
      </div>
      <div class="flex items-center justify-between font-mono text-lg pt-3 border-t border-ink/10">
        <span class="font-display font-bold text-sm uppercase">Total</span>
        <span class="font-bold text-ember">{{ formatRWF(total) }}</span>
      </div>
    </div>

    <!-- Pending / result states -->
    <div v-if="status === 'redirecting'" class="border-2 border-ember/30 bg-ember/5 rounded-2xl p-6 mb-6 text-center">
      <Loader2 class="w-8 h-8 text-ember mx-auto mb-3 animate-spin" />
      <p class="font-display font-bold">Taking you to the payment page...</p>
      <p class="text-sm text-stone-500 mt-1">Complete your payment there, then you'll be brought back here.</p>
    </div>

    <div v-else-if="status === 'pending'" class="border-2 border-ember/30 bg-ember/5 rounded-2xl p-6 mb-6 text-center">
      <Loader2 class="w-8 h-8 text-ember mx-auto mb-3 animate-spin" />
      <p class="font-display font-bold">Check your phone</p>
      <p class="text-sm text-stone-500 mt-1">
        Approve the {{ provider === 'momo' ? 'MTN MoMo' : 'Airtel Money' }} prompt sent to {{ payerPhone }}.
      </p>
    </div>

    <div v-else-if="status === 'confirmed'" class="border-2 border-signal/30 bg-signal/5 rounded-2xl p-6 mb-6 text-center">
      <CheckCircle2 class="w-8 h-8 text-signal mx-auto mb-3" />
      <p class="font-display font-bold">Payment confirmed!</p>
      <p class="text-sm text-stone-500 mt-1">Taking you to your bookings...</p>
    </div>

    <div v-else-if="status === 'failed'" class="border-2 border-red-300 bg-red-50 rounded-2xl p-6 mb-6 text-center">
      <XCircle class="w-8 h-8 text-red-500 mx-auto mb-3" />
      <p class="font-display font-bold">Payment didn't go through</p>
      <p class="text-sm text-stone-500 mt-1">{{ error }}</p>
    </div>

    <div v-else-if="status === 'timeout'" class="border-2 border-stone-300 bg-stone-50 rounded-2xl p-6 mb-6 text-center">
      <Clock class="w-8 h-8 text-stone-500 mx-auto mb-3" />
      <p class="font-display font-bold">Still waiting for confirmation</p>
      <p class="text-sm text-stone-500 mt-1">{{ error }}</p>
    </div>

    <!-- Payment method -->
    <div v-if="status !== 'confirmed'">
      <h2 class="font-display font-bold text-sm uppercase tracking-wide mb-3">Pay with</h2>
      <div class="flex gap-3 mb-5">
        <button
          @click="provider = 'momo'"
          :disabled="isBusy"
          class="flex-1 font-display font-bold text-sm px-4 py-3 rounded-xl border-2 disabled:opacity-50"
          :class="provider === 'momo' ? 'bg-ink text-cream border-ink' : 'border-ink/20 text-ink'"
        >
          MTN MoMo
        </button>
        <button
          @click="provider = 'airtel'"
          :disabled="isBusy"
          class="flex-1 font-display font-bold text-sm px-4 py-3 rounded-xl border-2 disabled:opacity-50"
          :class="provider === 'airtel' ? 'bg-ink text-cream border-ink' : 'border-ink/20 text-ink'"
        >
          Airtel Money
        </button>
      </div>

      <label class="font-display font-bold text-sm uppercase tracking-wide block mb-2">
        Your {{ provider === 'momo' ? 'MoMo' : 'Airtel' }} number
      </label>
      <input
        v-model="payerPhone"
        type="tel"
        placeholder="07XX XXX XXX"
        :disabled="isBusy"
        class="w-full border-2 border-ink/20 rounded-xl px-4 py-3 font-mono mb-6 focus:border-ember focus:outline-none disabled:opacity-50"
      />

      <button
        @click="submitPayment"
        :disabled="!payerPhone || isBusy"
        class="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {{ isBusy ? 'Waiting for approval...' : `Pay ${formatRWF(total)} Now` }}
      </button>

      <p class="text-xs text-stone-500 mt-4 text-center">
        You'll get a prompt on your phone to enter your PIN and approve the payment.
      </p>
    </div>
  </section>
</template>
