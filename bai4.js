let box = document.querySelectorAll(".box");
box.forEach((box)=>{
box.addEventListener("mouseover", function(){
if (box.classList.contains("yellow")) {
      document.body.style.backgroundColor = "yellow";
    }


 if (box.classList.contains("green")) {
      document.body.style.backgroundColor = "green";
    }

    if (box.classList.contains("purple")) {
      document.body.style.backgroundColor = "purple";
    }
  });
});