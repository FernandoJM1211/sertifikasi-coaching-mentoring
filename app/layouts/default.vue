<!--
  Layout publik (beranda, kebijakan privasi, syarat & ketentuan) — gaya "LAN Glass".
  Mode terang/gelap dipilih lewat <LanThemeToggle> di kanan atas; kelas mode dipasang di <html>
  (app.vue) dan token warnanya di main.css.
-->
<script setup lang="ts">
const { mode } = useLanTheme()
</script>

<template>
  <div class="lan-glass relative flex min-h-screen flex-col">
    <div class="lan-grid pointer-events-none absolute inset-0" aria-hidden="true" />

    <!-- Header (sticky) -->
    <header class="lan-header sticky top-0 z-50 backdrop-blur-xl">
      <div class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-6">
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

          <UButton
            to="/login"
            label="Masuk"
            variant="outline"
            class="lan-btn-ghost"
          />

          <UButton
            to="/pendaftaran"
            label="Daftar"
            class="lan-btn-primary"
          />
        </div>
      </div>
    </header>

    <!-- Content -->
    <!-- flex kolom agar halaman (mis. beranda) dapat mengisi sisa tinggi layar tanpa scroll. -->
    <main class="relative flex flex-1 flex-col">
      <slot />
    </main>

    <LayoutAppFooter :dark="mode === 'dark'" />
  </div>
</template>
