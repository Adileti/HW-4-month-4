function getData() {
  fetch("https://fakestoreapi.com/products/")
    .then(r => r.json())
    .then(d => console.log("GET:", d));
}

function sendData() {
  fetch("https://fakestoreapi.com/products/", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ title: "Aydemi" })
  })
    .then(r => r.json())
    .then(d => console.log("POST:", d));
}