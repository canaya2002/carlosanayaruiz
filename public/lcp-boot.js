(function () {
  if (window.__lcpBooted) return
  window.__lcpBooted = true
  var hero = document.querySelector('img.v8-hero-cut[data-hero-fallback]')
  if (hero && window.matchMedia('(max-width: 759px)').matches) {
    var picture = hero.parentElement
    var avif = document.createElement('source')
    avif.type = 'image/avif'
    avif.srcset = hero.getAttribute('data-hero-avif') || ''
    var webp = document.createElement('source')
    webp.type = 'image/webp'
    webp.srcset = hero.getAttribute('data-hero-webp') || ''
    picture.insertBefore(webp, hero)
    picture.insertBefore(avif, webp)
    hero.src = hero.getAttribute('data-hero-fallback') || ''
  }
  var url =
    location.pathname +
    location.search +
    (location.search ? '&' : '?') +
    '__lcp_raw=1'
  fetch(url, { credentials: 'same-origin' })
    .then(function (response) {
      return response.text()
    })
    .then(function (html) {
      var doc = new DOMParser().parseFromString(html, 'text/html')
      var nodes = doc.querySelectorAll('script')
      for (var i = 0; i < nodes.length; i++) {
        var node = nodes[i]
        if (node.type === 'application/ld+json' || (node.src && node.src.indexOf('/lcp-boot.js') !== -1)) continue
        var script = document.createElement('script')
        if (node.src) {
          script.src = node.src
          script.async = false
        } else {
          script.textContent = node.textContent
        }
        document.body.appendChild(script)
      }
    })
})()
