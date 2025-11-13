//creo due variabili, una per la lampadina e una per il bottone

const  bulb= document.getElementById('bulb');
const button= document.getElementById('button');

//creo una variabile booleana per tenere traccia dello stato della lampadina

let isOff = true;

//creo un evento, se true allora la lampafina viene accesa, false altrimenti
button.addEventListener("click", function() {

    if(isOff){
        bulb.src = '/img/yellow_lamp.png'
        button.innerText = 'Spegni'
        isOff = false
    }else {
        bulb.src = '/img/white_lamp.png'
        button.innerText = 'Accendi'
        isOff = true
    }
})

