/* 首页手写标题。笔迹和循环动画由 /anim/hello.html 中的 SVG 统一定义。 */
(function () {
  const info = document.getElementById('site-info')
  if (!info || info.querySelector('.hero-hello')) return

  const holder = document.createElement('div')
  holder.className = 'hero-hello'
  info.prepend(holder)

  fetch('/anim/hello.html?v=3')
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status)
      return res.text()
    })
    .then(function (html) {
      const doc = new DOMParser().parseFromString(html, 'text/html')
      const svg = doc.querySelector('svg')
      if (!svg) throw new Error('没找到 SVG')
      holder.appendChild(svg)

      // 滚出首屏后暂停描边，回到首屏从原位置续写。
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function ([entry]) {
          svg.classList.toggle('hello-paused', !entry.isIntersecting)
        })
        observer.observe(holder)
      }
    })
    .catch(function (err) {
      console.error('[hero-hello]', err)
      holder.remove()
      // 覆盖 custom.css 中首屏防闪烁的 display: none。
      const title = info.querySelector('#site-title')
      if (title) title.style.display = 'block'
    })
})()
