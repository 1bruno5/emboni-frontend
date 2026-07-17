<script setup>
const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-ink text-cream mt-24">
    <div class="container-page py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
      <div>
        <span class="font-display font-800 text-2xl">IMBONI</span>
        <p class="mt-3 text-cream/60 text-sm leading-relaxed max-w-xs">
          Get the car of your choice at the affordable price. Rentals and sales,
          trusted across Kigali.
        </p>
      </div>

      <div>
        <h4 class="font-display font-bold text-sm uppercase tracking-widest text-ember mb-3">
          Reach us
        </h4>
        <ul class="space-y-2 text-sm text-cream/80">
          <li>📍 Remera Giporoso, Near Bus Station</li>
          <li>📞 +250 780 613 470</li>
          <li>📞 +250 794 402 154</li>
          <li>✉️ Sheemaisrael@gmail.com</li>
          <li>📷 @imboni_car_rentals</li>
        </ul>
      </div>

      <div>
        <h4 class="font-display font-bold text-sm uppercase tracking-widest text-ember mb-3">
          Pay with
        </h4>
        <div class="flex gap-2">
          <span class="plate-tag plate-tag--dark">MTN MoMo</span>
          <span class="plate-tag plate-tag--dark">Airtel Money</span>
        </div>
      </div>
    </div>

    <div class="border-t border-cream/10 py-5">
      <p class="container-page text-xs text-cream/40 font-mono">
        © {{ year }} Imboni Car Rentals. All rights reserved.
      </p>
    </div>
  </footer>
</template>
