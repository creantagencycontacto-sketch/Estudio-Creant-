import type { ComponentType, ReactNode } from "react";
import { motion } from "framer-motion";
import Calesita from "@/components/Calesita";
import { ONDA, type Forma } from "@/components/formas";

/**
 * El universo de una marca, armado por planos.
 *
 * La version anterior era la misma ficha para las ocho: la tipografia de
 * Creant, las etiquetas en mono, la paleta en cuadritos y las piezas en
 * grillas parejas con epigrafe. Cambiaba el color de fondo y nada mas, asi que
 * entrar a una marca se sentia como seguir en la web.
 *
 * Aca cada marca arma su propia secuencia, y la que habla es la marca: sus
 * piezas a sangre, sus colores como campos enteros, su forma propia en los
 * cortes. El texto del estudio va en caja baja y sin gritar —es una nota al
 * margen del trabajo, no el titular—. La tipografia de Creant recien vuelve en
 * la navegacion del final, que es justamente cuando uno sale del universo.
 */

export type Pieza = { src: string; alt: string };

/** Los textos salen de la ficha de la marca y no se repiten en los planos:
 *  asi una correccion de copy se hace en un solo lugar. */
export type Textos = { pregunta: string; relato: string; cierre?: string };

type Base = {
  /** El corte ondulado de Grannie, como el dulce cayendo. */
  onda?: boolean;
  /** Un corte con la forma propia de la marca, en vez de una linea recta.
   *  Toma el color de este plano y se monta sobre el anterior. */
  corte?: Forma;
};

/** Un titulo de una linea, o de dos tamaños: lo que se cuenta, grande, y lo
 *  que lo explica, junto y mas chico abajo. En un solo tamaño el corte de
 *  linea caia donde quisiera y dejaba una palabra sola colgando. */
export type Titulo = string | [string, string];
const comoTexto = (t: Titulo) => (typeof t === "string" ? t : t.join(", "));

/** Como se ven las piezas en la ronda. Sin nada, el formato de etiqueta de
 *  Grannie: 3 / 5 y recortadas a esa medida. */
type Ronda = { proporcion?: string; enteras?: boolean; ancho?: string };

export type Plano = Base & (
  | { tipo: "portada"; fondo: string; tinta: string; logo: string; alt: string; bajada: string; detalle?: string }
  | { tipo: "pregunta"; fondo: string; tinta: string; alcance: string[] }
  | { tipo: "relato"; fondo: string; tinta: string; pieza?: Pieza & { fondo: string } }
  | { tipo: "estante"; fondo: string; tinta: string; titulo: string; piezas: Pieza[] }
  | ({ tipo: "calesita"; fondo: string; tinta: string; titulo: Titulo; piezas: Pieza[] } & Ronda)
  | ({ tipo: "entrada"; fondo: string; tinta: string; logo: string; anchoLogo?: string; alt: string; bajada: string; detalle?: string;
      titulo: Titulo; piezas: Pieza[]; alcance: string[] } & Ronda)
  | { tipo: "galeria"; fondo: string; tinta: string; titulo?: string; columnas: 2 | 3; piezas: Pieza[] }
  | { tipo: "par"; fondo: string; piezas: [Pieza, Pieza] }
  | { tipo: "cita"; fondo: string; tinta: string }
  | { tipo: "paleta"; fondo: string; colores: string[] }
  /** Un plano que solo tiene esta marca: su momento. Dibuja su propia seccion,
   *  con su fondo y su corte. */
  | { tipo: "propio"; componente: ComponentType<{ textos: Textos }> }
);

/** Va como mascara y el color lo pone el fondo: la misma forma sirve para
 *  cualquier plano. Con un pixel de solape con el de arriba: sin eso, en
 *  algunas pantallas queda una rayita del fondo entre el corte y el bloque. */
export const Corte = ({ color, forma = ONDA }: { color: string; forma?: Forma }) => (
  <span
    aria-hidden="true"
    className="pointer-events-none absolute inset-x-0 block"
    style={{
      top: 1 - forma.alto, height: forma.alto, background: color,
      WebkitMaskImage: forma.mascara, maskImage: forma.mascara,
      WebkitMaskRepeat: "repeat-x", maskRepeat: "repeat-x",
      WebkitMaskSize: `${forma.ancho}px ${forma.alto}px`, maskSize: `${forma.ancho}px ${forma.alto}px`,
      WebkitMaskPosition: "left bottom", maskPosition: "left bottom",
    }}
  />
);

const corteDe = (p: Base & { fondo: string }) =>
  p.corte || p.onda ? <Corte color={p.fondo} forma={p.corte} /> : null;

export const Aparece = ({ children, className }: { children: ReactNode; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5 }}
    className={className}
  >
    {children}
  </motion.div>
);

export const TituloEnDos = ({ titulo }: { titulo: Titulo }) =>
  typeof titulo === "string" ? (
    <p className="max-w-[30rem] text-[clamp(1.6rem,4vw,2.6rem)] font-semibold leading-[1.1] tracking-[-0.02em]">
      {titulo}
    </p>
  ) : (
    <p className="font-semibold tracking-[-0.02em]">
      <span className="block text-[clamp(2.8rem,9vw,5.5rem)] leading-[0.95]">{titulo[0]}</span>
      <span className="mt-2 block whitespace-nowrap text-[clamp(1.5rem,4.5vw,2.6rem)] leading-tight">{titulo[1]}</span>
    </p>
  );

// Las piezas en ronda: giran solas, se arrastran para girarlas a mano, y tocar
// una la trae al frente y la deja quieta para mirarla. La proporcion va fija,
// para que la ronda tenga su alto antes de que carguen las imagenes.
export const RondaDePiezas = ({ piezas, titulo, tinta, proporcion = "3 / 5", enteras = false, ancho = "w-[36vw] max-w-[12rem]" }: {
  piezas: Pieza[]; titulo: Titulo; tinta: string;
} & Ronda) => (
  <Calesita
    items={piezas} titulo={comoTexto(titulo)} tinta={tinta}
    nombre={(x) => x.alt}
    ancho={ancho}
    cara={(x) => (
      <img src={x.src} alt="" draggable={false} loading="lazy"
        style={{ aspectRatio: proporcion }} className={`w-full ${enteras ? "object-contain" : "object-cover"}`} />
    )}
  />
);

const PlanoUnico = ({ p, t }: { p: Plano; t: Textos }) => {
  switch (p.tipo) {
    case "propio":
      return <p.componente textos={t} />;

    case "entrada":
      // La entrada del universo en un solo espacio: el logo, la pregunta, la
      // respuesta girando y lo que se hizo. Antes eran una portada con el logo
      // solo y un bloque naranja con la pregunta en marron: sosa de estructura
      // y con un contraste que a Mili no le gustaba.
      return (
        <section className="relative px-6 pb-24 pt-24 md:pb-32 md:pt-28" style={{ background: p.fondo, color: p.tinta }}>
          <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
            <motion.img
              src={p.logo} alt={p.alt}
              initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
              className={p.anchoLogo ?? "w-[min(46vw,16rem)]"}
            />
            <p className="mt-6 text-xl font-semibold md:text-2xl">{p.bajada}</p>
            {p.detalle ? <p className="mt-1 text-base opacity-80">{p.detalle}</p> : null}
          </div>

          {/* Aire medido para que en celular las etiquetas ya asomen al pie de
              la primera pantalla: que se vea que abajo hay algo moviendose. */}
          <Aparece className="mx-auto mt-14 max-w-5xl md:mt-24">
            <p className="max-w-[46rem] text-[clamp(1.9rem,5vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em]">
              {t.pregunta}
            </p>
          </Aparece>

          {/* La respuesta a la pregunta, girando. En celular la ronda llega
              hasta el borde de la pantalla. */}
          <div className="mx-auto mt-14 max-w-6xl md:mt-24">
            <Aparece className="mx-auto max-w-5xl">
              <TituloEnDos titulo={p.titulo} />
            </Aparece>
            <div className="-mx-6 mt-8 md:mx-0">
              <RondaDePiezas piezas={p.piezas} titulo={p.titulo} tinta={p.tinta}
                proporcion={p.proporcion} enteras={p.enteras} ancho={p.ancho} />
            </div>
          </div>

          {/* Lo que el que mira tiene que poder responder sin leer el relato:
              que se hizo en esta marca. */}
          <Aparece className="mx-auto mt-16 max-w-5xl md:mt-24">
            <p className="text-sm font-semibold">Qué hicimos</p>
            <ul className="mt-4 grid border-t md:grid-cols-2 md:gap-x-10" style={{ borderColor: `${p.tinta}40` }}>
              {p.alcance.map((a) => (
                <li key={a} className="border-b py-4 text-lg md:text-xl" style={{ borderColor: `${p.tinta}40` }}>{a}</li>
              ))}
            </ul>
          </Aparece>
        </section>
      );

    case "portada":
      return (
        <section className="relative flex min-h-[100svh] flex-col items-center justify-center px-6 py-24 text-center"
                 style={{ background: p.fondo, color: p.tinta }}>
          <motion.img
            src={p.logo} alt={p.alt}
            initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
            className="w-[min(72vw,26rem)]"
          />
          <p className="mt-10 text-xl font-semibold md:text-2xl">{p.bajada}</p>
          {p.detalle ? <p className="mt-2 text-base opacity-80">{p.detalle}</p> : null}
          <span aria-hidden="true" className="absolute bottom-8 text-2xl opacity-60">↓</span>
        </section>
      );

    case "pregunta":
      return (
        <section className="relative px-6 py-24 md:py-32" style={{ background: p.fondo, color: p.tinta }}>
          {corteDe(p)}
          <Aparece className="mx-auto max-w-5xl">
            <p className="max-w-[46rem] text-[clamp(1.9rem,5vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em]">
              {t.pregunta}
            </p>
            {/* Lo que el que mira tiene que poder responder sin leer el
                relato: que se hizo en esta marca. */}
            <div className="mt-14 md:mt-20">
              <p className="text-sm font-semibold">Qué hicimos</p>
              <ul className="mt-4 grid border-t md:grid-cols-2 md:gap-x-10" style={{ borderColor: `${p.tinta}40` }}>
                {p.alcance.map((a) => (
                  <li key={a} className="border-b py-4 text-lg md:text-xl" style={{ borderColor: `${p.tinta}40` }}>{a}</li>
                ))}
              </ul>
            </div>
          </Aparece>
        </section>
      );

    case "relato":
      return (
        <section className="relative px-6 py-24 md:py-32" style={{ background: p.fondo, color: p.tinta }}>
          {corteDe(p)}
          <div className={`mx-auto grid max-w-5xl items-center gap-12 ${p.pieza ? "md:grid-cols-2 md:gap-16" : ""}`}>
            <Aparece>
              <p className="max-w-[36rem] text-lg leading-relaxed md:text-xl">{t.relato}</p>
            </Aparece>
            {p.pieza ? (
              <Aparece>
                <div style={{ background: p.pieza.fondo }}>
                  <img src={p.pieza.src} alt={p.pieza.alt} loading="lazy" className="w-full" />
                </div>
              </Aparece>
            ) : null}
          </div>
        </section>
      );

    case "estante":
      return (
        <section className="relative py-24 md:py-32" style={{ background: p.fondo, color: p.tinta }}>
          {corteDe(p)}
          <Aparece className="mx-auto max-w-6xl px-6">
            <p className="max-w-[30rem] text-[clamp(1.6rem,4vw,2.6rem)] font-semibold leading-[1.1] tracking-[-0.02em]">
              {p.titulo}
            </p>
          </Aparece>
          {/* En celular es un estante que se recorre de costado, como mirar
              frascos en una gondola: apiladas de a dos, diez etiquetas son
              cinco pantallas de lo mismo. En compu entran todas a la vista. */}
          <div className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:mx-auto md:grid md:max-w-6xl md:grid-cols-5 md:gap-6 md:overflow-visible md:pb-0">
            {p.piezas.map((x, i) => (
              <motion.img
                key={x.src} src={x.src} alt={x.alt} loading="lazy"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.45, delay: (i % 5) * 0.06 }}
                className="w-[44vw] max-w-[14rem] shrink-0 snap-start md:w-full md:max-w-none"
              />
            ))}
          </div>
        </section>
      );

    case "calesita":
      // En celular la ronda llega hasta el borde de la pantalla
      return (
        <section className="relative py-24 md:py-32" style={{ background: p.fondo, color: p.tinta }}>
          {corteDe(p)}
          <Aparece className="mx-auto max-w-6xl px-6">
            <TituloEnDos titulo={p.titulo} />
          </Aparece>
          <div className="mx-auto mt-12 max-w-6xl md:px-6">
            <RondaDePiezas piezas={p.piezas} titulo={p.titulo} tinta={p.tinta}
              proporcion={p.proporcion} enteras={p.enteras} ancho={p.ancho} />
          </div>
        </section>
      );

    case "galeria":
      return (
        <section className="relative px-6 py-24 md:py-32" style={{ background: p.fondo, color: p.tinta }}>
          {corteDe(p)}
          <div className="mx-auto max-w-5xl">
            {p.titulo ? (
              <Aparece>
                <p className="max-w-[30rem] text-[clamp(1.6rem,4vw,2.6rem)] font-semibold leading-[1.1] tracking-[-0.02em]">
                  {p.titulo}
                </p>
              </Aparece>
            ) : null}
          </div>
          {/* De a tres en celular quedaban dos arriba y una sola abajo, que
              parece que falta algo. Ahi va como el estante: de costado. */}
          <div className={`${p.titulo ? "mt-12" : ""} ${p.columnas === 3
            ? "-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:mx-auto md:grid md:max-w-5xl md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0"
            : "mx-auto grid max-w-5xl gap-6 md:grid-cols-2"}`}>
            {p.piezas.map((x) => (
              <Aparece key={x.src} className={p.columnas === 3 ? "w-[58vw] max-w-[17rem] shrink-0 snap-start md:w-auto md:max-w-none" : ""}>
                <img src={x.src} alt={x.alt} loading="lazy" className="w-full" />
              </Aparece>
            ))}
          </div>
        </section>
      );

    case "par":
      // A sangre y sin aire entre las dos: dos piezas pegadas se leen como una
      // sola escena, separadas se vuelven una grilla de catalogo.
      return (
        <section className="relative grid md:grid-cols-2" style={{ background: p.fondo }}>
          {corteDe(p)}
          {p.piezas.map((x) => (
            <img key={x.src} src={x.src} alt={x.alt} loading="lazy" className="aspect-square w-full object-cover" />
          ))}
        </section>
      );

    case "cita":
      if (!t.cierre) return null;
      return (
        <section className="relative px-6 py-24 md:py-36" style={{ background: p.fondo, color: p.tinta }}>
          {corteDe(p)}
          <Aparece className="mx-auto max-w-4xl">
            <p className="text-[clamp(1.6rem,4.4vw,3rem)] font-semibold leading-[1.15] tracking-[-0.015em]">
              «{t.cierre}»
            </p>
          </Aparece>
        </section>
      );

    case "paleta":
      // Bloques grandes y no muestritas, pero sobre un fondo propio y con
      // aire entre ellos: pegados a sangre, el color que coincidia con el
      // plano de arriba se fundia con el y la paleta parecia tener uno menos.
      //
      // Sin codigos de color. El portfolio muestra el resultado; los codigos
      // son del manual, que es del cliente y no se publica.
      return (
        <section className="relative px-6 py-16 md:py-20" style={{ background: p.fondo }}>
          <div className="mx-auto grid max-w-5xl gap-2" style={{ gridTemplateColumns: `repeat(${p.colores.length}, minmax(0,1fr))` }}>
            {p.colores.map((c) => (
              <div key={c} aria-hidden="true" className="h-32 md:h-44" style={{ background: c }} />
            ))}
          </div>
        </section>
      );
  }
};

const Planos = ({ planos, textos }: { planos: Plano[]; textos: Textos }) => (
  <>
    {planos.map((p, i) => <PlanoUnico key={i} p={p} t={textos} />)}
  </>
);

export default Planos;
