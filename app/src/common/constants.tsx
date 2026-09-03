import type { 
  ContactInfo, 
  Media, 
  Feature,
  Testimonial
} from "../types/type"
import { FbIcon } from "../components/footer/fb-icon"
import { XIcon } from "../components/footer/x-icon"
import { InstaIcon } from "../components/footer/insta-icon"


//----------- Constantes del footer ------------
export const contactInfo: ContactInfo[] = [
  {
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua',
    urlImg: '/images/icon-location.svg',
    alt: 'location'
  },
  {
    text: '+1-543-123-4567',
    urlImg: '/images/icon-phone.svg',
    alt: 'phone'
  },
  {
    text: 'example@fylo.com',
    urlImg: '/images/icon-email.svg',
    alt: 'email'
  }
]

export const pages: string[] = [
  'Sobre Nosotros',
  'Trabajo',
  'Press',
  'Blog'
]

export const terms: string[] = [
  'Contactanos',
  'Terminos',
  'Privacidad'
]

export const medias: Media[] = [
  {
    text: 'Facebook',
    icon: <FbIcon />
  },
  {
    text: 'X',
    icon: <XIcon />
  },
  {
    text: 'Instagram',
    icon: <InstaIcon />
  },
]

//------------- Constantes de features -----------------
//Aca se crea cada seccion del la pagina 4 en total
export const features: Feature[] = [
    {
        title: "Accede a tus archivos desde cualquier lugar",
        description: "La posibilidad de utilizar un teléfono inteligente, una tableta o una computadora para acceder a su cuenta significa que sus archivos le acompañan a todas partes.",
        iconUrl: "/images/icon-access-anywhere.svg"
    },
    {
        title: "Seguridad en la que puede confiar",
        description: "La autenticación de dos factores y el cifrado controlado por el usuario son solo algunas de las funciones de seguridad que ofrecemos para ayudar a proteger sus archivos.",
        iconUrl: "/images/icon-security.svg"
    },
    {
        title: "Colaboración en tiempo real",
        description: "Con Fylo, puede compartir archivos y carpetas con amigos, familiares y colegas para obtener comentarios en tiempo real y trabajar juntos de manera eficiente.",
        iconUrl: "/images/icon-collaboration.svg"
    },
    {
        title: "Guarda cualquier tipo de archivo",
        description: "Ya sea que compartas fotos de tus vacaciones o documentos de trabajo, Fylo tiene la solución, permitiendo almacenar y compartir de forma segura todo tipo de archivos.",
        iconUrl: "/images/icon-any-file.svg"
    }

]

//---------------------------- Constantes de Testimonials ---------------------------
export const testimonials: Testimonial[] = [
    {
        name: 'Satish Patel',
        role: 'Fundador y CEO, Huddle',
        image: '/images/profile-1.jpg',
        quote: 'Fylo ha mejorado la productividad de nuestro equipo en un orden de magnitud. Desde que hicimos el cambio, nuestro equipo se ha convertido en una máquina de colaboración perfectamente engrasada.'
    },
    {
        name: ' Bruce McKenzie',
        role: 'Fundador y CEO, Huddle',
        image: '/images/profile-2.jpg',
        quote: 'Fylo ha mejorado la productividad de nuestro equipo en un orden de magnitud. Desde que hicimos el cambio, nuestro equipo se ha convertido en una máquina de colaboración perfectamente engrasada.'
    },
    {
        name: 'Iva Boyd',
        role: 'Fundador y CEO, Huddle',
        image: '/images/profile-3.jpg',
        quote: 'Fylo ha mejorado la productividad de nuestro equipo en un orden de magnitud. Desde que hicimos el cambio, nuestro equipo se ha convertido en una máquina de colaboración perfectamente engrasada.'
    },

]