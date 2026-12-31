import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { FRASE, TEXTO } from "@/components/escala";
import { GRANDES } from "./grandes";
import { CHORREO, CREMA, GOTAS_EN_COMPU, MARRON, VERDE } from "./chorreo";
import cuerpo from "@/assets/marcas/reyna/ro-cuerpo.webp";
import mano from "@/assets/marcas/reyna/ro-mano.webp";
import dibujo from "@/assets/marcas/reyna/budin-dibujo.webp";
import dibujoBorde from "@/assets/marcas/reyna/budin-dibujo-borde.webp";
import foto from "@/assets/marcas/reyna/budin-foto.webp";
import fotoBorde from "@/assets/marcas/reyna/budin-foto-borde.svg";
import film from "@/assets/marcas/reyna/film-verde.webp";
import logo from "@/assets/marcas/reyna/logo-verde.svg";
import enGrande from "@/assets/marcas/reyna/en-grande.svg";

/**
 * Aguanta, Ro. El momento de Reyna: mientras el dedo aguanta apretado, el budin
 * crece en sus manos. Aplasta las letras GRANDES contra el techo, deja de ser
 * dibujo y se vuelve un budin de verdad, ocupa toda la pantalla y recien ahi el
 * chocolate se derrama, hasta gotear sobre el plano que sigue. Si se suelta
 * antes, se desinfla.
 *
 * Todo se mueve por afuera de React, escribiendo transform en cada cuadro: son
 * mas de veinte elementos a la vez y pasar por el estado los trababa. El
 * estado de React solo cambia tres veces: al apretar, al soltar y al llenarse.
 */

// Medidas del dibujo de Ro, en la unidad del archivo original
const APOYO = { x: 310, y: 357 }; // el borde de abajo del molde: escalando desde ahi, no se despega de las manos
const PIES = { x: 347, y: 985 };
const CENTRO = 330;
const CAPAS = {
  cuerpo: { x: 30, y: 290, w: 580, h: 695 },
  mano: { x: 100, y: 290, w: 105, h: 90 },
  dibujo: { x: 28, y: 15, w: 590, h: 381 },
  foto: { x: 36, y: 88, w: 514, h: 306 },
};
const ALTO_DIBUJO = 342, ALTO_FOTO = 269;
const FOTO = 1.2; // la foto es mas petisa que el dibujo: se compensa para que el cambio no pegue un salto
const LETRA = { ancho: 766.7, alto: 108.4 };
/** Hasta donde se agranda la foto, en pixeles de pantalla. El archivo mide 1336
 *  de ancho: mas alla de esto se ve estirada, y no hace falta, porque el budin
 *  ya se salio de la pantalla por arriba. */
const ANCHO_MAXIMO_FOTO = 1440;
const PIE = 24;
const SEGUNDOS_AL_TOPE = 0.9; // cuanto se queda el budin sin entrar en la pantalla, antes del derrame

const Aguante = () => {
  const quieta = useReducedMotion() ?? false;
  const caja = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const botonOtra = useRef<HTMLButtonElement>(null);
  const renglones = useRef<(SVGGElement | null)[]>([]);
  const elCuerpo = useRef<HTMLImageElement>(null);
  const elMano = useRef<HTMLImageElement>(null);
  const budin = useRef<Record<"dibujo" | "dibujoBorde" | "foto" | "fotoBorde", HTMLImageElement | null>>(
    { dibujo: null, dibujoBorde: null, foto: null, fotoBorde: null });
  const bano = useRef<HTMLDivElement>(null);
  const gotas = useRef<HTMLSpanElement>(null);
  const confites = useRef<HTMLDivElement>(null);

  const [aviso, setAviso] = useState<"quieto" | "aguanta" | "casi">("quieto");
  const [lleno, setLleno] = useState(false);
  const [listo, setListo] = useState(false); // «Otra vez» recien se puede tocar con el dedo ya levantado
  const [trama, setTrama] = useState({ filas: 12, columnas: 1, salto: 800, cx: 0, gotas: 1 });

  /** Lo que sale de medir la pantalla. */
  const medidas = useRef({ W: 0, H: 0, u: 0.3, cx: 0, aplasta: 0.15, base: 0, techo: 1, max: 4, reposo: 76, kx: 1, paso: 60, arriba: 5, x0: 0 });
  /** Lo que cambia en cada cuadro: carga (0 a 1), escala, giro y baño, con sus velocidades. */
  const est = useRef({
    carga: 0, escala: 1, vEscala: 0, giro: 0, vGiro: 0, bano: 0, vBano: 0,
    dedo: false, apretado: false, teclado: false, x0: 0, dx: 0,
    esFoto: false, tope: 0, lleno: false, respira: 0, visible: false, cuadro: 0, previo: 0,
  });

  /** El momento en que deja de ser dibujo: saltan los confites del budin. */
  const estallar = useCallback(() => {
    const el = confites.current;
    if (!el?.animate) return;
    const { u, cx: x, base, W } = medidas.current;
    const y = base - (PIES.y - APOYO.y) * u - 150 * u * est.current.escala;
    el.replaceChildren();
    for (let i = 0; i < 18; i++) {
      const p = document.createElement("span");
      p.style.cssText = `position:absolute;left:0;top:0;width:${10 + Math.random() * 12}px;height:${5 + Math.random() * 2}px;border-radius:9px;background:${i % 4 ? CREMA : MARRON}`;
      el.append(p);
      const angulo = (i / 18) * Math.PI * 2, fuerza = 90 + Math.random() * W * 0.35, giro = Math.random() * 720 - 360;
      const dx = Math.cos(angulo) * fuerza, dy = Math.sin(angulo) * fuerza * 0.6 - 90;
      p.animate([
        { transform: `translate(${x}px,${y}px) rotate(0) scale(.4)`, opacity: 1 },
        { transform: `translate(${x + dx}px,${y + dy}px) rotate(${giro * 0.6}deg)`, opacity: 1, offset: 0.45, easing: "ease-in" },
        { transform: `translate(${x + dx * 1.35}px,${y + dy + 420}px) rotate(${giro}deg)`, opacity: 0 },
      ], { duration: 900 + Math.random() * 500, easing: "cubic-bezier(.15,.8,.4,1)", fill: "forwards" });
    }
  }, []);

  const pintar = useCallback((ahora: number) => {
    const k = est.current, { u, aplasta, base, techo, H, kx, paso, arriba, x0 } = medidas.current;

    // Ro se achata con el peso, y tiembla cada vez mas
    const sy = 1 - aplasta * k.carga, sx = 1 + 0.5 * aplasta * k.carga;
    const tiembla = (k.apretado || k.tope > 0) && !quieta ? Math.sin(ahora * 0.075) * k.carga ** 2 * 2.6 : 0;
    const deRo = `translate3d(${tiembla.toFixed(2)}px,0,0) scale(${sx.toFixed(4)},${sy.toFixed(4)})`;
    if (elCuerpo.current) elCuerpo.current.style.transform = deRo;
    if (elMano.current) elMano.current.style.transform = deRo;

    // El budin va apoyado en las manos: baja y se corre con ellas
    const hunde = (PIES.y - APOYO.y) * u * (1 - sy);
    const corre = (APOYO.x - PIES.x) * u * (sx - 1) + tiembla;
    for (const [nombre, el] of Object.entries(budin.current)) {
      if (!el) continue;
      const esFoto = nombre.startsWith("foto");
      el.style.transform = `translate3d(${corre.toFixed(2)}px,${hunde.toFixed(2)}px,0) rotate(${k.giro.toFixed(2)}deg) scale(${(k.escala * (esFoto ? FOTO : 1)).toFixed(4)})`;
      el.style.visibility = esFoto === k.esFoto ? "visible" : "hidden";
    }

    // Las letras se reparten el lugar que queda entre el techo y el budin. Las
    // de abajo, que reciben el empujon, se aplastan antes que las de arriba.
    const lomo = base - (PIES.y - APOYO.y) * u + hunde - (k.esFoto ? ALTO_FOTO * FOTO : ALTO_DIBUJO) * u * k.escala;
    const lugar = Math.max(0, Math.min(techo, lomo + 6)), aire0 = Math.max(lugar / techo, 0.0001);
    const pesos = Array.from({ length: arriba }, (_, i) => aire0 ** (0.1 + (1.7 * i) / Math.max(1, arriba - 1)));
    const suma = pesos.reduce((a, b) => a + b, 0);
    let y = 0;
    renglones.current.forEach((el, i) => {
      if (!el) return;
      let h = paso;
      if (i < arriba) h = (lugar * pesos[i]) / suma;
      // El primero de abajo se estira con el budin, y queda por detras de el
      else if (i === arriba) { y = lugar; h = techo + paso - lugar; }
      else y = techo + (i - arriba) * paso;
      const aire = Math.min(h * 0.13, 8);
      el.setAttribute("transform", `translate(${x0.toFixed(1)} ${(y + aire / 2).toFixed(1)}) scale(${kx.toFixed(4)} ${Math.max(0, (h - aire) / LETRA.alto).toFixed(4)})`);
      y += h;
    });

    if (bano.current) bano.current.style.transform = `translate3d(0,${(k.bano - H - 4).toFixed(1)}px,0)`;
    // Ya derramado, el chocolate cuelga sobre el plano que sigue: ahi las gotas
    // se acortan para no llegar a la primera linea de texto.
    const abajo = Math.max(0, Math.min(1, (k.bano / H - 0.5) * 2)), corta = (1 + k.carga * 0.35) * (1 - abajo) + 0.62 * abajo;
    if (gotas.current) gotas.current.style.transform = `scaleY(${Math.max(0.6, Math.min(2.1, corta + k.vBano / 1100)).toFixed(3)})`;
  }, [quieta]);

  const cuadro = useCallback((ahora: number) => {
    const k = est.current, { max, reposo, H, W } = medidas.current;
    k.cuadro = 0;
    if (!k.visible) return;
    const dt = k.previo ? Math.min(0.04, (ahora - k.previo) / 1000) : 0.016;
    k.previo = ahora;

    if (k.tope > 0) {
      k.tope -= dt;
      if (k.tope <= 0) {
        k.tope = 0; k.lleno = true; k.apretado = false;
        setLleno(true); navigator.vibrate?.(30);
      }
    } else if (!k.lleno) {
      const late = 0.35 + 1.3 * Math.sin((ahora / 440) * Math.PI) ** 2; // hincha de a latidos
      k.carga += dt * (k.apretado ? (0.24 + 0.24 * k.carga) * late : -(0.14 + 0.6 * k.carga));
      k.carga = Math.max(0, Math.min(1, k.carga));
      if (k.carga >= 1) k.tope = SEGUNDOS_AL_TOPE;
    }

    let quiere = Math.exp(Math.log(max) * k.carga ** 0.92);
    if (k.respira > 0 && !k.apretado) {
      k.respira -= dt;
      quiere += 0.09 * Math.sin((Math.max(0, k.respira) / 1.3) * Math.PI * 2) ** 2;
    }
    // Resortes, en dos pasos por cuadro: de a uno, en telefonos lentos rebotan de mas
    for (let i = 0, h = dt / 2; i < 2; i++) {
      k.vEscala += (190 * (quiere - k.escala) - 13 * k.vEscala) * h; k.escala += k.vEscala * h;
      const inclina = k.apretado ? Math.max(-5, Math.min(5, (k.dx / Math.max(W, 1)) * 14)) + Math.sin(ahora / 390) * 2 * k.carga : 0;
      k.vGiro += (80 * (inclina - k.giro) - 6.5 * k.vGiro) * h; k.giro += k.vGiro * h;
      const cae = k.lleno ? H + 4 : reposo + k.carga * (W < 1000 ? 36 : 0);
      k.vBano += ((k.lleno ? 34 : 90) * (cae - k.bano) - (k.lleno ? 9.5 : 12) * k.vBano) * h; k.bano += k.vBano * h;
      if (k.lleno && k.bano > H + 4) { k.bano = H + 4; k.vBano = 0; }
    }
    if (!k.esFoto && k.escala > 1.7) { k.esFoto = true; k.vEscala += 3.2; estallar(); navigator.vibrate?.(12); }
    if (k.esFoto && k.escala < 1.25) k.esFoto = false;
    pintar(ahora);

    // Quieto, no se gasta bateria dibujando siempre lo mismo
    const seMueve = k.lleno
      ? k.bano < H + 4
      : k.apretado || k.tope > 0 || k.carga > 0 || k.respira > 0 || Math.abs(k.vEscala) > 0.002
        || Math.abs(k.vGiro) > 0.02 || Math.abs(k.vBano) > 0.5 || Math.abs(k.escala - 1) > 0.002;
    if (seMueve) k.cuadro = requestAnimationFrame(cuadro); else k.previo = 0;
  }, [estallar, pintar]);

  const andar = useCallback(() => {
    const k = est.current;
    if (!k.cuadro && k.visible) { k.previo = 0; k.cuadro = requestAnimationFrame(cuadro); }
  }, [cuadro]);

  // Todo sale del tamaño de la pantalla: cuanto mide Ro, cuantos renglones de
  // letras entran arriba y cuanto tiene que crecer el budin para no entrar.
  useLayoutEffect(() => {
    const el = caja.current;
    if (!el) return;
    const medir = () => {
      const W = el.clientWidth, H = el.clientHeight;
      if (!W || !H) return;
      // En compu Ro va grande y a la derecha, con el logotipo a la izquierda:
      // centrada y a la medida del celular quedaba perdida entre las letras.
      const compu = W >= 1000;
      const cx = compu ? (W * 8.5) / 12 : W / 2; // el medio de las siete columnas de la derecha
      const altoRo = compu // de las manos a los pies
        ? Math.max(200, Math.min(470, (H - PIE) * 0.42))
        : Math.max(150, Math.min(330, (H - PIE) * 0.3));
      const u = altoRo / (PIES.y - APOYO.y);
      const base = H - PIE - Math.max(52, H * 0.075);
      const manos = base - altoRo, techo = manos - ALTO_DIBUJO * u;
      const columnas = Math.max(1, Math.round(W / 520)), anchoFila = W / columnas;
      const kx = (anchoFila * 0.965) / LETRA.ancho;
      const arriba = Math.max(3, Math.round(techo / (kx * LETRA.alto * 1.15))), paso = techo / arriba;
      const llenar = Math.max((manos + 20) / (ALTO_FOTO * FOTO * u), (W * 1.12) / (470 * FOTO * u));
      // La pantalla de compu es baja: creciendo hasta llenarla se veia solo el
      // molde. Ahi el budin se pasa del techo un poco menos y Ro se aplasta mas,
      // asi en el cuadro final queda budin a la vista.
      const aplasta = compu ? 0.27 : 0.15;
      const pasado = compu ? ((manos + aplasta * altoRo) * 1.4) / (ALTO_FOTO * FOTO * u) : Infinity;
      const max = Math.min(llenar, pasado, ANCHO_MAXIMO_FOTO / (CAPAS.foto.w * FOTO * u));
      medidas.current = { W, H, u, cx, aplasta, base, techo, max, reposo: W < 640 ? 76 : 84, kx, paso, arriba, x0: anchoFila * 0.0175 };

      const poner = (capa: keyof typeof CAPAS, img: HTMLImageElement | null, ancla: { x: number; y: number }) => {
        if (!img) return;
        const c = CAPAS[capa];
        img.style.left = `${cx + (c.x - CENTRO) * u}px`; img.style.top = `${base + (c.y - PIES.y) * u}px`;
        img.style.width = `${c.w * u}px`; img.style.height = `${c.h * u}px`;
        img.style.transformOrigin = `${(ancla.x - c.x) * u}px ${(ancla.y - c.y) * u}px`;
      };
      poner("cuerpo", elCuerpo.current, PIES); poner("mano", elMano.current, PIES);
      poner("dibujo", budin.current.dibujo, APOYO); poner("dibujo", budin.current.dibujoBorde, APOYO);
      poner("foto", budin.current.foto, APOYO); poner("foto", budin.current.fotoBorde, APOYO);

      const k = est.current;
      k.bano = k.lleno ? H + 4 : k.bano || medidas.current.reposo;
      // Con "reducir movimiento" queda el afiche terminado: el budin ya crecido
      if (quieta && !k.lleno) { k.carga = 0.45; k.escala = Math.exp(Math.log(max) * 0.45 ** 0.92); k.esFoto = true; }
      pintar(0);
      setTrama({ filas: arriba + Math.ceil((H - techo) / paso) + 1, columnas, salto: anchoFila / kx, cx, gotas: compu ? GOTAS_EN_COMPU : 1 });
    };
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, [pintar, quieta]);
  useLayoutEffect(() => { pintar(0); }, [trama, pintar]);

  useEffect(() => {
    const el = caja.current, k = est.current;
    if (!el) return;
    // La foto espera escondida: decodificada de antes, el cambio no parpadea
    budin.current.foto?.decode?.().catch(() => undefined);
    let primera = true;
    const io = new IntersectionObserver(([e]) => {
      k.visible = e.isIntersecting;
      if (!k.visible || quieta) return;
      // Tres respiros para invitar y se queda quieta: menos de cinco segundos
      if (primera) { primera = false; k.respira = 3.9; }
      andar();
    }, { threshold: 0.25 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(k.cuadro); k.cuadro = 0; };
  }, [andar, quieta]);

  // Una vez que el budin ya esta creciendo, el dedo que se corre un poquito no
  // arrastra la pagina: si no, el telefono cancelaba el apretado a mitad de
  // camino. El que desliza de entrada scrollea como siempre.
  useEffect(() => {
    const el = boton.current;
    if (!el) return;
    const frenar = (e: TouchEvent) => { if (est.current.apretado && est.current.carga > 0.12 && e.cancelable) e.preventDefault(); };
    el.addEventListener("touchmove", frenar, { passive: false });
    return () => el.removeEventListener("touchmove", frenar);
  }, [quieta]);

  // El derrame llega con el dedo todavia apoyado, justo donde aparece «Otra
  // vez»: al levantarlo lo tocaba sin querer y se borraba el final.
  useEffect(() => {
    if (!lleno) return;
    let espera = 0;
    const habilitar = () => {
      window.clearTimeout(espera);
      espera = window.setTimeout(() => { setListo(true); }, 350);
    };
    const fines = ["pointerup", "pointercancel", "keyup"] as const;
    if (est.current.dedo) fines.forEach((f) => window.addEventListener(f, habilitar));
    else habilitar();
    return () => { window.clearTimeout(espera); fines.forEach((f) => window.removeEventListener(f, habilitar)); };
  }, [lleno]);
  useEffect(() => { if (listo && est.current.teclado) botonOtra.current?.focus({ preventScroll: true }); }, [listo]);

  const apretar = (x: number, teclado = false) => {
    const k = est.current;
    if (k.lleno || quieta) return;
    Object.assign(k, { dedo: true, apretado: true, teclado, x0: x, dx: 0, respira: 0 });
    setAviso("aguanta"); andar();
  };
  const soltar = () => {
    const k = est.current;
    k.dedo = false;
    if (!k.apretado) return;
    k.apretado = false;
    if (k.tope > 0) return; // ya llego: el derrame sale igual
    const casi = k.carga > 0.3;
    setAviso(casi ? "casi" : "quieto");
    if (casi) setTimeout(() => { if (!est.current.apretado) setAviso("quieto"); }, 2200);
  };
  const otraVez = () => {
    Object.assign(est.current, { lleno: false, carga: 0, escala: 1, vEscala: 0, giro: 0, vBano: -500, esFoto: false });
    setLleno(false); setListo(false); setAviso("quieto"); andar();
    if (est.current.teclado) requestAnimationFrame(() => boton.current?.focus({ preventScroll: true }));
  };

  const capa = "absolute max-w-none will-change-transform";
  return (
    // Por encima del plano que sigue: al derramarse, las gotas le caen arriba
    <section className="relative z-[1] select-none" style={{ WebkitTouchCallout: "none" }}>
      {/* Un poco menos que la pantalla, para que abajo asome que la pagina sigue */}
      <div ref={caja} className="relative isolate h-[calc(max(100svh,34rem)-2.5rem)] overflow-hidden" style={{ background: VERDE }}>
        <img src={film} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <svg aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
          {Array.from({ length: trama.filas }, (_, i) => (
            <g key={i} ref={(el) => { renglones.current[i] = el; }}>
              {Array.from({ length: trama.columnas }, (_, c) => (
                <path key={c} d={GRANDES} transform={`translate(${c * trama.salto} 0)`} fill="none"
                  stroke={CREMA} strokeWidth={1.7} vectorEffect="non-scaling-stroke" />
              ))}
            </g>
          ))}
        </svg>
        <img src={logo} alt="Los Budines de Reyna"
          className="pointer-events-none absolute left-1/2 top-[min(9.2rem,22svh)] w-[min(60vw,20rem)] -translate-x-1/2 [@media(min-width:1000px)]:left-[6vw] [@media(min-width:1000px)]:top-1/2 [@media(min-width:1000px)]:w-[min(36vw,42rem)] [@media(min-width:1000px)]:-translate-y-[38%] [@media(min-width:1000px)]:translate-x-0" />

        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img ref={(e) => { budin.current.dibujoBorde = e; }} src={dibujoBorde} alt="" className={capa} />
          <img ref={(e) => { budin.current.fotoBorde = e; }} src={fotoBorde} alt="" className={capa} />
          <img ref={elCuerpo} src={cuerpo} alt="" className={capa} />
          <img ref={(e) => { budin.current.dibujo = e; }} src={dibujo} alt="" className={capa} />
          <img ref={(e) => { budin.current.foto = e; }} src={foto} alt="" className={capa} />
          <img ref={elMano} src={mano} alt="" className={capa} />
          <div ref={confites} className="absolute inset-0" />
        </div>

        {quieta ? null : (
          <>
            <span aria-hidden="true" className={`absolute bottom-4 -translate-x-1/2 -rotate-2 whitespace-nowrap rounded-[0.6em] px-[0.9em] py-[0.4em] font-semibold ${TEXTO}`}
              style={{ background: MARRON, color: CREMA, left: trama.cx || "50%" }}>
              {aviso === "aguanta" ? "¡Aguantá, Ro!" : aviso === "casi" ? "Un poquito más" : "Mantené apretado"}
            </span>
            <button
              ref={boton} type="button" disabled={lleno}
              aria-label="Agrandar el budín: mantené apretado"
              className="absolute inset-0 touch-pan-y focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-8"
              style={{ WebkitTapHighlightColor: "transparent", outlineColor: CREMA }}
              onContextMenu={(e) => e.preventDefault()}
              onPointerDown={(e) => { if (e.pointerType !== "mouse" || e.button === 0) apretar(e.clientX); }}
              onPointerMove={(e) => { if (est.current.apretado) est.current.dx = e.clientX - est.current.x0; }}
              onPointerUp={soltar} onPointerCancel={soltar} onPointerLeave={soltar} onBlur={soltar}
              onKeyDown={(e) => {
                if (e.key !== " " && e.key !== "Enter") return;
                e.preventDefault();
                if (!e.repeat) apretar(0, true);
              }}
              onKeyUp={(e) => { if (e.key === " " || e.key === "Enter") soltar(); }}
            />
          </>
        )}
      </div>

      {/* El baño va afuera de la caja, recortado a los costados pero no abajo */}
      <div className="pointer-events-none absolute inset-0" style={{ clipPath: "inset(0 0 -260px 0)" }}>
        <div ref={bano} className="absolute inset-x-0 top-0 h-[calc(100%+4px)] will-change-transform"
          style={{ background: MARRON, color: CREMA, transform: "translateY(-100%)" }}>
          <span ref={gotas} aria-hidden="true" className="absolute inset-x-0 top-full -mt-px block origin-top" style={{
            height: (CHORREO.alto - 2) * trama.gotas, backgroundImage: CHORREO.imagen, backgroundRepeat: "repeat-x",
            backgroundSize: `${CHORREO.ancho * trama.gotas}px ${CHORREO.alto * trama.gotas}px`,
            backgroundPosition: `calc(50% + ${(trama.gotas === 1 ? CHORREO.corrido : CHORREO.corridoEnCompu) * trama.gotas}px) top`,
          }} />
          <div className={`flex h-full flex-col items-center justify-center px-6 text-center ${lleno ? "" : "invisible"}`}>
            <p className={FRASE}>No entró en la pantalla.</p>
            <img src={enGrande} alt="Lo bueno se disfruta en grande" className="mt-6 w-[min(82vw,34rem)]" />
            <button ref={botonOtra} type="button" onClick={otraVez} disabled={!listo}
              className={`mt-12 min-h-11 rounded-full border-2 px-[1.4em] font-semibold ${TEXTO} transition-opacity duration-300 ${listo ? "pointer-events-auto" : "opacity-0"}`}
              style={{ borderColor: CREMA }}>
              Otra vez
            </button>
          </div>
        </div>
      </div>

      <p className={`pointer-events-none absolute left-[6vw] top-4 transition-opacity duration-300 ${TEXTO} !leading-[1.2] ${lleno ? "opacity-0" : ""}`}
        style={{ color: CREMA }}>
        <span className="block font-semibold">Identidad y packaging</span>Pastelería artesanal
      </p>
      <p className="sr-only" role="status">{lleno ? "El budín no entró en la pantalla. Lo bueno se disfruta en grande." : ""}</p>
    </section>
  );
};

export default Aguante;
