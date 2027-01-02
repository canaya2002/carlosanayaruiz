(function () {
  if (window.__lcpBooted) return
  window.__lcpBooted = true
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
      var found = doc.querySelectorAll('script')
      var nodes = []
      var runtime = null
      for (var i = 0; i < found.length; i++) {
        var node = found[i]
        var href = node.getAttribute('src') || ''
        if (href.indexOf('/turbopack-') !== -1) runtime = node
        else nodes.push(node)
      }
      if (runtime) nodes.unshift(runtime)
      var index = 0
      function chunkSrc(node) {
        // Turbopack resuelve el chunk con getAttribute("src"). Si aquí se
        // copia la propiedad .src, el navegador la vuelve absoluta y el
        // runtime espera /_next/... mientras el script registra https://...
        // La hidratación no arranca y no hay error de consola.
        var attr = node.getAttribute('src') || ''
        if (attr.indexOf('http') === 0) {
          try {
            return new URL(attr).pathname
          } catch {
            return attr
          }
        }
        return attr
      }
      function next() {
        if (index >= nodes.length) {
          finish()
          return
        }
        var current = nodes[index++]
        var src = chunkSrc(current)
        if (
          current.type === 'application/ld+json' ||
          current.noModule ||
          !src ||
          src.indexOf('/lcp-boot.js') !== -1
        ) {
          next()
          return
        }
        var script = document.createElement('script')
        if (current.id) script.id = current.id
        script.src = src
        script.onload = next
        script.onerror = next
        document.body.appendChild(script)
      }
      function finish() {
        var boot = document.getElementById('_R_')
        var match = boot && boot.textContent.match(/"otherChunks":\[(.*?)\]/)
        // Vercel sirve static/immutable/chunks. next start sirve static/chunks.
        // El patrón viejo solo veía el segundo, así que en producción no
        // reinyectaba el arranque y __lcpReady quedaba en true sin React.
        var chunks = match ? match[1].match(/static\/(?:immutable\/)?chunks\/[^"]+/g) || [] : []
        var pending = chunks.length
        function ready() {
          window.__lcpReady = true
          var hero = document.querySelector('img.v8-hero-cut[data-hero-fallback]')
          if (hero && !hero.getAttribute('src') && window.matchMedia('(max-width: 759px)').matches) {
            hero.src = hero.getAttribute('data-hero-fallback') || ''
          }
        }
        if (!pending) {
          ready()
          return
        }
        chunks.forEach(function (chunk) {
          var script = document.createElement('script')
          script.src = '/_next/' + chunk
          script.onload = script.onerror = function () {
            pending -= 1
            if (!pending) ready()
          }
          document.body.appendChild(script)
        })
      }
      next()
    })
})()
