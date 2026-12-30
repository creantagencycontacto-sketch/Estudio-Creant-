import type { Marca } from "./tipos";

import mResistencia from "@/assets/marcas/resistencia.png";
import resLogo from "@/assets/marcas/aplicaciones/res-logo.png";
import resSello from "@/assets/marcas/aplicaciones/res-sello.png";
import resBuzo from "@/assets/marcas/aplicaciones/res-buzo.webp";
import resAtleta from "@/assets/marcas/aplicaciones/res-atleta.webp";
import resGrupo from "@/assets/marcas/aplicaciones/res-grupo.webp";

export const resistencia: Marca = {
  nombre: "Resistencia", logo: mResistencia, rubro: "Indumentaria deportiva",
  proporcion: 1,
  concepto: "Dos colores, cero decoración",
  paleta: ["#C4FF00", "#0A0A0A", "#FFFFFF"],
  fondo: "#0A0A0A", tinta: "#FFFFFF", colorLogo: "#C4FF00",
  logos: [resLogo, resSello],
  relato: "Ropa deportiva para gente que entrena de verdad, no para modelos de catálogo. Por eso el sistema es negro y lima: dos colores y todo contraste. La R dentro del círculo funciona como sello — se borda, se estampa y se imprime chica en la etiqueta sin perder nada.",
  bloques: [
    {
      titulo: "Diseños de muestra", columnas: 3,
      piezas: [
        { src: resBuzo, pie: "La prenda estampada" },
        { src: resAtleta, pie: "La marca sobre la foto" },
        { src: resGrupo, pie: "Pieza de campaña" },
      ],
    },
  ],
};
