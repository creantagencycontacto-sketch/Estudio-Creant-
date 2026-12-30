/** La forma de un corte entre planos: un solo periodo, como mascara SVG, que
 *  se repite a lo ancho. Fija en pixeles y no estirada al ancho: estirada, en
 *  celular se vuelve un serrucho y en pantalla grande una lomada. */
export type Forma = { mascara: string; ancho: number; alto: number };

/** La onda de Grannie, como el dulce cayendo. */
export const ONDA: Forma = {
  mascara: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='24'%3E%3Cpath d='M0 24V12Q18 0 36 12T72 12V24Z'/%3E%3C/svg%3E\")",
  ancho: 72, alto: 24,
};
