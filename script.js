
const boton = document.createElement("button");

boton.innerHTML = "⬆";

document.body.appendChild(boton);


boton.style.position = "fixed";
boton.style.bottom = "20px";
boton.style.right = "20px";
boton.style.padding = "10px 15px";
boton.style.border = "none";
boton.style.borderRadius = "50%";
boton.style.background = "#0d6efd";
boton.style.color = "white";
boton.style.cursor = "pointer";
boton.style.display = "none";

window.addEventListener("scroll", function(){

    if(window.scrollY > 300){
        boton.style.display = "block";
    }else{
        boton.style.display = "none";
    }

});


boton.addEventListener("click", function(){

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});


const tarjetas = document.querySelectorAll("#galeria .tarjeta");

tarjetas.forEach(function(tarjeta){

    tarjeta.addEventListener("click", function(){

        alert("Has seleccionado: " + tarjeta.innerText);

    });

});