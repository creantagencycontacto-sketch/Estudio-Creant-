import type { Marca } from "./tipos";

import mNmo from "@/assets/marcas/nmo.png";
import nmoLogo from "@/assets/marcas/aplicaciones/nmo-logo.svg";
import nmoFlor from "@/assets/marcas/aplicaciones/nmo-flor.svg";
import nmoRegalo from "@/assets/marcas/aplicaciones/nmo-regalo.webp";
import nmoEpoca from "@/assets/marcas/aplicaciones/nmo-epoca.webp";
import nmoTips from "@/assets/marcas/aplicaciones/nmo-tips.webp";
import nmoCrema from "@/assets/marcas/aplicaciones/nmo-crema.webp";
import nmoSale from "@/assets/marcas/aplicaciones/nmo-sale.webp";
import nmoGondola from "@/assets/marcas/aplicaciones/nmo-gondola.webp";
import nmoBlotter from "@/assets/marcas/aplicaciones/nmo-blotter.webp";
import nmoOferta from "@/assets/marcas/aplicaciones/nmo-oferta.webp";

export const nmo: Marca = {
  nombre: "NMO Perfumería", logo: mNmo, rubro: "Perfumería · rebranding",
  proporcion: 0.95,
  concepto: "El nombre ya tenía la respuesta",
  paleta: ["#98CFF1", "#61A5DA", "#32536D"],
  fondo: "#32536D", tinta: "#EAF4FC", colorLogo: "#98CFF1",
  logos: [nmoLogo, nmoFlor],
  relato: "No Me Olvides ya tenía una flor en su logo original. En vez de descartarla la rediseñé: la nomeolvides pasó a ser el isotipo y la marca ganó un símbolo propio que se sostiene incluso a cincuenta píxeles. Era un rebranding, no una marca nueva — la clienta de siempre tenía que reconocerla y la nueva, elegirla.",
  bloques: [
    {
      // Van en cuadrado y no recortadas: son piezas de proporciones muy
      // distintas —un blotter alargado al lado de una etiqueta vertical— y
      // recortarlas a una misma medida les comeria justo lo que se tiene
      // que leer. El fondo del brandbook es el mismo azul del panel, asi
      // que el recorte no se nota.
      titulo: "Papelería y packaging", columnas: 4, cuadrado: true,
      piezas: [
        { src: nmoSale, pie: "Etiquetas Sale" },
        { src: nmoGondola, pie: "Porta precios de góndola" },
        { src: nmoBlotter, pie: "Blotters personalizados" },
        { src: nmoOferta, pie: "Cartel de oferta" },
      ],
    },
    {
      titulo: "El feed", columnas: 4,
      piezas: [
        { src: nmoRegalo, pie: "«El regalo perfecto»" },
        { src: nmoEpoca, pie: "Campaña de fin de año" },
        { src: nmoTips, pie: "Contenido que enseña" },
        { src: nmoCrema, pie: "Rutina de cuidado" },
      ],
    },
  ],
};
