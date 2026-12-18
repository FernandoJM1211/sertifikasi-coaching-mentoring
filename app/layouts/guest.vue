<!--
  Layout tamu (login, pendaftaran, lupa/atur ulang kata sandi, aktivasi akun) — gaya "LAN Glass".
  Mode terang/gelap dipilih lewat <LanThemeToggle> di kanan atas; kelas mode dipasang di <html>
  (app.vue) dan token warnanya di main.css.
-->
<script setup lang="ts">
const { mode } = useLanTheme()
</script>

<template>
  <div class="lan-glass relative flex min-h-screen w-full min-w-0 flex-col overflow-x-clip">
    <div class="lan-grid pointer-events-none absolute inset-0" aria-hidden="true" />

    <!-- Header (sticky) — seragam dengan navbar landing page -->
    <header class="lan-header sticky top-0 z-50 w-full backdrop-blur-xl">
      <div class="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-6">
        <NuxtLink to="/" class="flex min-w-0 items-center gap-3">
          <div class="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white shadow-[0_10px_30px_rgba(0,0,0,.2)] ring-1 ring-slate-300/60">
            <img src="/logo-lan.png" alt="Logo LAN" class="size-full scale-150 object-contain">
          </div>

          <div class="min-w-0">
            <p class="lan-text-strong truncate text-sm font-semibold">
              Coaching & Mentoring
            </p>
            <p class="lan-text-soft truncate text-xs">
              Sistem Sertifikasi
            </p>
          </div>
        </NuxtLink>

        <div class="flex shrink-0 items-center gap-2">
          <LanThemeToggle />
          <UButton to="/" label="Home" variant="outline" class="lan-btn-ghost" />
        </div>
      </div>
    </header>

    <main class="relative w-full min-w-0 flex-1 px-6 py-8 lg:py-10">
      <div class="mx-auto w-full max-w-6xl min-w-0">
        <slot />
      </div>
    </main>

    <LayoutAppFooter :dark="mode === 'dark'" />
  </div>
</template>
