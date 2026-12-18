<script setup lang="ts">
/**
 * Tombol ganti mode tampilan "LAN Glass".
 * Ikon menunjukkan mode tujuan: matahari (oranye) saat gelap, bulan saat terang.
 * Saat diklik, tombol bulat sempat melebar menjadi bentuk switch (kenop bergeser),
 * lalu kembali bulat dengan ikon baru. Mode diganti di tengah animasi.
 */
const { mode } = useLanTheme()

const DURATION = 720
const animating = ref(false)
/** Arah geser kenop: 1 = ke kanan (gelap → terang), -1 = ke kiri (terang → gelap). */
const direction = ref<1 | -1>(1)
let timers: ReturnType<typeof setTimeout>[] = []

const isDark = computed(() => mode.value === 'dark')
const label = computed(() => (isDark.value ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'))

function toggle() {
  if (animating.value) return
  const next = isDark.value ? 'light' : 'dark'

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    mode.value = next
    return
  }

  direction.value = isDark.value ? 1 : -1
  animating.value = true
  timers = [
    setTimeout(() => { mode.value = next }, DURATION / 2),
    setTimeout(() => { animating.value = false }, DURATION),
  ]
}

onBeforeUnmount(() => timers.forEach(clearTimeout))
</script>

<template>
  <span class="lan-theme-slot">
    <button
      type="button"
      class="lan-theme-btn"
      :class="[direction === 1 ? 'to-light' : 'to-dark', { 'is-animating': animating }]"
      :style="{ '--lan-theme-dir': direction, '--lan-theme-dur': `${DURATION}ms` }"
      :title="label"
      :aria-label="label"
      @click="toggle"
    >
      <span class="lan-theme-knob" aria-hidden="true" />
      <UIcon
        :name="isDark ? 'i-lucide-sun' : 'i-lucide-moon'"
        class="lan-theme-icon size-[18px]"
        :class="isDark ? 'is-sun' : 'is-moon'"
      />
    </button>
  </span>
</template>
