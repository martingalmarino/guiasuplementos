import type { Category } from "@/data/types";

const anmat =
  "https://www.argentina.gob.ar/anmat/regulados/alimentos/sifega/busqueda-publica/productos-alimenticios-autorizados";

export const preEntrenos: Category = {
  slug: "pre-entrenos",
  name: "Pre-entrenos",
  subtitle: "Cafeína declarada y qué evitar",
  summary:
    "Un pre-entreno puede ser cafeína bien medida o un polvo que pica y no dice cuántos miligramos trae. Acá tenés qué hace cada ingrediente, cuánta cafeína tiene sentido y cómo leer la etiqueta antes de comprar.",
  seoTitle: "Pre-entrenos: qué traen, cuánta cafeína y cómo elegirlos",
  seoDescription:
    "Qué trae un pre-entreno, cuánta cafeína conviene y qué ingredientes mirar. Criterios para elegir con seguridad antes de comprar en Mercado Libre Argentina.",
  h1: "Pre-entrenos: qué traen, cuánta cafeína y cómo elegirlos",
  about: "Pre-entreno",
  answer:
    "Un pre-entreno es una mezcla que se toma antes de entrenar para mejorar el estado de alerta y el rendimiento; su ingrediente principal suele ser la cafeína, a veces con beta-alanina o citrulina. Elegilo por los miligramos que declara la etiqueta, no por el nombre. Si entrenás de noche o sos sensible a la cafeína, considerá una versión sin estimulantes.",
  faqHeading: "Preguntas frecuentes sobre pre-entrenos",
  brandsHeading: "Marcas de pre-entreno",
  brandsIntro:
    "Estas son las marcas del portal que tienen pre-entreno en su catálogo. **El orden es alfabético, no un ranking:** cada ficha cuenta qué ofrece la marca y con qué criterio vamos a leer sus publicaciones.",
  aside: [
    {
      href: "/guias/pre-entrenos-mercado-libre",
      label: "Pre-entrenos en Mercado Libre Argentina: cuáles rinden y cuáles evitar (2027)",
      detail: "Guía de compra en Mercado Libre",
    },
    {
      href: "/articulos/pre-entreno-cafeina-real",
      label: "Pre-entreno: cafeína real, pump de etiqueta y lo que conviene mirar",
      detail: "Artículo",
    },
    {
      href: "/metodologia",
      label: "Cómo analizamos los suplementos",
      detail: "Criterios de Mercado Libre",
    },
  ],
  faq: [
    {
      question: "¿Cuánta cafeína tiene que tener un pre-entreno?",
      answer:
        "Depende de tu peso y tu tolerancia. Para rendir, los estudios usan entre 3 y 6 mg por kilo de peso, aunque desde unos 2 mg/kg ya puede haber efecto. Para adultos sanos, una toma de hasta 200 mg y hasta 400 mg en el día, sumando café y mate, se consideran seguras. Si recién empezás, arrancá por la parte baja.",
    },
    {
      question: "¿Por qué pica la piel cuando tomo pre-entreno?",
      answer:
        "Casi siempre es la beta-alanina, que produce un hormigueo llamado parestesia. Es inofensivo y no significa que el producto funcione mejor. Si te molesta, buscá fórmulas con menos beta-alanina por toma o repartila en dosis más chicas.",
    },
    {
      question: "¿Puedo tomar pre-entreno si tomo café?",
      answer:
        "Sí, pero sumá toda la cafeína del día: café, mate, té, energizantes y el pre-entreno. Una taza de café filtrado puede aportar alrededor de 90 mg. Si ya tomaste varias, usá media dosis o una versión sin estimulantes.",
    },
    {
      question: "¿Hay pre-entrenos sin cafeína?",
      answer:
        "Sí, se venden como pre-entrenos sin estimulantes y suelen basarse en citrulina, beta-alanina o betaína. Sirven para quien entrena de noche o es sensible a la cafeína, pero no dan el mismo efecto de alerta. Elegilos por las dosis declaradas de cada ingrediente.",
    },
    {
      question: "¿El pre-entreno se puede tomar todos los días?",
      answer:
        "Se puede, pero con la cafeína diaria el cuerpo se acostumbra y el efecto baja, además de que puede afectar el sueño. Muchas personas lo reservan para las sesiones más exigentes. Si lo usás seguido, controlá la cafeína total del día y cómo dormís.",
    },
  ],
  sources: [
    "Guest NS, et al. *International Society of Sports Nutrition position stand: caffeine and exercise performance.* J Int Soc Sports Nutr. 2021;18:1.",
    "Australian Institute of Sport. *AIS Sports Supplement Framework*: Grupo A (cafeína, beta-alanina) y Grupo C (tirosina) (consultado el 17/12/2026).",
    "Trexler ET, et al. *International Society of Sports Nutrition position stand: beta-alanine.* J Int Soc Sports Nutr. 2015;12:30.",
    "Trexler ET, et al. *Acute effects of citrulline supplementation on high-intensity strength and power performance: a systematic review and meta-analysis.* Sports Med. 2019;49(5):707–718.",
    "EFSA Panel on Dietetic Products, Nutrition and Allergies. *Scientific Opinion on the safety of caffeine.* EFSA Journal. 2015;13(5):4102.",
    "U.S. Food and Drug Administration. Comunicaciones sobre DMAA (2013) y DMHA (2019) en suplementos dietarios.",
    "Drake C, et al. *Caffeine effects on sleep taken 0, 3, or 6 hours before going to bed.* J Clin Sleep Med. 2013;9(11):1195–1200.",
    "Código Alimentario Argentino, Capítulo XVII, artículo 1381 (suplementos dietarios). ANMAT / argentina.gob.ar.",
    "ANMAT. *Búsqueda de productos alimenticios autorizados* (SIFeGA). argentina.gob.ar/anmat.",
  ],
  body: [
    {
      heading: "¿Qué es un pre-entreno y para qué sirve?",
      blocks: [
        {
          type: "p",
          text: "Un pre-entreno (en inglés, *pre-workout*) es una mezcla en polvo, y a veces en cápsulas o listo para tomar, pensada para tomarse entre 30 y 60 minutos antes de entrenar. Casi todos se apoyan en la **cafeína**, que es el ingrediente con más evidencia, y le suman otros con distinto nivel de respaldo: beta-alanina, citrulina, betaína, tirosina, taurina o vitaminas.",
        },
        {
          type: "p",
          text: "Lo que puede hacer: con una dosis adecuada de cafeína, muchas personas se sienten más alertas, perciben el esfuerzo como menos pesado y rinden algo más en esfuerzos de fuerza, potencia y resistencia [1]. Lo que no puede hacer: reemplazar una comida previa, compensar una mala noche ni convertir un entrenamiento desordenado en uno bueno.",
        },
        {
          type: "p",
          text: "La pregunta útil no es \"¿qué pre-entreno pega más?\", sino **cuánta cafeína trae cada servicio, qué más trae y en qué dosis**.",
        },
      ],
    },
    {
      heading: "Ingredientes comunes de un pre-entreno",
      blocks: [
        { type: "h3", text: "Cafeína" },
        {
          type: "p",
          text: "Es el ingrediente con evidencia más sólida: el Instituto Australiano del Deporte la ubica en el Grupo A de suplementos de rendimiento [2]. La Sociedad Internacional de Nutrición Deportiva (ISSN) indica que dosis de **3 a 6 mg por kilo de peso**, unos 60 minutos antes, mejoran el rendimiento en muchos tipos de ejercicio, y que dosis más bajas, desde unos 2 mg/kg, también pueden servir [1]. Para una persona de 70 kg, 3 mg/kg son 210 mg. Más no es mejor: con dosis muy altas aumentan los efectos adversos sin más beneficio [1].",
        },
        { type: "h3", text: "Beta-alanina" },
        {
          type: "p",
          text: "Aumenta la carnosina del músculo, que ayuda a amortiguar la acidez en esfuerzos intensos de entre 1 y 4 minutos aproximadamente [3]. También está en el Grupo A del AIS [2]. Su efecto **no es inmediato**: depende de tomarla todos los días durante semanas. La ISSN describe dosis diarias de 4 a 6 g, repartidas en tomas de 2 g o menos, durante al menos 2 a 4 semanas [3]. Por eso la dosis de un solo scoop antes de entrenar, si es baja, aporta poco. El hormigueo o picazón en la piel (parestesia) es un efecto conocido e inofensivo, y no indica que el producto \"funcione mejor\".",
        },
        { type: "h3", text: "Citrulina" },
        {
          type: "p",
          text: "Es un aminoácido que el cuerpo convierte en arginina y se asocia a la producción de óxido nítrico (el famoso \"pump\"). Un metaanálisis encontró un efecto pequeño sobre el rendimiento en fuerza y potencia de alta intensidad [4]. En los estudios suele usarse como citrulina malato, en dosis de varios gramos (alrededor de 6 a 8 g) [4]. Muchas fórmulas traen bastante menos.",
        },
        { type: "h3", text: "Otros (betaína, tirosina, taurina y más)" },
        {
          type: "ul",
          items: [
            "**Betaína, tirosina, taurina:** tienen evidencia limitada o inconsistente para rendimiento. El AIS ubica a la tirosina en el Grupo C (sin pruebas suficientes de beneficio) [2].",
            "**Niacina (vitamina B3):** a veces se agrega y puede producir enrojecimiento y calor en la piel, también inofensivo en dosis bajas.",
            "**Creatina:** algunos pre-entrenos la incluyen, muchas veces en dosis bajas. Si querés tomarla, conviene hacerlo todos los días en su dosis completa: mirá [creatina: qué es y cómo elegirla](/suplementos/creatinas).",
            "**Estimulantes adicionales (sinefrina, yohimbina y similares):** suman efecto estimulante y riesgo. La Autoridad Europea de Seguridad Alimentaria (EFSA) advirtió sobre combinar cafeína con sinefrina [5].",
            "**Estimulantes prohibidos:** en otros mercados se detectaron productos con DMAA o DMHA, estimulantes que la FDA de Estados Unidos considera ilegales en suplementos [6]. Si una etiqueta trae nombres como \"1,3-dimetilamilamina\", \"geranio\" o \"2-aminoisoheptano\", evitala.",
          ],
        },
      ],
    },
    {
      heading: "Cafeína: cuánta, cuándo y tolerancia",
      blocks: [
        {
          type: "p",
          text: "**Cuánta:** para adultos sanos, la EFSA considera que una toma única de hasta **200 mg**, incluso menos de 2 horas antes de un ejercicio intenso, y un total de hasta **400 mg por día** no generan problemas de seguridad [5]. En embarazo y lactancia el límite diario que fija es de 200 mg [5]. Para rendir, la ISSN habla de 3 a 6 mg/kg [1]: en personas pesadas, la parte alta de ese rango puede superar los 400 mg, así que conviene empezar por abajo.",
        },
        {
          type: "p",
          text: "**Sumá todas las fuentes:** café, mate, té, bebidas energéticas, gaseosas cola y el pre-entreno. Según la EFSA, una taza de café filtrado de unos 200 ml ronda los 90 mg [5]. Si ya tomaste dos cafés a la mañana, el pre-entreno se suma a eso.",
        },
        {
          type: "p",
          text: "**Cuándo:** entre 30 y 60 minutos antes de entrenar [1]. La cafeína tarda varias horas en eliminarse, y en un estudio, incluso tomada 6 horas antes de dormir redujo el tiempo total de sueño [7]. Si entrenás a la tarde o a la noche, pensá si te conviene una dosis menor o una versión sin estimulantes.",
        },
        {
          type: "p",
          text: "**Tolerancia:** con el uso diario, el cuerpo se acostumbra y parte del efecto se pierde. Por eso muchas personas lo reservan para los entrenamientos más exigentes en lugar de usarlo todos los días.",
        },
      ],
    },
    {
      heading: "Pre-entrenos sin estimulantes",
      blocks: [
        {
          type: "p",
          text: "Son fórmulas sin cafeína ni otros estimulantes, que suelen basarse en citrulina, beta-alanina, betaína o glicerol. Tienen sentido si entrenás de noche, si la cafeína te da ansiedad o palpitaciones, si ya tomás mucho café o mate, o si te indicaron evitar estimulantes. No vas a sentir el \"golpe\" de energía, y la evidencia de sus ingredientes es más modesta que la de la cafeína: elegilos por las dosis que declaran, igual que cualquier otro. pre-entreno sin estimulantes",
        },
      ],
    },
    {
      heading: "Seguridad: efectos secundarios y quién debería evitarlos",
      blocks: [
        {
          type: "p",
          text: "**Efectos posibles:** nerviosismo, ansiedad, palpitaciones, aumento de la frecuencia cardíaca y de la presión, molestias digestivas, dolor de cabeza e insomnio. Casi todos dependen de la dosis de estimulantes y de la sensibilidad de cada persona [1][5].",
        },
        {
          type: "p",
          text: "**Fórmulas \"extremas\":** las etiquetas que prometen energía \"brutal\" o \"hardcore\", con mezclas de varios estimulantes o sin miligramos declarados, son las que más riesgo traen. Si no sabés cuánta cafeína tomás, no podés controlar la dosis.",
        },
        { type: "p", text: "**Consultá antes de tomar un pre-entreno si:**" },
        {
          type: "ul",
          items: [
            "tenés hipertensión, arritmias u otra condición cardiovascular;",
            "tenés ansiedad, trastornos del sueño o problemas de tiroides;",
            "tomás medicación (por ejemplo, antidepresivos, estimulantes, descongestivos o medicamentos para la presión);",
            "estás embarazada o en lactancia;",
            "sos menor de edad.",
          ],
        },
        {
          type: "p",
          text: "**Antidopaje:** la cafeína no está en la lista de sustancias prohibidas de la Agencia Mundial Antidopaje, pero algunos pre-entrenos contienen o se contaminan con sustancias prohibidas. Si competís con controles, priorizá productos con certificación de terceros para deporte (como Informed Sport o NSF Certified for Sport).",
        },
        {
          type: "p",
          text: "Nunca lo mezcles con alcohol ni con bebidas energéticas, y no tomes doble dosis para \"compensar\" el cansancio. Esta información es educativa y no reemplaza la consulta con un profesional de la salud.",
        },
      ],
    },
    {
      heading: "Pre-entreno según tu perfil",
      blocks: [
        {
          type: "ul",
          items: [
            "**Principiantes:** no lo necesitás para empezar. Si querés probar, arrancá con media dosis o con un producto de cafeína moderada (por ejemplo, cerca de 100–150 mg) y fijate cómo te cae y cómo dormís. Antes que un pre-entreno, priorizá comer algo 1 a 3 horas antes y descansar bien.",
            "**Avanzados:** usalo para sesiones clave, no todos los días, y elegí fórmulas con dosis transparentes. Si buscás los efectos de la beta-alanina o la creatina, recordá que dependen del uso diario, no del scoop previo.",
            "**Si entrenás de noche:** cuidá el sueño. Una versión sin estimulantes, una dosis menor o simplemente no usar pre-entreno suele ser mejor para la recuperación que entrenar \"arriba\" y dormir mal.",
          ],
        },
      ],
    },
    {
      heading: "Cómo leer la etiqueta y detectar fórmulas propietarias",
      blocks: [
        { type: "h3", text: "Qué mirar" },
        {
          type: "ul",
          items: [
            "**Miligramos de cafeína por servicio**, en números. Si dice \"cafeína anhidra\" en los ingredientes, pero no cuántos miligramos, no sabés cuánto tomás.",
            "**Dosis de cada ingrediente destacado** (beta-alanina, citrulina, betaína) en gramos o miligramos.",
            "**Tamaño del scoop y servicios por envase.** Algunos productos indican medio scoop para principiantes: contá con eso.",
            "**Advertencias:** un buen rótulo aclara que contiene cafeína y para quién no se recomienda.",
            "**RNPA, RNE, lote y vencimiento.**",
          ],
        },
        { type: "h3", text: "Qué conviene evitar" },
        {
          type: "ul",
          items: [
            "**Fórmulas propietarias (\"proprietary blend\", \"matriz energética\")**: muestran el total de la mezcla, pero no cuánto hay de cada ingrediente. Así es imposible saber si la cafeína es 100 o 400 mg.",
            "Mezclas de varios estimulantes sin advertencias claras.",
            "Ingredientes con nombres que no podés identificar.",
            "Usarlo para compensar el sueño.",
          ],
        },
        {
          type: "p",
          text: "Para profundizar, leé [Pre-entreno: cafeína real, pump de etiqueta y lo que conviene mirar](/articulos/pre-entreno-cafeina-real).",
        },
      ],
    },
    {
      heading: "RNPA y ANMAT en pre-entrenos",
      blocks: [
        {
          type: "p",
          text: "En Argentina, los pre-entrenos se venden como **suplementos dietarios**, regulados por el Código Alimentario Argentino (artículo 1381) [8]. El rótulo tiene que mostrar el **RNPA** del producto y el **RNE** del establecimiento, además del lote y el vencimiento. Los importados necesitan rótulo en castellano con su RNPA argentino y los datos del importador.",
        },
        {
          type: "p",
          text: `Podés verificar el número en el buscador oficial de [productos alimenticios autorizados](${anmat}) de la ANMAT [9]. Ese buscador incluye las jurisdicciones que cargaron sus registros en el sistema federal; si un número no aparece, consultá a la autoridad sanitaria provincial o al INAL. Revisá también las alertas que publica la ANMAT. Un pre-entreno importado \"por encargo\" sin rótulo argentino no tiene registro local, y nadie responde por lo que trae.`,
        },
      ],
    },
    {
      heading: "Criterios para comprar pre-entreno en Mercado Libre",
      blocks: [
        {
          type: "p",
          text: "**1. Elegí por miligramos declarados.** Si la publicación no muestra la tabla con la cafeína por servicio, preguntá o descartala.",
        },
        {
          type: "p",
          text: "**2. Contá los scoops reales.** Si vas a usar medio scoop, el envase rinde el doble. Si la dosis completa trae más cafeína de la que querés, también.",
        },
        { type: "p", text: "**3. Calculá el precio por servicio:**" },
        {
          type: "callout",
          text: "**Precio por servicio** = precio final (con envío, si lo pagás) ÷ servicios que realmente vas a usar",
        },
        {
          type: "p",
          text: "Compará entre productos con dosis parecidas: un pre-entreno barato con cafeína no declarada no es comparable con uno transparente.",
        },
        {
          type: "p",
          text: "**4. Mirá quién vende.** Preferí tiendas oficiales o vendedores con buena reputación, muchas ventas y opiniones sobre ese producto puntual.",
        },
        {
          type: "p",
          text: "**5. Pedí ver la etiqueta argentina.** Las fotos tienen que mostrar la tabla, los ingredientes, el RNPA, el RNE, el lote y el vencimiento.",
        },
        {
          type: "p",
          text: "**6. Desconfiá de los superlativos.** \"El más fuerte\", \"prohibido en otros países\" o \"efecto extremo\" son señales para frenar, no para comprar.",
        },
        {
          type: "p",
          text: "Para ver con qué criterios analizamos las publicaciones, leé [cómo analizamos los suplementos en Mercado Libre](/metodologia).",
        },
        {
          type: "guideBox",
          lead: "¿Ya sabés qué buscar? Mirá los criterios de compra en la guía:",
          href: "/guias/pre-entrenos-mercado-libre",
          label: "Pre-entrenos en Mercado Libre Argentina: cuáles rinden y cuáles evitar (2027)",
        },
      ],
    },
  ],
};
