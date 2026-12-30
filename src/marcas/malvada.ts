import type { Marca } from "./tipos";

import mMalvada from "@/assets/marcas/malvada.png";
import mlvLogo from "@/assets/marcas/aplicaciones/mlv-logo.png";
import mlvM from "@/assets/marcas/aplicaciones/mlv-m.png";
import mlvShop from "@/assets/marcas/aplicaciones/mlv-shop.webp";
import mlvEnvios from "@/assets/marcas/aplicaciones/mlv-envios.webp";
import mlvMayoristas from "@/assets/marcas/aplicaciones/mlv-mayoristas.webp";
import mlvClientes from "@/assets/marcas/aplicaciones/mlv-clientes.webp";
import mlvToteM from "@/assets/marcas/aplicaciones/mlv-tote-mlvd.webp";
import mlvToteV from "@/assets/marcas/aplicaciones/mlv-tote-malvada.webp";
import mlvBolsaV from "@/assets/marcas/aplicaciones/mlv-bolsa-violeta.webp";
import mlvBolsaR from "@/assets/marcas/aplicaciones/mlv-bolsa-rosa.webp";
import stBota from "@/assets/marcas/aplicaciones/mlv-st-bota.png";
import stCaja from "@/assets/marcas/aplicaciones/mlv-st-caja.png";
import stCarita from "@/assets/marcas/aplicaciones/mlv-st-carita-regalo.png";
import stFlor from "@/assets/marcas/aplicaciones/mlv-st-flor.png";
import stHash from "@/assets/marcas/aplicaciones/mlv-st-hashtag.png";
import stHerradura from "@/assets/marcas/aplicaciones/mlv-st-herradura.png";
import stLila from "@/assets/marcas/aplicaciones/mlv-st-malvada-lila.png";
import stNegro from "@/assets/marcas/aplicaciones/mlv-st-malvada-negro.png";
import stPato1 from "@/assets/marcas/aplicaciones/mlv-st-pato1.png";
import stPato2 from "@/assets/marcas/aplicaciones/mlv-st-pato2.png";
import stRayo from "@/assets/marcas/aplicaciones/mlv-st-rayo.png";
import stZapa from "@/assets/marcas/aplicaciones/mlv-st-zapa.png";
import mlvReapertura from "@/assets/marcas/aplicaciones/mlv-post-reapertura.webp";
import mlvZapas from "@/assets/marcas/aplicaciones/mlv-post-zapas.webp";
import mlvNewIn from "@/assets/marcas/aplicaciones/mlv-post-newin.webp";

export const malvada: Marca = {
  nombre: "Malvada Shoes", logo: mMalvada, rubro: "Calzado y accesorios",
  proporcion: 0.6,
  concepto: "El color se gana, no se reparte",
  paleta: ["#C7FF0F", "#F887C0", "#8F7BC1", "#111111"],
  fondo: "#111111", tinta: "#FFFFFF", colorLogo: "#C7FF0F",
  logos: [mlvLogo, mlvM],
  relato: "Malvada no quería ser prolija. La base quedó en blanco y negro para que la marca no canse, y el color entra como tropezones de dopamina: lima, rosa, violeta, siempre por sorpresa. La regla que le dejé es de una línea — si el color está en todas partes, deja de llamar la atención en ninguna.",
  bloques: [
    {
      titulo: "En la bolsa", columnas: 4, uniforme: true,
      piezas: [
        { src: mlvToteM, pie: "Tote #MLVD" },
        { src: mlvToteV, pie: "Tote Mal·Vada" },
        { src: mlvBolsaV, pie: "Bolsa violeta" },
        { src: mlvBolsaR, pie: "Bolsa rosa" },
      ],
    },
    {
      // Los stickers son la regla del color puesta a prueba: cada uno mete
      // un color distinto y el sistema no se rompe. Van sin pie porque se
      // leen solos y doce epigrafes solo agregarian ruido.
      titulo: "La plancha de stickers", columnas: 6, cuadrado: true,
      piezas: [
        { src: stZapa }, { src: stBota }, { src: stPato1 }, { src: stPato2 },
        { src: stRayo }, { src: stFlor }, { src: stHerradura }, { src: stCaja },
        { src: stCarita }, { src: stHash }, { src: stNegro }, { src: stLila },
      ],
    },
    {
      titulo: "La marca en el feed", columnas: 3,
      piezas: [
        { src: mlvReapertura, pie: "Reapertura del local" },
        { src: mlvZapas, pie: "Producto en la calle" },
        { src: mlvNewIn, pie: "Nuevos ingresos" },
      ],
    },
    {
      titulo: "Destacadas", columnas: 4,
      piezas: [
        { src: mlvShop, pie: "Shop" },
        { src: mlvEnvios, pie: "Envíos" },
        { src: mlvMayoristas, pie: "Mayoristas" },
        { src: mlvClientes, pie: "Clientes" },
      ],
    },
  ],
};
