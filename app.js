import { subirImagen, subirAudio } from "./supabase.js";
import { guardarAudioguia, obtenerAudioguias, eliminarAudioguia } from "./firebase.js";

// ===========================
// AUDIOGUÍA TALARA
// app.js
// ===========================

// Contraseña
const PASSWORD = "260426";

// Botones
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menuLateral");
const cerrarMenu = document.getElementById("cerrarMenu");

const ajustesBtn = document.getElementById("ajustesBtn");

const loginModal = document.getElementById("loginModal");

const cancelar = document.getElementById("cancelar");

const entrar = document.getElementById("entrar");

const password = document.getElementById("password");

const errorLogin = document.getElementById("errorLogin");

const panelAdmin = document.getElementById("panelAdmin");

const cerrarPanel = document.getElementById("cerrarPanel");

const formularioAudioguia = document.getElementById("formularioAudioguia");

const nuevoAudioguia = document.getElementById("nuevoAudioguia");

const administrarAudioguias = document.getElementById("administrarAudioguias");

const buscar = document.getElementById("buscar");

// ===========================
// Abrir menú
// ===========================

menuBtn.onclick = () => {

    menu.classList.add("activo");

};

// ===========================
// Cerrar menú
// ===========================

cerrarMenu.onclick = () => {

    menu.classList.remove("activo");

};

// ===========================
// Abrir ajustes
// ===========================

ajustesBtn.onclick = () => {

    loginModal.classList.add("activo");

};

// ===========================
// Cancelar login
// ===========================

cancelar.onclick = () => {

    loginModal.classList.remove("activo");

    password.value="";

    errorLogin.textContent="";

};

// ===========================
// Entrar
// ===========================

entrar.onclick = () => {

    if(password.value===PASSWORD){

    loginModal.classList.remove("activo");

    menu.classList.remove("activo");

    panelAdmin.classList.add("activo");

formularioAudioguia.style.display = "none";

cargarAudioguias();

password.value="";

errorLogin.textContent="";

}

};

// ===========================
// Cerrar panel
// ===========================

cerrarPanel.onclick = ()=>{
    panelAdmin.classList.remove("activo");
    cargarAudioguias();
};

nuevoAudioguia.onclick = () => {

    modoAdmin = false;

    formularioAudioguia.style.display = "block";

};

administrarAudioguias.onclick = () => {

    modoAdmin = true;

    formularioAudioguia.style.display = "none";

    cargarAudioguias();

};

// ===========================
// SUBIR AUDIOGUÍA
// ===========================

const subirBtn = document.getElementById("subirAudioguia");

subirBtn.onclick = async () => {

    const titulo = document.getElementById("titulo").value.trim();

    const descripcion = document.getElementById("descripcion").value.trim();

    const imagen = document.getElementById("imagen").files[0];

    const audio = document.getElementById("audio").files[0];

    if(!titulo || !descripcion || !imagen || !audio){

        alert("Completa todos los campos.");

        return;

    }

    try{

    subirBtn.disabled = true;

    subirBtn.textContent = "Subiendo...";

    const urlImagen = await subirImagen(imagen);

    const urlAudio = await subirAudio(audio);

    await guardarAudioguia({

        titulo,
        descripcion,
        imagen: urlImagen,
        audio: urlAudio

    });

    alert("✅ Audioguía subida correctamente.");
    await cargarAudioguias();

    document.getElementById("titulo").value = "";
    document.getElementById("descripcion").value = "";
    document.getElementById("imagen").value = "";
    document.getElementById("audio").value = "";

} catch(error){

    console.error(error);

    alert(JSON.stringify(error));

} finally {

    subirBtn.disabled = false;

    subirBtn.textContent = "Subir Audioguía";

}

};
// ===========================
// MOSTRAR AUDIOGUÍAS
// ===========================

const contenedor = document.getElementById("contenedorAudioguias");

let audioguias = [];
let modoAdmin = false;
async function cargarAudioguias(){

    contenedor.innerHTML = "";

    audioguias = await obtenerAudioguias();

    const texto = buscar.value.toLowerCase();

audioguias
    .filter(item =>
        item.titulo.toLowerCase().includes(texto) ||
        item.descripcion.toLowerCase().includes(texto)
    )
    .forEach(item => {

        const tarjeta = document.createElement("div");
        tarjeta.className = "card";

        tarjeta.innerHTML = `
    <img src="${item.imagen}" alt="${item.titulo}">

    <div class="info">
        <h3>${item.titulo}</h3>
        <p>${item.descripcion}</p>
        <button>▶ Escuchar</button>
    </div>
`;

        tarjeta.querySelector("button").onclick = () => {

            document.getElementById("player").src = item.audio;

            document.getElementById("tituloActual").textContent = item.titulo;

            document.getElementById("player").play();

        };

        if (modoAdmin) {

    const btnEliminar = document.createElement("button");

    btnEliminar.textContent = "🗑 Eliminar";

    btnEliminar.style.background = "#d9534f";

    btnEliminar.style.marginTop = "10px";

    btnEliminar.onclick = async () => {

        if (confirm("¿Eliminar esta audioguía?")) {

            await eliminarAudioguia(item.id);

            cargarAudioguias();

        }

    };

    tarjeta.querySelector(".info").appendChild(btnEliminar);

}

        contenedor.appendChild(tarjeta);

    });

}

cargarAudioguias();

buscar.oninput = () => {
    cargarAudioguias();
};