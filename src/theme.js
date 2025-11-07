const KEY = 'theme' // 'light' | 'dark' | 'system'

export function getSavedTheme(){
  return localStorage.getItem(KEY) || 'system'
}
export function getSystemTheme(){
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}
export function applyTheme(mode){
  const root = document.documentElement
  if(mode === 'system'){
    root.removeAttribute('data-theme') // biar ikut prefers-color-scheme
  }else{
    root.setAttribute('data-theme', mode)
  }
  localStorage.setItem(KEY, mode)
}
export function initTheme(){
  const mode = getSavedTheme()
  applyTheme(mode)
}
