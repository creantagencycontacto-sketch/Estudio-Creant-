export type { Marca } from "./tipos";

import { grannie } from "./grannie";
import { reyna } from "./reyna";
import { malvada } from "./malvada";
import { nmo } from "./nmo";
import { resistencia } from "./resistencia";
import { astegiano } from "./astegiano";
import { magna } from "./magna";
import { cherry } from "./cherry";

/** En el orden en que se recorren con "Siguiente marca". Las parecidas van
 *  separadas —Cherry y Magna son las dos rojas, Resistencia y Magna las dos
 *  deportivas—, para que cada entrada se sienta otro lugar. */
export const MARCAS = [grannie, reyna, malvada, nmo, resistencia, cherry, astegiano, magna];
