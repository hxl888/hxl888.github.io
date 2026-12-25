/* first paint class mark — before Vue mounts (VP 0.12 often strips inline head scripts) */
(function () {
  var p = location.pathname
  if (p === '/' || p === '/index.html') {
    document.documentElement.classList.add('hh-page')
  } else if (/\/pages\/resume\//.test(p) || p === '/resume.html') {
    document.documentElement.classList.add('hx-resume-page')
  }
})()
