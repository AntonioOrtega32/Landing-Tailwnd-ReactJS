import type { JSX } from "react";


//-------------- Interface de footer -----------------
export interface ContactInfo {
  text: string,
  urlImg: string,
  alt: string;
}

export interface Media {
  text: string,
  icon: JSX.Element
}

//----------------- Interface de features -------------------------
//Crear el objeto para las imegens titulo y descripcion
export interface Feature {
    title: string;
    description: string;
    iconUrl: string;
}

//---------------- Interface de Testimonials ----------------------------
export interface Testimonial{
    name: string;
    role: String;
    image: string;
    quote: string;
}



