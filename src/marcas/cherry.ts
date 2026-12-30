import type { Marca } from "./tipos";

import mCherry from "@/assets/marcas/cherry.png";
import chyLogo from "@/assets/marcas/aplicaciones/chy-logo.png";
import chyCh from "@/assets/marcas/aplicaciones/chy-ch.png";
import chyAvatar from "@/assets/marcas/aplicaciones/chy-avatar.webp";
import chyPatron from "@/assets/marcas/aplicaciones/chy-patron.webp";
import chyDest1 from "@/assets/marcas/aplicaciones/chy-dest1.webp";
import chyDest2 from "@/assets/marcas/aplicaciones/chy-dest2.webp";
import chyTarjeta from "@/assets/marcas/aplicaciones/chy-tarjeta.webp";
import chyTote from "@/assets/marcas/aplicaciones/chy-tote.webp";
import chyCartel from "@/assets/marcas/aplicaciones/chy-cartel.webp";
import chySticker from "@/assets/marcas/aplicaciones/chy-sticker.webp";

export const cherry: Marca = {
  nombre: "Cherry Nails", logo: mCherry, rubro: "Manicuría",
  proporcion: 0.55,
  concepto: "Una guía corta para una marca chica",
  paleta: ["#E63462", "#F5A9C0", "#1A1A1A"],
  fondo: "#1A1A1A", tinta: "#FFFFFF", colorLogo: "#E63462",
  logos: [chyLogo, chyCh],
  relato: "No todos los clientes necesitan un manual de trece páginas. Cherry pidió una guía mínima —logotipo, paleta, tipografías y aplicación en redes— y eso fue lo que se entregó. Saber cuándo entregar menos también es parte del oficio.",
  bloques: [
    {
      titulo: "Aplicada", columnas: 4, uniforme: true,
      piezas: [
        { src: chyTarjeta, pie: "La tarjeta" },
        { src: chyTote, pie: "Tote bag" },
        { src: chyCartel, pie: "El cartel del local" },
        { src: chySticker, pie: "Sticker holográfico" },
      ],
    },
    {
      titulo: "En redes", columnas: 4,
      piezas: [
        { src: chyAvatar, pie: "Avatar" },
        { src: chyPatron, pie: "El patrón de cerezas" },
        { src: chyDest1, pie: "Destacada" },
        { src: chyDest2, pie: "Destacada" },
      ],
    },
  ],
};
