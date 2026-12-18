<script setup lang="ts">
// Judul tab: halaman yang mengisi judulnya sendiri tampil "Judul · Sertifikasi CMSP";
// selain itu memakai nama lengkap situs.
// Mode tampilan (terang/gelap, gaya "LAN Glass") dipasang di <html> agar ikut berlaku pada
// modal, dropdown, dan toast yang dirender di luar layout (portal). Dibaca dari cookie saat SSR.
const { themeClass } = useLanTheme()

useHead({
  titleTemplate: (title?: string) =>
    title ? `${title} · Sertifikasi CMSP` : 'Sertifikasi Coaching dan Mentoring Sektor Publik',
  htmlAttrs: { class: themeClass },
})
</script>

<template>
  <UApp>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
