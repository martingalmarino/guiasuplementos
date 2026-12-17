import type { Category } from "@/data/types";

export const categories: Category[] = [
  {
    slug: "creatinas",
    name: "Creatinas",
    subtitle: "Pureza y precio por gramo",
    summary:
      "La creatina monohidrato es de los pocos suplementos con evidencia sólida. En Argentina el problema no es el concepto: es la etiqueta que dice 99% y el anuncio que no deja ver el laboratorio.",
    whoFor:
      "Sirve si entrenás fuerza con constancia y querés un extra medible. Si recién arrancás, primero ordená comida y sueño: la creatina no reemplaza eso, pero tampoco hace falta ser avanzado para usarla.",
    lookFor: [
      "Monohidrato, no una mezcla con nombre de fantasía",
      "Gramos por servicio y tamaño real del pote",
      "Precio por gramo, no el precio tachado del anuncio",
      "Vendedor con historial y ficha que coincida con la etiqueta",
    ],
    avoid: [
      "Pureza del 99% sin decir quién fabrica",
      "Blends que esconden la dosis de creatina",
      "Formatos efervescentes que salen varias veces más caros por gramo",
    ],
    sections: [
      {
        heading: "Para qué se usa",
        paragraphs: [
          "La creatina ayuda a repetir esfuerzos cortos e intensos: series de fuerza, sprints, deportes con cambios de ritmo. No es un quemador ni un pre-entreno. El efecto se nota con semanas de uso, no en el primer scoop.",
          "La forma con más respaldo sigue siendo el monohidrato. El resto de las presentaciones tiene que justificar, con la dosis y el precio, por qué conviene pagarlas.",
        ],
      },
      {
        heading: "Cómo la vamos a leer en Mercado Libre",
        paragraphs: [
          "Cada ficha de la [guía de las mejores marcas de creatina en Argentina](/guias/mejores-creatinas-argentina) va a cruzar gramos reales, precio por gramo, formato y señales del vendedor. Hasta que ese cruce cierre, esta página ordena el criterio para que no compres solo por la frase de la etiqueta.",
        ],
      },
    ],
  },
  {
    slug: "proteinas",
    name: "Proteínas",
    subtitle: "Whey, isolate y blends",
    summary:
      "La proteína en polvo cubre un hueco de comida. No construye músculo sola. En Mercado Libre Argentina el anuncio mezcla concentrado, isolate y blends como si fueran lo mismo.",
    whoFor:
      "Te sirve si llegás justo con las comidas, entrenás y necesitás un servicio práctico. Si ya cubrís proteína con comida, el pote no va a cambiar el resultado.",
    lookFor: [
      "Gramos de proteína por servicio, no solo el tamaño del balde",
      "Tipo: concentrado, isolate, hidrolizada o blend",
      "Azúcares y rellenos cuando el objetivo es sumar proteína, no postre",
      "Precio por cada 20–25 g de proteína efectiva",
    ],
    avoid: [
      "Blends que no dicen cuánto hay de cada fuente",
      "Servicios enormes para inflar el número de proteína",
      "Promesas de definición que la etiqueta no puede cumplir",
    ],
    sections: [
      {
        heading: "Qué estás comprando",
        paragraphs: [
          "El concentrado de suero es el punto de partida para la mayoría. El isolate baja lactosa y sube proteína por gramo, y se paga. La hidrolizada es más cara y no es la primera compra que conviene hacer.",
          "Un blend puede estar bien si la ficha es clara. Si solo dice «matriz proteica», no hay forma de saber cuánto suero hay y cuánto relleno.",
        ],
      },
      {
        heading: "Si recién empezás",
        paragraphs: [
          "Antes del pote, mirá si comés proteína en el almuerzo y en la cena. El polvo es un refuerzo, no el plan. Cuando el hueco es real —entrenás temprano, llegás tarde, no tolerás bien la lactosa— ahí la ficha técnica importa.",
        ],
      },
    ],
  },
  {
    slug: "ganador-de-peso",
    name: "Ganador de peso",
    subtitle: "Kilos que sí se justifican",
    summary:
      "El ganador de peso es calorías concentradas. Puede ayudar si te cuesta comer lo suficiente. También puede ser maltodextrina cara con un puñado de proteína.",
    whoFor:
      "Tiene sentido si estás flaco, entrenás y no llegás a las calorías con comida. Si el objetivo es definir, casi nunca es la herramienta.",
    lookFor: [
      "Proteína por servicio, no solo calorías",
      "De dónde salen los carbohidratos",
      "Cuántos servicios reales trae el pote",
      "Si el precio compite con armar la misma comida",
    ],
    avoid: [
      "Servicios de 300 g que nadie toma como dice la etiqueta",
      "Azúcar escondida detrás de un nombre técnico",
      "Promesas de kilos en semanas",
    ],
    sections: [
      {
        heading: "Cuándo suma",
        paragraphs: [
          "Sumar peso pide un excedente calórico que se pueda sostener. Si te llenás antes de llegar, un servicio bien armado puede completar el día. El entrenamiento y el sueño siguen haciendo el trabajo de fondo.",
          "Si el servicio trae poca proteína y mucha maltodextrina, estás pagando un batido de calorías. A veces conviene más leche, avena, fruta y una medida de whey.",
        ],
      },
    ],
  },
  {
    slug: "aminoacidos",
    name: "Aminoácidos",
    subtitle: "Qué suma y qué sobra",
    summary:
      "BCAA, EAA, glutamina y leucina se venden como si fueran obligatorios. Si ya tomás proteína completa, muchos repiten lo mismo a otro precio.",
    whoFor:
      "Pueden tener un lugar si entrenás en ayunas, viajás o no llegás a una comida sólida. No son el primer suplemento que conviene comprar.",
    lookFor: [
      "Dosis por servicio, en gramos, no en una mezcla opaca",
      "Si ya cubrís ese aminoácido con tu proteína",
      "El costo comparado con un servicio de whey",
    ],
    avoid: [
      "BCAA como reemplazo de una comida",
      "Fórmulas «recuperadoras» sin dosis",
      "Comprar tres frascos que hacen el trabajo de uno",
    ],
    sections: [
      {
        heading: "El orden que conviene",
        paragraphs: [
          "Primero comida, después proteína completa si hace falta, y recién ahí un aminoácido con una razón concreta. La glutamina y los BCAA no arreglan un entrenamiento desordenado.",
          "En la [guía de aminoácidos en Argentina](/guias/aminoacidos-sin-comprar-de-mas) vamos a comparar dosis y precio contra lo que ya aporta un servicio de suero. Si el frasco no gana esa cuenta, no entra.",
        ],
      },
    ],
  },
  {
    slug: "pre-entrenos",
    name: "Pre entrenos",
    subtitle: "Cafeína y lo que evitar",
    summary:
      "Un pre-entreno puede ser cafeína bien medida o un polvo que pica y no dice cuántos miligramos trae. La diferencia está en la etiqueta, no en el nombre de la línea.",
    whoFor:
      "Sirve si entrenás a un horario en el que necesitás un empujón y tolerás la cafeína. Si entrenás tarde y dormís mal, el costo aparece a la noche.",
    lookFor: [
      "Miligramos de cafeína por servicio",
      "Beta-alanina y citrulina con dosis, si el anuncio las destaca",
      "Cuántos scoops reales trae el pote",
      "Si ya tomás café: para no duplicar estimulantes",
    ],
    avoid: [
      "Fórmulas propietarias que esconden la cafeína",
      "Mezclas «extremas» sin advertencia clara",
      "Usarlo para compensar sueño",
    ],
    sections: [
      {
        heading: "Qué puede hacer y qué no",
        paragraphs: [
          "La cafeína mejora el estado de alerta y, en muchas personas, el rendimiento en esfuerzos intensos. El picor de la beta-alanina no es señal de que el producto «pega»: es un efecto conocido, y sin dosis no dice nada.",
          "Ningún pre-entreno reemplaza una comida previa ni una noche de sueño. Si la ficha no declara miligramos, no hay forma seria de compararlo.",
        ],
      },
    ],
  },
  {
    slug: "vitaminas",
    name: "Vitaminas",
    subtitle: "Lo que la comida no tapa",
    summary:
      "Entrenar no obliga a un multivitamínico. Algunas deficiencias sí se ven en quien come poco variado, restringe grupos o pasa meses a dieta. El resto es marketing de frasco.",
    whoFor:
      "Tiene sentido cuando hay un hueco concreto —poca fruta y verdura, poca exposición al sol, una dieta muy cerrada— o cuando un profesional lo indicó. No es el atajo para rendir más el lunes.",
    lookFor: [
      "Qué nutriente cubre y en qué dosis",
      "Si esa dosis se acerca a lo que realmente falta",
      "Interacciones si tomás medicación",
    ],
    avoid: [
      "Multivitamínicos «para deportistas» sin decir qué aportan",
      "Megadosis porque el entrenamiento «gasta todo»",
      "Reemplazar una comida con cápsulas",
    ],
    sections: [
      {
        heading: "El lugar que ocupan",
        paragraphs: [
          "Vitamina D, hierro o B12 pueden importar en casos puntuales. Eso se confirma con criterio clínico, no con el color del envase. Un suplemento de este grupo no compensa una dieta de delivery y dos scoop de pre-entreno.",
          "En las fichas vamos a separar lo que cubre un hueco frecuente de lo que se vende como seguro obligatorio para cualquiera que entra a un gimnasio.",
        ],
      },
    ],
  },
];

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}
