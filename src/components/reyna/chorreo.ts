/** Los tres colores de Los Budines de Reyna. */
export const VERDE = "#8C8F41";
export const MARRON = "#321F17";
export const CREMA = "#FFF2DE";

/**
 * El baño de chocolate, como dibujo que se repite a lo ancho. El ritmo de las
 * gotas (corta, larguisima, ancha, corta, larga, corta) es el del baño del
 * budin que levanta Ro, y el brillo tambien: una rayita crema en las largas.
 */
const GOTAS: [ancho: number, largo: number][] = [[58, 34], [70, 84], [104, 44], [48, 30], [64, 58], [76, 40]];
// El alto deja unos pixeles vacios abajo, que despues se recortan: al estirarse
// las gotas, el borde del dibujo se veia como una rayita de lado a lado.
const ANCHO = 420, ALTO = 92, CRESTA = 9;
const n = (v: number) => +v.toFixed(1);

const dibujar = () => {
  let x = 0, borde = "", brillo = "";
  for (const [w, l] of GOTAS) {
    const c = x + w / 2;
    borde += `C${n(x + w * 0.2)} ${CRESTA} ${n(x + w * 0.12)} ${l} ${n(c)} ${l}C${n(x + w * 0.88)} ${l} ${n(x + w * 0.8)} ${CRESTA} ${n(x + w)} ${CRESTA}`;
    if (l > 42) brillo += `M${n(c - w * 0.2)} ${n(l * 0.42)}Q${n(c - w * 0.21)} ${n(l * 0.66)} ${n(c - w * 0.12)} ${n(l * 0.8)}`;
    x += w;
  }
  return `%3Cpath fill='%23${MARRON.slice(1)}' d='M0 0V${CRESTA}${borde}V0Z'/%3E`
    + `%3Cpath fill='none' stroke='%23${CREMA.slice(1)}' stroke-width='3.4' stroke-linecap='round' opacity='.9' d='${brillo}'/%3E`;
};

const ESCALA = 0.8;
/** Cuanto mas grandes son las gotas en compu: a la medida del celular se
 *  repetian seis veces a lo ancho y parecian una puntilla. */
export const GOTAS_EN_COMPU = 1.6;
export const CHORREO = {
  imagen: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${ANCHO} ${ALTO}' width='${ANCHO}' height='${ALTO}'%3E${dibujar()}%3C/svg%3E")`,
  ancho: ANCHO * ESCALA, alto: ALTO * ESCALA,
  /** Corrido desde el centro para que la gota larga caiga siempre al costado
   *  del logotipo, en cualquier ancho de pantalla. */
  corrido: -31,
  /** En compu la gota larga cae en el aire que queda entre el logotipo y Ro. */
  corridoEnCompu: 110,
};
