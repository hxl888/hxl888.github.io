export default ({ Vue, router }) => {
  // Resume is heavy; keep it out of the home chunk (async register)
  Vue.component('HxResume', () => import('./lazy/HxResume.vue'))

  if (typeof window === 'undefined') return

  // sync class ASAP (hh-boot.js may have run; afterEach also covers SPA navigations)
  var markHome = function (path) {
    if (path === '/' || path === '/index.html') {
      document.documentElement.classList.add('hh-page')
    } else {
      document.documentElement.classList.remove('hh-page')
    }
  }
  markHome(location.pathname)

  // VuePress forces target=_blank on external nav links; keep same-tab like homepage CTAs
  const sameTabNav = () => {
    document.querySelectorAll('.nav-links a.external[target="_blank"]').forEach((a) => {
      a.removeAttribute('target')
      a.removeAttribute('rel')
    })
  }

  router.afterEach((to) => {
    markHome(to.path)
    sameTabNav()
  })
}
