import type { Category } from "@/data/types";

const anmat =
  "https://www.argentina.gob.ar/anmat/regulados/alimentos/sifega/busqueda-publica/productos-alimenticios-autorizados";

export const creatinas: Category = {
  slug: "creatinas",
  name: "Creatinas",
  subtitle: "Tipos, pureza y precio por gramo",
  summary:
    "La creatina monohidrato es uno de los pocos suplementos deportivos con respaldo científico sólido. Acá tenés qué hace, cómo tomarla, qué tipos hay y cómo revisar la etiqueta y el registro antes de comprarla en Argentina.",
  seoTitle: "Creatina: qué es, para qué sirve, tipos y cómo tomarla",
  seoDescription:
    "Qué es la creatina, para qué sirve, cómo tomarla y qué tipos hay. Cómo leer la etiqueta, verificar el RNPA y elegir bien antes de comprar en Mercado Libre.",
  h1: "Creatina: qué es, para qué sirve y cómo elegirla",
  about: "Creatina",
  answer:
    "La creatina es un compuesto que el cuerpo usa para regenerar energía en esfuerzos cortos e intensos, como series de fuerza o sprints. La forma con más respaldo científico es el monohidrato y se toma a diario en dosis constante. Antes de comprar, revisá que la etiqueta declare los gramos por servicio y que el envase tenga su RNPA.",
  faqHeading: "Preguntas frecuentes sobre la creatina",
  brandsHeading: "Marcas de creatina en Argentina",
  brandsIntro:
    "Estas son las marcas del portal que tienen creatina en su catálogo. **El orden no es un ranking:** cada ficha cuenta qué ofrece la marca, en qué categorías está y con qué criterio vamos a leer sus publicaciones.",
  aside: [
    {
      href: "/guias/mejores-creatinas-argentina",
      label: "Las 10 mejores marcas de creatina en Argentina (2027)",
      detail: "Guía de compra en Mercado Libre",
    },
    {
      href: "/articulos/creatina-pureza-etiqueta",
      label: "Creatina «99% pura»: qué te dice la etiqueta y qué te oculta",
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
      question: "¿Cuánta creatina hay que tomar por día?",
      answer:
        "La referencia más usada es de 3 a 5 gramos de creatina monohidrato por día, todos los días, entrenes o no [1]. Personas más pesadas o con cargas de entrenamiento muy altas pueden necesitar algo más, idealmente con indicación profesional. Lo que más importa es la constancia, no el horario.",
    },
    {
      question: "¿Hace falta hacer fase de carga?",
      answer:
        "No. La carga (unos 20 g por día repartidos en 4 tomas, durante 5 a 7 días) llena las reservas del músculo en una semana, pero con 3 a 5 g diarios llegás a un nivel parecido en unas cuatro semanas [1][7]. La carga puede dar más molestias digestivas y hace más notoria la suba de peso por agua.",
    },
    {
      question: "¿La creatina engorda o retiene líquido?",
      answer:
        "No engorda: no aporta calorías relevantes ni aumenta la grasa. En las primeras semanas es normal subir 1 a 2 kg por agua que entra al músculo junto con la creatina, sobre todo si hacés carga [3]. Ese peso no es grasa ni hinchazón debajo de la piel.",
    },
    {
      question: "¿La creatina sirve para mujeres?",
      answer:
        "Sí. Funciona igual que en hombres, con la misma dosis, y la investigación muestra beneficios en fuerza y rendimiento en mujeres [10]. Durante el embarazo y la lactancia no hay evidencia suficiente de seguridad, así que conviene consultar antes.",
    },
    {
      question: "¿Cómo sé si una creatina es original?",
      answer:
        "Revisá que el envase tenga RNPA y RNE legibles, lote y vencimiento, y verificá el RNPA en el buscador de productos alimenticios autorizados de la ANMAT o con la autoridad sanitaria que lo emitió [13]. Comprá preferentemente en tiendas oficiales o a vendedores con buena reputación y fotos reales de la etiqueta. Desconfiá de precios muy por debajo del resto y de etiquetas que no coinciden con el anuncio.",
    },
  ],
  sources: [
    "Kreider RB, et al. *International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine.* J Int Soc Sports Nutr. 2017;14:18.",
    "Australian Institute of Sport. *AIS Sports Supplement Framework* (clasificación ABCD; creatina en Grupo A).",
    "Antonio J, et al. *Common questions and misconceptions about creatine supplementation: what does the scientific evidence really show?* J Int Soc Sports Nutr. 2021;18:13.",
    "Jäger R, et al. *Analysis of the efficacy, safety, and regulatory status of novel forms of creatine.* Amino Acids. 2011;40(5):1369–1383.",
    "Spillane M, et al. *The effects of creatine ethyl ester supplementation combined with heavy resistance training on body composition, muscle performance, and serum and muscle creatine levels.* J Int Soc Sports Nutr. 2009;6:6.",
    "Jagim AR, et al. *A buffered form of creatine does not promote greater changes in muscle creatine content, body composition, or training adaptations than creatine monohydrate.* J Int Soc Sports Nutr. 2012;9:43.",
    "Hultman E, et al. *Muscle creatine loading in men.* J Appl Physiol. 1996;81(1):232–237.",
    "Steenge GR, et al. *Protein- and carbohydrate-induced augmentation of whole body creatine retention in humans.* J Appl Physiol. 2000;89(3):1165–1171.",
    "Burke DG, et al. *Effect of creatine and weight training on muscle creatine and performance in vegetarians.* Med Sci Sports Exerc. 2003;35(11):1946–1955.",
    "Smith-Ryan AE, et al. *Creatine supplementation in women's health: a lifespan perspective.* Nutrients. 2021;13(3):877.",
    "Chilibeck PD, et al. *Effect of creatine supplementation during resistance training on lean tissue mass and muscular strength in older adults: a meta-analysis.* Open Access J Sports Med. 2017;8:213–226.",
    "Código Alimentario Argentino, Capítulo XVII, artículo 1381 (suplementos dietarios). ANMAT / argentina.gob.ar.",
    "ANMAT. *Búsqueda de productos alimenticios autorizados* (SIFeGA). argentina.gob.ar/anmat.",
    "ANMAT. Disposición 6195/2025. Boletín Oficial de la República Argentina, 29/08/2025.",
  ],
  body: [
    {
      heading: "¿Qué es la creatina y para qué sirve?",
      blocks: [
        {
          type: "p",
          text: "La creatina es un compuesto que el cuerpo fabrica a partir de tres aminoácidos (arginina, glicina y metionina) y que también llega con la dieta, sobre todo con la carne y el pescado. Casi toda la creatina del cuerpo está en los músculos, y una buena parte se guarda como fosfocreatina: una reserva de energía que sirve para recargar rápido el ATP, el \"combustible\" que usa el músculo en los primeros segundos de un esfuerzo intenso.",
        },
        {
          type: "p",
          text: "Cuando tomás creatina todos los días, esas reservas en el músculo suben. En la práctica eso se traduce en poder sostener un poco mejor los esfuerzos cortos y repetidos: sacar una o dos repeticiones más en una serie, recuperarte algo mejor entre sprints o mantener la calidad en deportes con cambios de ritmo. Ese margen extra, sumado semana a semana, es lo que con el tiempo ayuda a ganar más fuerza y más masa magra que entrenando sin ella.",
        },
        {
          type: "p",
          text: "Lo que **no** es: no es un quemador de grasa, no es un pre-entreno ni un estimulante (no tiene cafeína ni \"pega\"), y no es una hormona ni un anabólico. Su efecto no se siente en la primera toma: aparece cuando las reservas del músculo están llenas, después de días o semanas de uso constante.",
        },
        { type: "h3", text: "Qué dice la evidencia" },
        {
          type: "ul",
          items: [
            "La Sociedad Internacional de Nutrición Deportiva (ISSN) la considera el suplemento nutricional más eficaz disponible para mejorar la capacidad en ejercicios de alta intensidad y aumentar la masa magra cuando se combina con entrenamiento [1].",
            "El Instituto Australiano del Deporte (AIS) la ubica en el Grupo A de su clasificación: suplementos con evidencia sólida para usos específicos en el deporte [2].",
            "El beneficio más claro está en fuerza, potencia y esfuerzos repetidos de alta intensidad. En deportes de resistencia de larga duración, el aporte es menor y depende del caso [1].",
            "No todos responden igual. Quien ya tiene reservas altas, por ejemplo por comer mucha carne, puede notar menos efecto; quien parte de reservas bajas, como las personas vegetarianas, suele responder más [1][9].",
            "Hay líneas de investigación abiertas sobre creatina y envejecimiento, salud ósea o función cognitiva. Son interesantes, pero todavía no alcanzan para recomendarla con esos fines [3].",
          ],
        },
      ],
    },
    {
      heading: "Tipos de creatina: monohidrato, micronizada y otras formas",
      blocks: [
        {
          type: "p",
          text: "En las góndolas y en Mercado Libre vas a ver muchas formas de creatina con nombres distintos. La que tiene casi toda la evidencia es el **monohidrato**: el resto tiene que demostrar que es mejor, y hasta ahora no lo hizo [1][4].",
        },
        {
          type: "table",
          caption: "Formas de creatina",
          head: ["Forma", "Qué es", "Evidencia disponible", "Cómo se disuelve", "Costo relativo por gramo"],
          rows: [
            [
              "Monohidrato",
              "Creatina unida a una molécula de agua. Alrededor del 88 % del peso es creatina",
              "La más estudiada: es la referencia de casi todos los ensayos",
              "Regular: puede quedar algo arenosa",
              "En general, la opción más económica",
            ],
            [
              "Monohidrato micronizado",
              "El mismo monohidrato, molido en partículas más finas",
              "La misma que el monohidrato (es el mismo compuesto)",
              "Mejor: se mezcla más fácil",
              "Similar o apenas mayor",
            ],
            [
              "Clorhidrato (HCl)",
              "Creatina unida a ácido clorhídrico",
              "Pocos estudios; no hay pruebas de que funcione mejor ni de que alcance con dosis más chicas",
              "Alta",
              "Suele ser mayor",
            ],
            [
              "Etil éster",
              "Creatina modificada para \"absorberse mejor\"",
              "Los estudios muestran que se degrada en creatinina y rinde menos que el monohidrato [5]",
              "—",
              "Suele ser mayor",
            ],
            [
              "Tamponada (pH alto, tipo \"Kre-Alkalyn\")",
              "Creatina con un agente alcalino",
              "En un ensayo comparativo no superó al monohidrato [6]",
              "Buena",
              "Suele ser mayor",
            ],
            [
              "Mezclas y \"matrices\"",
              "Creatina combinada con otras sustancias",
              "Depende de cuánta creatina traiga; muchas veces no se sabe",
              "Variable",
              "Difícil de calcular si no declara gramos",
            ],
          ],
          note: "El costo relativo es una referencia general, no un relevamiento de precios.",
        },
        {
          type: "p",
          text: "**Si recién empezás:** elegí monohidrato (común o micronizado). Es lo más estudiado y, por lo general, lo que menos cuesta por gramo. La diferencia entre \"monohidratada\" y \"micronizada\" es de textura, no de efecto. creatina monohidratada vs micronizada",
        },
        { type: "h3", text: "¿La creatina Creapure es mejor?" },
        {
          type: "p",
          text: "Creapure no es otra forma de creatina: es una **marca registrada de monohidrato** que produce la empresa alemana AlzChem. Lo que aporta es trazabilidad: sabés quién fabricó la materia prima y bajo qué controles de calidad declara trabajar. No hay estudios que muestren que una creatina Creapure produzca más efecto que otro monohidrato de buena calidad.",
        },
        {
          type: "p",
          text: "Si un producto dice usar Creapure, lo esperable es que muestre el logo de la marca en el envase. Frases como \"importada de Alemania\" o \"99 % pura\" no son lo mismo. Para profundizar en esa diferencia, leé [Creatina «99% pura»: qué te dice la etiqueta y qué te oculta](/articulos/creatina-pureza-etiqueta). qué es la creatina Creapure",
        },
        { type: "h3", text: "Gomitas y cápsulas: qué cambia" },
        {
          type: "p",
          text: "El formato no cambia cómo actúa la creatina, pero sí cuánto tenés que tomar y cuánto pagás por gramo:",
        },
        {
          type: "ul",
          items: [
            "**Cápsulas:** cada una suele traer bastante menos que la dosis diaria, así que para llegar a 3–5 g muchas veces necesitás varias por día. Revisá cuántos gramos de creatina hay por cápsula, no solo cuántas cápsulas trae el frasco.",
            "**Gomitas:** son cómodas, pero cada unidad aporta poca creatina y suma azúcar o edulcorantes. Calculá cuántas necesitás para tu dosis y fijate que la etiqueta diga gramos de creatina por gomita.",
            "**Polvo:** es el formato más simple para dosificar y, en general, el más barato por gramo.",
          ],
        },
      ],
    },
    {
      heading: "Cómo tomar creatina: dosis, horarios y fase de carga",
      blocks: [
        {
          type: "p",
          text: "**Dosis diaria de mantenimiento:** la referencia más usada es de **3 a 5 g de creatina monohidrato por día** [1]. Personas más pesadas o con cargas de entrenamiento muy altas pueden necesitar algo más, según la ISSN [1]; si es tu caso, conviene definirlo con un profesional.",
        },
        {
          type: "p",
          text: "**Fase de carga (opcional):** consiste en tomar alrededor de **0,3 g por kilo de peso por día (unos 20 g diarios para muchas personas), repartidos en 4 tomas, durante 5 a 7 días**, y después pasar a los 3–5 g diarios [1]. Sirve para llenar las reservas más rápido. Si arrancás directamente con 3 g por día, llegás a un nivel parecido en unas cuatro semanas [7]. La carga no es obligatoria: es más rápida, pero aumenta las chances de molestias digestivas y hace más visible la suba de peso inicial por agua.",
        },
        {
          type: "p",
          text: "**Horario:** lo que más importa es la **constancia**. Tomala todos los días, también los días en que no entrenás. La evidencia sobre si conviene antes o después del entrenamiento es limitada y las diferencias son chicas. Tomarla con una comida que tenga carbohidratos y proteínas puede mejorar un poco la captación en el músculo [8], y además te ayuda a no olvidarte.",
        },
        {
          type: "p",
          text: "**Cómo prepararla:** se disuelve en agua, jugo, leche o en el batido de proteína. No hace falta tomarla con mucha más agua que la habitual: alcanza con mantenerte hidratado como siempre.",
        },
        {
          type: "p",
          text: "**¿Hay que hacer ciclos?** No hay evidencia de que haga falta \"descansar\" de la creatina [1]. Si la dejás, las reservas vuelven a los valores de base en unas semanas [7].",
        },
        {
          type: "p",
          text: "**Cuánto te dura un envase (cuenta sin precios):** un pote de 300 g, a 5 g por día, rinde 60 días. Si hacés carga de 20 g por día durante 7 días, esa primera semana usás 140 g. cómo tomar creatina",
        },
      ],
    },
    {
      heading: "Creatina según tu perfil",
      blocks: [
        { type: "h3", text: "Principiantes" },
        {
          type: "p",
          text: "Si recién empezás a entrenar, la creatina también te puede servir: no hace falta ser avanzado para usarla. Pero el orden importa. Primero, un entrenamiento de fuerza que puedas sostener, comer lo suficiente (incluida la proteína) y dormir bien. Si con eso en marcha querés sumar un suplemento con evidencia para fuerza, la creatina es una candidata razonable. Lo más simple es arrancar con 3–5 g por día, sin carga. Si además te cuesta llegar a la proteína del día, mirá [proteínas: tipos y cómo elegirlas](/suplementos/proteinas). En adolescentes, la decisión conviene tomarla con un profesional.",
        },
        { type: "h3", text: "Mujeres" },
        {
          type: "p",
          text: "La creatina funciona igual en mujeres que en hombres, con la misma dosis. La investigación en mujeres creció en los últimos años y muestra beneficios en fuerza y rendimiento, con líneas de estudio en distintas etapas de la vida, como la menopausia [10]. La suba de peso de las primeras semanas es agua dentro del músculo, no grasa. Durante el embarazo y la lactancia no hay evidencia suficiente para darla por segura: consultá antes. creatina para mujeres",
        },
        { type: "h3", text: "Adultos mayores" },
        {
          type: "p",
          text: "Con los años se pierde masa y fuerza muscular. En adultos mayores que hacen entrenamiento de fuerza, los metaanálisis muestran que sumar creatina da más ganancia de masa magra y de fuerza que entrenar sin ella [11]. Sin entrenamiento, el efecto es mucho menor: la creatina acompaña al ejercicio, no lo reemplaza. Si tomás medicación o tenés alguna enfermedad renal, hablalo con tu médico antes.",
        },
        { type: "h3", text: "Vegetarianos y veganos" },
        {
          type: "p",
          text: "Como la creatina de la dieta viene casi toda de la carne y el pescado, quienes no los comen suelen tener reservas musculares más bajas, y por eso tienden a responder más al suplemento [9]. La creatina monohidrato de los suplementos es sintética: no se obtiene de animales. Lo que sí conviene revisar es el formato: algunas cápsulas son de gelatina y algunos saborizantes o gomitas pueden tener ingredientes de origen animal.",
        },
        { type: "h3", text: "Deportistas avanzados" },
        {
          type: "p",
          text: "Si ya entrenás con estructura, la creatina tiene más sentido en deportes con esfuerzos intensos y repetidos: fuerza, deportes de equipo, combate, sprints. Tené en cuenta:",
        },
        {
          type: "ul",
          items: [
            "**Categorías de peso:** la suba de 1–2 kg de las primeras semanas puede importar antes de un pesaje. Planificalo.",
            "**Resistencia pura:** el beneficio es menor y el peso extra puede no convenir.",
            "**Antidopaje:** la creatina no está en la lista de sustancias prohibidas de la Agencia Mundial Antidopaje, pero cualquier suplemento puede tener contaminación cruzada. Si competís con controles, priorizá productos con certificación de terceros para deporte (por ejemplo, Informed Sport o NSF Certified for Sport).",
            "**Combinaciones:** si además usás pre-entreno, revisá qué trae: [pre-entrenos: cafeína y cómo elegirlos](/suplementos/pre-entrenos).",
          ],
        },
      ],
    },
    {
      heading: "Seguridad y efectos secundarios",
      blocks: [
        {
          type: "p",
          text: "La creatina monohidrato es uno de los suplementos más estudiados en seguridad. En personas sanas y con las dosis habituales, los estudios no muestran efectos adversos importantes [1][3]. Lo que sí conviene saber:",
        },
        {
          type: "ul",
          items: [
            "**Retención de agua:** en las primeras semanas, y sobre todo con carga, es común subir 1–2 kg. Es agua que entra al músculo junto con la creatina; no es grasa ni \"hinchazón\" debajo de la piel [3].",
            "**Riñones:** en personas sanas, los estudios con dosis recomendadas no encontraron daño renal [1][3]. Ojo con un detalle: la creatinina en sangre puede subir un poco, porque es el producto de degradación de la creatina, y eso puede confundir un análisis. Si te hacés estudios, avisale a tu médico que la tomás. Si tenés una enfermedad renal, no la tomes sin indicación profesional.",
            "**Molestias digestivas:** aparecen sobre todo con dosis grandes de una sola vez. Repartir la dosis o evitar la carga suele resolverlo.",
            "**Calambres y deshidratación:** la evidencia no muestra que la creatina los aumente [3].",
            "**Caída del pelo:** el mito viene de un solo estudio de 2009 que midió una hormona (DHT) en jugadores de rugby. No midió caída del pelo y no se replicó [3].",
          ],
        },
        {
          type: "p",
          text: "**Consultá antes de tomarla** si estás embarazada o en lactancia, si tenés una enfermedad renal o hepática, si tomás medicación de forma crónica o si sos menor de edad. Esta información es educativa y no reemplaza la consulta con un médico o un licenciado en nutrición.",
        },
      ],
    },
    {
      heading: "Cómo leer la etiqueta de una creatina",
      blocks: [
        {
          type: "p",
          text: "La etiqueta es la herramienta más útil que tenés antes de comprar. Esto es lo que conviene mirar y lo que conviene dejar pasar.",
        },
        { type: "h3", text: "Qué mirar" },
        {
          type: "ul",
          items: [
            "**Qué forma de creatina es:** \"creatina monohidrato\" (o \"monohidratada\") en la denominación y en los ingredientes, no un nombre de fantasía.",
            "**Gramos de creatina por servicio:** cuántos gramos aporta cada medida, y si la medida que trae el pote coincide con lo declarado.",
            "**Servicios por envase y peso neto:** para saber cuánto te dura y calcular el precio por gramo.",
            "**Lista de ingredientes:** si es creatina sola o lleva saborizantes, edulcorantes u otras sustancias. Si es una mezcla, tiene que decir cuánta creatina trae.",
            "**RNPA, RNE, lote y vencimiento:** los números de registro, el lote y la fecha tienen que estar impresos y legibles (más abajo explicamos cómo verificarlos).",
            "**Coincidencia entre la etiqueta y el anuncio:** que la ficha del vendedor, las fotos y el producto que llega digan lo mismo.",
          ],
        },
        { type: "h3", text: "Qué conviene evitar" },
        {
          type: "ul",
          items: [
            "\"Pureza 99 %\" como único argumento, sin decir quién fabrica la materia prima.",
            "Mezclas o \"matrices\" que no dicen cuántos gramos de creatina hay por servicio.",
            "Formatos (efervescentes, gomitas, cápsulas) que multiplican el precio por gramo sin una razón que a vos te sirva.",
            "Envases sin RNPA o RNE, o con números ilegibles o distintos entre la foto y el producto.",
            "Promesas que la etiqueta no puede cumplir: \"quema grasa\", \"X kilos de músculo en un mes\", \"efecto inmediato\".",
          ],
        },
        {
          type: "p",
          text: "**Ejemplo de lectura (sin marcas ni precios):** un pote de 300 g que declara servicios de 5 g de creatina monohidrato trae 60 servicios. Si otro pote de 300 g es una mezcla con servicios de 10 g que aportan 3 g de creatina, trae 30 servicios y solo 90 g de creatina en total. Con el mismo peso neto, el segundo tiene menos de un tercio de la creatina del primero.",
        },
      ],
    },
    {
      heading: "RNPA y ANMAT: cómo verificar que la creatina esté registrada",
      blocks: [
        {
          type: "p",
          text: "En Argentina, la creatina se vende como **suplemento dietario**, una categoría regulada por el Código Alimentario Argentino (artículo 1381) [12]. Para venderse legalmente, el producto necesita dos registros:",
        },
        {
          type: "ul",
          items: [
            "**RNE (Registro Nacional de Establecimiento):** habilita a la planta que elabora, fracciona o importa.",
            "**RNPA (Registro Nacional de Producto Alimenticio):** autoriza ese producto puntual.",
          ],
        },
        {
          type: "p",
          text: "Los emite la autoridad sanitaria de la provincia o el INAL (Instituto Nacional de Alimentos), que depende de la ANMAT. Los dos números tienen que figurar en el rótulo, junto con el lote y el vencimiento. Los productos importados también tienen que tener rótulo en castellano con su RNPA argentino y los datos del importador.",
        },
        { type: "p", text: "**Cómo verificarlo:**" },
        {
          type: "ol",
          items: [
            "Buscá en el envase (o en las fotos del anuncio) el número de RNPA y el de RNE.",
            `Consultalo en el buscador oficial de [productos alimenticios autorizados](${anmat}) de la ANMAT [13]. Ese buscador incluye los registros de las jurisdicciones que cargaron sus datos en el sistema federal (SIFeGA). Si un número no aparece, no siempre significa que sea falso: podés consultar a la autoridad sanitaria de la provincia que figura en el registro o al INAL.`,
            "Revisá las alertas y prohibiciones que publica la ANMAT.",
          ],
        },
        {
          type: "p",
          text: "**Por qué importa:** en agosto de 2025, la ANMAT prohibió la comercialización de una creatina monohidrato que se promocionaba en plataformas de venta en línea: los números de RNPA y RNE de su rótulo no existían (Disposición ANMAT 6195/2025) [14]. Sin registro válido no hay trazabilidad: nadie responde por cómo se elaboró ese producto.",
        },
        {
          type: "p",
          text: "**Señales de alerta:** RNPA ausente, borroso o tapado en las fotos; números que no coinciden entre el anuncio y el envase; sin lote ni vencimiento; etiqueta solo en otro idioma; o un precio muy por debajo del resto de las publicaciones del mismo producto.",
        },
        {
          type: "p",
          text: "**Un registro no es un sello de calidad:** el RNPA indica que el producto está autorizado como alimento. No certifica que funcione mejor ni que la pureza declarada sea real. cómo saber si una creatina es original · cómo verificar el RNPA de un suplemento",
        },
      ],
    },
    {
      heading: "Criterios para comprar creatina en Mercado Libre",
      blocks: [
        {
          type: "p",
          text: "**1. Calculá el precio por gramo de creatina.** El precio del pote no alcanza para comparar, porque cambian el tamaño y la cantidad de creatina por servicio:",
        },
        {
          type: "callout",
          text: "**Precio por gramo** = precio final del producto (con envío, si lo pagás) ÷ gramos de creatina que trae el envase\n**Precio por dosis** = precio por gramo × tu dosis diaria (por ejemplo, 5 g)",
        },
        {
          type: "p",
          text: "Si el envase es una mezcla, usá los gramos de **creatina** (gramos por servicio × servicios), no el peso neto.",
        },
        {
          type: "p",
          text: "**2. Elegí el formato por lo que te sirve, no por el envase.** Para la mayoría, el polvo de monohidrato es lo más simple y económico por dosis. Las cápsulas y gomitas pueden tener sentido por comodidad, pero hacé la cuenta.",
        },
        {
          type: "p",
          text: "**3. Mirá quién vende.** Las publicaciones de **tiendas oficiales** de la marca dan más garantía de origen. Si comprás a un revendedor, revisá su reputación, su cantidad de ventas y las opiniones sobre ese producto puntual.",
        },
        {
          type: "p",
          text: "**4. Pedí ver la etiqueta.** Las fotos tienen que mostrar el rótulo real, con RNPA, RNE, lote y vencimiento legibles. Si no se ven, preguntale al vendedor antes de comprar.",
        },
        {
          type: "p",
          text: "**5. Desconfiá de lo que no cierra.** Un precio muy por debajo del resto, promociones que se repiten sin explicación o el mismo envase con datos distintos en cada publicación son motivos para frenar.",
        },
        {
          type: "p",
          text: "**6. Revisá el vencimiento y la conservación.** La creatina en polvo se guarda bien en un lugar fresco y seco, con el envase cerrado. Fijate que te quede tiempo para usarla entera antes de que venza.",
        },
        {
          type: "p",
          text: "Para ver con qué criterios analizamos las publicaciones, leé [cómo analizamos los suplementos en Mercado Libre](/metodologia).",
        },
        {
          type: "guideBox",
          lead: "¿Ya sabés qué buscar? Mirá los criterios de compra en la guía:",
          href: "/guias/mejores-creatinas-argentina",
          label: "Las 10 mejores marcas de creatina en Argentina (2027)",
        },
      ],
    },
  ],
};
