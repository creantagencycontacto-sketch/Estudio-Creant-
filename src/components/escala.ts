/**
 * La linea editorial de los universos. Un portfolio de diseño se mira primero
 * por la composicion, asi que las decisiones de tamaño y margen se toman una
 * sola vez, aca, y ningun plano inventa las suyas:
 *
 * - Letra: los titulos van en la letra de la marca, dibujados y todos al mismo
 *   cuerpo. El resto usa solo dos tamaños, FRASE y TEXTO.
 * - Margen: 6vw a cada lado (MARGEN), el mismo en todos los planos.
 * - Titulos: en compu cada unidad de la letra mide 0.014237vw (TITULO da el
 *   ancho segun lo que mide su renglon mas largo); en celular, 0.0216vw.
 * - Eje: la pantalla se parte en 5 y 7 columnas de 12. EJE lleva esa misma linea
 *   adentro del margen, para que un texto y una foto a sangre arranquen juntos.
 * - Imagenes: a sangre y pegadas entre si. Lo unico que se sale de la linea son
 *   los stickers, que pisan las uniones.
 */
export const FRASE = "text-[clamp(1.45rem,1.1rem_+_1.75vw,4.5rem)] font-semibold leading-[1.1] tracking-[-0.02em]";
export const TEXTO = "text-[clamp(1.0625rem,1rem_+_0.35vw,1.5rem)] leading-[1.5]";

export const MARGEN = "px-[6vw]";
export const EJE = "md:grid md:grid-cols-[calc((100%_+_12vw)*0.416667_-_6vw)_1fr]";
/** Solo dos aires: el que hay entre temas distintos y el que separa un titulo de
 *  lo suyo (SEPARA). */
export const AIRE = "py-[clamp(5.75rem,10vw,10rem)]";
export const AIRE_ARRIBA = "pt-[clamp(5.75rem,10vw,10rem)]";
export const AIRE_ABAJO = "pb-[clamp(5.75rem,10vw,10rem)]";
export const OTRO_TEMA = "mt-[clamp(5.75rem,10vw,10rem)]";
export const SEPARA = "mt-[clamp(2.25rem,4.5vw,4.5rem)]";
