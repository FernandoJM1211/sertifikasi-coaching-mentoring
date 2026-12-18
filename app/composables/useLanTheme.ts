/**
 * Mode tampilan bergaya "LAN Glass": terang / gelap (bawaan: gelap).
 * Disimpan di cookie agar terbaca saat render server (tidak berkedip saat halaman dibuka).
 */
export type LanThemeMode = 'light' | 'dark'

export function useLanTheme() {
  const mode = useCookie<LanThemeMode>('cmsp-theme', {
    default: () => 'dark',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  })

  const themeClass = computed(() => (mode.value === 'dark' ? 'lan-dark' : 'lan-light'))

  return { mode, themeClass }
}
