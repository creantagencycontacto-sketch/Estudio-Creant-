import type { Plano } from "@/components/Planos";

/**
 * La ficha de cada marca del portfolio. Hay un archivo por marca en esta
 * carpeta: su universo es de ella, y asi se puede tocar uno sin abrir los
 * otros siete.
 *
 * Las piezas salen del deck de cada marca, eligiendo solo las paginas de
 * aplicacion: las de manual (tipografias, construccion del logo, usos
 * correctos) no se publican, porque son la herramienta del cliente y no el
 * resultado del trabajo.
 */
export type Marca = {
  nombre: string;
  logo: string;
  rubro: string;
  /** Alto sobre ancho del archivo de logo. En la calesita cada logo ocupa la
   *  misma superficie y no el mismo alto: si no, los logotipos anchos se comen
   *  la ronda y los sellos redondos quedan chiquitos. */
  proporcion: number;
  /** La pregunta de mercado que abre el caso. Cuando esta, reemplaza al
   *  concepto en el titular: dos frases cortas peleando por el mismo lugar
   *  se anulan entre si. */
  pregunta?: string;
  concepto: string;
  paleta: string[];
  relato: string;
  /** El remate, en la voz del estudio. */
  cierre?: string;
  /** Colores del universo de la marca. Verificados en contraste AA. */
  fondo: string;
  tinta: string;
  colorLogo: string;
  /** El universo armado por planos. Cuando esta, reemplaza a la ficha
   *  clasica (logos, paleta y bloques), que queda para las marcas que
   *  todavia no se pasaron. */
  planos?: Plano[];
  /** El logo en sus colores reales, para el panel. Los archivos de la grilla
   *  son monocromos y algunos son la version de contorno: pintados de un solo
   *  color pierden el dibujo. Cuando estan estos, se usan estos.
   *
   *  El primero es el principal y va grande; los que siguen son variantes y
   *  van chicos, debajo. Maximo TRES en total: con mas, la columna se vuelve
   *  una grilla de sellos y le come el protagonismo al caso.
   *
   *  Solo entran variantes que se lean sobre el fondo de esa marca. Un
   *  logotipo claro sobre un panel claro no se ve, por mas que sea una
   *  variante legitima del manual. */
  logos?: string[];
  /** Las piezas van en bloques y no en una grilla sola, porque no todas
   *  piden el mismo formato: un mockup cuadrado y una etiqueta alta y
   *  angosta mezclados en la misma grilla quedan desprolijos.
   *
   *  Cada bloque elige sus columnas: dos o tres para fotos y piezas
   *  cuadradas, cuatro para etiquetas, donde lo que importa es poder
   *  compararlas entre si de un vistazo. */
  bloques?: {
    titulo: string;
    columnas: 2 | 3 | 4 | 6;
    /** Encierra cada pieza en un cuadrado y la centra adentro. Hace falta
     *  cuando el bloque mezcla proporciones —una plancha de stickers, por
     *  ejemplo—: sin esto cada fila queda de un alto distinto y la grilla
     *  se ve rota. */
    cuadrado?: boolean;
    /** Recorta todas las piezas a una misma proporcion. Para bloques de fotos
     *  con encuadres distintos: sin esto cada una queda de otro alto y los
     *  epigrafes terminan a distinta altura, que se ve descuidado. */
    uniforme?: boolean;
    piezas: { src: string; pie?: string }[];
  }[];
};
