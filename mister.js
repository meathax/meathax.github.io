const views = [...document.querySelectorAll('.views button')]
const search = document.querySelector('.search input')
const list = document.querySelector('.catalogue')
const statusLine = document.querySelector('.result')
const repo = 'https://github.com/meathax/meatcores/blob/main/_Arcade/'
const normalize = text => text.toLowerCase().replace(/[^a-z0-9]/g, '')

const cores = arcadeCores.map(([name, ...builds]) => ({
  name, builds, id:builds[0].replace(/_\d{8}[a-z]?$/i, ''),
  keywords:normalize([name, ...builds].join(' '))
}))
const games = []
const variants = []
for (const [path, id, year] of arcadeEntries) {
  const name = path.split('/').pop()
  const core = cores.find(item => item.id === id)
  const keywords = normalize([name, year, id, core?.name].join(' '))
  const group = path.includes('_alternative') ? variants : games
  group.push({name, path, year, id, keywords})
  if (core) core.keywords += ' ' + normalize(name)
}
const groups = [games, cores, variants]
let active = 0

function link(label, file) {
  const anchor = document.createElement('a')
  anchor.href = repo + file.split('/').map(encodeURIComponent).join('/')
  anchor.textContent = label
  return anchor
}

function row(item) {
  const li = document.createElement('li')
  if (item.builds) {
    const latest = item.builds.at(-1)
    const anchor = link(item.name, 'cores/Arcade-' + latest + '.rbf')
    anchor.title = 'Arcade-' + latest + '.rbf'
    li.append(anchor)
    for (const build of item.builds.slice(0, -1)) {
      const previous = link('Earlier build', 'cores/Arcade-' + build + '.rbf')
      previous.title = 'Arcade-' + build + '.rbf'
      li.append(previous)
    }
  } else {
    const anchor = link(item.name, '_Meatcores/' + item.path + '.mra')
    anchor.title = item.name + ' · ' + item.id
    const year = document.createElement('small')
    year.textContent = item.year
    anchor.append(year)
    li.append(anchor)
  }
  return li
}

function render() {
  const words = search.value.toLowerCase().split(/\s+/).map(normalize).filter(Boolean)
  const matches = groups.map(group => group.filter(item =>
    words.every(word => item.keywords.includes(word))))
  views.forEach((view, i) => {
    view.setAttribute('aria-pressed', i === active)
    view.querySelector('span').textContent = matches[i].length
  })
  const category = views[active].firstChild.textContent.trim()
  const items = matches[active]
  list.setAttribute('aria-label', category)
  list.replaceChildren(...items.map(row))
  statusLine.classList.toggle('empty', !items.length)
  statusLine.textContent = items.length ? items.length + ' ' + category.toLowerCase()
    : 'No matching ' + category.toLowerCase() + '. Try another name or clear the search.'
}

views.forEach((view, i) => view.addEventListener('click', () => {
  active = i
  render()
}))
search.addEventListener('input', render)
render()
