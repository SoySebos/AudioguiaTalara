// ==========================
// SUPABASE
// ==========================

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabaseUrl = "https://azoulorgxeuhepboaybe.supabase.co";
const supabaseKey = "sb_publishable_8RmGc4AOFoSg9Dx_eLTKIQ_CL3hysFf";

export const supabase = createClient(
    supabaseUrl,
    supabaseKey
);

// SUBIR IMAGEN
export async function subirImagen(imagen){

    const nombre = Date.now() + "_" + imagen.name;

    const { error } = await supabase.storage
        .from("audioguias")
        .upload("imagenes/" + nombre, imagen);

    console.log(error);

    if(error){
        throw error;
    }

    const { data } = supabase.storage
        .from("audioguias")
        .getPublicUrl("imagenes/" + nombre);

    return data.publicUrl;
}

// SUBIR AUDIO
export async function subirAudio(audio){

    const nombre = Date.now() + "_" + audio.name;

    const { error } = await supabase.storage
        .from("audioguias")
        .upload("audios/" + nombre, audio);

    console.log(error);

    if(error){
        throw error;
    }

    const { data } = supabase.storage
        .from("audioguias")
        .getPublicUrl("audios/" + nombre);

    return data.publicUrl;
}