import { motion } from "framer-motion";
import { Aparece, type Textos } from "@/components/Planos";
import { CREMA, MARRON, VERDE } from "./chorreo";
import tituloGrande from "@/assets/marcas/reyna/titulo-a-lo-grande.svg";
import tituloDisfraza from "@/assets/marcas/reyna/titulo-ro-se-disfraza.svg";
import packaging from "@/assets/marcas/reyna/packaging-mockup.webp";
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
 */

const Bajada = ({ children }: { children: string }) => (
  <p className="mt-3 text-balance text-[clamp(1.5rem,4.5vw,2.6rem)] font-semibold leading-tight tracking-[-0.02em]">{children}</p>
);

const QUE_HICIMOS = [
  "Logotipo y sellos", "Un personaje y su familia de íconos", "Etiquetas para el packaging",
  "Stickers y tarjetas para fechas especiales", "Piezas para redes",
];

/** La pregunta y su respuesta. El aire de arriba es para las gotas: cuando el
 *  chocolate se derrama, cuelgan sobre este plano y no tienen que tapar nada. */
export const Respuesta = ({ textos }: { textos: Textos }) => (
  <section className="px-6 pb-24 pt-36 md:pb-32 md:pt-44" style={{ background: CREMA, color: MARRON }}>
    <div className="mx-auto max-w-5xl">
      <Aparece>
        <p className="max-w-[46rem] text-balance text-[clamp(1.9rem,5vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em]">
          {textos.pregunta}
        </p>
      </Aparece>
      <Aparece className="mt-16 md:mt-24">
        <img src={tituloGrande} alt="A lo grande" className="w-full" />
        <Bajada>y con Ro al frente</Bajada>
      </Aparece>
      <Aparece className="mt-16 md:mt-24">
        <p className="text-sm font-semibold">Qué hicimos</p>
        <ul className="mt-4 grid border-t md:grid-cols-2 md:gap-x-10" style={{ borderColor: `${MARRON}40` }}>
          {QUE_HICIMOS.map((q) => (
            <li key={q} className="border-b py-4 text-lg md:text-xl" style={{ borderColor: `${MARRON}40` }}>{q}</li>
          ))}
        </ul>
      </Aparece>
    </div>
  </section>
);

export const Packaging = () => (
  <section style={{ background: VERDE }}>
    <img src={packaging} loading="lazy" alt="Mockup de la etiqueta de Reyna cerrando la bolsa de un budín en porciones"
      className="aspect-[4/5] w-full object-cover object-[50%_78%] md:aspect-[16/9]" />
  </section>
);

/** Ro sale corriendo de la foto con el budin a cuestas: va pegada como un
 *  sticker entre los dos planos. */
export const Relato = ({ textos }: { textos: Textos }) => (
  <section className="relative px-6 pb-24 md:pb-32" style={{ background: VERDE, color: MARRON }}>
    <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[1fr_auto] md:items-end md:gap-16">
      <motion.img
        src={roCorre} loading="lazy" alt="Ro corriendo con un budín gigante a cuestas"
        initial={{ x: "-40vw", rotate: -8 }} whileInView={{ x: 0, rotate: 0 }}
        viewport={{ once: true, margin: "-60px" }} transition={{ type: "spring", stiffness: 70, damping: 13 }}
        className="-mt-28 aspect-[900/1397] w-[min(66vw,24rem)] justify-self-center md:order-2 md:-mt-40"
      />
      <Aparece className="md:pb-10">
        <p className="max-w-[36rem] text-lg leading-relaxed md:text-xl">{textos.relato}</p>
      </Aparece>
    </div>
  </section>
);

const STICKERS = [
  { src: halloween, alt: "Sticker de Halloween: Budín ó truco, con Ro de bruja", medida: "620 / 824", clase: "w-[46%] md:w-[25%]", giro: -4 },
  { src: fiestas, alt: "Tarjeta de fin de año: Felices fiestas, con gorro y anteojos de arbolito", medida: "560 / 1089", clase: "w-[36%] md:w-[19%]", giro: 5 },
  { src: felizDia, alt: "Sticker de Feliz día, con la cara de Ro", medida: "820 / 432", clase: "-mt-3 w-[72%] md:mt-0 md:w-[27%]", giro: -3 },
  { src: felizDiaCorre, alt: "Sticker de Feliz día, con Ro corriendo", medida: "820 / 432", clase: "-mt-1 ml-[18%] w-[72%] md:-ml-6 md:mt-40 md:w-[27%]", giro: 4 },
];

/** Los stickers tal como salieron, enteros: son los que muestran que cambia
 *  todo menos la cara. */
export const Disfraces = () => (
  <section className="overflow-x-clip px-6 py-24 md:py-32" style={{ background: CREMA, color: MARRON }}>
    <div className="mx-auto max-w-5xl">
      <Aparece>
        <img src={tituloDisfraza} alt="Ro se disfraza" className="w-full" />
        <Bajada>y sigue siendo Ro</Bajada>
      </Aparece>
      <div className="mt-12 flex flex-wrap items-center justify-center gap-x-[6%] gap-y-6 md:mt-20 md:flex-nowrap md:gap-x-4">
        {STICKERS.map((s, i) => (
          <motion.img
            key={s.src} src={s.src} alt={s.alt} loading="lazy"
            initial={{ opacity: 0, scale: 1.35, rotate: s.giro * 3 }} whileInView={{ opacity: 1, scale: 1, rotate: s.giro }}
            viewport={{ once: true, margin: "-60px" }} transition={{ type: "spring", stiffness: 260, damping: 18, delay: (i % 2) * 0.12 }}
            className={`${s.clase} drop-shadow-[0_6px_10px_rgba(50,31,23,.22)]`} style={{ aspectRatio: s.medida }}
          />
        ))}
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

/** El remate termina en «¡poné la pava!», y el mate ya esta servido. */
export const Remate = ({ textos }: { textos: Textos }) => (
  <section className="px-6 py-24 md:py-36" style={{ background: VERDE, color: MARRON }}>
    <Aparece className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[1fr_auto] md:gap-16">
      <p className="text-balance text-[clamp(1.6rem,4.4vw,3rem)] font-semibold leading-[1.15] tracking-[-0.015em]">{textos.cierre}</p>
      <img src={mate} alt="" loading="lazy" className="mx-auto aspect-[820/1070] w-[44vw] max-w-[15rem] -rotate-6" />
    </Aparece>
  </section>
);
