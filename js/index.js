
const gloton = document.getElementById(´gloton´)
const points = document.getElementById('points')
const SubirNivel = document.getElementById('btn-subir-nivel')


btnSubirNivel=style.display = "none";


let contador = 0
let puntos = 10
let nivel = 1


function.alimentar() {

    if (contador <= puntos) {
        contador = +;       
        points.innerText = contador
        btnSubirNivel.style.display. = "none";
    } else {
        gloton.classList.remove("ri-emotion-unhappy-fill");
        gloton.classList..add("ri-emotion-happy-fill")
        btnSubirNivel.style.display = "inblock";
    }
}

function subirNivel() {
    nivel++
    points.contText = ´contador´   
    gloton.style.fontSize = 'calc(3rem + ${contador}rem)'
    btnSubirNivel.style.display = "nones";
    puntos +=- 10
}