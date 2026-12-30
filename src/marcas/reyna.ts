import type { Marca } from "./tipos";

import mReyna from "@/assets/marcas/reyna.png";
import reynaSistema from "@/assets/marcas/aplicaciones/reyna-sistema.webp";
import reynaPackaging from "@/assets/marcas/aplicaciones/reyna-packaging.webp";
import reynaGrandes from "@/assets/marcas/aplicaciones/reyna-grandes.webp";
import reynaPieza from "@/assets/marcas/aplicaciones/reyna-pieza.webp";
import reynaLogo from "@/assets/marcas/aplicaciones/reyna-logo.png";
import reynaSello from "@/assets/marcas/aplicaciones/reyna-sello.png";

export const reyna: Marca = {
  nombre: "Los Budines de Reyna", logo: mReyna, rubro: "Pastelería artesanal",
  proporcion: 1.1,
  pregunta: "¿Cómo te destacás en un mercado tan diverso y saturado como la pastelería?",
  concepto: "El personaje antes que el logo",
  paleta: ["#8C8F41", "#321F17", "#FFF2DE"],
  fondo: "#FFF2DE", tinta: "#321F17", colorLogo: "#8C8F41", logos: [reynaLogo, reynaSello],
  relato: "Ro eligió los budines. Pero no son solo «budines»: son budines gigantes y con una vueltita de rosca. La acompañamos desde el arranque del emprendimiento con una identidad que tiene en el centro una caricatura de ella misma cargando esos budines espectaculares, y desarrollamos los elementos para su packaging de estilo artesanal.",
  cierre: "Un personaje sencillo y versátil, que le sirve para contar su producto en tantos escenarios como quiera. Una tipografía bold y divertida. Colores que acompañan. Y ya: ¡poné la pava!",
  bloques: [
    {
      titulo: "Aplicada", columnas: 2,
      piezas: [
        { src: reynaPackaging, pie: "El packaging real, ya en producción" },
        { src: reynaSistema, pie: "El personaje y su familia de íconos" },
        { src: reynaGrandes, pie: "Pieza de campaña: el tamaño como argumento" },
        { src: reynaPieza, pie: "La marca aplicada en redes" },
      ],
    },
  ],
};
