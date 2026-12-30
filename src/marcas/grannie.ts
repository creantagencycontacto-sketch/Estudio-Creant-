import type { Marca } from "./tipos";

import mGrannie from "@/assets/marcas/grannie.png";
import grConservas from "@/assets/marcas/aplicaciones/grannie-conservas.webp";
import grLogo from "@/assets/marcas/grannie/logo-redondo.webp";
import grPackaging from "@/assets/marcas/grannie/mockup-packaging.webp";
import grPosteo from "@/assets/marcas/grannie/posteo-mermeladas.webp";
import etqFrutilla from "@/assets/marcas/grannie/etq-frutilla.webp";
import etqArandanos from "@/assets/marcas/grannie/etq-arandanos.webp";
import etqNaranjas from "@/assets/marcas/grannie/etq-naranjas.webp";
import etqManzana from "@/assets/marcas/grannie/etq-manzana.webp";
import etqPera from "@/assets/marcas/grannie/etq-pera.webp";
import etqOtonal from "@/assets/marcas/grannie/etq-otonal.webp";
import etqFrutosRojos from "@/assets/marcas/grannie/etq-frutos-rojos.webp";
import etqDurazno from "@/assets/marcas/grannie/etq-durazno.webp";
import etqHigos from "@/assets/marcas/grannie/etq-higos.webp";
import etqTomate from "@/assets/marcas/grannie/etq-tomate.webp";
import consBerenjenas from "@/assets/marcas/grannie/cons-berenjenas.webp";
import consPepinos from "@/assets/marcas/grannie/cons-pepinos.webp";
import consPickles from "@/assets/marcas/grannie/cons-pickles.webp";

export const grannie: Marca = {
  nombre: "Grannie", logo: mGrannie, rubro: "Conservas artesanales",
  proporcion: 0.32,
  pregunta: "¿Cómo hacés que las recetas de una familia se vean como una marca?",
  concepto: "Un sistema que se estira sabor por sabor sin romperse",
  // La paleta sale de los archivos de la marca, no de una aproximacion:
  // el naranja y la crema son los del logo, y los otros dos son colores de
  // sabor, para que se vea que el sistema cambia de paleta y no de forma.
  paleta: ["#FC6000", "#FCF0B4", "#48546C", "#900000"],
  // Marron y crema, como la entrada: es el color con el que se abre el
  // universo, y el boton de cerrar va crema para verse sobre el.
  fondo: "#3B1616", tinta: "#FCF0B4", colorLogo: "#FC6000",
  relato: "Elsie emprende de grande, haciendo conservas con las recetas de su familia. El enfoque fue parecido al de Reyna: una tipografía descontracturada pero legible, versátil para encajar en todos sus productos artesanales. Cada sabor tiene su propio mundo de color y todos comparten el mismo sistema: la fruta ilustrada, la onda del dulce cayendo y el sello se repiten en cada etiqueta, y lo único que cambia es la paleta.",
  cierre: "Terminé babeando con cada etiqueta. Y esa es la prueba de que funcionan: si te dan ganas de comerlas, la etiqueta ya hizo su trabajo.",
  // La paleta de Grannie manda: crema de etiqueta, naranja de logo y el
  // marron del frasco. Pero ningun texto va sobre naranja: crema sobre
  // naranja da 2,68 y no llega al minimo, y marron sobre naranja a Mili no
  // le gusta. El naranja queda en el logo, las etiquetas y la paleta.
  planos: [
    { tipo: "entrada", fondo: "#3B1616", tinta: "#FCF0B4", logo: grLogo,
      alt: "Logo de Grannie, Mermeladas Caseras", bajada: "Identidad y packaging",
      detalle: "Conservas artesanales",
      alcance: ["Logotipo y sello", "Etiquetas para diez mermeladas",
                "Etiquetas para la línea de conservas", "Mockups y piezas para redes"],
      titulo: ["Diez sabores", "un mismo sistema"],
      piezas: [
        { src: etqFrutilla, alt: "Etiqueta de mermelada de frutilla" },
        { src: etqArandanos, alt: "Etiqueta de mermelada de arándanos" },
        { src: etqNaranjas, alt: "Etiqueta de mermelada de naranjas" },
        { src: etqManzana, alt: "Etiqueta de mermelada de manzana" },
        { src: etqPera, alt: "Etiqueta de mermelada de pera" },
        { src: etqDurazno, alt: "Etiqueta de mermelada de durazno" },
        { src: etqFrutosRojos, alt: "Etiqueta de mermelada de frutos rojos" },
        { src: etqOtonal, alt: "Etiqueta de mermelada otoñal" },
        { src: etqHigos, alt: "Etiqueta de higos en almíbar" },
        { src: etqTomate, alt: "Etiqueta de mermelada de tomate" },
      ] },
    { tipo: "relato", onda: true, fondo: "#FCF0B4", tinta: "#3B1616",
      pieza: { src: grPackaging, fondo: "#F0F0F2", alt: "Frasco de mermelada Grannie junto a la bolsa de papel con el logo" } },
    { tipo: "galeria", onda: true, fondo: "#3B1616", tinta: "#FCF0B4", columnas: 3,
      titulo: "Y la línea de conservas",
      piezas: [
        { src: consBerenjenas, alt: "Etiqueta de berenjenas en conserva" },
        { src: consPepinos, alt: "Etiqueta de pepinos en conserva" },
        { src: consPickles, alt: "Etiqueta de pickles" },
      ] },
    { tipo: "par", fondo: "#3B1616", piezas: [
      { src: grConservas, alt: "Los tres frascos de la línea de conservas" },
      { src: grPosteo, alt: "Posteo de Grannie con los frascos de mermelada sobre la mesa" },
    ] },
    { tipo: "cita", onda: true, fondo: "#FCF0B4", tinta: "#3B1616" },
    { tipo: "paleta", fondo: "#3B1616", colores: ["#FC6000", "#FCF0B4", "#48546C", "#900000"] },
  ],
};
