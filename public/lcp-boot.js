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
        if (node.src && node.src.indexOf('/turbopack-') !== -1) runtime = node
        else nodes.push(node)
      }
      if (runtime) nodes.unshift(runtime)
      var index = 0
      function next() {
        if (index >= nodes.length) {
          finish()
          return
        }
        var current = nodes[index++]
        if (
          current.type === 'application/ld+json' ||
          current.noModule ||
          !current.src ||
          current.src.indexOf('/lcp-boot.js') !== -1
        ) {
          next()
          return
        }
        var script = document.createElement('script')
        if (current.id) script.id = current.id
        if (current.src) {
          script.src = current.src
          script.onload = next
          script.onerror = next
          document.body.appendChild(script)
        } else {
          script.textContent = current.textContent
          document.body.appendChild(script)
          next()
        }
      }
      function finish() {
        var boot = document.getElementById('_R_')
        var match = boot && boot.textContent.match(/"otherChunks":\[(.*?)\]/)
        var chunks = match ? match[1].match(/static\/chunks\/[^"]+/g) || [] : []
        var pending = chunks.length
        if (!pending) {
          window.__lcpReady = true
          return
        }
        chunks.forEach(function (chunk) {
          var script = document.createElement('script')
          script.src = '/_next/' + chunk
          script.onload = script.onerror = function () {
            pending -= 1
            if (!pending) {
              window.__lcpReady = true
              var hero = document.querySelector('img.v8-hero-cut[data-hero-fallback]')
              if (hero && !hero.getAttribute('src') && window.matchMedia('(max-width: 759px)').matches) {
                hero.src = hero.getAttribute('data-hero-fallback') || ''
              }
            }
          }
          document.body.appendChild(script)
        })
      }
      next()
    })
})()
