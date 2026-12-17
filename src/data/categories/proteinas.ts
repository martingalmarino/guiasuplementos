import type { Category } from "@/data/types";

const anmat =
  "https://www.argentina.gob.ar/anmat/regulados/alimentos/sifega/busqueda-publica/productos-alimenticios-autorizados";
const alg = "https://listadoalg.anmat.gob.ar/";

export const proteinas: Category = {
  slug: "proteinas",
  name: "Proteínas",
  subtitle: "Whey, isolate y blends: cómo elegir",
  summary:
    "La proteína en polvo es una forma práctica de completar la proteína del día, no un atajo para ganar músculo. Acá tenés qué tipos hay, cuánta necesitás según tu objetivo y cómo comparar etiquetas antes de comprar en Argentina.",
  seoTitle: "Proteína whey: tipos, cuánta tomar y cómo elegirla",
  seoDescription:
    "Proteína whey, isolate, concentrada, blends y vegetales: diferencias, cuánta tomar y qué mirar en la etiqueta antes de comprar en Mercado Libre Argentina.",
  h1: "Proteína en polvo: tipos, cuánta tomar y cómo elegirla",
  about: "Proteína en polvo",
  answer:
    "La proteína en polvo sirve para completar la proteína del día cuando no llegás con las comidas; no construye músculo sola. Las más comunes son la whey concentrada, la isolate, los blends y las vegetales. Para elegir, compará los gramos de proteína por servicio y el precio por porción de proteína, no solo el tamaño del pote.",
  faqHeading: "Preguntas frecuentes sobre proteínas",
  brandsHeading: "Marcas de proteína en Argentina",
  brandsIntro:
    "Estas son las marcas del portal que tienen proteína en su catálogo, nacionales e importadas. **El orden no es un ranking:** cada ficha cuenta qué ofrece la marca y con qué criterio vamos a leer sus publicaciones.",
  brandsNote:
    "**¿Whey o ganador de peso?** Si tu objetivo es subir de peso y no llegás a las calorías del día, el ganador suma carbohidratos además de proteína. Mirá [ganador de peso: para quién sirve](/suplementos/ganador-de-peso). whey o ganador de peso",
  aside: [
    {
      href: "/guias/mejores-proteinas-whey",
      label: "Las mejores proteínas whey en Mercado Libre Argentina (2027)",
      detail: "Guía de compra en Mercado Libre",
    },
    {
      href: "/articulos/whey-isolate-o-blend",
      label: "Whey concentrado, isolate o blend: cuál conviene y cómo no pagar de más",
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
      question: "¿Qué proteína es mejor: whey concentrada o isolate?",
      answer:
        "Depende de tu caso. La concentrada suele ser suficiente y más económica por porción de proteína si tolerás bien la lactosa. La isolate tiene más proteína por gramo y muy poca lactosa, así que conviene si los lácteos te caen mal o querés menos grasas y carbohidratos. Para ganar músculo, las dos funcionan si llegás a tu proteína diaria.",
    },
    {
      question: "¿Cuánta proteína por día necesito si entreno?",
      answer:
        "Para la mayoría de las personas que entrenan, la referencia es de 1,4 a 2,0 g de proteína por kilo de peso por día, sumando comida y suplementos [2]. Para ganar fuerza y masa muscular, alrededor de 1,6 g/kg suele alcanzar [1]. Repartila en 3 a 5 comidas de 20 a 40 g cada una.",
    },
    {
      question: "¿La proteína en polvo engorda?",
      answer:
        "No por sí misma: aporta calorías como cualquier alimento (alrededor de 4 por gramo de proteína), y lo que define si subís o bajás de peso es el balance total del día. Un servicio con leche, avena o fruta suma más calorías que uno con agua. Si la usás para completar tu proteína dentro de lo que ya comés, no tiene por qué hacerte subir de grasa.",
    },
    {
      question: "¿Puedo tomar proteína si soy intolerante a la lactosa?",
      answer:
        "En muchos casos, sí. La whey isolate y la hidrolizada tienen muy poca lactosa, y las proteínas vegetales no tienen nada. Si tenés alergia a la proteína de la leche (que no es lo mismo que la intolerancia), evitá cualquier whey o caseína.",
    },
    {
      question: "¿La proteína vegetal sirve igual que la whey?",
      answer:
        "Para ganar fuerza y masa muscular, la evidencia muestra resultados similares cuando la cantidad total de proteína es suficiente [6][7]. Algunas fuentes vegetales tienen menos leucina o algún aminoácido esencial más bajo, por eso conviene elegir soja o mezclas (como arveja y arroz) y, a veces, una porción algo más grande [8].",
    },
  ],
  sources: [
    "Morton RW, et al. *A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults.* Br J Sports Med. 2018;52(6):376–384.",
    "Jäger R, et al. *International Society of Sports Nutrition position stand: protein and exercise.* J Int Soc Sports Nutr. 2017;14:20.",
    "Schoenfeld BJ, Aragon AA, Krieger JW. *The effect of protein timing on muscle strength and hypertrophy: a meta-analysis.* J Int Soc Sports Nutr. 2013;10:53.",
    "Schoenfeld BJ, Aragon AA. *How much protein can the body use in a single meal for muscle-building? Implications for daily protein distribution.* J Int Soc Sports Nutr. 2018;15:10.",
    "Bauer J, et al. *Evidence-based recommendations for optimal dietary protein intake in older people: a position paper from the PROT-AGE Study Group.* J Am Med Dir Assoc. 2013;14(8):542–559.",
    "Messina M, et al. *No difference between the effects of supplementing with soy protein versus animal protein on gains in muscle mass and strength in response to resistance exercise.* Int J Sport Nutr Exerc Metab. 2018;28(6):674–685.",
    "Hevia-Larraín V, et al. *High-protein plant-based diet versus a protein-matched omnivorous diet to support resistance training adaptations: a comparison between habitual vegans and omnivores.* Sports Med. 2021;51(6):1317–1330.",
    "van Vliet S, Burd NA, van Loon LJC. *The skeletal muscle anabolic response to plant- versus animal-based protein consumption.* J Nutr. 2015;145(9):1981–1991.",
    "Suchy FJ, et al. *NIH Consensus Development Conference Statement: lactose intolerance and health.* NIH Consens State Sci Statements. 2010;27(2):1–27.",
    "Código Alimentario Argentino, Capítulo XVII, artículo 1381 (suplementos dietarios). ANMAT / argentina.gob.ar.",
    "ANMAT. *Búsqueda de productos alimenticios autorizados* (SIFeGA). argentina.gob.ar/anmat.",
    "ANMAT. *Listado Integrado de Alimentos Libres de Gluten (ALG).* listadoalg.anmat.gob.ar.",
  ],
  body: [
    {
      heading: "¿Qué es la proteína en polvo y para qué sirve?",
      blocks: [
        {
          type: "p",
          text: "La proteína en polvo es un alimento concentrado: proteína extraída de la leche (como el suero o la caseína), del huevo o de vegetales (como la soja, la arveja o el arroz), secada y, en general, saborizada. Nutricionalmente no tiene nada que no puedas conseguir con comida; lo que aporta es **practicidad**: una porción de proteína medible, que se prepara en un minuto y se lleva fácil.",
        },
        {
          type: "p",
          text: "Sirve cuando hay un hueco concreto: entrenás temprano y no desayunás bien, llegás tarde a casa, comés poca carne, huevo o lácteos, o necesitás una cantidad de proteína alta que con comida te cuesta sostener. Si ya cubrís tu proteína con las comidas, el pote no te va a dar un resultado extra.",
        },
        {
          type: "p",
          text: "Lo que **no** es: no es un reemplazo de comidas (le faltan fibra, vitaminas, minerales y, muchas veces, calorías), no \"quema grasa\" y no hace crecer el músculo por sí sola. El estímulo lo da el entrenamiento; la proteína, venga del plato o del polvo, aporta la materia prima.",
        },
        { type: "h3", text: "Qué dice la evidencia sobre proteína y entrenamiento de fuerza" },
        {
          type: "ul",
          items: [
            "Un metaanálisis de 49 ensayos encontró que sumar proteína al entrenamiento de fuerza aumenta un poco más la fuerza y la masa muscular que entrenar sin ese aporte extra. El beneficio deja de crecer alrededor de **1,6 g de proteína por kilo de peso por día** en total, con un margen que en algunas personas llega a unos 2,2 g/kg [1].",
            "La Sociedad Internacional de Nutrición Deportiva (ISSN) recomienda, para la mayoría de las personas que entrenan, entre **1,4 y 2,0 g/kg por día**, repartidos en varias comidas [2].",
            "Lo que más pesa es el **total del día**. El horario y el tipo de proteína importan, pero bastante menos [2][3].",
            "Si ya tomás una proteína completa en cantidad suficiente, los aminoácidos sueltos suelen repetir lo mismo a otro precio. Lo explicamos en [aminoácidos: BCAA, EAA y glutamina](/suplementos/aminoacidos).",
          ],
        },
      ],
    },
    {
      heading: "Tipos de proteína: whey concentrada, isolate, hidrolizada, blends y vegetales",
      blocks: [
        {
          type: "p",
          text: "\"Whey\" significa **suero de leche**: es la parte líquida que queda al hacer queso, filtrada y secada. Es la proteína en polvo más usada porque es completa (tiene todos los aminoácidos esenciales), tiene mucha leucina y se digiere rápido [2]. Pero bajo la palabra \"whey\" se venden productos bastante distintos.",
        },
        {
          type: "table",
          caption: "Tipos de proteína en polvo",
          head: ["Tipo", "Origen", "Proteína por porción, según la etiqueta", "Lactosa", "Para quién"],
          rows: [
            [
              "Whey concentrada (WPC)",
              "Suero de leche filtrado",
              "Variable: las más comunes (tipo \"WPC 80\") rondan el 70–80 % del polvo. Revisá los gramos por servicio",
              "Conserva algo de lactosa y grasa",
              "Punto de partida para la mayoría, si tolerás bien los lácteos",
            ],
            [
              "Whey aislada o isolate (WPI)",
              "Suero filtrado de forma más intensa",
              "Más alta: suele superar el 85–90 % del polvo",
              "Muy poca",
              "Quien tolera mal la lactosa o quiere más proteína con menos grasas y carbohidratos",
            ],
            [
              "Whey hidrolizada",
              "Suero \"predigerido\" en fragmentos más chicos",
              "Alta",
              "Muy poca",
              "Usos puntuales. Se absorbe más rápido, pero no hay pruebas claras de que dé más músculo, y suele ser más cara y más amarga",
            ],
            [
              "Caseína",
              "La otra proteína de la leche",
              "Alta",
              "Variable",
              "Quien busca una proteína de digestión lenta, por ejemplo antes de dormir",
            ],
            [
              "Blends (mezclas)",
              "Combinación de whey, caseína, huevo o vegetales",
              "Depende de la mezcla y de lo que declare",
              "Variable",
              "Puede estar bien si la etiqueta dice cuánto hay de cada fuente",
            ],
            [
              "Vegetales",
              "Soja, arveja, arroz u otras, solas o combinadas",
              "Variable según la fuente",
              "Sin lactosa",
              "Personas veganas, vegetarianas o con alergia a la proteína de la leche",
            ],
          ],
          note: "Los porcentajes son rangos de referencia. Lo que vale para comparar es lo que declara la etiqueta de cada producto, en gramos de proteína por servicio.",
        },
        {
          type: "p",
          text: "**Si recién empezás:** una whey concentrada con buena etiqueta suele ser suficiente. Si te cae pesada o te hinchás, probá una isolate antes de descartar la proteína en polvo. Para profundizar, leé [Whey concentrado, isolate o blend: cuál conviene y cómo no pagar de más](/articulos/whey-isolate-o-blend). proteína aislada vs concentrada",
        },
      ],
    },
    {
      heading: "¿Cuánta proteína necesitás por día?",
      blocks: [
        {
          type: "p",
          text: "Depende de tu peso, de tu objetivo y de cuánto entrenás. Estas son las referencias más usadas:",
        },
        {
          type: "table",
          caption: "Proteína total por día según la situación",
          head: ["Situación", "Proteína total por día (referencia)", "Fuente"],
          rows: [
            ["Adulto sano que no entrena", "0,8 g por kilo de peso", "Recomendación dietaria general [2]"],
            ["Personas que entrenan, en general", "1,4 a 2,0 g por kilo", "ISSN [2]"],
            [
              "Ganar fuerza y masa muscular con entrenamiento",
              "Alrededor de 1,6 g por kilo; algunas personas se benefician hasta unos 2,2 g/kg",
              "Metaanálisis [1]",
            ],
            [
              "Adultos mayores sanos",
              "1,0 a 1,2 g por kilo; más si son activos o tienen alguna enfermedad, con indicación profesional",
              "Grupo PROT-AGE [5]",
            ],
          ],
        },
        {
          type: "p",
          text: "**Cómo hacer la cuenta:** multiplicá tu peso por la referencia que te corresponde. Por ejemplo, una persona de 70 kg que entrena fuerza y apunta a 1,6 g/kg necesita unos 112 g de proteína por día.",
        },
        {
          type: "p",
          text: "**Contá primero lo que ya comés.** Una porción de carne, pollo o pescado, unos huevos, un yogur o un vaso de leche ya suman bastante. Si con tus comidas habituales llegás al número, no necesitás polvo. Si te faltan 20–40 g, uno o dos servicios pueden cubrir la diferencia.",
        },
        {
          type: "p",
          text: "**Por comida:** la ISSN sugiere alrededor de **20–40 g de proteína por toma** (unos 0,25 g por kilo), repartidos cada 3–4 horas [2]. Otra forma de verlo: unos 0,4 g/kg en cuatro comidas [4].",
        },
        { type: "p", text: "cuánta proteína por día" },
      ],
    },
    {
      heading: "Cuándo tomar proteína",
      blocks: [
        {
          type: "ul",
          items: [
            "**Lo principal es el total del día.** Un metaanálisis encontró que los beneficios atribuidos al horario se explicaban, sobre todo, por la cantidad total de proteína [3].",
            "**Repartila en el día.** Distribuirla en 3 a 5 comidas con una buena porción en cada una funciona mejor que concentrarla en una sola [2][4].",
            "**Alrededor del entrenamiento:** tomarla antes o después es una forma cómoda de sumar una de esas porciones. La famosa \"ventana anabólica\" de 30 minutos es mucho más amplia de lo que dice el gimnasio: si comiste unas horas antes, no hace falta correr al shaker.",
            "**Antes de dormir:** una porción de proteína de digestión lenta, como la caseína (30–40 g según la ISSN), puede ayudar a la recuperación durante la noche [2]. Es opcional.",
            "**Los días sin entrenamiento también cuentan:** el músculo se recupera esos días, así que mantené tu proteína diaria.",
          ],
        },
      ],
    },
    {
      heading: "Proteína según tu perfil",
      blocks: [
        { type: "h3", text: "Principiantes" },
        {
          type: "p",
          text: "Si recién empezás, la proteína en polvo no es obligatoria. Antes de comprar, fijate si comés una buena porción de proteína en el almuerzo y en la cena. Si no llegás, un servicio diario es una forma simple de ordenar eso. Lo que más resultado te va a dar en los primeros meses es entrenar de forma constante, comer suficiente y dormir bien. Si después querés sumar un suplemento con evidencia para fuerza, mirá [creatina: tipos y cómo elegirla](/suplementos/creatinas).",
        },
        { type: "h3", text: "Mujeres" },
        {
          type: "p",
          text: "Las necesidades se calculan igual, por kilo de peso y según el objetivo. La proteína en polvo no \"masculiniza\" ni hace crecer músculo de más: ayuda a cubrir la cantidad diaria cuando con comida no se llega. En el embarazo, la lactancia o con dietas muy restrictivas, la cantidad conviene definirla con un profesional.",
        },
        { type: "h3", text: "Adultos mayores" },
        {
          type: "p",
          text: "Con la edad, el músculo responde un poco menos a la proteína, y por eso las referencias para mayores son más altas que para adultos jóvenes (1,0–1,2 g/kg en personas sanas) [5]. La proteína en polvo puede ayudar cuando falta apetito o cuesta masticar ciertas comidas. Combinada con ejercicio de fuerza da mejores resultados que sola. Si hay enfermedad renal u otra condición crónica, la cantidad la define el médico.",
        },
        { type: "h3", text: "Vegetarianos y veganos" },
        {
          type: "p",
          text: "Las proteínas vegetales también sirven para ganar fuerza y masa muscular. En un ensayo con personas que entrenaban, una dieta vegana con proteína suficiente (1,6 g/kg, en buena parte de un suplemento de soja) dio resultados similares a una dieta omnívora [7], y en un metaanálisis la soja rindió igual que la proteína animal en fuerza y masa magra [6]. Dos detalles: varias fuentes vegetales tienen menos leucina o algún aminoácido esencial más bajo, por lo que conviene elegir **mezclas** (por ejemplo, arveja con arroz) o soja, y a veces una porción algo más grande [8]. Si sos vegetariano y comés lácteos, la whey también es una opción.",
        },
        { type: "h3", text: "Intolerancia a la lactosa" },
        {
          type: "p",
          text: `La whey **isolate** y la hidrolizada tienen muy poca lactosa y muchas personas con intolerancia las toleran bien. Muchas personas con intolerancia también toleran cantidades chicas de lactosa, sobre todo con comida [9]. Si la concentrada te cae mal, probá una isolate o una proteína vegetal. **Ojo:** la intolerancia a la lactosa no es lo mismo que la alergia a la proteína de la leche. Con alergia, cualquier whey o caseína está descartada. Si sos celíaco, buscá el logo "Sin TACC" y verificá el producto en el [listado integrado de alimentos libres de gluten](${alg}) de la ANMAT [12].`,
        },
      ],
    },
    {
      heading: "Cómo leer la etiqueta de una proteína",
      blocks: [
        { type: "h3", text: "Qué mirar" },
        {
          type: "ul",
          items: [
            "**Gramos de proteína por servicio**, no solo el tamaño del balde. Y que el servicio declarado coincida con la medida que trae el envase.",
            "**Tipo de proteína:** concentrada, isolate, hidrolizada, caseína, vegetal o blend. En los ingredientes, el primero es el que más hay.",
            "**Si es un blend, cuánto hay de cada fuente.** Una etiqueta clara dice los porcentajes o al menos el orden.",
            "**Azúcares, carbohidratos y grasas por servicio**, sobre todo si el objetivo es sumar proteína y no calorías.",
            "**Servicios por envase y peso neto**, para calcular cuánta proteína trae en total.",
            "**RNPA, RNE, lote y vencimiento**, impresos y legibles.",
          ],
        },
        { type: "h3", text: "Qué conviene evitar" },
        {
          type: "ul",
          items: [
            "**\"Matriz proteica\" o \"blend exclusivo\" sin porcentajes:** no hay forma de saber cuánto suero hay y cuánto relleno.",
            "**Aminoácidos agregados que inflan el número:** algunas fórmulas suman glicina, taurina, glutamina o creatina. Como la proteína se mide por el nitrógeno, esos agregados pueden hacer que el total declarado parezca más alto de lo que aporta la proteína completa (práctica conocida como *amino spiking*). Si ves varios aminoácidos sueltos arriba en la lista de ingredientes, desconfiá.",
            "**Servicios enormes** (por ejemplo, de 60–80 g de polvo) para mostrar más gramos de proteína por toma.",
            "**Comparar baldes de distinto peso como si fueran iguales.**",
            "**Promesas que la etiqueta no puede cumplir:** \"definición\", \"quema grasa\", \"músculo en semanas\".",
          ],
        },
        {
          type: "p",
          text: "**Ejemplo de lectura (sin marcas ni precios):** dos envases de 1 kg. El primero declara servicios de 30 g con 24 g de proteína: trae unos 33 servicios y unos 800 g de proteína en total. El segundo declara servicios de 40 g con 20 g de proteína: trae 25 servicios y unos 500 g de proteína. Con el mismo peso, el primero tiene más de un 50 % más de proteína.",
        },
      ],
    },
    {
      heading: "RNPA y ANMAT en proteínas",
      blocks: [
        {
          type: "p",
          text: "En Argentina, la proteína en polvo se vende como **suplemento dietario**, regulado por el Código Alimentario Argentino (artículo 1381) [10]. En el rótulo vas a ver una denominación del tipo \"suplemento dietario a base de proteínas de suero lácteo\", y tiene que figurar:",
        },
        {
          type: "ul",
          items: [
            "**RNE:** el registro del establecimiento que elabora, fracciona o importa.",
            "**RNPA:** el registro de ese producto puntual.",
            "**Lote y vencimiento.**",
          ],
        },
        {
          type: "p",
          text: "Los registros los otorga la autoridad sanitaria de la provincia o el INAL (que depende de la ANMAT). Los productos importados tienen que tener rótulo en castellano, su RNPA argentino y los datos del importador.",
        },
        {
          type: "p",
          text: `**Cómo verificarlo:** buscá el número de RNPA en el buscador oficial de [productos alimenticios autorizados](${anmat}) de la ANMAT [11]. Ese buscador incluye las jurisdicciones que cargaron sus registros en el sistema federal (SIFeGA); si un número no aparece, podés consultar a la autoridad sanitaria de la provincia o al INAL. Revisá también las alertas y retiros que publica la ANMAT.`,
        },
        {
          type: "p",
          text: `**Para celíacos:** que la whey venga de la leche no garantiza que el producto terminado sea libre de gluten (saborizantes, espesantes o la planta donde se elabora). Si lo necesitás, verificá que el producto figure en el [listado integrado de alimentos libres de gluten](${alg}) de la ANMAT [12] y que el envase tenga el logo oficial.`,
        },
        {
          type: "p",
          text: "**Un registro no es un sello de calidad:** el RNPA indica que el producto está autorizado como alimento. No certifica que la proteína declarada sea exacta ni que sea mejor que otra.",
        },
      ],
    },
    {
      heading: "Criterios para comprar proteína en Mercado Libre",
      blocks: [
        {
          type: "p",
          text: "**1. Calculá el precio por porción de proteína, no por kilo de polvo.** Usá 25 g de proteína como unidad para comparar:",
        },
        {
          type: "callout",
          text: "**Proteína total del envase** = gramos de proteína por servicio × servicios por envase\n**Precio por 25 g de proteína** = precio final (con envío, si lo pagás) ÷ proteína total del envase × 25",
        },
        {
          type: "p",
          text: "Así comparás lo que realmente tomás, aunque los envases y los servicios sean distintos.",
        },
        {
          type: "p",
          text: "**2. Elegí el tipo por tu caso, no por el nombre.** Si tolerás bien la lactosa, una concentrada con buena etiqueta suele ser la opción más razonable por porción de proteína. Pagar más por una isolate o una hidrolizada tiene sentido si tenés un motivo concreto.",
        },
        {
          type: "p",
          text: "**3. Pensá en el sabor y en el formato.** Si vas a tomarla todos los días, el sabor importa. Si no conocés el producto, un envase chico te permite probar antes de comprometerte con un balde grande. Las bolsas suelen ocupar menos lugar; los potes se cierran mejor.",
        },
        {
          type: "p",
          text: "**4. Mirá quién vende.** Las publicaciones de **tiendas oficiales** de la marca dan más garantía de origen. Si comprás a un revendedor, revisá su reputación, su cantidad de ventas y las opiniones sobre ese producto puntual.",
        },
        {
          type: "p",
          text: "**5. Pedí ver la etiqueta.** Las fotos tienen que mostrar la tabla nutricional, los ingredientes, el RNPA, el RNE, el lote y el vencimiento. Si no se ven, preguntá antes de comprar.",
        },
        {
          type: "p",
          text: "**6. Desconfiá de lo que no cierra.** Un precio muy por debajo del resto, envases sin datos de registro o un mismo producto con tablas nutricionales distintas en cada publicación son motivos para frenar.",
        },
        {
          type: "p",
          text: "**7. Revisá el vencimiento y la conservación.** Guardala en un lugar fresco y seco, con el envase bien cerrado, y fijate que te quede tiempo de usarla entera.",
        },
        {
          type: "p",
          text: "Para ver con qué criterios analizamos las publicaciones, leé [cómo analizamos los suplementos en Mercado Libre](/metodologia). proteína vegana en Mercado Libre",
        },
        {
          type: "guideBox",
          lead: "¿Ya sabés qué buscar? Mirá los criterios de compra en la guía:",
          href: "/guias/mejores-proteinas-whey",
          label: "Las mejores proteínas whey en Mercado Libre Argentina (2027)",
        },
      ],
    },
  ],
};
