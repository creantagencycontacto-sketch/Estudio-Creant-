import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { X } from "lucide-react";
import Marco from "@/components/Marco";
import Planos from "@/components/Planos";
import Calesita from "@/components/Calesita";
import { MARCAS, type Marca } from "@/marcas";

/**
 * Portfolio de marcas.
 *
 * La puerta es una calesita con los ocho logos en la misma tinta, girando: cada
 * identidad fue diseñada para destacar, y juntas y a todo color se pelean. Se
 * toca una para entrar a su universo. Durante un tiempo fue una grilla con una
 * pieza de cada marca, pero Mili prefiere que en la puerta se vean las marcas
 * y que las piezas se descubran adentro.
 *
 * Al abrir una NO se despliega una ficha más abajo, que era el problema de la
 * version anterior: la pagina no se movia y el usuario creia que su click no
 * habia hecho nada. Ahora entra a pantalla completa y pintada con los colores
 * de esa marca — el cambio es imposible de no ver, y ademas es lo unico que se
 * parece a "entrar" a una identidad.
 *
 * Los ocho archivos de logo estan aplanados a un solo marron, asi que se usan
 * como mascara y el color lo pone el CSS. Por eso cada marca puede mostrar su
 * logo en su propio color sin tener ocho archivos mas.
 *
 * Las etiquetas chicas del panel van al 80% de opacidad y no al 55%: cada
 * marca trae su propio par de fondo y tinta, y con NMO —el par mas ajustado—
 * recien al 70% se llega al minimo de contraste. El 80% deja margen para las
 * ocho sin tener que calcular caso por caso.
 *
 * Nunca se publica el manual completo: se muestra el resultado, no la
 * herramienta con la que el cliente lo aplica.
 */

/** El logo va como máscara: los archivos son monocromos, el color lo pone el CSS. */
const LogoMascara = ({ src, color, className }: { src: string; color: string; className?: string }) => (
  <span
    aria-hidden="true"
    className={className}
    style={{
      background: color,
      WebkitMaskImage: `url(${src})`, maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat",
      WebkitMaskSize: "contain", maskSize: "contain",
      WebkitMaskPosition: "center", maskPosition: "center",
    }}
  />
);

/** El logo en su tarjeta de la calesita. Todos ocupan la misma superficie: el
 *  ancho y el alto salen de la proporcion de cada archivo.
 *
 *  La tarjeta es opaca a proposito. Sueltos, los logos de la misma tinta se
 *  encimaban al cruzarse en la ronda y se volvian una sola mancha; con fondo,
 *  la de adelante tapa a la de atras y se lee la profundidad. */
const LogoEnRonda = ({ marca }: { marca: Marca }) => {
  const lado = 0.5; // raiz de la superficie de cada logo, en anchos de tarjeta
  const raiz = Math.sqrt(marca.proporcion);
  return (
    // La tarjeta es de 4:3: el alto va en porcentaje de tres cuartos del ancho
    <span className="flex aspect-[4/3] w-full items-center justify-center border border-background/15 bg-tunel transition-colors group-hover:border-primary">
      <span className="block" style={{
        width: `${Math.min(1, lado / raiz) * 100}%`,
        height: `${Math.min(1, (lado * raiz) / 0.75) * 100}%`,
      }}>
        <LogoMascara src={marca.logo} color="hsl(var(--background))" className="block h-full w-full" />
      </span>
    </span>
  );
};

const Universo = ({ marca, siguiente, cerrar, abrir }: {
  marca: Marca; siguiente: Marca; cerrar: () => void; abrir: (m: Marca) => void;
}) => {
  const panel = useRef<HTMLDivElement>(null);

  // Mientras el universo esta abierto la pagina de atras no se scrollea: si no,
  // al llegar al final del panel el scroll "salta" a la grilla y desorienta.
  useEffect(() => {
    // Y el panel arranca arriba. El navegador le heredaba la posicion de
    // scroll de la pagina, asi que en los casos largos abria por la mitad y
    // el logo, el nombre y la pregunta quedaban arriba de la pantalla.
    panel.current?.scrollTo(0, 0);
    const previo = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const conEsc = (e: KeyboardEvent) => e.key === "Escape" && cerrar();
    window.addEventListener("keydown", conEsc);
    return () => {
      document.body.style.overflow = previo;
      window.removeEventListener("keydown", conEsc);
    };
  }, [cerrar]);

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      role="dialog" aria-modal="true" aria-label={`Universo de la marca ${marca.nombre}`}
      ref={panel}
      className="fixed inset-0 z-50 overflow-y-auto"
      style={{ background: marca.fondo, color: marca.tinta }}
    >
      <button
        onClick={cerrar}
        aria-label="Cerrar"
        // Solido y no transparente: flota sobre planos de colores muy
        // distintos, y casi transparente se pisaba con el texto al scrollear.
        className="fixed right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full shadow-md transition-opacity hover:opacity-80 md:right-8 md:top-8"
        // El aro es del color de fondo de la marca: sin el, sobre un plano del
        // mismo color que el boton quedaba la cruz sola.
        style={{ background: marca.tinta, color: marca.fondo, outline: `3px solid ${marca.fondo}` }}
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>

      {marca.planos ? (
        <Planos planos={marca.planos}
          textos={{ pregunta: marca.pregunta ?? marca.concepto, relato: marca.relato, cierre: marca.cierre }} />
      ) : (
      <motion.div
        initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.08 }}
        className="container mx-auto max-w-5xl px-6 pb-24 pt-20 md:pt-28"
      >
        {/* El titulo arriba y a todo el ancho, y el logo al costado del texto.
            Antes el logo abria solo la pagina y dejaba un hueco enorme a su
            derecha, que lo hacia ver colgado. */}
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em]" style={{ opacity: 0.8 }}>
          {marca.rubro}
        </p>
        <h2 className="mt-3 font-display text-[clamp(2rem,6vw,4rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.035em]">
          {marca.nombre}
        </h2>

        {/* La columna derecha lleva ancho fijo y los logos se miden por ancho y
            no por alto. Con la columna ajustada al contenido quedaban del alto
            pedido pero angostos, y las variantes con texto curvo no se leian. */}
        <div className="mt-10 grid gap-10 md:grid-cols-[1fr_15rem] md:items-start md:gap-14">
          <div>
            <p className="max-w-[34rem] text-xl font-semibold leading-snug md:text-2xl">
              {marca.pregunta ?? marca.concepto}
            </p>

            <p className="mt-7 max-w-[38rem] text-lg leading-relaxed" style={{ opacity: 0.85 }}>
              {marca.relato}
            </p>

            {marca.cierre ? (
              <p className="mt-7 max-w-[38rem] border-l-2 pl-5 text-lg leading-relaxed"
                 style={{ borderColor: marca.colorLogo }}>
                {marca.cierre}
              </p>
            ) : null}
          </div>

          <div className="md:pt-1">
            {marca.logos?.length ? (
              <>
                <img src={marca.logos[0]} alt={`Logo de ${marca.nombre}`}
                     className="w-full max-w-[13rem]" />
                {marca.logos.length > 1 ? (
                  <div className="mt-6 flex flex-wrap items-center gap-5 border-t pt-6"
                       style={{ borderColor: `${marca.tinta}26` }}>
                    {/* Las variantes van casi tan grandes como el principal:
                        varias traen texto curvo o dibujo, y achicadas se
                        vuelven una mancha en vez de leerse. */}
                    {marca.logos.slice(1, 3).map((l) => (
                      <img key={l} src={l} alt={`${marca.nombre}, otra versión del logo`}
                           className="w-full max-w-[11rem]" />
                    ))}
                  </div>
                ) : null}
              </>
            ) : (
              <LogoMascara src={marca.logo} color={marca.colorLogo}
                className="block h-24 w-[14rem] md:h-32 md:w-[15rem]" />
            )}
          </div>
        </div>

        <div className="mt-14">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em]" style={{ opacity: 0.8 }}>
            La paleta
          </p>
          <div className="mt-4 grid gap-3" style={{ gridTemplateColumns: `repeat(${marca.paleta.length}, minmax(0,1fr))` }}>
            {marca.paleta.map((c) => (
              <div key={c}>
                {/* El borde tiene que verse: algunas paletas incluyen el mismo
                    color del fondo y sin marco el cuadrito desaparece. */}
                <div className="h-20 md:h-28" style={{ background: c, outline: `1px solid ${marca.tinta}3D` }} />
              </div>
            ))}
          </div>
        </div>

        {marca.bloques?.map((b) => (
          <div key={b.titulo} className="mt-14">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em]" style={{ opacity: 0.8 }}>
              {b.titulo}
            </p>
            <div className={`mt-4 grid ${b.cuadrado ? "gap-3" : "gap-6"} ${
              b.columnas === 6 ? "grid-cols-3 sm:grid-cols-4 md:grid-cols-6"
              : b.columnas === 4 ? "grid-cols-2 md:grid-cols-4"
              : b.columnas === 3 ? "grid-cols-1 sm:grid-cols-3" : "sm:grid-cols-2"}`}>
              {b.piezas.map((a) => (
                <figure key={a.src}>
                  {b.cuadrado ? (
                    <div className="flex aspect-square items-center justify-center">
                      <img src={a.src} alt={a.pie ? `${marca.nombre} — ${a.pie}` : `${marca.nombre}, pieza aplicada`}
                           className="max-h-full max-w-full" loading="lazy" />
                    </div>
                  ) : b.uniforme ? (
                    <img src={a.src} alt={a.pie ? `${marca.nombre} — ${a.pie}` : `${marca.nombre}, pieza aplicada`}
                         className="aspect-[4/5] w-full object-cover" loading="lazy" />
                  ) : (
                    <img src={a.src} alt={a.pie ? `${marca.nombre} — ${a.pie}` : `${marca.nombre}, pieza aplicada`}
                         className="w-full" loading="lazy" />
                  )}
                  {a.pie ? (
                    <figcaption className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.14em]" style={{ opacity: 0.8 }}>
                      {a.pie}
                    </figcaption>
                  ) : null}
                </figure>
              ))}
            </div>
          </div>
        ))}

      </motion.div>
      )}

      <Salida siguiente={siguiente} cerrar={cerrar} abrir={abrir} />
    </motion.div>
  );
};

/**
 * La salida del universo. Es lo unico de la ficha con la tipografia de Creant,
 * y a proposito: marca el borde donde termina la marca y vuelve el estudio.
 * Y ofrece la siguiente en vez de solo volver, que es como se recorre un
 * portfolio: de caso en caso, sin pasar cada vez por la grilla.
 */
const Salida = ({ siguiente, cerrar, abrir }: {
  siguiente: Marca; cerrar: () => void; abrir: (m: Marca) => void;
}) => (
  <nav aria-label="Otras marcas" className="grano relative bg-tunel px-6 py-16 text-background md:py-20">
    <div className="mx-auto flex max-w-5xl flex-col-reverse gap-12 md:flex-row md:items-end md:justify-between">
      <button onClick={cerrar}
        className="self-start border-b border-background/30 py-2 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-background/70 transition-colors hover:border-primary hover:text-primary md:self-auto">
        ← Todas las marcas
      </button>
      <button onClick={() => abrir(siguiente)} className="group text-left md:text-right">
        <span className="block font-mono text-[0.7rem] uppercase tracking-[0.22em] text-primary">Siguiente marca</span>
        <span className="mt-3 block font-display text-[clamp(2rem,6vw,3.6rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.035em] transition-colors group-hover:text-primary">
          {siguiente.nombre} <span aria-hidden="true">→</span>
        </span>
      </button>
    </div>
  </nav>
);

const Marcas = () => {
  const [abierta, setAbierta] = useState<Marca | null>(null);

  return (
    <Marco>
      <section className="grano relative pb-14 pt-6">
        <div className="container mx-auto max-w-6xl px-6">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-muted-foreground">
            Portfolio · Branding e identidad
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-[clamp(2.4rem,8vw,5.5rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em]">
            Salieron del hormiguero<br /><span className="text-accent">listas para trabajar</span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg text-muted-foreground">
            Este no es un portfolio más. Son marcas que ya están afuera, funcionando.
            Entrá a cualquiera y mirá cómo se resolvió.
          </p>
        </div>
      </section>

      <section className="grano relative bg-tunel py-16 text-background">
        <div className="container mx-auto max-w-6xl px-6">
          <p className="mb-8 max-w-[34rem] text-sm text-background/60">
            Todas en la misma tinta: cada una fue diseñada para destacar, así que juntas
            y a todo color se pelean. Tocá una para entrar a su universo.
          </p>
          {/* Debajo de la ronda va el nombre de la que esta al frente: los
              logos solos, sin nombre, no dicen de que rubro es cada marca. */}
          <Calesita
            items={MARCAS}
            titulo="Las marcas"
            tinta="hsl(var(--background))"
            nombre={(m) => `Entrar al universo de ${m.nombre}`}
            alTocar={(m) => setAbierta(m)}
            ancho="w-[30vw] max-w-[12rem]"
            claseRonda="-mx-6 md:mx-0"
            cara={(m) => <LogoEnRonda marca={m} />}
            pie={(m) => (
              <>
                <span className="block font-mono text-[0.6rem] uppercase tracking-[0.14em] text-background/60">
                  {m.rubro}
                </span>
                <span className="mt-1 block font-display text-xl font-extrabold uppercase leading-tight tracking-tight md:text-2xl">
                  {m.nombre}
                </span>
              </>
            )}
          />
        </div>
      </section>

      {/* mode="wait": la ficha que se va termina de salir antes de que entre la
          siguiente. Si conviven, la que sale le devuelve el scroll a la pagina
          de atras mientras la nueva todavia esta abierta. */}
      {/* Si el telefono pide menos movimiento, las piezas aparecen en su lugar
          sin deslizarse. */}
      <MotionConfig reducedMotion="user">
        <AnimatePresence mode="wait">
          {abierta && (
            <Universo key={abierta.nombre} marca={abierta}
              siguiente={MARCAS[(MARCAS.indexOf(abierta) + 1) % MARCAS.length]}
              cerrar={() => setAbierta(null)} abrir={setAbierta} />
          )}
        </AnimatePresence>
      </MotionConfig>
    </Marco>
  );
};

export default Marcas;
