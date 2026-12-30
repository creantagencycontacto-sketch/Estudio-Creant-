import type { Marca } from "./tipos";

import mAstegiano from "@/assets/marcas/astegiano.png";
import asLogo from "@/assets/marcas/aplicaciones/aste-logo.png";
import asIso from "@/assets/marcas/aplicaciones/aste-isologo.png";
import asBarro from "@/assets/marcas/aplicaciones/aste-barro.webp";
import asMixer from "@/assets/marcas/aplicaciones/aste-mixer.webp";
import asTransporte from "@/assets/marcas/aplicaciones/aste-transporte.webp";
import asCampo from "@/assets/marcas/aplicaciones/aste-campo.webp";

export const astegiano: Marca = {
  nombre: "Astegiano", logo: mAstegiano, rubro: "Neumáticos",
  proporcion: 0.74,
  concepto: "La marca dentro de la banda de rodamiento",
  paleta: ["#FFED00", "#151912", "#A6A6A6"],
  fondo: "#151912", tinta: "#FFFFFF", colorLogo: "#FFED00",
  logos: [asLogo, asIso],
  relato: "El isotipo es una A dentro de anillos concéntricos que leen como la banda de un neumático. Amarillo y negro, la combinación del rubro, usada con orden: en un mercado donde todos gritan, la marca gana por estar mejor construida, no por gritar más fuerte.",
  bloques: [
    {
      titulo: "La marca en la calle", columnas: 4,
      piezas: [
        { src: asBarro, pie: "«En el barro»" },
        { src: asMixer, pie: "Neumáticos para mixer" },
        { src: asTransporte, pie: "Línea de transporte" },
        { src: asCampo, pie: "«Fuerza en el campo»" },
      ],
    },
  ],
};
