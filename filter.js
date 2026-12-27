const form = document.querySelector('form')
const rows = [...document.querySelectorAll('[data-test]')]
function filter() {
  const terms = form.querySelector('input').value.toLowerCase().trim().split(/\s+/)
  let n = 0
  for (const row of rows) {
    row.hidden = !terms.every(term => row.textContent.toLowerCase().includes(term))
    if (!row.hidden) n++
  }
  form.querySelector('output').textContent = n ? n + (n === 1 ? ' report' : ' reports') : 'No matches. Try another game or graphics API.'
}
form.hidden = false
form.addEventListener('input', filter)
form.addEventListener('submit', event => event.preventDefault())
filter()
