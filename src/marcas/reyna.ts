import type { Marca } from "./tipos";
import Aguante from "@/components/reyna/Aguante";
import { Disfraces, Packaging, Piezas, Relato, Remate, Respuesta } from "@/components/reyna/Secciones";

import mReyna from "@/assets/marcas/reyna.png";

export const reyna: Marca = {
  nombre: "Los Budines de Reyna", logo: mReyna, rubro: "Pastelería artesanal",
  proporcion: 1.1,
  // Con espacios duros al final, para que ninguna palabra quede sola abajo
  pregunta: "¿Cómo te destacás en un mercado tan diverso y saturado como\u00a0la\u00a0pastelería?",
  concepto: "El personaje antes que el logo",
  paleta: ["#8C8F41", "#321F17", "#FFF2DE"],
  fondo: "#FFF2DE", tinta: "#321F17", colorLogo: "#8C8F41",
  relato: "Ro eligió los budines. Pero no son solo «budines»: son budines gigantes y con una vueltita de rosca. La acompañamos desde el arranque del emprendimiento con una identidad que tiene en el centro una caricatura de ella misma cargando esos budines espectaculares, y desarrollamos los elementos para su packaging de estilo artesanal.",
  cierre: "Un personaje sencillo y versátil, que le sirve para contar su producto en tantos escenarios como quiera. Una tipografía bold y divertida. Colores que acompañan. Y\u00a0ya: ¡poné\u00a0la\u00a0pava!",
  planos: [Aguante, Respuesta, Packaging, Relato, Disfraces, Piezas, Remate]
    .map((componente) => ({ tipo: "propio" as const, componente })),
};
