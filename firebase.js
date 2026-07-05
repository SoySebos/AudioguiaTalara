// ============================
// FIREBASE
// ============================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js";

import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc
} from "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";

// CONFIGURACIÓN

const firebaseConfig = {

    apiKey: "AIzaSyDoLBEOayqyP2HOKobq9qJb5X16NdoC0oU",

    authDomain: "audioguias-talara.firebaseapp.com",

    projectId: "audioguias-talara",

    storageBucket: "audioguias-talara.firebasestorage.app",

    messagingSenderId: "226193431967",

    appId: "1:226193431967:web:d1ce497c99e378753071aa"

};

// Inicializar

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

// ============================
// GUARDAR AUDIOGUIA
// ============================

export async function guardarAudioguia(datos){

    try{

        await addDoc(
            collection(db,"audioguias"),
            datos
        );

        alert("Audioguía guardada correctamente.");

    }catch(error){

        console.error(error);

        alert("Error al guardar.");

    }

}

// ============================
// LEER AUDIOGUIAS
// ============================

export async function obtenerAudioguias(){

    const lista=[];

    const consulta=await getDocs(
        collection(db,"audioguias")
    );

    consulta.forEach(doc=>{

        lista.push({
            id:doc.id,
            ...doc.data()
        });

    });

    return lista;

}

// ============================
// ELIMINAR AUDIOGUÍA
// ============================

export async function eliminarAudioguia(id) {

    try {

        await deleteDoc(doc(db, "audioguias", id));

    } catch (error) {

        console.error(error);

        alert("Error al eliminar.");

    }

}