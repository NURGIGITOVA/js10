// const sun = document.querySelector('#sun')
// const moon = document.querySelector('#moon')
// const body = document.querySelector('body')

// moon.onclick = function () {
//   body.style.backgroundColor = 'black'
//   body.style.color = 'white'
// }

// sun.onclick = function () {
//   body.style.backgroundColor = 'white'
//   body.style.color = 'black'
// }

 const btn = document.querySelector('#btn')

 btn.onclick = function () {
   alert('кнопка нажата')
  }

 btn.addEventListener('click', () => {
  alert('кнопка нажата')
})

 btn.addEventListener('mouseover', () => {
   btn.style.backgroundColor = 'green'
 })

 btn.addEventListener('mouseout', () => {
  btn.style.backgroundColor = ''
 })

 const list = document.querySelector('#list') //ul
 const add = document.querySelector('#add')

 add.addEventListener('click', () => {
   const newEl = document.createElement('li')
   const newBtn = document.createElement('button')
   newEl.innerText = 'Я появился'
   newBtn.innerText = 'Delete'
 newEl.append(newBtn)
  list.append(newEl)
})

 const del = document.querySelector('#del')

 del.addEventListener('click', () => {
   newEl.remove()
 })

     function addItem() {
       let li = document.createElement("li");
       li.innerHTML = 'Я появился <button onclick="this.parentElement.remove()">Delete</button>';
      document.getElementById("list").appendChild(li);
     }

const input = document.getElementById("input");
const output = document.getElementById("output");
const btnCopy = document.getElementById("btnCopy");
const btnOutput = document.getElementById("btnOutput");

input.addEventListener("input", function() {
  const value = input.value.trim();
  output.textContent = value;
});

btnCopy.addEventListener("click", function() {
  const value = input.value.trim();
  btnOutput.textContent = value;
  input.value = "";
  output.textContent = "";
});
