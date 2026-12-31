import { useState } from "react";
import { motion } from "framer-motion";
import { Aparece, type Pieza, type Textos } from "@/components/Planos";
import { CREMA, MARRON, VERDE } from "./chorreo";
import tituloGrande from "@/assets/marcas/reyna/titulo-a-lo-grande.svg";
import tituloDisfraza from "@/assets/marcas/reyna/titulo-ro-se-disfraza.svg";
import mesa from "@/assets/marcas/reyna/foto-mesa.webp";
import mesaCelular from "@/assets/marcas/reyna/foto-mesa-celular.webp";
import fotoHalloween from "@/assets/marcas/reyna/foto-halloween.webp";
import fotoFiestas from "@/assets/marcas/reyna/foto-fiestas.webp";
import cara from "@/assets/marcas/reyna/cara-colita.webp";
import roCorre from "@/assets/marcas/reyna/ro-corre.webp";
import halloween from "@/assets/marcas/reyna/sticker-halloween.webp";
import fiestas from "@/assets/marcas/reyna/sticker-fiestas.webp";
import felizDia from "@/assets/marcas/reyna/sticker-feliz-dia.webp";
import felizDiaCorre from "@/assets/marcas/reyna/sticker-feliz-dia-corre.webp";
import etiqueta from "@/assets/marcas/reyna/etiqueta-miga.webp";
import porcion from "@/assets/marcas/reyna/post-porcion.webp";
import estampilla from "@/assets/marcas/reyna/estampilla.webp";
import enGrande from "@/assets/marcas/aplicaciones/reyna-pieza.webp";
import mate from "@/assets/marcas/reyna/mate.webp";

/**
 * Los planos de Reyna despues del afiche. Van en verde y crema: el chocolate
 * aparece solo cuando se derrama, que ademas es lo que la separa de Grannie,
 * que es la marron. Los titulos grandes son dibujos con la letra de la marca.
 *
 * Las fotos son las que saco Ro: los stickers y las tarjetas impresos y puestos
 * en sus budines. Reemplazaron a un mockup, que a pantalla completa se veia
 * blando. Ninguna imagen se muestra mas grande de lo que da su archivo.
 */

const ANCHO = "mx-auto w-full max-w-[76rem]";
const Bajada = ({ children }: { children: string }) => (
  <p className="mt-3 text-balance text-[clamp(1.5rem,4.5vw,2.6rem)] font-semibold leading-tight tracking-[-0.02em]">{children}</p>
);

/** Se despega un poquito al pasar el mouse, y se aprieta al tocarla. */
const Pegada = ({ src, alt, giro, medida, className, demora = 0, foto = false }: Pieza & {
  giro: number; medida: string; className: string; demora?: number; foto?: boolean;
}) => (
  <motion.img
    src={src} alt={alt} loading="lazy" draggable={false}
    initial={{ opacity: 0, scale: 1.25, rotate: giro * 2.5 }} whileInView={{ opacity: 1, scale: 1, rotate: giro }}
    whileHover={{ scale: 1.04, rotate: giro / 3 }} whileTap={{ scale: 0.95, rotate: giro * 1.6 }}
    viewport={{ once: true, margin: "-60px" }} transition={{ type: "spring", stiffness: 240, damping: 18, delay: demora }}
    className={`${className} ${foto ? "rounded-[1.4rem] border-[6px] border-white object-cover md:rounded-[1.8rem] md:border-8" : ""} drop-shadow-[0_8px_14px_rgba(50,31,23,.25)]`}
    style={{ aspectRatio: medida }}
  />
);

const QUE_HICIMOS = [
  "Logotipo y sellos", "Un personaje y su familia de íconos", "Etiquetas para el packaging",
  "Stickers y tarjetas para fechas especiales", "Piezas para redes",
];

/** La pregunta y su respuesta. El aire de arriba es para las gotas: cuando el
 *  chocolate se derrama, cuelgan sobre este plano y no tienen que tapar nada.
 *  Lo que se hizo va en las chapitas marrones del logotipo, no en una lista. */
export const Respuesta = ({ textos }: { textos: Textos }) => (
  <section className="px-6 pb-24 pt-36 md:pb-32 md:pt-44 lg:px-16 lg:pt-52" style={{ background: CREMA, color: MARRON }}>
    <div className={ANCHO}>
      <Aparece>
        <p className="max-w-[52rem] text-balance text-[clamp(1.9rem,5vw,3.8rem)] font-semibold leading-[1.08] tracking-[-0.02em]">
          {textos.pregunta}
        </p>
      </Aparece>
      <Aparece className="mt-16 lg:mt-24">
        <img src={tituloGrande} alt="A lo grande" className="w-full" />
      </Aparece>
      <div className="lg:mt-6 lg:grid lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div>
          <Aparece><Bajada>y con Ro al frente</Bajada></Aparece>
          <Pegada src={cara} alt="" giro={-5} medida="816 / 1032" className="mx-auto mt-6 hidden w-[17rem] lg:block" />
        </div>
        <div className="mt-14 lg:mt-4">
          <p className="text-base font-semibold">Qué hicimos</p>
          <ul className="mt-4 flex flex-wrap gap-x-2.5 gap-y-3 md:gap-x-3 md:gap-y-4">
            {QUE_HICIMOS.map((q, i) => (
              <motion.li key={q}
                initial={{ opacity: 0, scale: 0.7, rotate: 0 }} whileInView={{ opacity: 1, scale: 1, rotate: [-1.6, 1.2, -0.8, 1.5, -1.8][i] }}
                viewport={{ once: true, margin: "-40px" }} transition={{ type: "spring", stiffness: 300, damping: 17, delay: i * 0.07 }}
                className="rounded-xl px-4 py-2 text-lg font-semibold leading-snug md:px-5 md:text-2xl"
                style={{ background: MARRON, color: CREMA }}>
                {q}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

/** La mesa de Ro en las Fiestas, a sangre, y ella que sale corriendo con el
 *  budin a cuestas por encima del borde. Entra desde la derecha porque corre
 *  hacia la izquierda. */
export const Relato = ({ textos }: { textos: Textos }) => (
  <section className="relative overflow-x-clip" style={{ background: VERDE, color: MARRON }}>
    <picture>
      <source media="(max-width: 767px)" srcSet={mesaCelular} />
      <img src={mesa} loading="lazy" alt="Los budines de Ro en su bolsa, cada uno con la tarjeta de Felices Fiestas atada con una cinta verde"
        className="aspect-[4/5] w-full object-cover object-top md:aspect-[16/9] lg:aspect-[2/1]" />
    </picture>
    <div className={`${ANCHO} grid gap-10 px-6 pb-24 md:grid-cols-[auto_1fr] md:items-center md:gap-14 md:pb-28 lg:gap-24 lg:px-16`}>
      <motion.img
        src={roCorre} loading="lazy" alt="Ro corriendo con un budín gigante a cuestas"
        initial={{ x: "60vw", rotate: 7 }} whileInView={{ x: 0, rotate: 0 }}
        viewport={{ once: true, margin: "0px 0px -60px 0px" }} transition={{ type: "spring", stiffness: 60, damping: 13 }}
        className="-mt-28 aspect-[900/1397] w-[min(66vw,20rem)] justify-self-center md:-mt-40 md:w-[min(38vw,30rem)]"
      />
      <Aparece className="md:pt-16">
        <p className="max-w-[36rem] text-lg leading-relaxed [text-wrap:pretty] md:text-xl lg:text-2xl lg:leading-relaxed">{textos.relato}</p>
      </Aparece>
    </div>
  </section>
);

/** Cada disfraz, de los dos lados: el sticker tal como salio y la foto con el
 *  sticker ya puesto. Son los que muestran que cambia todo menos la cara. */
export const Disfraces = () => (
  <section className="overflow-x-clip px-6 py-24 md:py-32 lg:px-16" style={{ background: CREMA, color: MARRON }}>
    <div className={ANCHO}>
      <Aparece>
        <img src={tituloDisfraza} alt="Ro se disfraza" className="w-full" />
        <Bajada>y sigue siendo Ro</Bajada>
      </Aparece>
      <div className="relative mt-12 grid gap-y-10 md:mt-16 md:grid-cols-12 md:gap-y-0">
        <div className="relative w-[86%] md:col-span-6 md:w-full lg:col-span-5">
          <Pegada foto src={fotoHalloween} alt="Los stickers de Halloween impresos, en la mano, sobre los budines" giro={-2} medida="4 / 5" className="w-full" />
          <Pegada src={halloween} alt="El sticker de Halloween: Budín ó truco, con Ro de bruja" giro={7} medida="720 / 958" demora={0.25}
            className="absolute -bottom-[7%] -right-[15%] w-[42%] md:-right-[9%] md:bottom-[10%] lg:-right-[24%] lg:bottom-[16%]" />
        </div>
        <div className="relative w-[86%] justify-self-end md:col-span-5 md:col-start-8 md:mt-40 md:w-full lg:mt-56">
          <Pegada foto src={fotoFiestas} alt="Un budín de chocolate en su bolsa, con la tarjeta de Felices Fiestas" giro={2} medida="4 / 5" className="w-full" />
          <Pegada src={fiestas} alt="La tarjeta de fin de año, con gorro y anteojos de arbolito" giro={-8} medida="620 / 1200" demora={0.25}
            className="absolute -left-[14%] -top-[9%] w-[34%] md:-left-[8%] md:-top-[16%] lg:-left-[20%]" />
        </div>
      </div>
      <div className="mt-10 flex flex-col md:-mt-28 md:w-[54%] md:flex-row lg:-mt-32 xl:-mt-44">
        <Pegada src={felizDia} alt="Sticker de Feliz día, con la cara de Ro" giro={-3} medida="1080 / 570" className="w-[78%] md:w-[56%]" />
        <Pegada src={felizDiaCorre} alt="Sticker de Feliz día, con Ro corriendo" giro={4} medida="1080 / 570" demora={0.12} className="-mt-3 w-[78%] self-end md:-ml-6 md:-mb-10 md:mt-0 md:w-[56%]" />
      </div>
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
 *  celular se recorren de costado y la que sigue ya asoma. */
export const Piezas = () => (
  <section style={{ background: CREMA }}>
    <div tabIndex={0} role="group" aria-label="Piezas de Los Budines de Reyna"
      className="flex snap-x snap-mandatory overflow-x-auto md:grid md:grid-cols-4">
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
      className="relative mx-auto block w-[46vw] max-w-[20rem] rounded-3xl focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-8 md:w-[26vw]"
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
 *  vuelve a humear. */
export const Remate = ({ textos }: { textos: Textos }) => (
  <section className="px-6 py-24 md:py-36 lg:px-16" style={{ background: VERDE, color: MARRON }}>
    <div className={`${ANCHO} grid items-center gap-16 md:grid-cols-[1fr_auto] lg:gap-24`}>
      <Aparece>
        <p className="text-balance text-[clamp(1.6rem,4.4vw,3.4rem)] font-semibold leading-[1.15] tracking-[-0.015em]">{textos.cierre}</p>
      </Aparece>
      <Mate />
    </div>
  </section>
);
