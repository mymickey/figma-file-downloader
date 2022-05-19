window.onload = function () {
  fetchRencet()
}

function fetchRencet() {
  fetch("https://www.figma.com/api/recent_files?org_id=null")
  .then(r =>{
    return r.json()
  })
  .then(console.log)
  .catch(console.error)
}