/* homepage first paint — before Vue mounts */
(function () {
  var p = location.pathname
  if (p === '/' || p === '/index.html') {
    document.documentElement.classList.add('hh-page')
  }
})()
