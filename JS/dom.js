//DOM
//document.getElementById()
let c=document.getElementById("h11")
c.style.backgroundColor="purple"
c.style.color="white"
c.style.textAlign="center"


// document.getElementsByClassName()
let a=document.getElementsByClassName("c1")
for(let i=0;i<a.length;i++){
    a[0].style.color="red"
    a[1].style.backgroundColor="orange"
    a[i].style.fontStyle="italic"
}

// document.getElementsByTagName()
let b=document.getElementsByTagName("span")
for(let j=0;j<b.length;j++){
    b[0].style.color="orange"
    b[1].style.color="red"
    b[2].style.color="brown"
}



// document.querySelector()
let button = document.querySelector("#btn");

button.addEventListener("click", function() {
  // Loop through items using for loop
  for (let i = 1; i <= 3; i++) {
    // Select each item by nth-child inside #container
    let item = document.querySelector(`#container .item:nth-child(${i})`);
    item.style.color = "blue";
    item.textContent = `Item ${i} changed!`;
  }
});


// document.querySelectorAll()

// Select all divs with class "box"
let boxes = document.getElementsByClassName("box");

// Loop through each div
for (let i = 0; i < boxes.length; i++) {
  boxes[i].style.backgroundColor = "lightblue";
  boxes[i].style.padding = "10px";
  boxes[i].textContent = `Box ${i + 1} changed!`;
}
