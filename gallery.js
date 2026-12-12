const menu = document.querySelector('details')
const viewer = document.querySelector('dialog')
const items = [...document.querySelectorAll('section a')]
const [previous, next, closeButton] = viewer.querySelectorAll('button')
let index = 0

function show(position) {
  index = (position + items.length) % items.length
  const image = viewer.querySelector('img')
  image.src = items[index].href
  image.alt = items[index].firstElementChild.alt
  viewer.querySelector('output').textContent = (index + 1) + ' / ' + items.length
}

items.forEach((item, i) => item.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey) return
  event.preventDefault()
  show(i)
  viewer.showModal()
}))
previous.onclick = () => show(index - 1)
next.onclick = () => show(index + 1)
closeButton.onclick = () => viewer.close()
viewer.onclick = event => {
  if (event.target === viewer) viewer.close()
}
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) menu.open = false
})
document.addEventListener('keydown', event => {
  if (menu.open && event.key === 'Escape') {
    menu.open = false
    menu.querySelector('summary').focus()
  }
  if (!viewer.open) return
  if (event.key === 'ArrowLeft') show(index - 1)
  if (event.key === 'ArrowRight') show(index + 1)
})
