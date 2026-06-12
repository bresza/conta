//----------MENU DOS CARDS--------------
var btnEntrada = document.getElementById("entrada");
var btnSaida = document.getElementById("saida");
var cardEntrada = document.querySelector(".cardentrada");
var cardSaida = document.querySelector(".cardsaida");
var saldototal = document.getElementById("Saldo");
var valor = document.getElementById("v");
//---------- CAMPOS DOS SALDOS--------------
var saldoTopo = document.getElementById("saldotopo");
var saldoEntrada = document.getElementById("saldoentrada");
var saldoSaida = document.getElementById("saldosaida");
var btnConfEntrada = document.getElementById("confentrada");
var btnConfSaida = document.getElementById("confsaida");


var saldoTotal = 0;


btnEntrada.addEventListener("click", exibirEntrada);
btnSaida.addEventListener("click", exibirSaida);

function exibirEntrada() { 
    cardEntrada.style.display = "block";
    cardSaida.style.display = "none";  
}
function exibirSaida() { 
    cardEntrada.style.display = "none";
    cardSaida.style.display = "block";
}

function depositar(){
    saldoTotal = parseFloat(saldoTotal) + parseFloat(entrada);
    atualizarSaldos();
}
function sacar() {}
function atualizarSaldos() {
    saldoTopo.innerHTML = saldoTotal;
    saldoEntrada.innerHTML = saldoTotal;
    saldoSaida.innerHTML = saldoTotal;
}
