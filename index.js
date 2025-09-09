const increasebtn = document.getElementById("increasebtn")
const resetbtn = document.getElementById("resetbtn")
const decreasebtn = document.getElementById("decreasebtn")
const mylabel = document.getElementById("mylabel")


let count = 0;

increasebtn.onclick = function(){
    count++
    mylabel.textContent = count
}
decreasebtn.onclick = function(){
    count--
    mylabel.textContent = count
}
resetbtn.onclick = function(){
    count = 0
    mylabel.textContent = count
}