import type { Category } from "@/data/types";

const anmat =
  "https://www.argentina.gob.ar/anmat/regulados/alimentos/sifega/busqueda-publica/productos-alimenticios-autorizados";

export const ganadorDePeso: Category = {
  slug: "ganador-de-peso",
  name: "Ganador de peso",
  subtitle: "Cuándo sirve y cómo leer el servicio",
  summary:
    "El ganador de peso son calorías concentradas en un batido. Puede ayudarte si entrenás y no llegás a comer lo que necesitás, o puede ser un polvo caro de azúcar con poca proteína. Acá tenés cómo saber cuál es tu caso y cómo leer el servicio.",
  seoTitle: "Ganador de peso: qué es, para quién sirve y cómo elegirlo",
  seoDescription:
    "Qué es un ganador de peso, para quién sirve y cuándo conviene una proteína. Calorías, proteína por servicio y qué mirar antes de comprar en Mercado Libre.",
  h1: "Ganador de peso: qué es, para quién sirve y cómo elegirlo",
  about: "Ganador de peso",
  answer:
    "Un ganador de peso es un suplemento de calorías concentradas, casi siempre con carbohidratos y algo de proteína, para quienes no llegan al superávit calórico con comida. Sirve si entrenás fuerza y te cuesta subir de peso. Compará proteína por servicio, de dónde salen los carbohidratos y cuántos servicios reales trae el pote.",
  faqHeading: "Preguntas frecuentes sobre el ganador de peso",
  brandsHeading: "Marcas de ganador de peso",
  brandsIntro:
    "Estas son las marcas del portal que tienen ganador de peso en su catálogo. **El orden es alfabético, no un ranking:** cada ficha cuenta qué ofrece la marca y con qué criterio vamos a leer sus publicaciones.",
  aside: [
    {
      href: "/guias/ganadores-de-peso-mercado-libre",
      label: "Ganadores de peso en Mercado Libre: cómo no pagar de más (2027)",
      detail: "Guía de compra en Mercado Libre",
    },
    {
      href: "/articulos/ganador-de-peso-cuando-sirve",
      label: "Ganador de peso: cuándo te ayuda a subir y cuándo es un batido caro",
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
      question: "¿El ganador de peso sirve para ganar masa muscular?",
      answer:
        "Puede ayudar, pero no por sí solo. El músculo se gana con entrenamiento de fuerza, suficiente proteína y un superávit calórico moderado. El ganador sirve para llegar a esas calorías cuando con comida no podés; si ya llegás, no suma nada extra.",
    },
    {
      question: "¿Es mejor un ganador de peso o una proteína?",
      answer:
        "Depende de lo que te falte. Si no llegás a las calorías del día y no subís de peso, el ganador (o un licuado casero) tiene sentido. Si llegás a las calorías pero te falta proteína, o querés bajar grasa, conviene una proteína en polvo.",
    },
    {
      question: "¿Cuándo se toma el ganador de peso?",
      answer:
        "No hay un horario obligatorio: lo importante es sumarlo a tus comidas, no reemplazarlas. Muchas personas lo toman después de entrenar o entre comidas. Si el servicio es muy grande, dividirlo en dos tomas suele caer mejor.",
    },
    {
      question: "¿El ganador de peso engorda la panza?",
      answer:
        "Ningún alimento engorda una zona en particular. Si el ganador te hace comer bastante más de lo que gastás, vas a subir de peso, y parte puede ser grasa. Para que la mayor parte sea músculo, apuntá a un superávit moderado, entrená fuerza y ajustá la porción según cómo evolucione tu peso.",
    },
  ],
  sources: [
    "Iraki J, et al. *Nutrition recommendations for bodybuilders in the off-season: a narrative review.* Sports (Basel). 2019;7(7):154.",
    "Aragon AA, et al. *International Society of Sports Nutrition position stand: diets and body composition.* J Int Soc Sports Nutr. 2017;14:16.",
    "Australian Institute of Sport. *AIS Sports Supplement Framework*, Grupo A, Sports Foods: \"Mixed Macronutrient Supplement\" (consultado el 17/12/2026).",
    "Organización Mundial de la Salud. *Guideline: sugars intake for adults and children.* Ginebra: OMS; 2015.",
    "Jäger R, et al. *International Society of Sports Nutrition position stand: protein and exercise.* J Int Soc Sports Nutr. 2017;14:20.",
    "Código Alimentario Argentino, Capítulo XVII, artículo 1381 (suplementos dietarios). ANMAT / argentina.gob.ar.",
    "ANMAT. *Búsqueda de productos alimenticios autorizados* (SIFeGA). argentina.gob.ar/anmat.",
  ],
  body: [
    {
      heading: "¿Qué es un ganador de peso y para qué sirve?",
      blocks: [
        {
          type: "p",
          text: "Un ganador de peso (en inglés, *gainer*) es un polvo para preparar batidos con muchas calorías por servicio. La mayor parte suele venir de carbohidratos (como maltodextrina o azúcares), con una porción de proteína y, a veces, algo de grasa, vitaminas o creatina.",
        },
        {
          type: "p",
          text: "Su función es una sola: ayudarte a comer más calorías de las que gastás (un **superávit calórico**) cuando con comida no llegás. Para subir de peso con la mayor proporción posible de músculo, las recomendaciones para personas que entrenan fuerza apuntan a un superávit moderado, que permita subir alrededor de 0,25 a 0,5 % del peso corporal por semana [1][2]. Un superávit mucho más grande suele sumar más grasa sin sumar más músculo.",
        },
        {
          type: "p",
          text: "Lo que **no** es: no es un suplemento \"para ganar músculo\" por sí mismo. El músculo lo construye el entrenamiento de fuerza, con suficiente proteína y calorías. Si las calorías ya las cubrís con comida, el ganador no te da nada extra.",
        },
        {
          type: "p",
          text: "El Instituto Australiano del Deporte ubica a los suplementos que combinan carbohidratos y proteína entre los \"alimentos deportivos\" del Grupo A: útiles en situaciones concretas, cuando es poco práctico comer comida común [3]. Es decir, un recurso práctico, no un ingrediente con efecto propio.",
        },
      ],
    },
    {
      heading: "¿Para quién tiene sentido un ganador de peso?",
      blocks: [
        { type: "h3", text: "Principiantes delgados" },
        {
          type: "p",
          text: "Si sos de contextura delgada, entrenás fuerza y te cuesta subir de peso aunque sientas que comés mucho, un ganador puede servir para completar el día. Antes de comprarlo, probá dos o tres semanas sumando una colación más y pesándote una vez por semana: muchas veces el problema es que se come menos de lo que parece. Si aun así no subís, el ganador es una forma práctica de agregar calorías sin llenarte tanto.",
        },
        { type: "h3", text: "Personas con poco apetito" },
        {
          type: "p",
          text: "Hay personas que se llenan rápido, que tienen poco tiempo para cocinar o que entrenan mucho (por ejemplo, deportes de equipo o de resistencia en temporada) y no llegan a reponer. Las calorías líquidas suelen llenar menos que la comida sólida, y por eso un batido puede ayudar. Si la falta de apetito es nueva, fuerte o viene con pérdida de peso sin explicación, consultá con un médico antes de suplementarte.",
        },
        { type: "h3", text: "Cuándo no conviene (definición)" },
        {
          type: "p",
          text: "Si tu objetivo es bajar grasa o definir, el ganador de peso casi nunca es la herramienta: necesitás un déficit, no un superávit. Tampoco conviene si ya subís de peso con facilidad, si con un servicio de proteína te alcanza o si tenés diabetes o algún problema metabólico, salvo que un profesional lo indique.",
        },
      ],
    },
    {
      heading: "Qué trae un ganador de peso: calorías, carbohidratos y proteína",
      blocks: [
        {
          type: "ul",
          items: [
            "**Carbohidratos:** suelen ser la mayor parte. La **maltodextrina** es un carbohidrato que se obtiene del almidón (por ejemplo, del maíz): se digiere rápido y aporta calorías sin mucho volumen. Algunos productos suman **azúcares** (sacarosa, dextrosa, fructosa). La Organización Mundial de la Salud recomienda que los azúcares libres no superen el 10 % de las calorías del día [4], así que conviene mirar cuánta azúcar aporta cada servicio. Otros usan harinas de avena o de otros cereales.",
            "**Proteína:** puede venir de suero de leche (whey), caseína, proteína de soja o mezclas. Lo que importa es cuántos **gramos de proteína** trae cada servicio. Para que ese batido cuente como una comida que ayuda al músculo, una referencia útil es que aporte al menos unos 20–25 g de proteína [5].",
            "**Grasas:** algunos agregan aceites o triglicéridos de cadena media (MCT) para sumar calorías: cada gramo de grasa aporta 9 kcal, contra 4 kcal de los carbohidratos y la proteína.",
            "**Extras:** creatina, vitaminas, minerales, enzimas digestivas. Si traen creatina, fijate cuántos gramos aporta por servicio: muchas veces es poca. Para saber cuánta tiene sentido, mirá [creatina: tipos y cómo elegirla](/suplementos/creatinas).",
          ],
        },
        { type: "p", text: "**Cómo leer el servicio:**" },
        {
          type: "table",
          caption: "Cómo leer el servicio de un ganador de peso",
          head: ["Dato de la etiqueta", "Qué te dice", "Qué conviene mirar"],
          rows: [
            [
              "Tamaño del servicio (g de polvo)",
              "Cuánto polvo tenés que tomar de una vez",
              "Si el servicio es enorme (por ejemplo, más de 150 g), probablemente lo vas a dividir en dos tomas: hacé la cuenta con eso",
            ],
            [
              "Calorías por servicio",
              "El aporte energético real",
              "Que coincida con lo que necesitás sumar, no con lo que promete el frente del envase",
            ],
            ["Proteína por servicio (g)", "La parte que ayuda al músculo", "Al menos unos 20–25 g por toma"],
            [
              "Carbohidratos y azúcares por servicio (g)",
              "De dónde salen las calorías",
              "Cuánto es azúcar; la relación carbohidratos/proteína",
            ],
            ["Grasas por servicio (g)", "Calorías extra y tipo de grasa", "Si suma aceites, cuánto aporta"],
            ["Servicios por envase", "Cuánto te dura", "Que el número cierre con el peso neto ÷ el servicio"],
          ],
        },
        {
          type: "p",
          text: "**Ejemplo de cuenta (sin marcas ni precios):** un envase de 3 kg con servicios de 150 g trae 20 servicios. Si cada servicio aporta 30 g de proteína y 100 g de carbohidratos, la relación es de algo más de 3 g de carbohidratos por cada gramo de proteína. Otro envase de 3 kg con servicios de 100 g trae 30 servicios; si aporta 20 g de proteína y 70 g de carbohidratos, la relación es de 3,5 a 1. Con esos números podés comparar lo que realmente estás comprando.",
        },
      ],
    },
    {
      heading: "Cómo tomar ganador de peso",
      blocks: [
        {
          type: "ul",
          items: [
            "**Sumalo, no reemplaces comidas.** El ganador funciona cuando se agrega a lo que ya comés. Si lo usás en lugar del almuerzo, no sumás calorías: solo cambiás una cosa por otra.",
            "**Repartilo.** Si el servicio de la etiqueta es muy grande, dividilo en dos tomas: por ejemplo, media porción a media mañana y media a la tarde. Te va a caer mejor.",
            "**Alrededor del entrenamiento o entre comidas.** No hay un horario mágico. Lo que importa es el total de calorías y proteína del día. Después de entrenar es un momento práctico, y entre comidas te ayuda a no llenarte antes del almuerzo o la cena.",
            "**Con agua o con leche.** Con leche sumás calorías y proteína; con agua, menos volumen y menos calorías. Elegí según cuánto te cueste llegar.",
            "**Ajustá con la balanza.** Pesate una vez por semana, en las mismas condiciones. Si subís mucho más rápido de lo previsto, achicá la porción; si no subís, sumá algo de comida o media porción más.",
          ],
        },
        { type: "p", text: "cómo tomar ganador de peso" },
      ],
    },
    {
      heading: "Ganador de peso o proteína: cuál conviene",
      blocks: [
        {
          type: "table",
          caption: "Cuándo conviene un ganador de peso y cuándo una proteína",
          head: ["Si…", "Conviene más…"],
          rows: [
            ["Te cuesta llegar a las **calorías** del día y no subís de peso", "Ganador de peso (o un licuado casero con calorías)"],
            ["Llegás a las calorías, pero te falta **proteína**", "Proteína en polvo"],
            ["Querés bajar grasa o mantener el peso", "Proteína en polvo, si te falta proteína"],
            ["Querés controlar exactamente qué carbohidratos comés", "Proteína + comida (avena, banana, leche)"],
          ],
        },
        {
          type: "p",
          text: "Muchas personas que creen necesitar un ganador en realidad necesitan una proteína más algo de comida. Para entender las opciones, mirá [proteínas: tipos y cómo elegirlas](/suplementos/proteinas). Y si querés profundizar en cuándo el ganador vale la pena, leé [Ganador de peso: cuándo te ayuda a subir y cuándo es un batido caro](/articulos/ganador-de-peso-cuando-sirve). whey o ganador de peso",
        },
      ],
    },
    {
      heading: "Alternativas caseras al ganador de peso",
      blocks: [
        {
          type: "p",
          text: "Un licuado hecho en casa puede darte las mismas calorías que un ganador, con más control sobre qué tomás:",
        },
        {
          type: "ul",
          items: [
            "**Base líquida:** leche entera o bebida vegetal.",
            "**Carbohidratos:** avena, banana, dulce de leche o miel (con moderación).",
            "**Grasas:** mantequilla de maní u otros frutos secos.",
            "**Proteína:** una medida de whey o de proteína vegetal, yogur o leche en polvo.",
          ],
        },
        { type: "p", text: "**Comparación cualitativa:**" },
        {
          type: "table",
          caption: "Licuado casero comparado con un ganador de peso",
          head: ["", "Licuado casero", "Ganador de peso"],
          rows: [
            ["Control de ingredientes", "Total", "Depende de la etiqueta"],
            ["Fibra, vitaminas y minerales", "Más, por la fruta y la avena", "Menos, salvo que los agregue"],
            ["Practicidad", "Necesitás licuadora y ingredientes", "Agua o leche + shaker"],
            ["Volumen", "Más voluminoso", "Menos voluminoso"],
            ["Azúcares", "Los que vos elijas", "Los que declare la etiqueta"],
          ],
        },
        {
          type: "p",
          text: "Si tenés licuadora y tiempo, empezar por lo casero es una buena forma de saber si realmente necesitás un ganador.",
        },
      ],
    },
    {
      heading: "Cómo leer la etiqueta y verificar el RNPA",
      blocks: [
        { type: "h3", text: "Qué mirar" },
        {
          type: "ul",
          items: [
            "Gramos de **proteína** por servicio y de dónde viene (whey, caseína, soja, mezcla).",
            "Gramos de **carbohidratos** y **azúcares** por servicio, y su fuente (maltodextrina, avena, azúcar).",
            "**Tamaño real del servicio** y **servicios por envase**, y que coincidan con el peso neto.",
            "**RNPA, RNE, lote y vencimiento**, impresos y legibles.",
          ],
        },
        { type: "h3", text: "Qué conviene evitar" },
        {
          type: "ul",
          items: [
            "Servicios de 300 g o más que casi nadie toma como dice la etiqueta.",
            "Azúcar escondida detrás de nombres técnicos (dextrosa, jarabe de glucosa, fructosa) en los primeros lugares de la lista.",
            "Promesas de \"X kilos en X semanas\" o de \"músculo puro\".",
            "Productos con poca proteína por servicio que se venden como \"proteína\".",
          ],
        },
        {
          type: "p",
          text: `**Registro:** en Argentina, los ganadores de peso se venden como **suplementos dietarios**, regulados por el Código Alimentario Argentino (artículo 1381) [6]. El rótulo tiene que mostrar el **RNPA** (registro del producto) y el **RNE** (registro del establecimiento), que otorgan la autoridad sanitaria provincial o el INAL, que depende de la ANMAT. Podés verificar el RNPA en el buscador oficial de [productos alimenticios autorizados](${anmat}) de la ANMAT [7]. Si no aparece, consultá a la autoridad sanitaria de la provincia que figura en el registro o al INAL: el buscador incluye solo las jurisdicciones que cargaron sus datos en el sistema federal. El RNPA indica que el producto está autorizado como alimento; no certifica que sea mejor que otro.`,
        },
      ],
    },
    {
      heading: "Criterios para comprar ganador de peso en Mercado Libre",
      blocks: [
        {
          type: "p",
          text: "**1. Contá los servicios reales.** Si el servicio de la etiqueta es más grande de lo que vas a tomar, recalculá: servicios reales = peso neto ÷ la porción que vas a usar.",
        },
        { type: "p", text: "**2. Calculá el precio por servicio y por gramo de proteína.**" },
        {
          type: "callout",
          text: "**Precio por servicio** = precio final (con envío, si lo pagás) ÷ servicios reales\n**Precio por 25 g de proteína** = precio final ÷ (gramos de proteína por servicio × servicios) × 25",
        },
        {
          type: "p",
          text: "**3. Compará con la alternativa casera.** Si el precio por servicio se parece al de un licuado con leche, avena, banana y una medida de whey, pensá qué preferís tomar todos los días.",
        },
        {
          type: "p",
          text: "**4. Mirá quién vende.** Preferí tiendas oficiales o vendedores con buena reputación, muchas ventas y opiniones sobre ese producto puntual.",
        },
        {
          type: "p",
          text: "**5. Pedí ver la etiqueta.** Las fotos tienen que mostrar la tabla nutricional, los ingredientes, el RNPA, el RNE, el lote y el vencimiento.",
        },
        {
          type: "p",
          text: "**6. Ojo con el envío y el tamaño.** Los envases de varios kilos pesan y ocupan lugar: tené en cuenta el envío y cómo lo vas a guardar (lugar fresco, seco y bien cerrado).",
        },
        {
          type: "p",
          text: "Para ver con qué criterios analizamos las publicaciones, leé [cómo analizamos los suplementos en Mercado Libre](/metodologia).",
        },
        {
          type: "guideBox",
          lead: "¿Ya sabés qué buscar? Mirá los criterios de compra en la guía:",
          href: "/guias/ganadores-de-peso-mercado-libre",
          label: "Ganadores de peso en Mercado Libre: cómo no pagar de más (2027)",
        },
      ],
    },
  ],
};
