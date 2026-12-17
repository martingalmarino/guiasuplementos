import type { Category } from "@/data/types";

const anmat =
  "https://www.argentina.gob.ar/anmat/regulados/alimentos/sifega/busqueda-publica/productos-alimenticios-autorizados";

export const aminoacidos: Category = {
  slug: "aminoacidos",
  name: "Aminoácidos",
  subtitle: "BCAA, EAA y glutamina: ¿hacen falta?",
  summary:
    "BCAA, EAA, glutamina y leucina se venden como si fueran obligatorios. Si ya comés suficiente proteína completa, muchos repiten lo mismo a otro precio. Acá tenés qué hace cada uno, cuándo pueden tener sentido y cómo leer la etiqueta.",
  seoTitle: "Aminoácidos: BCAA, EAA y glutamina, qué son y cuándo sirven",
  seoDescription:
    "BCAA, EAA, glutamina y leucina: qué son, cuándo suman y cuándo alcanza una proteína completa. Qué mirar en la etiqueta antes de comprar en Mercado Libre.",
  h1: "Aminoácidos: qué son los BCAA, EAA y la glutamina y cuándo sirven",
  about: "Aminoácidos",
  answer:
    "Los aminoácidos forman las proteínas. Los BCAA reúnen tres esenciales y los EAA, los nueve. Si ya consumís suficiente proteína completa, como whey, carne, huevos o lácteos, sumar BCAA suele aportar poco. Antes de comprar, revisá la dosis en gramos por servicio y comparala con lo que ya te aporta tu proteína.",
  faqHeading: "Preguntas frecuentes sobre aminoácidos",
  brandsHeading: "Marcas de aminoácidos",
  brandsIntro:
    "Estas son las marcas del portal que tienen aminoácidos en su catálogo. **El orden es alfabético, no un ranking:** cada ficha cuenta qué ofrece la marca y con qué criterio vamos a leer sus publicaciones.",
  aside: [
    {
      href: "/guias/aminoacidos-sin-comprar-de-mas",
      label: "Aminoácidos en Argentina: BCAA, EAA y glutamina sin comprar de más (2027)",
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
      question: "¿Qué es mejor, BCAA o EAA?",
      answer:
        "Si vas a tomar aminoácidos, los EAA tienen más sentido: traen los nueve esenciales que el cuerpo necesita para fabricar músculo, mientras que los BCAA traen solo tres. De todos modos, una proteína completa ya aporta todos los esenciales y suele ser la opción más simple.",
    },
    {
      question: "¿Sirve tomar BCAA si ya tomo proteína?",
      answer:
        "En general, no. Un servicio de whey de unos 25 g de proteína ya trae alrededor de 5 a 6 g de BCAA, además del resto de los esenciales. Sumar BCAA aparte repite lo mismo a otro precio.",
    },
    {
      question: "¿Para qué sirve la glutamina?",
      answer:
        "Es el aminoácido más abundante del cuerpo y participa en muchas funciones, pero el cuerpo la fabrica. En personas sanas que comen suficiente proteína, las revisiones no encontraron beneficios claros en el rendimiento ni en la recuperación por tomarla como suplemento.",
    },
    {
      question: "¿Cuándo se toman los aminoácidos?",
      answer:
        "Si tenés un motivo para tomarlos, el momento más lógico es cerca del entrenamiento, por ejemplo si entrenás en ayunas. Lo que más importa es cuánta proteína completa comés en el día, repartida en varias comidas.",
    },
  ],
  sources: [
    "Wolfe RR. *Branched-chain amino acids and muscle protein synthesis in humans: myth or reality?* J Int Soc Sports Nutr. 2017;14:30.",
    "Jäger R, et al. *International Society of Sports Nutrition position stand: protein and exercise.* J Int Soc Sports Nutr. 2017;14:20.",
    "Jackman SR, et al. *Branched-chain amino acid ingestion stimulates muscle myofibrillar protein synthesis following resistance exercise in humans.* Front Physiol. 2017;8:390.",
    "Australian Institute of Sport. *AIS Sports Supplement Framework*, Grupo C: BCAA (consultado el 17/12/2026).",
    "Gleeson M. *Dosing and efficacy of glutamine supplementation in human exercise and sport training.* J Nutr. 2008;138(10):2045S–2049S.",
    "van Vliet S, Burd NA, van Loon LJC. *The skeletal muscle anabolic response to plant- versus animal-based protein consumption.* J Nutr. 2015;145(9):1981–1991.",
    "Bauer J, et al. *Evidence-based recommendations for optimal dietary protein intake in older people: a position paper from the PROT-AGE Study Group.* J Am Med Dir Assoc. 2013;14(8):542–559.",
    "Código Alimentario Argentino, Capítulo XVII, artículo 1381 (suplementos dietarios). ANMAT / argentina.gob.ar.",
    "ANMAT. *Búsqueda de productos alimenticios autorizados* (SIFeGA). argentina.gob.ar/anmat.",
  ],
  body: [
    {
      heading: "¿Qué son los aminoácidos y para qué sirven?",
      blocks: [
        {
          type: "p",
          text: "Los aminoácidos son las piezas con las que se arman las proteínas. Cuando comés carne, huevos, lácteos, legumbres o un batido de proteína, el cuerpo los separa en aminoácidos y los usa para fabricar sus propias proteínas, entre ellas las del músculo.",
        },
        {
          type: "p",
          text: "Hay 20 aminoácidos que forman las proteínas. **Nueve son esenciales**: el cuerpo no los puede fabricar y tienen que venir de la dieta (histidina, isoleucina, leucina, lisina, metionina, fenilalanina, treonina, triptófano y valina). El resto son **no esenciales**, porque el cuerpo los produce, aunque algunos pueden volverse necesarios en situaciones especiales.",
        },
        {
          type: "p",
          text: "Para construir músculo, el cuerpo necesita **todos los esenciales** a la vez. Por eso una proteína completa (que los trae todos) funciona mejor que un aminoácido suelto [1][2].",
        },
      ],
    },
    {
      heading: "Tipos de aminoácidos: BCAA, EAA, glutamina y leucina",
      blocks: [
        { type: "h3", text: "BCAA" },
        {
          type: "p",
          text: "Son tres aminoácidos esenciales \"de cadena ramificada\": **leucina, isoleucina y valina**. Se popularizaron como suplemento para \"proteger el músculo\", pero tomados solos no alcanzan para fabricar músculo, porque faltan los otros seis esenciales [1]. En un estudio, 5,6 g de BCAA después de entrenar aumentaron la síntesis de proteína muscular un 22 % respecto de un placebo, cerca de la mitad de lo que se observó en otros estudios con una dosis de whey que aporta una cantidad parecida de BCAA [3]. El Instituto Australiano del Deporte los ubica en el Grupo C: sin pruebas suficientes de beneficio para deportistas [4]. Las proporciones 2:1:1, 4:1:1 u 8:1:1 cambian cuánta leucina trae cada servicio, pero no resuelven ese problema de fondo.",
        },
        { type: "h3", text: "EAA" },
        {
          type: "p",
          text: "Son los **nueve aminoácidos esenciales** juntos, incluidos los tres BCAA. Como traen todo lo necesario para fabricar proteína muscular, tienen más lógica que los BCAA solos. La ISSN señala que una toma de proteína de 20–40 g aporta unos 10 g de EAA, una referencia útil para comparar [2]. Aun así, un EAA no tiene ventajas claras sobre una proteína completa que ya los contiene, y por gramo útil suele salir más caro.",
        },
        { type: "h3", text: "Glutamina" },
        {
          type: "p",
          text: "Es el aminoácido más abundante del cuerpo y no es esencial: lo fabricamos. Se vende para \"recuperación\" e \"inmunidad\", pero las revisiones no encontraron beneficios claros en el rendimiento ni en la recuperación de personas sanas que comen suficiente proteína [5]. glutamina para qué sirve",
        },
        { type: "h3", text: "Leucina" },
        {
          type: "p",
          text: "Es el aminoácido esencial que más \"activa\" la señal para fabricar músculo. Por eso la ISSN recomienda que cada toma de proteína aporte unos 700 a 3.000 mg de leucina, además del resto de los esenciales [2]. La leucina sola, sin los demás, se queda corta por la misma razón que los BCAA. Las proteínas de origen animal tienen más leucina que la mayoría de las vegetales [6].",
        },
      ],
    },
    {
      heading: "BCAA o EAA: diferencias",
      blocks: [
        {
          type: "table",
          caption: "Diferencias entre BCAA y EAA",
          head: ["", "BCAA", "EAA"],
          rows: [
            [
              "Qué trae",
              "3 aminoácidos esenciales (leucina, isoleucina, valina)",
              "Los 9 aminoácidos esenciales",
            ],
            [
              "¿Alcanza para fabricar músculo por sí solo?",
              "No: faltan 6 esenciales [1]",
              "Sí, aporta lo necesario",
            ],
            [
              "Frente a una proteína completa",
              "Aporta menos",
              "Parecido, pero sin ventaja clara y en general más caro por gramo útil",
            ],
            [
              "Cuándo puede tener sentido",
              "Casi nunca como primera opción",
              "Si no podés o no querés tomar una proteína completa en ese momento",
            ],
          ],
        },
        {
          type: "p",
          text: "Si tenés que elegir entre los dos, los EAA tienen más sentido. Pero antes de elegir, preguntate si no te alcanza con tu proteína. BCAA vs EAA",
        },
      ],
    },
    {
      heading: "¿Necesitás aminoácidos si ya tomás proteína?",
      blocks: [
        {
          type: "p",
          text: "En la mayoría de los casos, **no**. Un servicio de whey de unos 25 g de proteína ya trae todos los aminoácidos esenciales, incluidos unos 5 a 6 g de BCAA. Agregar un frasco aparte repite lo mismo a otro precio.",
        },
        { type: "p", text: "El orden que conviene:" },
        {
          type: "ol",
          items: [
            "**Comida:** proteína suficiente en el día, repartida en varias comidas.",
            "**Proteína completa**, si con comida no llegás: mirá [proteínas: tipos y cómo elegirlas](/suplementos/proteinas).",
            "**Un aminoácido con un motivo concreto**, solo si los dos pasos anteriores no resuelven tu caso (ver perfiles).",
          ],
        },
        {
          type: "p",
          text: "Para elegir bien tu proteína, leé [Whey concentrado, isolate o blend: cuál conviene y cómo no pagar de más](/articulos/whey-isolate-o-blend).",
        },
        { type: "p", text: "**Cuándo un aminoácido puede tener sentido:**" },
        {
          type: "ul",
          items: [
            "Entrenás en ayunas y un batido de proteína te cae pesado antes de entrenar.",
            "Hacés entrenamientos o competencias largas y te resulta más práctico tomar algo liviano en el medio, que no \"llene\" como un batido.",
            "Seguís una dieta vegana muy cerrada y te cuesta llegar a la leucina por comida, aun combinando fuentes.",
            "Un profesional te lo indicó por un motivo puntual.",
          ],
        },
        {
          type: "p",
          text: "Fuera de esos casos, el frasco de aminoácidos suele ser un gasto que no cambia el resultado.",
        },
        {
          type: "p",
          text: "**Precauciones:** las personas con fenilcetonuria tienen que evitar productos con fenilalanina, que está en los EAA y también en edulcorantes como el aspartamo (por eso esos envases llevan la leyenda \"contiene fenilalanina\"). Si tenés una enfermedad renal, hepática o metabólica, o estás embarazada, consultá antes de tomar aminoácidos en polvo. Esta información es educativa y no reemplaza la consulta con un profesional de la salud.",
        },
      ],
    },
    {
      heading: "Aminoácidos según tu perfil",
      blocks: [
        { type: "h3", text: "Entrenamiento en ayunas" },
        {
          type: "p",
          text: "Si entrenás a primera hora sin desayunar y no querés comer antes, un servicio de EAA (o un batido de proteína) puede aportar aminoácidos sin \"romper\" del todo esa rutina. Igual, la evidencia de que esto mejore los resultados frente a comer después de entrenar es limitada: lo más importante sigue siendo la proteína total del día [2].",
        },
        { type: "h3", text: "Veganos" },
        {
          type: "p",
          text: "Las proteínas vegetales suelen tener menos leucina y, según la fuente, menos de algún esencial, como la lisina o la metionina [6]. La solución principal es comer suficiente proteína y combinar fuentes (legumbres, cereales, soja) o usar una proteína vegetal en mezcla. Un EAA vegano puede ser un complemento, no el punto de partida.",
        },
        { type: "h3", text: "Adultos mayores" },
        {
          type: "p",
          text: "Con la edad, el músculo responde menos a la proteína, y por eso se recomiendan porciones algo mayores en cada comida [7]. Para la mayoría, lo práctico es sumar proteína completa (lácteos, huevos, carne o un batido) más que tomar aminoácidos sueltos. Si hay poco apetito o problemas renales, la estrategia la define un profesional.",
        },
      ],
    },
    {
      heading: "Cómo leer la etiqueta de un aminoácido",
      blocks: [
        { type: "h3", text: "Qué mirar" },
        {
          type: "ul",
          items: [
            "**Gramos por servicio** de cada aminoácido, no solo \"BCAA 2:1:1\".",
            "**Cuánta leucina** aporta cada servicio, en gramos o miligramos.",
            "**Si es EAA, que figuren los nueve** esenciales con su dosis.",
            "**Servicios por envase y tamaño del scoop**, y que coincidan con el peso neto.",
            "**RNPA, RNE, lote y vencimiento.**",
          ],
        },
        { type: "h3", text: "Qué conviene evitar" },
        {
          type: "ul",
          items: [
            "**Mezclas \"recuperadoras\" o \"matrices\" sin dosis** de cada aminoácido.",
            "Servicios con más saborizante, colorante o edulcorante que aminoácidos.",
            "Comprar BCAA, glutamina y \"recuperador\" por separado para hacer el trabajo que hace una proteína.",
            "Promesas de \"anticatabólico\", \"quema grasa\" o \"recuperación inmediata\".",
          ],
        },
      ],
    },
    {
      heading: "RNPA y ANMAT en aminoácidos",
      blocks: [
        {
          type: "p",
          text: "En Argentina, los aminoácidos se venden como **suplementos dietarios**, regulados por el Código Alimentario Argentino (artículo 1381) [8]. El rótulo tiene que mostrar el **RNPA** del producto, el **RNE** del establecimiento, el lote y el vencimiento; los importados, además, rótulo en castellano con RNPA argentino y datos del importador.",
        },
        {
          type: "p",
          text: `Podés verificar el RNPA en el buscador oficial de [productos alimenticios autorizados](${anmat}) de la ANMAT [9]. El buscador incluye las jurisdicciones que cargaron sus datos en el sistema federal; si un número no aparece, consultá a la autoridad sanitaria provincial o al INAL. Tener RNPA indica que el producto está autorizado como alimento, no que sea más eficaz que otro.`,
        },
      ],
    },
    {
      heading: "Criterios para comprar aminoácidos en Mercado Libre",
      blocks: [
        { type: "p", text: "**1. Compará contra un servicio de proteína.** Antes de comprar, hacé esta cuenta:" },
        {
          type: "callout",
          text: "**Precio por gramo de aminoácido útil** = precio final (con envío, si lo pagás) ÷ (gramos del aminoácido por servicio × servicios por envase)",
        },
        {
          type: "p",
          text: "Hacé la misma cuenta con tu proteína: un servicio de whey de unos 25 g de proteína aporta todos los esenciales y unos 5 a 6 g de BCAA. Si el frasco de aminoácidos no gana esa comparación, no conviene.",
        },
        {
          type: "p",
          text: "**2. Elegí EAA antes que BCAA** si tenés un motivo concreto para tomar aminoácidos.",
        },
        {
          type: "p",
          text: "**3. Mirá quién vende.** Preferí tiendas oficiales o vendedores con buena reputación, muchas ventas y opiniones sobre ese producto puntual.",
        },
        {
          type: "p",
          text: "**4. Pedí ver la etiqueta.** Las fotos tienen que mostrar la dosis de cada aminoácido, el RNPA, el RNE, el lote y el vencimiento.",
        },
        {
          type: "p",
          text: "**5. Desconfiá de los combos.** \"Pack recuperación\" con tres frascos que repiten lo mismo suele ser pagar de más.",
        },
        {
          type: "p",
          text: "Para ver con qué criterios analizamos las publicaciones, leé [cómo analizamos los suplementos en Mercado Libre](/metodologia).",
        },
        {
          type: "guideBox",
          lead: "¿Ya sabés qué buscar? Mirá los criterios de compra en la guía:",
          href: "/guias/aminoacidos-sin-comprar-de-mas",
          label: "Aminoácidos en Argentina: BCAA, EAA y glutamina sin comprar de más (2027)",
        },
      ],
    },
  ],
};
