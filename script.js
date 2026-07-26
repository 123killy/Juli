// =========================
// MÚSICA
// =========================

const musica = document.getElementById("musica");

// =========================
// INICIO
// =========================

function empezar(){

    document.getElementById("inicio").classList.add("oculto");

    document.getElementById("historia").classList.remove("oculto");

    if(musica){

        musica.play().catch(()=>{});

    }

}

// =========================
// IR A LA CARTA
// =========================

function mostrarCarta(){

    document.getElementById("historia").classList.add("oculto");

    document.getElementById("carta").classList.remove("oculto");

}

// =========================
// CARTA
// =========================

const carta = `Mi Juli ❤️

No sabía cómo hacerte un regalo diferente.

Así que decidí crear esta pequeña página para ti.

Quizás no sea el regalo más caro del mundo,
pero está hecha con mucho cariño.

Gracias por hacerme sonreír.

Gracias por confiar en mí.

Gracias por acompañarme.

Me encanta jugar contigo,
hablar contigo,
ver anime contigo
y crear recuerdos a tu lado.

Quiero seguir creciendo contigo
y construir muchísimos momentos más.

Nunca olvides lo importante que eres para mí.

Te amo muchísimo ❤️

Con amor...

Killyan ❤️`;

function abrirCarta(){

    const sobre = document.querySelector(".sobre");

    sobre.classList.add("abierto");

    const papel = document.getElementById("papel");

    papel.classList.remove("oculto");

    const texto = document.getElementById("textoCarta");

    texto.innerHTML = "";

    let i = 0;

    const escribir = setInterval(()=>{

        texto.innerHTML = carta.substring(0,i).replace(/\n/g,"<br>");

        i++;

        if(i > carta.length){

            clearInterval(escribir);

        }

    },30);

}

// =========================
// PASAR A RAZONES
// =========================

function mostrarRazones(){

    document.getElementById("carta").classList.add("oculto");

    document.getElementById("razones").classList.remove("oculto");

}// =========================
// 20 RAZONES
// =========================

const razones = [

"Porque siempre me haces sonreír ❤️",
"Porque confío en ti.",
"Porque eres muy bonita ❤️",
"Porque me escuchas.",
"Porque me aceptas como soy.",
"Porque contigo puedo ser yo mismo.",
"Porque amo jugar contigo.",
"Porque me encanta ver anime contigo.",
"Porque siempre estás en mi mente.",
"Porque haces mis días mejores.",
"Porque eres muy tierna.",
"Porque me haces sentir especial.",
"Porque me apoyas.",
"Porque me haces reír.",
"Porque me encanta hablar contigo.",
"Porque eres mi lugar seguro.",
"Porque me haces feliz.",
"Porque eres mi persona favorita.",
"Porque quiero cumplir muchos sueños contigo.",
"Porque simplemente... te amo ❤️"

];

let indice = 0;

function mostrarRazon(){

    document.getElementById("razon").innerHTML = razones[indice];

    indice++;

    if(indice >= razones.length){

        indice = 0;

    }

}

// =========================
// CONTADOR
// =========================

function mostrarContador(){

    document.getElementById("razones").classList.add("oculto");

    document.getElementById("contador").classList.remove("oculto");

}

const fechaInicio = new Date("2025-10-22T00:00:00");

setInterval(()=>{

    const ahora = new Date();

    const diferencia = ahora - fechaInicio;

    const dias = Math.floor(diferencia / (1000*60*60*24));

    const horas = Math.floor((diferencia/(1000*60*60))%24);

    const minutos = Math.floor((diferencia/(1000*60))%60);

    const segundos = Math.floor((diferencia/1000)%60);

    document.getElementById("dias").innerHTML = dias;
    document.getElementById("horas").innerHTML = horas;
    document.getElementById("minutos").innerHTML = minutos;
    document.getElementById("segundos").innerHTML = segundos;

},1000);

// =========================
// JUEGO
// =========================

function mostrarJuego(){

    document.getElementById("contador").classList.add("oculto");

    document.getElementById("juego").classList.remove("oculto");

}

function perdiste(){

    alert("😜 Ese regalo estaba vacío. ¡Inténtalo otra vez!");

}

function ganaste(){

    alert("❤️ ¡Encontraste el regalo! ❤️");

    document.getElementById("juego").classList.add("oculto");

    document.getElementById("final").classList.remove("oculto");

}