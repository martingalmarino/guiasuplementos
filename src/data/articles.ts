import type { Article } from "@/data/types";

export const articles: Article[] = [
  {
    slug: "creatina-pureza-etiqueta",
    title: "Creatina «99% pura»: qué te dice la etiqueta y qué te oculta",
    excerpt: "Casi todas las creatinas que se venden en Argentina prometen «99% de pureza». Esa frase no dice quién fabricó el polvo, cuánta creatina recibís en cada medida ni si el producto está registrado. Con cuatro datos del rótulo podés saberlo en cinco minutos, antes de pagar.",
    seoTitle: "Creatina 99% pura: qué mirar en la etiqueta al comprar",
    seoDescription: "«99% de pureza» no es un análisis. Cómo leer el rótulo de una creatina en Argentina: monohidrato, gramos por medida, RNPA, elaborador y precio por gramo.",
    category: "Creatinas",
    categorySlug: "creatinas",
    date: "2026-12-11",
    updated: "2026-12-17",
    readingMinutes: 8,
    art: "creatina",
    featured: true,
    answer: "«99% de pureza» en una creatina es una afirmación del fabricante, no un análisis independiente del pote que comprás. Para saber qué llevás, mirá cuatro datos del rótulo: que diga creatina monohidrato, cuántos gramos aporta cada medida, los números de RNPA y RNE, y quién la elabora o importa. Si declara materia prima trazable o análisis de terceros, mejor.",
    image: {
      src: "/images/articulos/creatina-pureza-etiqueta.jpg",
      width: 1600,
      height: 900,
      alt: "Scoop gris lleno de creatina monohidrato en polvo apoyado sobre un montículo del mismo polvo blanco",
      caption: "La creatina monohidrato es un polvo blanco y casi sin sabor: lo que la diferencia de otra está en el rótulo, no en el frasco.",
      credit: "Foto: HowToGym en Unsplash",
      creditUrl: "https://unsplash.com/photos/scoop-with-white-powder-S9NchuPb79I",
      license: "Unsplash License",
      licenseUrl: "https://unsplash.com/license",
    },
    sections: [
      {
        heading: "Qué significa (y qué no) «99% de pureza»",
        blocks: [
          {
            type: "p",
            text: "La pureza habla de la materia prima: qué proporción de ese polvo es creatina monohidrato y cuánto son restos del proceso de fabricación. La creatina para suplementos se sintetiza en la industria química, y una producción mal controlada puede dejar residuos como **creatinina, diciandiamida o dihidrotriazinas**. La posición oficial de la International Society of Sports Nutrition (ISSN) remarca que la calidad depende de cómo se fabrica y se controla la materia prima, no de lo que dice el frente del envase [1].",
          },
          {
            type: "p",
            text: "El problema es que «99%» en la etiqueta no viene acompañado de nada que puedas verificar: no dice qué laboratorio hizo el análisis, sobre qué lote ni con qué método. Es una frase de marketing que cualquier marca puede imprimir. No significa que el producto sea malo; significa que, sola, no te sirve para elegir.",
          },
          {
            type: "p",
            text: "Hay un detalle químico que casi ninguna publicación aclara: el monohidrato tiene una molécula de agua pegada. Por eso **5 g de creatina monohidrato aportan unos 4,4 g de creatina** (alrededor del 88%) [3]. No es una estafa ni un defecto: es la forma estudiada y la que se usa en casi toda la evidencia [1][2]. Pero sirve para entender que «99% pura» y «99% creatina» no son lo mismo.",
          },
        ],
      },
      {
        heading: "Los cuatro datos del rótulo que sí importan",
        blocks: [
          {
            type: "h3",
            text: "1. La forma: que diga «creatina monohidrato»",
          },
          {
            type: "p",
            text: "Es la forma con más respaldo científico y la que recomiendan la ISSN y el Australian Institute of Sport (AIS), que la ubica entre los suplementos con evidencia fuerte [1][6]. Si el frente dice solo «creatina» o «creatine complex», buscá en la lista de ingredientes qué forma es. Las alternativas más caras (etil éster, alcalina o «buffered», HCl) no demostraron ser superiores [3]. Si querés ver las diferencias en detalle, están en la [guía completa de creatina: tipos, dosis y cómo elegirla](/suplementos/creatinas).",
          },
          {
            type: "h3",
            text: "2. Gramos por medida y medidas por envase",
          },
          {
            type: "p",
            text: "Buscá la **porción declarada** (por ejemplo, 3 g o 5 g) y cuántas porciones trae el envase. Si la medida dice 5 g y el pote 300 g, tenés 60 tomas. Desconfiá cuando el rótulo habla de «servicios» sin decir de cuántos gramos, o cuando la porción incluye saborizantes y la creatina real por toma queda por debajo de 3 g.",
          },
          {
            type: "h3",
            text: "3. RNPA y RNE: los dos números que no pueden faltar",
          },
          {
            type: "p",
            text: "En Argentina la creatina se vende como **suplemento dietario**, una categoría regulada por el artículo 1381 del Código Alimentario Argentino [7]. El rótulo tiene que mostrar el **RNE** (habilita al establecimiento que elabora, fracciona o importa) y el **RNPA** (autoriza ese producto puntual), además de lote y vencimiento. Podés consultar el número en el [buscador de productos alimenticios autorizados de la ANMAT](https://www.argentina.gob.ar/anmat/regulados/alimentos/sifega/busqueda-publica/productos-alimenticios-autorizados) [8].",
          },
          {
            type: "p",
            text: "No es un trámite menor: en agosto de 2025 la ANMAT prohibió la venta de una creatina monohidrato que se ofrecía en plataformas online porque los números de RNPA y RNE de su rótulo no existían (Disposición 6195/2025) [9]. Si el número no aparece en el buscador, no siempre es falso —no todas las jurisdicciones cargaron sus datos—, pero es motivo para consultar antes de comprar.",
          },
          {
            type: "h3",
            text: "4. Quién elabora, fracciona o importa",
          },
          {
            type: "p",
            text: "Un rótulo serio dice el nombre y domicilio de quien elabora y, si el producto es importado, quién lo importa. Una marca puede producir en su propia planta o tercerizar en un laboratorio: las dos cosas son legales. Lo que no puede faltar es un responsable identificable. Para las marcas que relevamos, los datos del elaborador o del importador oficial están en cada ficha de [marcas de suplementos](/marcas).",
          },
          {
            type: "h3",
            text: "Tabla rápida: lo que dice el envase y lo que te dice de verdad",
          },
          {
            type: "table",
            caption: "Tabla rápida: lo que dice el envase y lo que te dice de verdad",
            head: [
              "Lo que leés",
              "Qué te dice",
              "Qué hacer",
            ],
            rows: [
              [
                "«99% pureza»",
                "Una afirmación del fabricante, sin lote ni laboratorio",
                "Buscá los otros cuatro datos; no decidas por esta frase",
              ],
              [
                "«Creatina monohidrato»",
                "La forma con más evidencia",
                "Bien. Seguí con porción y registro",
              ],
              [
                "«Micronizada»",
                "Partículas más finas: se disuelve mejor",
                "Es comodidad, no más efecto",
              ],
              [
                "«Creapure®» con logo",
                "Materia prima de un fabricante alemán identificado",
                "Suma trazabilidad; verificá que esté el logo, no solo «importada de Alemania»",
              ],
              [
                "RNPA y RNE",
                "Producto y establecimiento registrados",
                "Consultalos en el buscador de la ANMAT",
              ],
              [
                "«Matriz», «complex», «fórmula avanzada»",
                "Mezcla con cantidades poco claras",
                "Exigí gramos de creatina por medida",
              ],
              [
                "Sin lote ni vencimiento",
                "Sin trazabilidad",
                "No la compres",
              ],
            ],
          },
        ],
      },
      {
        heading: "Materia prima trazable y análisis de terceros: el plus que sí suma",
        blocks: [
          {
            type: "p",
            text: "Hay dos señales que van más allá del mínimo legal. La primera es la **materia prima con marca registrada**, como Creapure, un monohidrato que fabrica la empresa alemana AlzChem. No hay estudios que muestren que produzca más efecto que otro monohidrato de buena calidad, pero te dice quién hizo el polvo y bajo qué controles. Si el producto la usa, lo esperable es ver el logo en el envase.",
          },
          {
            type: "p",
            text: "La segunda es la **certificación por terceros**, como Informed Sport o NSF Certified for Sport, que analizan lotes en busca de sustancias prohibidas [10][11]. El consenso del Comité Olímpico Internacional (COI) recomienda a los deportistas federados elegir productos con este tipo de control, porque la contaminación existe [4]: en un estudio internacional con 634 suplementos «no hormonales», el 14,8% contenía esteroides anabólicos que no figuraban en la etiqueta [5]. Es un trabajo de 2004 y no se limitó a creatina, pero muestra por qué una etiqueta prolija no alcanza si competís con controles antidoping.",
          },
          {
            type: "p",
            text: "Si entrenás de forma recreativa, no necesitás un sello internacional para tomar creatina. Si competís, sí conviene priorizarlo.",
          },
        ],
      },
      {
        heading: "La cuenta que conviene hacer: precio por gramo de creatina",
        blocks: [
          {
            type: "p",
            text: "Dos potes con la misma promesa pueden costar el doble por gramo. La comparación justa no es por envase ni por foto, sino por **gramo de creatina monohidrato**:",
          },
          {
            type: "ol",
            items: [
              "**Precio por gramo** = precio del envase ÷ gramos netos de monohidrato.",
              "**Costo diario** = precio por gramo × la dosis que vas a usar (3 a 5 g, según la [guía de creatina](/suplementos/creatinas)).",
              "**Costo mensual** = costo diario × 30.",
            ],
          },
          {
            type: "p",
            text: "Con esa cuenta se ordenan rápido las publicaciones. Los formatos «cómodos» —gomitas, cápsulas, sticks individuales— suelen multiplicar el precio por gramo sin cambiar el efecto; además, en las gomitas conviene chequear que cada unidad declare cuánta creatina trae. Cuando el portal publique el ranking con anuncios reales de Mercado Libre, va a estar en la [guía de las mejores marcas de creatina en Argentina](/guias/mejores-creatinas-argentina), con los criterios explicados en [cómo analizamos los suplementos](/metodologia).",
          },
        ],
      },
      {
        heading: "Señales de alerta en una publicación online",
        blocks: [
          {
            type: "ul",
            items: [
              "El RNPA o el RNE no aparecen, están borrosos o tapados en las fotos.",
              "Solo hay fotos del frente: ninguna del rótulo trasero ni de la tabla nutricional.",
              "Dice «importada», pero no figura el importador en la Argentina.",
              "El precio por gramo está muy por debajo del resto de las publicaciones del mismo producto.",
              "La etiqueta está solo en otro idioma, sin rótulo en castellano.",
              "Promete efectos que un alimento no puede prometer: «cura», «sin efectos secundarios garantizado», «resultados en 7 días».",
              "Los datos del anuncio (peso, porción, sabor) no coinciden con lo que muestra la foto del envase.",
            ],
          },
          {
            type: "p",
            text: "Ante la duda, revisá también las [alertas que publica la ANMAT](https://www.argentina.gob.ar/anmat/alertas) [12].",
          },
        ],
      },
      {
        heading: "Lo que ninguna etiqueta te va a resolver (y no hace falta)",
        blocks: [
          {
            type: "p",
            text: "Hay preguntas que no se responden mirando el pote, sino con la evidencia general: no necesitás fase de carga para que funcione, se toma también los días de descanso y no reemplaza comer y dormir bien [1][2]. El aumento de peso de las primeras semanas suele ser agua dentro del músculo, no grasa. Y si tenés una enfermedad renal o te hacés análisis, avisale al médico que la tomás: la creatinina en sangre puede subir un poco y confundir el resultado [2]. Todo eso, con más detalle, está en la [página de creatinas](/suplementos/creatinas).",
          },
        ],
      },
      {
        heading: "Checklist de compra en 60 segundos",
        blocks: [
          {
            type: "ul",
            items: [
              "Dice **creatina monohidrato** en ingredientes.",
              "Declara **gramos por medida** y cantidad de medidas.",
              "Muestra **RNPA y RNE**, lote y vencimiento.",
              "Identifica a quien **elabora o importa**.",
              "Calculaste el **precio por gramo** y no solo el precio del pote.",
              "Si competís: busca **certificación de terceros**.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        question: "¿Una creatina «99% pura» es mejor que una que no lo dice?",
        answer: "No necesariamente. «99% de pureza» es una afirmación del fabricante que no indica lote, laboratorio ni método de análisis. Pesa más que el rótulo diga creatina monohidrato, declare los gramos por medida y tenga RNPA y RNE verificables.",
      },
      {
        question: "¿Cómo verifico el RNPA de una creatina?",
        answer: "Buscá el número de RNPA en el rótulo o en las fotos de la publicación y consultalo en el buscador de productos alimenticios autorizados de la ANMAT. Si no aparece, puede que la jurisdicción no haya cargado el dato: consultá a la autoridad sanitaria provincial o evitá comprarla hasta confirmarlo.",
      },
      {
        question: "¿La creatina Creapure vale la diferencia de precio?",
        answer: "Creapure es una marca registrada de monohidrato fabricada en Alemania. No demostró más efecto que otro monohidrato de buena calidad, pero aporta trazabilidad sobre quién hizo la materia prima. Si el precio por gramo te cierra, es un plus; si no, un monohidrato bien registrado cumple.",
      },
      {
        question: "¿Cuánta creatina real hay en 5 gramos de monohidrato?",
        answer: "Alrededor de 4,4 gramos. El monohidrato incluye una molécula de agua, que representa cerca del 12% del peso. Es la forma usada en casi todos los estudios, así que las dosis recomendadas ya contemplan esa diferencia.",
      },
      {
        question: "¿Una creatina puede venir contaminada?",
        answer: "Puede pasar, sobre todo con materias primas mal controladas o productos sin registro. Por eso conviene comprar productos con RNPA y RNE verificables y elaborador identificado. Si competís con controles antidoping, priorizá productos con certificación de terceros como Informed Sport o NSF Certified for Sport.",
      },
    ],
    sources: [
      "Kreider RB, et al. *International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine.* J Int Soc Sports Nutr. 2017;14:18. [https://doi.org/10.1186/s12970-017-0173-z](https://doi.org/10.1186/s12970-017-0173-z)",
      "Antonio J, et al. *Common questions and misconceptions about creatine supplementation: what does the scientific evidence really show?* J Int Soc Sports Nutr. 2021;18:13. [https://doi.org/10.1186/s12970-021-00412-w](https://doi.org/10.1186/s12970-021-00412-w)",
      "Jäger R, et al. *Analysis of the efficacy, safety, and regulatory status of novel forms of creatine.* Amino Acids. 2011;40(5):1369–1383. [https://doi.org/10.1007/s00726-011-0874-6](https://doi.org/10.1007/s00726-011-0874-6)",
      "Maughan RJ, et al. *IOC consensus statement: dietary supplements and the high-performance athlete.* Br J Sports Med. 2018;52(7):439–455. [https://doi.org/10.1136/bjsports-2018-099027](https://doi.org/10.1136/bjsports-2018-099027)",
      "Geyer H, et al. *Analysis of non-hormonal nutritional supplements for anabolic-androgenic steroids – results of an international study.* Int J Sports Med. 2004;25(2):124–129. [https://doi.org/10.1055/s-2004-819955](https://doi.org/10.1055/s-2004-819955)",
      "Australian Institute of Sport. *AIS Sports Supplement Framework.* [https://www.ais.gov.au/nutrition/supplements](https://www.ais.gov.au/nutrition/supplements)",
      "Código Alimentario Argentino, Capítulo XVII, artículo 1381 (suplementos dietarios). [https://www.argentina.gob.ar/anmat/codigoalimentario](https://www.argentina.gob.ar/anmat/codigoalimentario)",
      "ANMAT. *Búsqueda de productos alimenticios autorizados* (SIFeGA). [https://www.argentina.gob.ar/anmat/regulados/alimentos/sifega/busqueda-publica/productos-alimenticios-autorizados](https://www.argentina.gob.ar/anmat/regulados/alimentos/sifega/busqueda-publica/productos-alimenticios-autorizados)",
      "ANMAT. Disposición 6195/2025. Boletín Oficial de la República Argentina, 29/08/2025. [https://www.boletinoficial.gob.ar/detalleAviso/primera/330551/20250829](https://www.boletinoficial.gob.ar/detalleAviso/primera/330551/20250829)",
      "Informed Sport (programa de certificación de LGC). [https://sport.wetestyoutrust.com/](https://sport.wetestyoutrust.com/)",
      "NSF Certified for Sport. [https://www.nsfsport.com/](https://www.nsfsport.com/)",
      "ANMAT. *Alertas.* [https://www.argentina.gob.ar/anmat/alertas](https://www.argentina.gob.ar/anmat/alertas)",
    ],
  },
  {
    slug: "whey-isolate-o-blend",
    title: "Whey concentrado, isolate o blend: cuál conviene y cómo no pagar de más",
    excerpt: "El anuncio dice «whey» y muestra un balde. Adentro puede haber concentrado de suero, isolate o una mezcla que no detalla cuánto trae de cada cosa. Para la mayoría alcanza con un buen concentrado; el isolate se justifica en casos concretos. La diferencia se ve en dos datos de la tabla nutricional.",
    seoTitle: "Whey concentrado, isolate o blend: cuál conviene elegir",
    seoDescription: "Diferencias reales entre whey concentrado, isolate, hidrolizado y blend: proteína por medida, lactosa y la cuenta para comparar precios sin pagar de más.",
    category: "Proteínas",
    categorySlug: "proteinas",
    date: "2026-12-09",
    updated: "2026-12-17",
    readingMinutes: 8,
    art: "whey",
    featured: false,
    answer: "El whey concentrado es la opción con mejor relación precio-proteína para la mayoría. El isolate tiene más proteína por medida y casi nada de lactosa: conviene si tolerás mal la lactosa o cuidás cada caloría. Un blend solo sirve si declara cuánto aporta cada fuente. Para comparar, calculá el precio por cada 25 gramos de proteína real.",
    image: {
      src: "/images/articulos/whey-isolate-o-blend.jpg",
      width: 1600,
      height: 900,
      alt: "Scoop volcado con proteína en polvo sabor chocolate sobre una mesa beige",
      caption: "A simple vista, un concentrado y un isolate se ven iguales: la diferencia está en la tabla nutricional.",
      credit: "Foto: Alex Saks en Unsplash",
      creditUrl: "https://unsplash.com/photos/a-scoop-of-powder-sitting-on-top-of-a-table-MUlIfSNODXE",
      license: "Unsplash License",
      licenseUrl: "https://unsplash.com/license",
    },
    sections: [
      {
        heading: "Tres palabras que no son sinónimos",
        blocks: [
          {
            type: "p",
            text: "**Whey** es la proteína del suero de la leche, el líquido que queda al hacer queso. Según cuánto se filtra, se obtienen productos distintos [3]:",
          },
          {
            type: "ul",
            items: [
              "**Concentrado (WPC):** el más común. Su contenido de proteína varía mucho según el proceso; los que se usan como suplemento suelen rondar el 70–80% del polvo. Conserva algo de lactosa y de grasa.",
              "**Isolate (WPI, aislado):** más filtrado. Llega al 90% de proteína o más, con muy poca lactosa y grasa. Por eso cuesta más.",
              "**Hidrolizado (WPH):** proteína «predigerida» en fragmentos más chicos. Se absorbe algo más rápido, suele ser más amargo y más caro, y no mostró ventajas claras para ganar músculo frente a las otras formas en personas sanas [1].",
            ],
          },
          {
            type: "p",
            text: "Un **blend** no es un tipo de whey: es una mezcla. Puede combinar concentrado e isolate (algo razonable) o sumar fuentes más baratas como soja, proteína de arroz o colágeno. El colágeno merece un aparte: aunque cuenta como proteína en la tabla, le falta triptófano, un aminoácido esencial, y no aporta lo mismo para el músculo que el suero de leche.",
          },
          {
            type: "table",
            caption: "Tabla",
            head: [
              "Tipo",
              "Proteína típica del polvo",
              "Lactosa",
              "Para quién suele tener sentido",
            ],
            rows: [
              [
                "Concentrado",
                "~70–80% (varía según el proceso)",
                "Algo, pocos gramos por medida",
                "La mayoría de quienes entrenan y comparan precio",
              ],
              [
                "Isolate",
                "90% o más",
                "Muy baja",
                "Intolerancia a la lactosa, déficit calórico ajustado",
              ],
              [
                "Hidrolizado",
                "Similar al isolate",
                "Muy baja",
                "Casos puntuales; rara vez justifica la diferencia",
              ],
              [
                "Blend",
                "Depende de la mezcla",
                "Depende",
                "Solo si declara cuánto aporta cada fuente",
              ],
            ],
          },
        ],
      },
      {
        heading: "Cómo leer la tabla nutricional en dos minutos",
        blocks: [
          {
            type: "p",
            text: "La etiqueta frontal puede decir «gold», «pro» o «100% whey». La tabla nutricional del dorso dice la verdad. Mirá tres datos:",
          },
          {
            type: "ol",
            items: [
              "**Tamaño de la porción (en gramos).**",
              "**Proteínas por porción.**",
              "**Carbohidratos y azúcares por porción** (ahí aparece, en buena medida, la lactosa).",
            ],
          },
          {
            type: "p",
            text: "Con los dos primeros sacás el **porcentaje de proteína**: proteína por porción ÷ tamaño de la porción × 100. Si una medida de 30 g trae 24 g de proteína, el polvo tiene 80%. Si una de 40 g trae 22 g, tiene 55%: no es necesariamente malo, pero ya no es un concentrado «limpio», tiene otras cosas sumadas y lo estás pagando a precio de proteína.",
          },
          {
            type: "h3",
            text: "La lista de ingredientes también cuenta",
          },
          {
            type: "p",
            text: "Los ingredientes se ordenan de mayor a menor cantidad. Si el primero es «concentrado de proteína de suero», vas bien. Si aparece primero una «matriz proteica» o «blend» sin porcentajes, no podés saber cuánto de cada fuente estás comprando. Fijate además si figuran aminoácidos sueltos (glicina, taurina) en un producto que se vende como whey: no son ilegales, pero no deberían usarse para inflar el número de proteína.",
          },
          {
            type: "h3",
            text: "RNPA, RNE y rótulo en castellano",
          },
          {
            type: "p",
            text: "Como cualquier suplemento dietario en Argentina, una proteína tiene que mostrar RNPA y RNE, lote y vencimiento, y rótulo en castellano si es importada [5][6]. Si necesitás que sea **sin TACC**, buscá el logo oficial y chequeá el producto en el [listado de alimentos libres de gluten de la ANMAT](https://listadoalg.anmat.gob.ar/) [7]. El detalle de cómo verificar registros está en la [guía de proteínas](/suplementos/proteinas).",
          },
        ],
      },
      {
        heading: "La cuenta que importa: precio por proteína real",
        blocks: [
          {
            type: "p",
            text: "No compares un pote de 2 libras (unos 907 g) con una bolsa de 1 kg como si fueran lo mismo. Llevá todo a **pesos por cada 25 g de proteína**:",
          },
          {
            type: "ol",
            items: [
              "**Proteína total del envase** = proteína por porción × cantidad de porciones.",
              "**Precio por gramo de proteína** = precio del envase ÷ proteína total.",
              "**Precio por toma de 25 g** = precio por gramo de proteína × 25.",
            ],
          },
          {
            type: "p",
            text: "Con esa cuenta se caen muchas «ofertas»: un balde grande y barato puede salir más caro por gramo de proteína si cada medida trae poca. Los criterios para comparar publicaciones de Mercado Libre están en la [guía de las mejores proteínas whey](/guias/mejores-proteinas-whey).",
          },
        ],
      },
      {
        heading: "¿Cuándo conviene pagar el isolate?",
        blocks: [
          {
            type: "ul",
            items: [
              "**Intolerancia a la lactosa.** Muchas personas con intolerancia toleran pequeñas cantidades de lactosa sin síntomas [4], así que a algunas les alcanza con un concentrado. Si igual te cae mal, el isolate es la opción lógica antes que dejar la proteína.",
              "**Déficit calórico ajustado.** Si estás en una etapa de definición y cada caloría cuenta, el isolate te da la misma proteína con menos carbohidratos y grasa.",
              "**Preferencia de textura o tolerancia digestiva.** Algunas personas lo digieren mejor. Es válido, pero es preferencia, no rendimiento.",
            ],
          },
          {
            type: "p",
            text: "Lo que el isolate **no** hace es generar más músculo por sí mismo: lo que más pesa es llegar a la proteína total del día y entrenar de forma consistente [1][2].",
          },
          {
            type: "callout",
            text: "**Importante:** intolerancia a la lactosa y alergia a la proteína de la leche no son lo mismo. El isolate tiene poca lactosa, pero sigue siendo proteína de leche. Si tenés alergia, el whey —de cualquier tipo— no es para vos.",
          },
        ],
      },
      {
        heading: "Cuánto te puede aportar (y cuánto no)",
        blocks: [
          {
            type: "p",
            text: "La proteína en polvo es un alimento práctico, no un requisito. Un metaanálisis con 49 ensayos encontró que suplementar proteína mejora las ganancias de masa muscular y fuerza con entrenamiento de fuerza, pero el beneficio se aplana cuando la ingesta diaria total supera aproximadamente 1,6 g por kilo de peso corporal [2]. Por eso, antes de elegir el tipo, conviene saber cuánta proteína ya comés. Lo explicamos en la [guía de proteína en polvo: tipos, cuánta tomar y cómo elegirla](/suplementos/proteinas).",
          },
          {
            type: "p",
            text: "Si recién empezás, un concentrado bien elegido suele ser suficiente. Si entrenás hace años y ya ajustás macros, el isolate puede tener sentido en etapas puntuales. En los dos casos, primero la comida, después el polvo. Y si además tomás creatina, se puede mezclar en el mismo batido: lo vemos en la [guía de creatina](/suplementos/creatinas).",
          },
        ],
      },
      {
        heading: "Errores comunes al comparar proteínas",
        blocks: [
          {
            type: "ul",
            items: [
              "**Comparar por envase y no por proteína.** Un pote de 2 lb y una bolsa de 1 kg no tienen el mismo peso, y dos productos con el mismo peso pueden tener distinta proteína por medida.",
              "**Asumir que todos los sabores son iguales.** En muchas marcas, la proteína por porción cambia según el sabor: los que llevan cacao, galletitas o trozos suelen traer algo menos. Mirá la tabla del sabor que vas a comprar.",
              "**Confundir «servicio» con «scoop».** Algunos rótulos declaran el servicio como dos medidas. Si tomás una sola, recibís la mitad de lo que dice la tabla.",
              "**Leer «100% whey» como «100% proteína».** La frase indica que la fuente proteica es suero de leche, no que todo el polvo sea proteína: saborizantes, endulzantes y la lactosa también pesan.",
              "**Pagar por extras que no necesitás.** Enzimas digestivas, BCAA agregados o «matrices de recuperación» suben el precio y rara vez cambian el resultado si ya llegás a tu proteína diaria. Si te interesa el tema de los aminoácidos sueltos, está explicado en la [página de aminoácidos](/suplementos/aminoacidos).",
              "**Elegir por la foto del balde.** El tamaño del envase depende del aire y del diseño, no de cuánta proteína trae.",
            ],
          },
        ],
      },
      {
        heading: "Checklist antes de comprar",
        blocks: [
          {
            type: "ul",
            items: [
              "Sabés si querés **concentrado o isolate** y por qué.",
              "Calculaste el **% de proteína** (proteína ÷ porción).",
              "Calculaste el **precio por 25 g de proteína**.",
              "Los ingredientes no arrancan con una **«matriz» sin porcentajes**.",
              "Tiene **RNPA, RNE**, lote y vencimiento.",
              "Si lo necesitás, es **sin TACC** con logo oficial.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        question: "¿El whey isolate es mejor que el concentrado para ganar músculo?",
        answer: "No de forma significativa. Lo que más influye es llegar a la proteína total del día y entrenar con constancia. El isolate aporta más proteína por medida y menos lactosa, por eso conviene en casos puntuales, pero no genera más músculo por sí mismo.",
      },
      {
        question: "¿Puedo tomar whey si soy intolerante a la lactosa?",
        answer: "Depende de cuánta lactosa tolerás. Muchas personas con intolerancia toleran pequeñas cantidades, y un concentrado trae pocos gramos por medida. Si te cae mal, el isolate tiene muy poca lactosa. La alergia a la proteína de la leche es otra cosa: en ese caso no conviene ningún whey.",
      },
      {
        question: "¿Qué es un blend de proteínas y conviene comprarlo?",
        answer: "Es una mezcla de fuentes, por ejemplo concentrado con isolate, soja o colágeno. Conviene solo si la etiqueta declara cuánto aporta cada fuente y el precio por gramo de proteína te cierra. Si dice «matriz proteica» sin porcentajes, no podés saber qué estás comprando.",
      },
      {
        question: "¿Cuánta proteína tiene que tener una medida de whey?",
        answer: "No hay un número legal, pero en un concentrado suele rondar el 70 al 80% del peso de la medida y en un isolate, el 90% o más. Dividí la proteína por el tamaño de la porción: si el resultado queda muy por debajo, el producto tiene otros ingredientes que también estás pagando.",
      },
      {
        question: "¿La proteína hidrolizada vale lo que cuesta?",
        answer: "Para la mayoría, no. Se absorbe algo más rápido y suele digerirse bien, pero no mostró ventajas claras para ganar músculo frente al concentrado o al isolate en personas sanas. Suele ser más cara y de sabor más amargo.",
      },
    ],
    sources: [
      "Jäger R, et al. *International Society of Sports Nutrition Position Stand: protein and exercise.* J Int Soc Sports Nutr. 2017;14:20. [https://doi.org/10.1186/s12970-017-0177-8](https://doi.org/10.1186/s12970-017-0177-8)",
      "Morton RW, et al. *A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults.* Br J Sports Med. 2018;52(6):376–384. [https://doi.org/10.1136/bjsports-2017-097608](https://doi.org/10.1136/bjsports-2017-097608)",
      "Hoffman JR, Falvo MJ. *Protein – Which is Best?* J Sports Sci Med. 2004;3(3):118–130. [https://pmc.ncbi.nlm.nih.gov/articles/PMC3905294/](https://pmc.ncbi.nlm.nih.gov/articles/PMC3905294/)",
      "National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK, NIH). *Lactose Intolerance.* [https://www.niddk.nih.gov/health-information/digestive-diseases/lactose-intolerance](https://www.niddk.nih.gov/health-information/digestive-diseases/lactose-intolerance)",
      "Código Alimentario Argentino, Capítulo XVII, artículo 1381 (suplementos dietarios). [https://www.argentina.gob.ar/anmat/codigoalimentario](https://www.argentina.gob.ar/anmat/codigoalimentario)",
      "ANMAT. *Búsqueda de productos alimenticios autorizados* (SIFeGA). [https://www.argentina.gob.ar/anmat/regulados/alimentos/sifega/busqueda-publica/productos-alimenticios-autorizados](https://www.argentina.gob.ar/anmat/regulados/alimentos/sifega/busqueda-publica/productos-alimenticios-autorizados)",
      "ANMAT. *Listado Integrado de Alimentos Libres de Gluten (ALG).* [https://listadoalg.anmat.gob.ar/](https://listadoalg.anmat.gob.ar/)",
    ],
  },
  {
    slug: "ganador-de-peso-cuando-sirve",
    title: "Ganador de peso: cuándo te ayuda a subir y cuándo es un batido caro",
    excerpt: "Un ganador de peso no tiene nada mágico: es una comida líquida con muchas calorías, casi siempre a base de carbohidratos y algo de proteína. Sirve cuando no llegás a comer lo que necesitás para subir. Si ese no es tu problema, probablemente estés pagando caro algo que podés licuar en casa.",
    seoTitle: "Ganador de peso: cuándo sirve y cuándo no conviene tomarlo",
    seoDescription: "Para quién tiene sentido un ganador de peso, cómo leer el servicio (calorías, proteína, azúcares) y cuándo un licuado casero cumple la misma función.",
    category: "Ganador de peso",
    categorySlug: "ganador-de-peso",
    date: "2026-12-04",
    updated: "2026-12-17",
    readingMinutes: 8,
    art: "masa",
    featured: false,
    answer: "Un ganador de peso sirve si entrenás, te cuesta subir de peso y no llegás a comer las calorías que necesitás: aporta muchas calorías en un batido fácil de tomar. No hace falta si ya comés suficiente, y juega en contra si querés bajar grasa. Antes de comprarlo, mirá calorías, proteína y azúcares por servicio real.",
    image: {
      src: "/images/articulos/ganador-de-peso-cuando-sirve.jpg",
      width: 1600,
      height: 900,
      alt: "Vaso con licuado cremoso de banana y avena junto a un plato con bananas cortadas y copos de avena",
      caption: "Un licuado casero con leche, banana y avena puede competir en calorías con muchos ganadores de peso.",
      credit: "Foto: Elena Leya en Unsplash",
      creditUrl: "https://unsplash.com/photos/a-banana-smoothie-in-a-glass-next-to-a-plate-of-sliced-bananas-JfWhrxbmF-U",
      license: "Unsplash License",
      licenseUrl: "https://unsplash.com/license",
    },
    sections: [
      {
        heading: "Qué es realmente un ganador de peso",
        blocks: [
          {
            type: "p",
            text: "Los «gainers» son mezclas en polvo de carbohidratos (casi siempre maltodextrina, a veces avena o azúcares) con proteína, en general de suero de leche. Algunos suman creatina o vitaminas. El Australian Institute of Sport los ubica dentro de los «alimentos deportivos» de macronutrientes mixtos: productos útiles para resolver un problema práctico —comer más cuando cuesta—, no para producir un efecto especial [3].",
          },
          {
            type: "p",
            text: "La clave para subir de peso, y en especial de masa muscular, es sostener un **superávit calórico** moderado junto con entrenamiento de fuerza y suficiente proteína [1][2][7]. El ganador de peso es una herramienta para llegar a ese superávit. Nada más, y nada menos.",
          },
        ],
      },
      {
        heading: "El caso en el que sí cierra",
        blocks: [
          {
            type: "p",
            text: "Un ganador tiene sentido cuando se cumplen varias de estas condiciones:",
          },
          {
            type: "ul",
            items: [
              "**Entrenás fuerza de forma regular** y querés ganar masa muscular.",
              "**Te cuesta subir de peso** aunque «comés bastante», y llevás semanas sin moverte en la balanza.",
              "**Tenés poco apetito** o te llenás rápido con comidas grandes.",
              "**Tenés poco tiempo** para sumar una comida más en el día.",
              "**Tu gasto es muy alto**: deportes de mucho volumen o trabajos físicos exigentes.",
            ],
          },
          {
            type: "p",
            text: "En ese escenario, tomar 500 a 800 kcal en un vaso es mucho más fácil que sumar un plato más de comida. Esa es la verdadera ventaja.",
          },
        ],
      },
      {
        heading: "Cuándo es un batido caro (o un error)",
        blocks: [
          {
            type: "ul",
            items: [
              "**Si el objetivo es bajar grasa o «marcar».** Un ganador empuja justo para el otro lado.",
              "**Si no entrenás.** El superávit sin estímulo de fuerza se va, sobre todo, a grasa.",
              "**Si ya llegás a tus calorías comiendo.** Ahí te alcanza con proteína, si te falta, y comida real.",
              "**Si lo usás como reemplazo de comidas** en lugar de sumarlo.",
              "**Si tenés diabetes, resistencia a la insulina u otra condición metabólica.** Muchas fórmulas aportan mucho carbohidrato de absorción rápida: consultá antes con tu médico o nutricionista.",
            ],
          },
        ],
      },
      {
        heading: "Cómo leer el servicio sin caer en el número grande",
        blocks: [
          {
            type: "p",
            text: "El frente del envase suele destacar un número enorme de calorías. El truco está en el **tamaño del servicio**: hay productos que declaran porciones de 150 a 300 g de polvo, que casi nadie prepara completas. Leé la tabla nutricional y anotá estos datos:",
          },
          {
            type: "table",
            caption: "Tabla",
            head: [
              "Dato",
              "Qué mirar",
              "Por qué importa",
            ],
            rows: [
              [
                "Tamaño del servicio (g)",
                "Cuántos scoops son y si es realista tomarlo",
                "Un servicio inflado infla todas las demás cifras",
              ],
              [
                "Calorías por servicio",
                "Cuánto suma de verdad a tu día",
                "Es la razón de ser del producto",
              ],
              [
                "Proteína por servicio",
                "Que no sea testimonial",
                "Un ganador con poca proteína es básicamente carbohidrato",
              ],
              [
                "Carbohidratos y azúcares",
                "Cuánto es azúcar",
                "La OMS recomienda que los azúcares libres no superen el 10% de la energía diaria [4]",
              ],
              [
                "Relación carbohidrato:proteína",
                "Cuántos gramos de carbohidrato por cada gramo de proteína",
                "Muchos van de 3:1 a 5:1; cuanto más alta, más «maltodextrina con gusto»",
              ],
              [
                "Lista de ingredientes",
                "Qué aparece primero",
                "Si arranca por azúcar, ya sabés qué estás pagando",
              ],
            ],
          },
          {
            type: "p",
            text: "Como todo suplemento dietario en Argentina, tiene que mostrar RNPA y RNE, lote y vencimiento [5][6]. El paso a paso para verificarlo está en la [guía de ganadores de peso](/suplementos/ganador-de-peso).",
          },
        ],
      },
      {
        heading: "La cuenta para comparar: precio por cada 1.000 kcal",
        blocks: [
          {
            type: "p",
            text: "Para comparar dos ganadores entre sí, o un ganador contra un licuado casero:",
          },
          {
            type: "ol",
            items: [
              "**Calorías totales del envase** = calorías por servicio × cantidad de servicios.",
              "**Precio por 1.000 kcal** = precio del envase ÷ calorías totales × 1.000.",
              "Repetí la cuenta con la **proteína**: precio ÷ gramos totales de proteína.",
            ],
          },
          {
            type: "p",
            text: "Con eso vas a ver si un balde grande es más barato de verdad o si solo tiene más maltodextrina. Los criterios para comparar publicaciones de Mercado Libre están en la [guía de ganadores de peso en Mercado Libre](/guias/ganadores-de-peso-mercado-libre).",
          },
        ],
      },
      {
        heading: "El licuado casero: la alternativa que casi siempre compite",
        blocks: [
          {
            type: "p",
            text: "Un licuado con ingredientes de supermercado puede igualar a muchos gainers en calorías y proteína. Un ejemplo con valores aproximados:",
          },
          {
            type: "table",
            caption: "Tabla",
            head: [
              "Ingrediente",
              "Cantidad",
              "Calorías aprox.",
              "Proteína aprox.",
            ],
            rows: [
              [
                "Leche entera",
                "500 ml",
                "310 kcal",
                "16 g",
              ],
              [
                "Banana",
                "1 mediana",
                "105 kcal",
                "1 g",
              ],
              [
                "Avena",
                "50 g",
                "190 kcal",
                "6 g",
              ],
              [
                "Mantequilla de maní",
                "2 cucharadas (32 g)",
                "190 kcal",
                "8 g",
              ],
              [
                "**Total**",
                "",
                "**~795 kcal**",
                "**~31 g**",
              ],
            ],
          },
          {
            type: "p",
            text: "Si le sumás una medida de whey, pasás los 50 g de proteína. No es mejor ni peor que un ganador: es otra opción. El ganador gana en practicidad (se prepara en el gimnasio o en el trabajo) y el licuado, en general, en calidad de los ingredientes. Si ya tenés una proteína en casa, podés armar tu propio «gainer» y ahorrarte el producto. Para elegir esa proteína, mirá [whey concentrado, isolate o blend](/articulos/whey-isolate-o-blend).",
          },
        ],
      },
      {
        heading: "Cómo tomarlo para que sume y no complique",
        blocks: [
          {
            type: "ul",
            items: [
              "**Arrancá con media porción** y subí según tolerancia: los servicios completos pueden caer pesados.",
              "**Sumalo entre comidas**, no en lugar de una comida.",
              "**Pesate una vez por semana**, en las mismas condiciones. Para ganar masa con poca grasa, una suba de alrededor del 0,25 al 0,5% del peso corporal por semana es una referencia razonable [1].",
              "Si subís mucho más rápido, reducí la porción: probablemente estés sumando grasa de más.",
              "Si tu ganador ya trae creatina, no dupliques dosis con otro producto. La dosis de referencia está en la [guía de creatina](/suplementos/creatinas).",
            ],
          },
        ],
      },
      {
        heading: "Errores frecuentes con los ganadores de peso",
        blocks: [
          {
            type: "ul",
            items: [
              "**Tomar el servicio completo desde el primer día.** Muchas personas terminan hinchadas o con malestar digestivo y abandonan. Media porción y subir de a poco funciona mejor.",
              "**Dejar de comer para «hacer lugar» al batido.** Si el ganador reemplaza el almuerzo, no sumaste nada: cambiaste comida por polvo.",
              "**No mirar la balanza.** Sin un registro semanal no sabés si el superávit es poco, justo o demasiado.",
              "**Pensar que reemplaza el entrenamiento o el descanso.** Sin estímulo de fuerza y sin dormir bien, las calorías extra no se convierten en músculo.",
              "**Comprar el balde más grande antes de probar.** Algunos sabores y texturas cuestan mucho de tomar todos los días. Si es tu primer ganador, conviene un envase chico o probar antes con un licuado casero.",
            ],
          },
        ],
      },
      {
        heading: "Si recién empezás a entrenar",
        blocks: [
          {
            type: "p",
            text: "En los primeros meses de entrenamiento, comer un poco más y mejor —cuatro comidas con una fuente de proteína en cada una— suele alcanzar para progresar. Antes de comprar un ganador, probá durante dos o tres semanas sumar una colación extra o un licuado casero. Si con eso tu peso sube de forma gradual, no necesitás el producto. Si aun así no lográs subir, ahí el ganador puede ser una herramienta práctica.",
          },
        ],
      },
      {
        heading: "Para quién entrena hace años",
        blocks: [
          {
            type: "p",
            text: "Si ya conocés tus macros, el ganador es solo una forma de completar carbohidratos. Muchas personas con experiencia prefieren combinar whey con fuentes de carbohidrato que ya consumen (avena, arroz, frutas, dulce de leche, pan) y ajustar a gusto. Si competís en un deporte con controles antidoping, priorizá productos con certificación de terceros: los ganadores suelen tener listas de ingredientes largas y más chances de contaminación cruzada.",
          },
        ],
      },
    ],
    faq: [
      {
        question: "¿El ganador de peso engorda solo con tomarlo?",
        answer: "Hace subir de peso si te deja en superávit calórico, como cualquier alimento. Sin entrenamiento de fuerza, buena parte de ese peso extra va a ser grasa. Con entrenamiento y proteína suficiente, ayuda a que una parte mayor sea masa muscular.",
      },
      {
        question: "¿Es mejor tomar ganador de peso o whey?",
        answer: "Depende de lo que te falte. Si te faltan calorías, el ganador las aporta. Si llegás a las calorías pero te falta proteína, el whey es más eficiente. Muchas personas obtienen lo mismo combinando whey con comida o con un licuado casero.",
      },
      {
        question: "¿Puedo tomar ganador de peso sin ir al gimnasio?",
        answer: "Podés, pero no es lo ideal. Sin estímulo de fuerza, el superávit calórico se acumula sobre todo como grasa. Si el objetivo es subir de peso por una indicación médica, conviene que lo planifique un profesional de la salud.",
      },
      {
        question: "¿Cuántas veces por día se toma un ganador de peso?",
        answer: "En general alcanza con una toma diaria, entre comidas, y muchas veces con media porción. Ajustá según cómo evolucione tu peso semana a semana y según tu apetito en las comidas principales.",
      },
      {
        question: "¿Se puede hacer un ganador de peso casero?",
        answer: "Sí. Un licuado con leche, banana, avena y mantequilla de maní ronda las 800 kcal y unos 30 gramos de proteína. Si sumás una medida de whey, superás los 50 gramos de proteína y queda muy cerca de muchos productos comerciales.",
      },
    ],
    sources: [
      "Iraki J, et al. *Nutrition recommendations for bodybuilders in the off-season: a narrative review.* Sports (Basel). 2019;7(7):154. [https://doi.org/10.3390/sports7070154](https://doi.org/10.3390/sports7070154)",
      "Aragon AA, et al. *International Society of Sports Nutrition position stand: diets and body composition.* J Int Soc Sports Nutr. 2017;14:16. [https://doi.org/10.1186/s12970-017-0174-y](https://doi.org/10.1186/s12970-017-0174-y)",
      "Australian Institute of Sport. *AIS Sports Supplement Framework* (Grupo A, Sports Foods: mixed macronutrient supplement). [https://www.ais.gov.au/nutrition/supplements](https://www.ais.gov.au/nutrition/supplements)",
      "Organización Mundial de la Salud. *Guideline: sugars intake for adults and children.* Ginebra: OMS; 2015. [https://www.who.int/publications/i/item/9789241549028](https://www.who.int/publications/i/item/9789241549028)",
      "Código Alimentario Argentino, Capítulo XVII, artículo 1381 (suplementos dietarios). [https://www.argentina.gob.ar/anmat/codigoalimentario](https://www.argentina.gob.ar/anmat/codigoalimentario)",
      "ANMAT. *Búsqueda de productos alimenticios autorizados* (SIFeGA). [https://www.argentina.gob.ar/anmat/regulados/alimentos/sifega/busqueda-publica/productos-alimenticios-autorizados](https://www.argentina.gob.ar/anmat/regulados/alimentos/sifega/busqueda-publica/productos-alimenticios-autorizados)",
      "Jäger R, et al. *International Society of Sports Nutrition Position Stand: protein and exercise.* J Int Soc Sports Nutr. 2017;14:20. [https://doi.org/10.1186/s12970-017-0177-8](https://doi.org/10.1186/s12970-017-0177-8)",
    ],
  },
  {
    slug: "pre-entreno-cafeina-real",
    title: "Pre-entreno: cuánta cafeína trae de verdad y cuánta te conviene",
    excerpt: "Pica, tiñe el agua y promete un entrenamiento infinito. Pero lo que más explica cómo te va a pegar un pre-entreno es un solo número: los miligramos de cafeína por medida. Si la etiqueta no lo dice, no podés comparar, ni dosificar, ni cuidar tu sueño.",
    seoTitle: "Pre-entreno: cuánta cafeína tiene y cuánta te conviene",
    seoDescription: "El dato que define un pre-entreno es la cafeína en miligramos. Cuánta usar según tu peso, cómo sumarla con el café o el mate y qué etiquetas evitar.",
    category: "Pre-entrenos",
    categorySlug: "pre-entrenos",
    date: "2026-11-28",
    updated: "2026-12-17",
    readingMinutes: 8,
    art: "chispa",
    featured: false,
    answer: "La cafeína es el ingrediente que más explica el efecto de un pre-entreno. La evidencia muestra beneficios con 3 a 6 mg por kilo de peso, unos 60 minutos antes de entrenar, y a veces con menos. Si recién empezás, 100 a 150 mg alcanzan. Evitá fórmulas que no declaran los miligramos y sumá el café del día.",
    image: {
      src: "/images/articulos/pre-entreno-cafeina-real.jpg",
      width: 1600,
      height: 900,
      alt: "Frasco negro con etiqueta genérica de pre-entreno junto a polvo claro y un scoop dosificador",
      caption: "Lo que más define un pre-entreno no se ve en el frasco: son los miligramos de cafeína por medida.",
      credit: "Foto: Aleksander Saks en Unsplash",
      creditUrl: "https://unsplash.com/photos/a-jar-of-pre-workout-powder-next-to-a-scoop-of-powder-VOMRGdga9rc",
      license: "Unsplash License",
      licenseUrl: "https://unsplash.com/license",
    },
    sections: [
      {
        heading: "Por qué la cafeína es el dato que no puede faltar",
        blocks: [
          {
            type: "p",
            text: "Un pre-entreno típico mezcla cafeína, beta-alanina, citrulina, taurina y otros ingredientes. De todos, la cafeína es el que tiene la evidencia más sólida y el efecto más notorio: mejora el rendimiento en fuerza, resistencia y esfuerzos intermitentes en muchas personas [1]. El Australian Institute of Sport la ubica, junto con la beta-alanina, entre los suplementos con evidencia fuerte [7].",
          },
          {
            type: "p",
            text: "Un análisis de los 100 pre-entrenos más vendidos en Estados Unidos encontró que el 86% tenía cafeína, con un promedio de 254 mg por servicio (con mucha variación), y que casi la mitad de los ingredientes (44,3%) estaban dentro de **fórmulas propietarias** que no declaran cantidades individuales [4]. Traducido: en muchos productos, el ingrediente que más importa viene sin número. Si en el mercado argentino ves «Energy Blend 2.500 mg» sin desglosar, sabés el peso total de la mezcla, pero no cuánta cafeína hay adentro.",
          },
        ],
      },
      {
        heading: "¿Cuánta cafeína te conviene?",
        blocks: [
          {
            type: "p",
            text: "La posición de la ISSN indica que los efectos aparecen con **3 a 6 mg por kilo de peso corporal**, tomados unos 60 minutos antes, y que dosis más bajas (alrededor de 2 mg/kg) también pueden funcionar [1]. Más no es mejor: por encima de esos valores suben los efectos adversos sin mejorar el rendimiento.",
          },
          {
            type: "table",
            caption: "Tabla",
            head: [
              "Peso",
              "2 mg/kg",
              "3 mg/kg",
              "6 mg/kg",
            ],
            rows: [
              [
                "55 kg",
                "110 mg",
                "165 mg",
                "330 mg",
              ],
              [
                "70 kg",
                "140 mg",
                "210 mg",
                "420 mg",
              ],
              [
                "85 kg",
                "170 mg",
                "255 mg",
                "510 mg",
              ],
            ],
          },
          {
            type: "p",
            text: "Las cifras de 6 mg/kg son el techo estudiado para rendimiento, **no** una meta. Si recién empezás o no tomás café habitualmente, **100 a 150 mg** suelen ser suficientes para notar el efecto. Si ya entrenás hace años y tolerás bien la cafeína, podés moverte dentro del rango, siempre sumando el resto del día.",
          },
        ],
      },
      {
        heading: "La cuenta del día: pre-entreno + café + mate",
        blocks: [
          {
            type: "p",
            text: "La Autoridad Europea de Seguridad Alimentaria (EFSA) considera que hasta **400 mg diarios** no generan preocupación de seguridad en adultos sanos, y que dosis únicas de hasta **200 mg** tampoco; en embarazo, el límite baja a 200 mg por día [2]. La FDA usa la misma referencia de 400 mg diarios para adultos [5].",
          },
          {
            type: "table",
            caption: "Tabla",
            head: [
              "Fuente",
              "Cafeína aproximada",
            ],
            rows: [
              [
                "Taza de café filtrado (240 ml)",
                "80–100 mg [5]",
              ],
              [
                "Pre-entreno promedio del estudio de mercado",
                "~254 mg por servicio, con mucha variación [4]",
              ],
              [
                "Mate, té y gaseosas cola",
                "Variable: también suma",
              ],
            ],
          },
          {
            type: "p",
            text: "Un ejemplo frecuente: dos cafés en la mañana (unos 200 mg) más un scoop de 300 mg a la tarde ya te ponen en 500 mg. A eso súmale el mate de la oficina. No es raro pasarse sin darse cuenta.",
          },
        ],
      },
      {
        heading: "El sueño: el costo que no figura en la etiqueta",
        blocks: [
          {
            type: "p",
            text: "Un estudio clínico mostró que **400 mg de cafeína tomados incluso 6 horas antes de dormir redujeron el sueño en más de una hora** [3]. Si entrenás a las 20, el pre-entreno de las 19 te puede costar la noche, y dormir mal empeora la recuperación y el próximo entrenamiento.",
          },
          {
            type: "p",
            text: "Reglas prácticas:",
          },
          {
            type: "ul",
            items: [
              "Si entrenás tarde, **bajá la dosis o elegí una versión sin estimulantes**.",
              "Dejá al menos 6 horas entre la última cafeína y la hora de dormir, si tu sueño es sensible.",
              "Si después del pre-entreno necesitás algo para dormir, la dosis es demasiado alta.",
            ],
          },
        ],
      },
      {
        heading: "Los otros ingredientes: qué hacen y qué no",
        blocks: [
          {
            type: "ul",
            items: [
              "**Beta-alanina:** es la que provoca el **hormigueo o picor** en cara y manos (parestesia), que es inofensivo. Su beneficio aparece con 4 a 6 g diarios sostenidos durante 2 a 4 semanas, no por una toma antes de entrenar [6]. En el estudio de mercado, la dosis promedio por servicio estaba por debajo de la eficaz [4]. Que pique no significa que funcione.",
              "**Citrulina:** la evidencia de mejora en fuerza es moderada y no siempre consistente. Aparecía en el 71% de los productos analizados, con dosis muy variables entre fórmulas [4].",
              "**Creatina:** si la tomás aparte, no necesitás la del pre-entreno. Lo importante es la dosis diaria total; lo explicamos en la [guía de creatina](/suplementos/creatinas).",
              "**«Pump», «focus» y nombres de fantasía:** si no tienen miligramos al lado, no se pueden evaluar.",
            ],
          },
        ],
      },
      {
        heading: "Etiquetas que conviene evitar",
        blocks: [
          {
            type: "ul",
            items: [
              "**No declara miligramos de cafeína** por medida.",
              "**Fórmula propietaria** que agrupa estimulantes sin desglosar.",
              "Incluye **DMAA** (1,3-dimetilamilamina) u otros estimulantes de nombres químicos raros: la FDA advierte que el DMAA puede elevar la presión arterial y provocar problemas cardiovasculares, y no es un ingrediente legal en suplementos dietarios en Estados Unidos [8].",
              "Promete efectos de medicamento («quemagrasa extremo», «sube la testosterona»).",
              "No muestra RNPA y RNE, lote y vencimiento, o es importado sin rótulo en castellano [9][10].",
            ],
          },
        ],
      },
      {
        heading: "Cómo probar un pre-entreno por primera vez",
        blocks: [
          {
            type: "ol",
            items: [
              "**Empezá con media medida**, aunque la etiqueta recomiende una entera. Así ves cómo reaccionás sin pasarte.",
              "**Probalo un día sin compromisos** y con tiempo hasta la hora de dormir.",
              "**No lo combines** con café, bebidas energizantes u otros productos con estimulantes el mismo día de prueba.",
              "**Tomalo 30 a 60 minutos antes** de entrenar, con agua suficiente.",
              "**Anotá cómo te sentiste**: energía, nervios, palpitaciones, malestar digestivo y cómo dormiste esa noche.",
              "**Si notás palpitaciones, dolor de pecho o mareos**, suspendelo y consultá a un médico.",
            ],
          },
          {
            type: "p",
            text: "Con el tiempo, el cuerpo se acostumbra a la cafeína y algunas personas sienten menos el efecto. La revisión de la ISSN señala que quienes consumen cafeína habitualmente igual pueden obtener beneficios en el rendimiento [1], así que no hace falta subir la dosis cada mes. Reservar el pre-entreno para las sesiones más exigentes es una forma simple de no depender de él.",
          },
        ],
      },
      {
        heading: "Para quién no es (o no todavía)",
        blocks: [
          {
            type: "ul",
            items: [
              "**Si recién empezás**: la prioridad es sostener la rutina, comer y dormir bien. El pre-entreno puede esperar.",
              "**Si tenés hipertensión, arritmias, ansiedad o problemas para dormir**, o tomás medicación: consultá antes con tu médico.",
              "**Embarazo y lactancia:** el límite total de cafeína es más bajo; no es momento para pre-entrenos.",
              "**Menores de edad:** no son la población para la que están formulados.",
            ],
          },
          {
            type: "p",
            text: "Si querés comparar publicaciones con estos criterios, mirá la [guía de pre-entrenos en Mercado Libre](/guias/pre-entrenos-mercado-libre) y la [página de pre-entrenos](/suplementos/pre-entrenos), donde está el detalle de ingredientes y perfiles.",
          },
        ],
      },
      {
        heading: "Checklist antes de comprar",
        blocks: [
          {
            type: "ul",
            items: [
              "Declara **mg de cafeína por medida**.",
              "La dosis entra en tu rango (2–6 mg/kg; 100–150 mg si recién empezás).",
              "Sumaste el **café y el mate** del día.",
              "No tiene **fórmulas propietarias** de estimulantes ni DMAA.",
              "Tiene **RNPA, RNE**, lote y vencimiento.",
              "Vas a entrenar con tiempo suficiente antes de **dormir**.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        question: "¿Cuánta cafeína tiene que tener un pre-entreno?",
        answer: "No hay un número único. La evidencia muestra beneficios con 3 a 6 mg por kilo de peso, y a veces con alrededor de 2 mg por kilo. Si recién empezás, 100 a 150 mg por medida suelen alcanzar. Lo importante es que el envase declare los miligramos.",
      },
      {
        question: "¿Por qué el pre-entreno pica o da hormigueo?",
        answer: "El hormigueo lo produce la beta-alanina y se llama parestesia. Es inofensivo y suele pasar en una hora. No indica que el producto sea más efectivo: el beneficio de la beta-alanina depende de tomarla todos los días durante semanas.",
      },
      {
        question: "¿Puedo tomar pre-entreno si entreno de noche?",
        answer: "Podés, pero la cafeína puede quitarte horas de sueño aunque la tomes varias horas antes de acostarte. Si entrenás tarde, conviene bajar la dosis o usar una versión sin estimulantes, y dejar al menos seis horas entre la última cafeína y la hora de dormir.",
      },
      {
        question: "¿Es mejor un pre-entreno o un café?",
        answer: "Para el efecto de la cafeína, un café puede cumplir la misma función si conocés cuánta aporta. El pre-entreno es práctico y suma otros ingredientes, pero muchos traen dosis bajas de ellos. Si tu objetivo es solo la cafeína, el café suele ser la opción más simple.",
      },
      {
        question: "¿Sirve un pre-entreno sin cafeína?",
        answer: "Puede servir si tolerás mal los estimulantes o entrenás de noche, pero el efecto suele ser menos notorio. Mirá que declare las dosis de citrulina o beta-alanina y no pagues de más por ingredientes sin cantidades declaradas.",
      },
    ],
    sources: [
      "Guest NS, et al. *International Society of Sports Nutrition position stand: caffeine and exercise performance.* J Int Soc Sports Nutr. 2021;18:1. [https://doi.org/10.1186/s12970-020-00383-4](https://doi.org/10.1186/s12970-020-00383-4)",
      "EFSA Panel on Dietetic Products, Nutrition and Allergies. *Scientific Opinion on the safety of caffeine.* EFSA Journal. 2015;13(5):4102. [https://doi.org/10.2903/j.efsa.2015.4102](https://doi.org/10.2903/j.efsa.2015.4102)",
      "Drake C, et al. *Caffeine effects on sleep taken 0, 3, or 6 hours before going to bed.* J Clin Sleep Med. 2013;9(11):1195–1200. [https://doi.org/10.5664/jcsm.3170](https://doi.org/10.5664/jcsm.3170)",
      "Jagim AR, et al. *Common ingredient profiles of multi-ingredient pre-workout supplements.* Nutrients. 2019;11(2):254. [https://doi.org/10.3390/nu11020254](https://doi.org/10.3390/nu11020254)",
      "U.S. Food and Drug Administration. *Spilling the Beans: How Much Caffeine is Too Much?* [https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much](https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much)",
      "Trexler ET, et al. *International Society of Sports Nutrition position stand: Beta-Alanine.* J Int Soc Sports Nutr. 2015;12:30. [https://doi.org/10.1186/s12970-015-0090-y](https://doi.org/10.1186/s12970-015-0090-y)",
      "Australian Institute of Sport. *AIS Sports Supplement Framework* (Grupo A: cafeína, beta-alanina). [https://www.ais.gov.au/nutrition/supplements](https://www.ais.gov.au/nutrition/supplements)",
      "U.S. Food and Drug Administration. *DMAA in Products Marketed as Dietary Supplements.* [https://www.fda.gov/food/information-select-dietary-supplement-ingredients-and-other-substances/dmaa-products-marketed-dietary-supplements](https://www.fda.gov/food/information-select-dietary-supplement-ingredients-and-other-substances/dmaa-products-marketed-dietary-supplements)",
      "Código Alimentario Argentino, Capítulo XVII, artículo 1381 (suplementos dietarios). [https://www.argentina.gob.ar/anmat/codigoalimentario](https://www.argentina.gob.ar/anmat/codigoalimentario)",
      "ANMAT. *Búsqueda de productos alimenticios autorizados* (SIFeGA). [https://www.argentina.gob.ar/anmat/regulados/alimentos/sifega/busqueda-publica/productos-alimenticios-autorizados](https://www.argentina.gob.ar/anmat/regulados/alimentos/sifega/busqueda-publica/productos-alimenticios-autorizados)",
    ],
  },
  {
    slug: "vitaminas-para-quien-entrena",
    title: "Vitaminas para quien entrena: qué cubre la comida y cuándo hace falta un suplemento",
    excerpt: "Ir al gimnasio no vacía el cuerpo de vitaminas ni obliga a tomar un multivitamínico «sport». Si comés suficiente y variado, la mayoría de los nutrientes están cubiertos. Pero hay huecos reales y frecuentes —hierro, vitamina D, B12— que conviene detectar con un análisis antes de comprar un frasco.",
    seoTitle: "Vitaminas si entrenás: cuándo hace falta un suplemento",
    seoDescription: "Entrenar no exige un multivitamínico. Qué cubre la comida, qué huecos son reales (hierro, vitamina D, B12) y cuándo conviene hacerse análisis.",
    category: "Vitaminas y minerales",
    categorySlug: "vitaminas",
    date: "2026-11-20",
    updated: "2026-12-17",
    readingMinutes: 8,
    art: "vitamina",
    featured: false,
    answer: "Si entrenás y comés suficiente y variado, en general no necesitás un multivitamínico. Los huecos más frecuentes en deportistas son hierro, vitamina D, calcio y, en veganos, vitamina B12. Lo indicado es confirmarlos con análisis y suplementar el nutriente puntual, con la dosis justa y supervisión profesional, sin superar los límites seguros.",
    image: {
      src: "/images/articulos/vitaminas-para-quien-entrena.jpg",
      width: 1600,
      height: 900,
      alt: "Cápsulas blancas desparramadas sobre una superficie clara junto a un frasco y su tapa",
      caption: "Antes de sumar cápsulas, conviene saber qué nutriente falta y en qué dosis.",
      credit: "Foto: The-Lore en Unsplash",
      creditUrl: "https://unsplash.com/photos/white-medication-capsules-rRBtKW_aw_U",
      license: "Unsplash License",
      licenseUrl: "https://unsplash.com/license",
    },
    sections: [
      {
        heading: "Lo que suele cubrir la comida",
        blocks: [
          {
            type: "p",
            text: "Entrenar aumenta el gasto de energía, y comer más para cubrirlo suele traer, de rebote, más vitaminas y minerales. Por eso la posición conjunta del Colegio Americano de Medicina del Deporte (ACSM) y las asociaciones de nutrición de Estados Unidos y Canadá sostiene que los deportistas que comen lo suficiente y variado no necesitan, en general, suplementos de vitaminas y minerales [1]. La Oficina de Suplementos Dietarios de los NIH llega a una conclusión parecida: con una dieta adecuada, la mayoría de los suplementos vitamínicos no mejora el rendimiento [2].",
          },
          {
            type: "p",
            text: "El problema no es el entrenamiento: es **comer poco o siempre lo mismo**. Ahí sí aparecen faltantes, y ningún envase que diga «sport» o «energy» los soluciona solo.",
          },
        ],
      },
      {
        heading: "Los huecos reales en quien entrena",
        blocks: [
          {
            type: "table",
            caption: "Tabla",
            head: [
              "Nutriente",
              "Quiénes tienen más riesgo",
              "Señales posibles",
              "Cómo se confirma",
            ],
            rows: [
              [
                "Hierro",
                "Mujeres con menstruación, deportes de resistencia, dietas vegetarianas, donantes de sangre",
                "Cansancio, peor rendimiento, falta de aire",
                "Análisis (hemograma y ferritina)",
              ],
              [
                "Vitamina D",
                "Poca exposición al sol, entrenamiento bajo techo, invierno, piel oscura",
                "A menudo no da síntomas",
                "Análisis (25-hidroxivitamina D)",
              ],
              [
                "Calcio",
                "Dietas sin lácteos ni alternativas fortificadas, baja ingesta de energía",
                "No da síntomas a corto plazo",
                "Evaluación de la dieta",
              ],
              [
                "Vitamina B12",
                "Veganos y algunos vegetarianos, adultos mayores",
                "Cansancio, hormigueos",
                "Análisis de B12",
              ],
              [
                "Varios a la vez",
                "Déficit de energía prolongado (dietas muy restrictivas)",
                "Cansancio, lesiones, alteraciones menstruales",
                "Consulta profesional",
              ],
            ],
          },
          {
            type: "p",
            text: "Esa lista coincide con los nutrientes que el ACSM marca como de riesgo en deportistas —hierro, vitamina D y calcio— [1] y con los que el Australian Institute of Sport clasifica como **suplementos médicos**: se usan para prevenir o tratar una deficiencia diagnosticada, con supervisión profesional [4].",
          },
          {
            type: "h3",
            text: "Hierro: el caso más frecuente",
          },
          {
            type: "p",
            text: "La deficiencia de hierro es común en mujeres deportistas y en quienes hacen deportes de resistencia, y corregirla mejora la capacidad de trabajo cuando hay anemia [2][5]. Pero tomar hierro «por las dudas» no es buena idea: el exceso puede dar molestias digestivas y, a largo plazo, acumularse. El límite superior para adultos es de **45 mg diarios** de hierro [5].",
          },
          {
            type: "h3",
            text: "Vitamina D: más depende del sol que de la dieta",
          },
          {
            type: "p",
            text: "Pocos alimentos la aportan en cantidad, y la piel la produce con el sol. Quien entrena bajo techo y en invierno puede tener niveles bajos sin síntomas. El límite superior para adultos es de **100 microgramos (4.000 UI)** diarios [6]. Ojo con las unidades: 1 microgramo equivale a 40 UI, así que un frasco puede expresar la misma dosis de dos maneras distintas.",
          },
          {
            type: "h3",
            text: "Vitamina B12: el punto fijo de la dieta vegana",
          },
          {
            type: "p",
            text: "Está casi solo en alimentos de origen animal. Si sos vegano, necesitás alimentos fortificados o un suplemento: no es opcional [7]. Si sos vegetariano, depende de cuántos lácteos y huevos comés.",
          },
        ],
      },
      {
        heading: "¿Y el multivitamínico?",
        blocks: [
          {
            type: "p",
            text: "Un multivitamínico puede funcionar como seguro razonable cuando la dieta es limitada por un tiempo (viajes, dietas restrictivas, poco apetito). Pero no mejora el rendimiento en quien ya come bien, y no reemplaza confirmar una deficiencia puntual: si te falta hierro, la dosis de un multivitamínico puede no alcanzar [2][3]. El AIS lo clasifica en su Grupo B, como suplemento que puede ser útil en situaciones específicas [4].",
          },
          {
            type: "p",
            text: "Si decidís tomarlo, elegí uno con **dosis cercanas al 100% del valor diario** y no uno que multiplique por diez cada vitamina «porque entrenás».",
          },
        ],
      },
      {
        heading: "Más no es mejor: límites que conviene conocer",
        blocks: [
          {
            type: "p",
            text: "Algunas vitaminas y minerales en exceso hacen daño. Estos son los **límites superiores de ingesta tolerable** para adultos que publica la Oficina de Suplementos Dietarios de los NIH [3][5][6][12]:",
          },
          {
            type: "table",
            caption: "Tabla",
            head: [
              "Nutriente",
              "Límite superior diario (adultos)",
            ],
            rows: [
              [
                "Vitamina D",
                "100 µg (4.000 UI)",
              ],
              [
                "Hierro",
                "45 mg",
              ],
              [
                "Zinc",
                "40 mg",
              ],
              [
                "Vitamina A (preformada)",
                "3.000 µg",
              ],
            ],
          },
          {
            type: "p",
            text: "Esos topes suman **todo**: comida, multivitamínico, el polvo «enriquecido» y la cápsula suelta. Si tomás varios productos, sumá las dosis antes de agregar otro.",
          },
          {
            type: "p",
            text: "Un dato más para quien entrena fuerte: dosis altas de antioxidantes, como las vitaminas C y E, pueden **atenuar algunas adaptaciones al entrenamiento de resistencia**, según un ensayo controlado [8]. No es motivo de alarma por una naranja, pero sí para no tomar megadosis por costumbre.",
          },
          {
            type: "p",
            text: "Tampoco conviene comprar magnesio como solución automática para los calambres: una revisión Cochrane concluyó que es poco probable que sirva para los calambres musculares comunes en adultos mayores, y la evidencia en deportistas es escasa [11].",
          },
        ],
      },
      {
        heading: "Cuatro situaciones típicas",
        blocks: [
          {
            type: "p",
            text: "**Arrancaste en el gimnasio y comés bien.** No necesitás un suplemento de vitaminas para empezar. Tu prioridad es entrenar con constancia, comer suficiente proteína y dormir bien. Si querés sumar un suplemento con evidencia para rendimiento, las opciones están en la [página de creatinas](/suplementos/creatinas) y en la de [proteínas](/suplementos/proteinas).",
          },
          {
            type: "p",
            text: "**Corrés o hacés ciclismo, y estás más cansada de lo habitual.** Es un escenario típico para revisar el hierro. Pedí un análisis con ferritina antes de comprar un suplemento: si el hierro está bien, el cansancio tiene otra causa que conviene encontrar.",
          },
          {
            type: "p",
            text: "**Sos vegano o vegana.** La vitamina B12 tiene que estar cubierta con alimentos fortificados o con un suplemento. Además, conviene revisar hierro, calcio, zinc y vitamina D con un profesional.",
          },
          {
            type: "p",
            text: "**Estás en una dieta de definición fuerte.** Comer menos durante semanas reduce también los micronutrientes. Un multivitamínico con dosis cercanas al 100% del valor diario puede ser un apoyo razonable durante esa etapa, siempre que no se convierta en la excusa para comer peor.",
          },
        ],
      },
      {
        heading: "Cómo leer la etiqueta de un suplemento de vitaminas",
        blocks: [
          {
            type: "ol",
            items: [
              "**Qué nutriente y qué dosis por unidad:** cada cápsula o comprimido tiene que decir los miligramos, microgramos o UI de cada nutriente.",
              "**El % del valor diario:** te dice cuánto cubre frente a la recomendación. Más de 100% no es «mejor».",
              "**Cuántas unidades por toma:** algunos productos declaran la dosis para 2 o 3 cápsulas.",
              "**RNPA y RNE, lote y vencimiento:** como cualquier suplemento dietario en Argentina [9][10].",
              "**Promesas:** un suplemento no puede decir que previene, trata o cura enfermedades.",
            ],
          },
          {
            type: "p",
            text: "El detalle de formas y de lectura del rótulo está en la [guía de vitaminas y minerales para deportistas](/suplementos/vitaminas).",
          },
        ],
      },
      {
        heading: "Cuándo consultar a un profesional",
        blocks: [
          {
            type: "ul",
            items: [
              "Si sentís **cansancio persistente** o tu rendimiento cae sin explicación.",
              "Si sos **mujer y entrenás mucho**, o si hacés deportes de resistencia: pedí un control de hierro y ferritina.",
              "Si sos **vegano** o seguís una dieta muy restrictiva.",
              "Si **tomás medicación**: algunas vitaminas y minerales interactúan con fármacos.",
              "Si estás **embarazada** o buscás un embarazo.",
            ],
          },
          {
            type: "p",
            text: "Un análisis de sangre y una consulta con médico o nutricionista cuestan menos que meses de suplementos que no necesitabas.",
          },
        ],
      },
      {
        heading: "Checklist antes de comprar vitaminas",
        blocks: [
          {
            type: "ul",
            items: [
              "Sabés **qué nutriente** te falta (por análisis o indicación profesional).",
              "La dosis no supera el **límite superior** sumando todo lo que tomás.",
              "La etiqueta declara **dosis por unidad** y % del valor diario.",
              "Tiene **RNPA, RNE**, lote y vencimiento.",
              "No promete **curar ni prevenir** enfermedades.",
            ],
          },
          {
            type: "p",
            text: "Si entrenás y además usás otros suplementos, también te pueden servir las notas sobre [la etiqueta de la creatina](/articulos/creatina-pureza-etiqueta) y [la cafeína real de los pre-entrenos](/articulos/pre-entreno-cafeina-real).",
          },
        ],
      },
    ],
    faq: [
      {
        question: "¿Necesito un multivitamínico si voy al gimnasio?",
        answer: "En general, no. Si comés suficiente y variado, la mayoría de las vitaminas y minerales están cubiertos. Un multivitamínico puede servir cuando la dieta está limitada por un tiempo, pero no mejora el rendimiento de quien ya come bien.",
      },
      {
        question: "¿Qué vitaminas y minerales suelen faltar en quienes entrenan?",
        answer: "Los más frecuentes son hierro, vitamina D y calcio, y la vitamina B12 en personas veganas. Conviene confirmarlo con un análisis o con la evaluación de un profesional antes de suplementar, porque la dosis depende de cuánto te falta.",
      },
      {
        question: "¿Puedo tomar vitamina D sin hacerme un análisis?",
        answer: "Dosis bajas suelen ser seguras, pero lo recomendable es medir los niveles antes, porque la dosis correcta depende del resultado. Para adultos, el límite superior es de 4.000 UI diarias sumando todas las fuentes, y superarlo de forma sostenida puede ser perjudicial.",
      },
      {
        question: "¿Las vitaminas dan energía para entrenar?",
        answer: "No directamente. Las vitaminas participan en cómo el cuerpo usa la energía, pero no la aportan. Si te falta un nutriente, corregirlo puede ayudarte a sentirte mejor; si no te falta, tomar más no suma energía ni rendimiento.",
      },
      {
        question: "¿El magnesio sirve para los calambres?",
        answer: "Una revisión Cochrane concluyó que es poco probable que el magnesio prevenga los calambres musculares comunes en adultos mayores, y no hay buena evidencia en deportistas. Los calambres durante el ejercicio suelen tener otras causas, como la fatiga muscular.",
      },
    ],
    sources: [
      "Thomas DT, Erdman KA, Burke LM. *American College of Sports Medicine Joint Position Statement: Nutrition and Athletic Performance.* Med Sci Sports Exerc. 2016;48(3):543–568. [https://doi.org/10.1249/MSS.0000000000000852](https://doi.org/10.1249/MSS.0000000000000852)",
      "NIH Office of Dietary Supplements. *Dietary Supplements for Exercise and Athletic Performance — Fact Sheet for Health Professionals.* [https://ods.od.nih.gov/factsheets/ExerciseAndAthleticPerformance-HealthProfessional/](https://ods.od.nih.gov/factsheets/ExerciseAndAthleticPerformance-HealthProfessional/)",
      "NIH Office of Dietary Supplements. *Multivitamin/mineral Supplements — Fact Sheet for Health Professionals.* [https://ods.od.nih.gov/factsheets/MVMS-HealthProfessional/](https://ods.od.nih.gov/factsheets/MVMS-HealthProfessional/)",
      "Australian Institute of Sport. *AIS Sports Supplement Framework* (suplementos médicos; Grupo B). [https://www.ais.gov.au/nutrition/supplements](https://www.ais.gov.au/nutrition/supplements)",
      "NIH Office of Dietary Supplements. *Iron — Fact Sheet for Health Professionals.* [https://ods.od.nih.gov/factsheets/Iron-HealthProfessional/](https://ods.od.nih.gov/factsheets/Iron-HealthProfessional/)",
      "NIH Office of Dietary Supplements. *Vitamin D — Fact Sheet for Health Professionals.* [https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/](https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/)",
      "NIH Office of Dietary Supplements. *Vitamin B12 — Fact Sheet for Health Professionals.* [https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/](https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/)",
      "Paulsen G, et al. *Vitamin C and E supplementation hampers cellular adaptation to endurance training in humans: a double-blind, randomised, controlled trial.* J Physiol. 2014;592(8):1887–1901. [https://doi.org/10.1113/jphysiol.2013.267419](https://doi.org/10.1113/jphysiol.2013.267419)",
      "Código Alimentario Argentino, Capítulo XVII, artículo 1381 (suplementos dietarios). [https://www.argentina.gob.ar/anmat/codigoalimentario](https://www.argentina.gob.ar/anmat/codigoalimentario)",
      "ANMAT. *Búsqueda de productos alimenticios autorizados* (SIFeGA). [https://www.argentina.gob.ar/anmat/regulados/alimentos/sifega/busqueda-publica/productos-alimenticios-autorizados](https://www.argentina.gob.ar/anmat/regulados/alimentos/sifega/busqueda-publica/productos-alimenticios-autorizados)",
      "Garrison SR, et al. *Magnesium for skeletal muscle cramps.* Cochrane Database Syst Rev. 2020;9:CD009402. [https://doi.org/10.1002/14651858.CD009402.pub3](https://doi.org/10.1002/14651858.CD009402.pub3)",
      "NIH Office of Dietary Supplements. *Zinc — Fact Sheet for Health Professionals.* [https://ods.od.nih.gov/factsheets/Zinc-HealthProfessional/](https://ods.od.nih.gov/factsheets/Zinc-HealthProfessional/)",
    ],
  },
];

const ARTICLE_HREF = /\/articulos\/([a-z0-9-]+)/g;

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

/** 2 o 3 notas: primero las que el texto enlaza, después el resto del índice. */
export function relatedArticles(article: Article, limit = 3) {
  const linked = new Set<string>();
  for (const match of articleText(article).matchAll(ARTICLE_HREF)) {
    if (match[1] !== article.slug) linked.add(match[1]);
  }
  const picked: Article[] = [];
  for (const slug of linked) {
    const found = getArticle(slug);
    if (found) picked.push(found);
    if (picked.length === limit) return picked;
  }
  for (const other of articles) {
    if (picked.length === limit) break;
    if (other.slug === article.slug || linked.has(other.slug)) continue;
    picked.push(other);
  }
  return picked;
}

function articleText(article: Article) {
  const chunks: string[] = [article.answer, article.excerpt];
  for (const section of article.sections) {
    for (const block of section.blocks) {
      if (block.type === "p" || block.type === "h3" || block.type === "callout") chunks.push(block.text);
      else if (block.type === "ul" || block.type === "ol") chunks.push(...block.items);
      else if (block.type === "table") chunks.push(block.caption, ...block.head, ...block.rows.flat());
      else if (block.type === "guideBox") chunks.push(block.lead, block.label, block.href);
    }
  }
  for (const item of article.faq) chunks.push(item.question, item.answer);
  return chunks.join("\n");
}
