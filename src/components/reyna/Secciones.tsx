import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Aparece, type Pieza, type Textos } from "@/components/Planos";
import { AIRE, AIRE_ARRIBA, EJE, FRASE, MARGEN, OTRO_TEMA, SEPARA, TEXTO } from "@/components/escala";
import { CREMA, MARRON, VERDE } from "./chorreo";
import tituloGrande from "@/assets/marcas/reyna/titulo-a-lo-grande.svg";
import tituloDisfraza from "@/assets/marcas/reyna/titulo-ro-se-disfraza.svg";
import tituloRedes from "@/assets/marcas/reyna/titulo-ro-en-redes.svg";
import tituloRedesCelular from "@/assets/marcas/reyna/titulo-ro-en-redes-celular.svg";
import selloRosa from "@/assets/marcas/reyna/foto-sello-rosa.webp";
import selloVerde from "@/assets/marcas/reyna/foto-sello-verde.webp";
import mesa from "@/assets/marcas/reyna/foto-mesa.webp";
import mesaCelular from "@/assets/marcas/reyna/foto-mesa-celular.webp";
import fotoHalloween from "@/assets/marcas/reyna/foto-halloween.webp";
import fotoFiestas from "@/assets/marcas/reyna/foto-fiestas.webp";
import semillas from "@/assets/marcas/reyna/foto-semillas.webp";
import colita from "@/assets/marcas/reyna/cara-colita.webp";
import bruja from "@/assets/marcas/reyna/cara-bruja.webp";
import gorro from "@/assets/marcas/reyna/cara-fiestas.webp";
import roCorre from "@/assets/marcas/reyna/ro-corre.webp";
import felizDia from "@/assets/marcas/reyna/sticker-feliz-dia.webp";
import felizDiaCorre from "@/assets/marcas/reyna/sticker-feliz-dia-corre.webp";
import etiqueta from "@/assets/marcas/reyna/etiqueta-miga.webp";
import porcion from "@/assets/marcas/reyna/post-porcion.webp";
import estampilla from "@/assets/marcas/reyna/estampilla.webp";
import enGrande from "@/assets/marcas/aplicaciones/reyna-pieza.webp";
import mate from "@/assets/marcas/reyna/mate.webp";

/**
 * Los planos de Reyna despues del afiche. Van en verde y crema: el chocolate
 * aparece solo cuando se derrama y en las chapitas, que es lo que la separa de
 * Grannie, que es la marron. Tamaños, margenes y aire salen de escala.ts.
 *
 * Las fotos son las que saco Ro, con las piezas ya impresas y puestas. Ninguna
 * se muestra mas grande de lo que da su archivo.
 */

/** Los titulos son dibujos en dos renglones. Los dos salen al mismo cuerpo: el
 *  ancho de cada uno es proporcional a lo que mide su renglon mas largo. */
const TituloDeMarca = ({ src, alt, className }: { src: string; alt: string; className: string }) => (
  <img src={src} alt={alt} className={`h-auto ${className}`} />
);

const QUE_HICIMOS = [
  "Logotipo y sellos", "Un personaje y su familia de íconos", "Etiquetas para el packaging",
  "Piezas para redes", "Stickers y tarjetas de temporada",
];

/** La pregunta, la respuesta y Ro al frente: un solo bloque de dos columnas
 *  parejas, ella tan alta como todo el texto. */
export const Respuesta = ({ textos }: { textos: Textos }) => (
  <section className={`overflow-x-clip ${MARGEN} ${AIRE}`} style={{ background: CREMA, color: MARRON }}>
    <div className="md:grid md:grid-cols-[52vw_1fr]">
      <Aparece>
        <p className={`text-balance ${FRASE}`}>{textos.pregunta}</p>
        <TituloDeMarca src={tituloGrande} alt="A lo grande" className={`w-[75.6vw] md:w-[49.83vw] ${SEPARA}`} />
        <p className={`mt-[0.6em] ${FRASE}`}>y con Ro al frente</p>
      </Aparece>
      {/* Lo que se vigila es la caja y no a Ro: como arranca afuera de la
          pantalla, si se la mirara a ella no entraria nunca. */}
      <motion.div className="relative mt-6 md:mt-0" initial="afuera" whileInView="adentro" viewport={{ once: true, amount: 0.2 }}>
        <motion.img
          src={roCorre} alt="Ro corriendo con un budín gigante a cuestas"
          variants={{ afuera: { x: "50vw", rotate: 7 }, adentro: { x: 0, rotate: 0 } }} transition={{ type: "spring", stiffness: 60, damping: 13 }}
          className="aspect-[900/1397] w-full md:absolute md:inset-0 md:h-full md:w-full md:object-contain md:object-right"
        />
      </motion.div>
    </div>
    <Aparece className={`${EJE} ${OTRO_TEMA}`}>
      <p className={FRASE}>Qué hicimos</p>
      <ul className={`mt-5 flex flex-wrap gap-2.5 md:mt-0 md:gap-3 ${TEXTO}`}>
        {QUE_HICIMOS.map((q) => (
          <li key={q} className="rounded-[0.6em] px-[0.9em] py-[0.4em] font-semibold" style={{ background: MARRON, color: CREMA }}>{q}</li>
        ))}
      </ul>
    </Aparece>
  </section>
);

/** El relato: la primera oracion en grande y el resto en texto, siempre juntos,
 *  al lado de los sellos puestos. En compu usa las cinco columnas de la
 *  izquierda; en tablet el texto chico arranca en el mismo eje que las fotos. */
export const Relato = ({ textos }: { textos: Textos }) => {
  const corte = textos.relato.indexOf(" La acompañamos");
  return (
    <section className="xl:grid xl:grid-cols-12" style={{ background: VERDE, color: MARRON }}>
      <div className="grid grid-cols-2 xl:order-2 xl:col-span-7">
        <img src={selloRosa} loading="lazy" alt="Un budín con glasé rosa en su bolsa, con el sello LBDR en blanco"
          className="aspect-[9/16] h-full w-full object-cover md:aspect-[4/5] xl:aspect-[9/16]" />
        <img src={selloVerde} loading="lazy" alt="Un budín con glasé blanco y semillas en su bolsa, con el sello LBDR en verde"
          className="aspect-[9/16] h-full w-full object-cover md:aspect-[4/5] xl:aspect-[9/16]" />
      </div>
      <Aparece className={`py-[clamp(3.5rem,6vw,6rem)] xl:order-1 xl:col-span-5 xl:self-center xl:pr-[3vw] ${MARGEN}`}>
        <p className={`text-balance ${FRASE}`}>{textos.relato.slice(0, corte)}</p>
        <p className={`[text-wrap:pretty] md:ml-[calc((100%_+_12vw)*0.416667_-_6vw)] xl:ml-0 ${TEXTO} ${SEPARA}`}>{textos.relato.slice(corte + 1)}</p>
      </Aparece>
    </section>
  );
};

const DISFRACES = [
  { src: colita, alt: "Ro con su colita de siempre" },
  { src: bruja, alt: "Ro de bruja" },
  { src: gorro, alt: "Ro con gorro de fin de año y anteojos de arbolito" },
];
const SELLO = "M363.4 18.8L372 28.9C397.4 58.6 436.4 72.8 474.9 66.4L488 64.2C503.5 61.6 519.3 66 531.4 76.1C543.4 86.2 550.4 101.1 550.5 116.8L550.6 130.5C550.9 169.5 571.7 205.6 605.3 225.5L616.7 232.2C630.2 240.3 639.6 253.8 642.3 269.3C645 284.8 640.8 300.7 630.8 312.8L622.7 322.6C597.9 352.7 590.5 393.7 603.4 430.5L607.6 442.6C612.9 457.5 611.3 473.9 603.4 487.6C595.6 501.3 582.1 510.9 566.6 513.9L554.1 516.3C515.7 523.6 483.9 550.4 470.1 587L465.6 599C460 613.8 448.3 625.4 433.5 630.8C418.6 636.2 402.2 634.9 388.4 627.2L377.4 621C343.3 601.9 301.7 601.9 267.6 621L256.6 627.2C242.8 634.9 226.4 636.2 211.6 630.8C196.8 625.4 185 613.8 179.5 599L174.9 587C161.1 550.4 129.3 523.6 90.9 516.3L78.4 513.9C62.9 510.9 49.5 501.3 41.6 487.6C33.7 473.9 32.2 457.5 37.4 442.6L41.6 430.5C54.5 393.7 47.2 352.7 22.3 322.6L14.2 312.8C4.2 300.7 0 284.8 2.7 269.3C5.4 253.8 14.8 240.3 28.3 232.2L39.8 225.5C73.4 205.6 94.1 169.5 94.4 130.5L94.5 116.8C94.6 101.1 101.6 86.2 113.7 76.1C125.7 66 141.6 61.6 157.1 64.2L170.1 66.4C208.6 72.8 247.7 58.6 273 28.9L281.6 18.8C291.9 6.9 306.8 0 322.5 0C338.2 0 353.2 6.9 363.4 18.8Z";

const ONDA = 360 / 9; // gira de onda en onda, asi el contorno queda siempre igual

/** Ro cambiandose de disfraz adentro de su sello. Al aparecer se prueba todos
 *  una vez y para; despues cambia cuando la tocan. */
const Probador = ({ className }: { className: string }) => {
  const [puesto, pone] = useState(0);
  const quieta = useReducedMotion() ?? false;
  const caja = useRef<HTMLButtonElement>(null);
  const seVe = useInView(caja, { once: true, amount: 0.6 });
  useEffect(() => {
    if (!seVe || quieta) return;
    const relojes = [1, 2, 3, 4].map((n) => setTimeout(() => pone(n % DISFRACES.length), 500 + n * 900));
    return () => relojes.forEach(clearTimeout);
  }, [seVe, quieta]);
  const ropa = DISFRACES[puesto];
  return (
    <button ref={caja} type="button" onClick={() => pone((n) => (n + 1) % DISFRACES.length)} aria-label="Cambiarle el disfraz a Ro"
      className={`relative block aspect-[645/636] rounded-full focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-8 ${className}`}
      style={{ outlineColor: MARRON, WebkitTapHighlightColor: "transparent" }}>
      <motion.svg viewBox="0 0 645 636.2" className="absolute inset-0 h-full w-full" animate={{ rotate: quieta ? 0 : puesto * ONDA }} transition={{ type: "spring", stiffness: 120, damping: 14 }}>
        <path d={SELLO} fill={VERDE} />
      </motion.svg>
      <AnimatePresence initial={false} mode="popLayout">
        <motion.img key={ropa.src} src={ropa.src} alt={ropa.alt} draggable={false}
          initial={{ opacity: 0, scale: 0.86, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, transition: { duration: 0.08 } }}
          transition={{ type: "spring", stiffness: 420, damping: 18 }}
          className="absolute bottom-[4%] left-[7%] w-[90%]" />
      </AnimatePresence>
    </button>
  );
};

/** Se despega un poquito al pasar el mouse, y se aprieta al tocarla. */
const Pegada = ({ src, alt, giro, className, demora = 0 }: Pieza & { giro: number; className: string; demora?: number }) => (
  <motion.img
    src={src} alt={alt} loading="lazy" draggable={false}
    initial={{ opacity: 0, scale: 1.25, rotate: giro * 2.5 }} whileInView={{ opacity: 1, scale: 1, rotate: giro }}
    whileHover={{ scale: 1.04, rotate: giro / 3 }} whileTap={{ scale: 0.95, rotate: giro * 1.6 }}
    viewport={{ once: true, margin: "-60px" }} transition={{ type: "spring", stiffness: 240, damping: 18, delay: demora }}
    className={`absolute z-10 aspect-[1080/570] drop-shadow-[0_8px_14px_rgba(50,31,23,.3)] ${className}`}
  />
);

/** Las fechas especiales. Abajo del titulo, una pared sin agujeros: cuatro fotos
 *  pegadas. El desorden esta solo en los dos stickers, y cada uno pisa una union
 *  distinta: el marron, la de las fotos; el verde, la del plano que sigue. */
export const Disfraces = () => (
  <section className={`overflow-x-clip ${AIRE_ARRIBA}`} style={{ background: CREMA, color: MARRON }}>
    {/* El sello mide lo mismo que el titulo y comparte renglon solo con el:
        arranca donde arranca «Ro se» y termina donde termina «disfraza». */}
    <div className={MARGEN}>
      <div className="flex flex-col md:grid md:grid-cols-[1fr_auto]">
        <Aparece><TituloDeMarca src={tituloDisfraza} alt="Ro se disfraza" className="w-[88vw] md:w-[58vw]" /></Aparece>
        <Probador className="order-3 mt-6 w-full md:order-none md:mt-0 md:w-[21.95vw]" />
        <Aparece className="mt-[calc((1.1rem_+_1.75vw)*0.6)] md:col-span-2"><p className={FRASE}>y sigue siendo Ro</p></Aparece>
      </div>
    </div>
    <div className={`grid md:aspect-[1366/720] md:grid-cols-12 md:grid-rows-2 ${SEPARA}`}>
      <img src={fotoHalloween} loading="lazy" alt="Los stickers de Halloween impresos, en la mano, sobre los budines"
        className="aspect-[4/5] h-full w-full object-cover md:col-span-5 md:row-span-2 md:aspect-auto" />
      <picture className="md:col-span-7 md:min-h-0">
        <source media="(max-width: 767px)" srcSet={mesaCelular} />
        <img src={mesa} loading="lazy" alt="Los budines de Ro en su bolsa, cada uno con la tarjeta de Felices Fiestas atada con una cinta verde"
          className="aspect-[3/2] h-full w-full object-cover object-top md:aspect-auto" />
      </picture>
      <div className="relative aspect-[5/4] md:col-span-4 md:aspect-auto md:min-h-0">
        <img src={semillas} loading="lazy" alt="Un budín con glasé y semillas en su molde" className="h-full w-full object-cover" />
        <Pegada src={felizDiaCorre} alt="Sticker de Feliz día, con Ro corriendo" giro={-5} className="-top-[17%] left-[6%] w-[62%] md:-top-[20%] md:left-[9%] md:w-[70%]" />
        <Pegada src={felizDia} alt="Sticker de Feliz día, con la cara de Ro" giro={6} demora={0.12} className="-bottom-[17%] right-[6%] w-[62%] md:-bottom-[20%] md:-right-[14%] md:w-[70%]" />
      </div>
      <img src={fotoFiestas} loading="lazy" alt="Un budín de chocolate en su bolsa, con la tarjeta de Felices Fiestas"
        className="aspect-[4/5] h-full w-full object-cover object-[50%_67%] md:col-span-3 md:aspect-auto md:min-h-0" />
    </div>
  </section>
);

const PIEZAS = [
  { src: etiqueta, alt: "La etiqueta vertical del packaging, sobre un budín marmolado" },
  { src: porcion, alt: "Posteo: un buen día inicia con una porción de budín" },
  { src: estampilla, alt: "La etiqueta con forma de estampilla" },
  { src: enGrande, alt: "Posteo: lo bueno se disfruta en grande" },
];

/** Las piezas a sangre y sin aire entre ellas: en compu son una pared, en
 *  tablet van de a dos y en celular se recorren de costado, con la que sigue
 *  asomando. El cuarto es de chocolate para que ninguna pieza se funda con el
 *  fondo: hay una crema y otra verde. */
export const Piezas = () => (
  <section className={`${AIRE_ARRIBA} pb-[6vw]`} style={{ background: MARRON, color: CREMA }}>
    <Aparece className={MARGEN}>
      <picture>
        <source media="(max-width: 767px)" srcSet={tituloRedesCelular} />
        <img src={tituloRedes} alt="Ro en redes" className="h-auto w-[60.44vw] md:w-[81.34vw]" />
      </picture>
      <p className={`mt-[0.6em] ${FRASE}`}>y en cada etiqueta</p>
    </Aparece>
    <div tabIndex={0} role="group" aria-label="Piezas de Los Budines de Reyna"
      className={`flex snap-x snap-mandatory overflow-x-auto md:grid md:grid-cols-2 lg:grid-cols-4 ${SEPARA}`}>
      {PIEZAS.map((p) => (
        <img key={p.src} src={p.src} alt={p.alt} loading="lazy"
          className="aspect-[4/5] w-[82vw] shrink-0 snap-center object-cover md:w-full" />
      ))}
    </div>
  </section>
);

const VAPOR = ["M20 78C6 62 34 50 20 34S30 12 22 4", "M52 84C36 64 68 54 52 34S62 14 54 2", "M84 78C70 62 98 50 84 34S94 12 86 4"];

const Mate = () => {
  const [cebadas, ceba] = useState(0);
  return (
    <motion.button type="button" onClick={() => ceba((n) => n + 1)} aria-label="Cebar otro mate" whileTap={{ scale: 0.95, rotate: 4 }}
      className="relative -mb-[24vw] block w-full rounded-3xl focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-8 md:mb-0 md:w-[21.95vw] md:justify-self-end"
      style={{ outlineColor: CREMA, WebkitTapHighlightColor: "transparent" }}>
      <svg key={cebadas} viewBox="0 0 104 88" fill="none" aria-hidden="true" className="absolute -top-[16%] left-[4%] w-[46%]">
        {VAPOR.map((d, i) => (
          <motion.path key={d} d={d} stroke={CREMA} strokeWidth={6} strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0, y: 14 }}
            whileInView={{ pathLength: [0, 1, 1], opacity: [0, 1, 0], y: [14, 0, -14] }}
            viewport={{ once: true }} transition={{ duration: 2.2, repeat: 1, delay: 0.3 + i * 0.25, ease: "easeOut" }} />
        ))}
      </svg>
      <img src={mate} alt="" loading="lazy" className="aspect-[820/1070] w-full -rotate-6" />
    </motion.button>
  );
};

/** El remate termina en «¡poné la pava!»: el mate ya esta servido, y al tocarlo
 *  vuelve a humear. En celular el mate asoma desde abajo, de margen a margen. */
export const Remate = ({ textos }: { textos: Textos }) => (
  <section className={`grid items-center gap-20 overflow-hidden max-md:!pb-0 md:grid-cols-[52vw_1fr] md:gap-0 ${MARGEN} ${AIRE}`} style={{ background: VERDE, color: MARRON }}>
    <Aparece><p className={`text-balance ${FRASE}`}>{textos.cierre}</p></Aparece>
    <Mate />
  </section>
);
