import type { Marca } from "./tipos";

import mMagna from "@/assets/marcas/magna.png";
import magLogo from "@/assets/marcas/aplicaciones/mag-logo.png";
import magCirculo from "@/assets/marcas/aplicaciones/mag-circulo.png";
import magRojo from "@/assets/marcas/aplicaciones/mag-rojo.webp";
import magNegro from "@/assets/marcas/aplicaciones/mag-negro.webp";
import magBlanco from "@/assets/marcas/aplicaciones/mag-blanco.webp";

export const magna: Marca = {
  nombre: "Magna Fitness", logo: mMagna, rubro: "Indumentaria femenina",
  proporcion: 0.91,
  concepto: "Magna significa «fuera de lo común»",
  paleta: ["#D90416", "#F2949C", "#F2F2F2"],
  fondo: "#F2F2F2", tinta: "#1A1A1A", colorLogo: "#D90416",
  logos: [magLogo, magCirculo],
  relato: "El nombre define la marca y el monograma lo sintetiza. Ropa para mujeres que entrenan en serio y necesitan que la prenda no las estorbe. El monograma se usa solo cuando el nombre completo no entra: perfil, etiqueta, botón.",
  bloques: [
    {
      titulo: "Las tres versiones", columnas: 3,
      piezas: [
        { src: magRojo, pie: "Sobre el rojo de marca" },
        { src: magNegro, pie: "Sobre negro" },
        { src: magBlanco, pie: "El monograma solo" },
      ],
    },
  ],
};
