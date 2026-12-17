import type { Category } from "@/data/types";

const anmat =
  "https://www.argentina.gob.ar/anmat/regulados/alimentos/sifega/busqueda-publica/productos-alimenticios-autorizados";

export const vitaminas: Category = {
  slug: "vitaminas",
  name: "Vitaminas y minerales",
  subtitle: "Cuándo hacen falta y cuándo no",
  summary:
    "La mayoría de las personas que entrenan cubre sus vitaminas y minerales con comida. Algunos nutrientes, como la vitamina D, la B12, el hierro o el magnesio, pueden quedar cortos según la dieta y la persona. Acá tenés cuáles, cómo darte cuenta y qué mirar en la etiqueta.",
  seoTitle: "Vitaminas para deportistas: cuáles sirven y cuándo tomarlas",
  seoDescription:
    "Vitaminas y minerales para quien entrena: vitamina D, B12, hierro, magnesio y omega 3. Cuándo tienen sentido y qué mirar en la etiqueta antes de comprar.",
  h1: "Vitaminas y minerales para deportistas: cuáles sirven y cuándo",
  about: "Vitaminas y minerales",
  answer:
    "Entrenar no obliga a tomar un multivitamínico. La vitamina D, la B12, el hierro o el magnesio pueden faltar en dietas poco variadas, vegetarianas o muy restrictivas, y eso se confirma con criterio profesional o un análisis. Si vas a suplementarte, elegí productos con dosis declarada y RNPA, y consultá si tomás medicación.",
  faqHeading: "Preguntas frecuentes sobre vitaminas y minerales",
  brandsHeading: "Marcas en esta categoría",
  brandsIntro:
    "[ENA Sport](/marcas/ena-sport), [Eudaplen](/marcas/eudaplen), [Gentech](/marcas/gentech), [Gold Nutrition](/marcas/gold-nutrition), [HochSport](/marcas/hochsport), [Mervick Lab](/marcas/mervick-lab), [Optimum Nutrition](/marcas/optimum-nutrition), [Pulver](/marcas/pulver), [Star Nutrition](/marcas/star-nutrition), [Ultra Tech](/marcas/ultratech) y [Universal Nutrition](/marcas/universal-nutrition) tienen vitaminas y minerales en su catálogo oficial: multivitamínicos, vitaminas o minerales sueltos como magnesio, zinc o vitamina D3. Cada ficha cuenta qué ofrece la marca y qué mirar en la etiqueta. **El orden es alfabético y no es una recomendación ni un ranking.**",
  aside: [
    {
      href: "/articulos/vitaminas-para-quien-entrena",
      label: "Vitaminas para quien entrena: qué cubre la comida y cuándo hace falta un suplemento",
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
      question: "¿Hace falta tomar multivitamínico si entreno?",
      answer:
        "No. Si comés variado, lo más probable es que cubras tus vitaminas y minerales con comida. Un multivitamínico puede servir como apoyo en dietas muy limitadas, pero no mejora el rendimiento por sí solo.",
    },
    {
      question: "¿El magnesio sirve para los calambres?",
      answer:
        "La evidencia no acompaña. Una revisión Cochrane encontró que el magnesio probablemente no ayuda a los calambres frecuentes sin causa clara en adultos mayores, y en deportistas no hay estudios que muestren un beneficio. Si tenés calambres seguido, conviene consultar para buscar la causa.",
    },
    {
      question: "¿Qué vitamina conviene si como poca carne?",
      answer:
        "La primera a revisar es la B12, que está casi solo en alimentos de origen animal. También conviene controlar el hierro, el zinc y la vitamina D. Lo ideal es hacer un análisis y decidir con un profesional.",
    },
    {
      question: "¿Se pueden tomar vitaminas junto con otros suplementos?",
      answer:
        "En general sí, pero sumá las dosis de todos los productos: proteínas, ganadores y pre-entrenos a veces traen vitaminas agregadas. Si tomás medicación, consultá antes, porque algunos minerales interfieren con su absorción.",
    },
  ],
  sources: [
    "Australian Institute of Sport. *AIS Sports Supplement Framework* (Grupo A: suplementos médicos —calcio, folato, hierro, vitamina D, zinc—; Grupo B: aceite de pescado, multivitamínico; Grupo C: magnesio). Consultado el 17/12/2026.",
    "NIH Office of Dietary Supplements. *Dietary Supplements: What You Need to Know.* ods.od.nih.gov.",
    "NIH Office of Dietary Supplements. *Vitamin D — Fact Sheet for Health Professionals.*",
    "NIH Office of Dietary Supplements. *Vitamin B12 — Fact Sheet for Health Professionals.*",
    "NIH Office of Dietary Supplements. *Iron — Fact Sheet for Health Professionals.*",
    "Garrison SR, et al. *Magnesium for skeletal muscle cramps.* Cochrane Database Syst Rev. 2020;9:CD009402.",
    "NIH Office of Dietary Supplements. *Magnesium — Fact Sheet for Health Professionals.*",
    "NIH Office of Dietary Supplements. *Omega-3 Fatty Acids — Fact Sheet for Health Professionals.*",
    "NIH Office of Dietary Supplements. *Zinc — Fact Sheet for Health Professionals.*",
    "NIH Office of Dietary Supplements. *Multivitamin/mineral Supplements — Fact Sheet for Health Professionals.*",
    "Código Alimentario Argentino, Capítulo XVII, artículo 1381 (suplementos dietarios). ANMAT / argentina.gob.ar.",
    "ANMAT. *Búsqueda de productos alimenticios autorizados* (SIFeGA). argentina.gob.ar/anmat.",
  ],
  body: [
    {
      heading: "¿Necesitás vitaminas si entrenás?",
      blocks: [
        {
          type: "p",
          text: "No necesariamente. Entrenar aumenta un poco lo que gastás, pero también solés comer más, y con una dieta variada (frutas, verduras, legumbres, cereales, lácteos, huevos, carnes o sus alternativas) la mayoría cubre lo que necesita.",
        },
        {
          type: "p",
          text: "Las vitaminas y los minerales no dan energía ni \"rendimiento\" por sí solos. Sirven para corregir algo que falta. Si no te falta, tomar más no suma y, en algunos casos, puede sumar riesgos. Por eso el Instituto Australiano del Deporte usa algunos de estos productos, como la vitamina D, el hierro, el calcio o el zinc, solo para **tratar o prevenir una deficiencia con supervisión profesional**, no como algo que todos deberían tomar [1].",
        },
        {
          type: "p",
          text: "Donde sí conviene prestar atención es en dietas poco variadas, vegetarianas o veganas, muy bajas en calorías o con mucho volumen de entrenamiento, y en momentos como el embarazo o la adolescencia.",
        },
      ],
    },
    {
      heading: "Vitaminas y minerales que más se mencionan en deporte",
      blocks: [
        {
          type: "p",
          text: "Ninguno de estos datos es una indicación de dosis. Cada nutriente tiene un **límite superior** de ingesta para adultos, que no conviene superar sin indicación profesional [2].",
        },
        { type: "h3", text: "Vitamina D" },
        {
          type: "p",
          text: "Ayuda a absorber calcio y participa en la salud de los huesos y los músculos. La fuente principal es el sol; en la comida hay poca (pescados grasos, huevo, alimentos fortificados). Puede quedar baja en invierno, en quien entrena bajo techo o casi no se expone al sol. Se mide con un análisis de sangre. Límite superior para adultos: 100 mcg (4.000 UI) por día [3].",
        },
        { type: "h3", text: "Vitamina B12" },
        {
          type: "p",
          text: "Necesaria para formar glóbulos rojos y para el sistema nervioso. Está casi solo en alimentos de origen animal, así que quien sigue una dieta vegana necesita alimentos fortificados o un suplemento; en dietas vegetarianas también puede quedar corta. Con la edad y con algunos medicamentos, como la metformina o los antiácidos, se absorbe peor [4].",
        },
        { type: "h3", text: "Hierro" },
        {
          type: "p",
          text: "Forma parte de la hemoglobina, que transporta oxígeno. Si falta, aparecen cansancio y menor rendimiento. Tienen más riesgo las mujeres con menstruación, quienes comen poca carne y los deportistas de resistencia. **No conviene tomarlo sin un análisis previo**: el exceso es perjudicial y la dosis depende de cada caso. Límite superior para adultos: 45 mg por día [5].",
        },
        { type: "h3", text: "Magnesio" },
        {
          type: "p",
          text: "Participa en la función muscular y nerviosa y en la producción de energía. Está en frutos secos, semillas, legumbres, cereales integrales y verduras de hoja. Se lo suele asociar con los calambres, pero la evidencia no acompaña (ver preguntas frecuentes) [6]. El Instituto Australiano del Deporte lo ubica en el Grupo C [1]. Límite superior del magnesio de suplementos para adultos: 350 mg por día; más que eso suele causar diarrea [7].",
        },
        { type: "h3", text: "Omega 3" },
        {
          type: "p",
          text: "No es una vitamina, sino un tipo de grasa (EPA y DHA) que está en los pescados grasos, como la caballa, el salmón o la sardina. Si casi no comés pescado, el aporte puede ser bajo. Su efecto sobre el rendimiento deportivo no está claro: el Instituto Australiano del Deporte lo ubica en el Grupo B, en investigación [1][8].",
        },
        { type: "h3", text: "Zinc" },
        {
          type: "p",
          text: "Interviene en el sistema inmune y en la cicatrización. Está en carnes, mariscos, legumbres y semillas; las dietas vegetarianas y muy restrictivas pueden aportar menos. Tomarlo en exceso durante mucho tiempo puede bajar el cobre. Límite superior para adultos: 40 mg por día [9].",
        },
      ],
    },
    {
      heading: "Multivitamínicos para deportistas: qué aportan",
      blocks: [
        {
          type: "p",
          text: "Un multivitamínico reúne varias vitaminas y minerales en una pastilla, en general cerca de los valores diarios de referencia. Puede servir como \"seguro\" si tu dieta es muy limitada por un tiempo, pero no mejora el rendimiento ni compensa una dieta mal armada [10]. El Instituto Australiano del Deporte los ubica en el Grupo B, para usos puntuales con supervisión [1].",
        },
        { type: "p", text: "Dos cosas a tener en cuenta:" },
        {
          type: "ul",
          items: [
            "**\"Para deportistas\" no significa más eficaz.** Muchas veces solo trae dosis más altas de algunas vitaminas, a veces cerca del límite superior, o agrega cafeína y extractos.",
            "**Sumar productos multiplica las dosis.** Un multivitamínico más un ganador de peso, una proteína fortificada o un \"pre-entreno\" con vitaminas puede hacer que pases el límite de alguna sin darte cuenta.",
          ],
        },
      ],
    },
    {
      heading: "Vitaminas según tu perfil",
      blocks: [
        {
          type: "ul",
          items: [
            "**Si recién empezás a entrenar:** primero ordená la comida. Si comés variado, lo más probable es que no necesites nada extra.",
            "**Si sos vegetariano o vegano:** la B12 es la prioridad (alimentos fortificados o suplemento). Prestá atención también al hierro, el zinc, la vitamina D y el omega 3 [4][9].",
            "**Si sos mujer y menstruás, sobre todo si entrenás resistencia:** el hierro merece control con un análisis periódico [5].",
            "**Si entrenás bajo techo o en invierno:** consultá por la vitamina D [3].",
            "**Si sos adulto mayor:** la B12 y la vitamina D se vuelven más importantes, y es más probable que tomes medicación que interactúe [3][4].",
            "**Si hacés dieta muy baja en calorías:** es más fácil que falten varios nutrientes a la vez; ahí un multivitamínico puede tener sentido como apoyo, no como solución.",
          ],
        },
      ],
    },
    {
      heading: "Cuándo consultar a un profesional",
      blocks: [
        { type: "p", text: "Consultá con un médico o un nutricionista antes de suplementarte si:" },
        {
          type: "ul",
          items: [
            "Tenés cansancio persistente, mareos, calambres frecuentes o lesiones que no se recuperan.",
            "Querés tomar hierro, vitamina D en dosis altas o cualquier producto con cantidades por encima del 100 % del valor diario.",
            "Tomás medicación: algunos minerales y vitaminas interactúan con anticoagulantes, antibióticos, medicación para la tiroides o para la diabetes [4][7][9].",
            "Estás embarazada, amamantando o pensás estarlo.",
            "Tenés una enfermedad renal, hepática o digestiva.",
          ],
        },
        {
          type: "p",
          text: "Un análisis de sangre es la forma de saber si te falta algo. Suplementar \"por las dudas\" muchas veces esconde el problema real o agrega uno nuevo. Esta información es educativa y no reemplaza la consulta con un profesional de la salud.",
        },
      ],
    },
    {
      heading: "Cómo leer la etiqueta: dosis, % del valor diario y formas",
      blocks: [
        { type: "h3", text: "Qué mirar" },
        {
          type: "ul",
          items: [
            "**Dosis por porción** de cada vitamina o mineral, en mg, mcg o UI.",
            "**% del valor diario (%VD)**: cuánto cubre esa porción respecto de la referencia diaria. Por encima del 100 % no es \"mejor\"; fijate que no te acerque al límite superior si sumás otros productos.",
            "**Forma del nutriente:** por ejemplo, vitamina D3 (colecalciferol), magnesio en citrato o glicinato, hierro en sulfato o bisglicinato. Cambia la absorción y la tolerancia, no la necesidad.",
            "**Porción y cantidad por envase**, para saber cuántos días dura.",
            "**RNPA, RNE, lote y vencimiento.**",
          ],
        },
        { type: "h3", text: "Qué conviene evitar" },
        {
          type: "ul",
          items: [
            "Productos que no declaran la dosis de cada nutriente.",
            "Mezclas con cafeína, \"quemadores\" o extractos de hierbas sin cantidades.",
            "Promesas de \"más energía\", \"más rendimiento\" o \"defensas al máximo\".",
            "Dosis muy por encima del valor diario sin indicación profesional.",
          ],
        },
      ],
    },
    {
      heading: "RNPA y ANMAT en vitaminas y minerales",
      blocks: [
        {
          type: "p",
          text: "En Argentina, las vitaminas y los minerales de venta libre como alimento se regulan como **suplementos dietarios**, según el Código Alimentario Argentino (artículo 1381) [11]. El rótulo tiene que mostrar el **RNPA** del producto, el **RNE** del establecimiento, el lote y el vencimiento. Algunos productos con vitaminas en dosis altas se registran como medicamentos y llevan otro tipo de registro; en ese caso, la indicación tiene que ser médica.",
        },
        {
          type: "p",
          text: `Podés verificar el RNPA en el buscador oficial de [productos alimenticios autorizados](${anmat}) de la ANMAT [12]. El buscador incluye las jurisdicciones que cargaron sus datos en el sistema federal; si un número no aparece, consultá a la autoridad sanitaria provincial o al INAL. cómo verificar el RNPA de un suplemento`,
        },
      ],
    },
    {
      heading: "Criterios para comprar vitaminas en Mercado Libre",
      blocks: [
        {
          type: "p",
          text: "**1. Sabé qué buscás.** Comprá un nutriente concreto por un motivo concreto, no \"algo para las vitaminas\".",
        },
        { type: "p", text: "**2. Calculá el precio por porción útil.**" },
        {
          type: "callout",
          text: "**Precio por porción** = precio final (con envío, si lo pagás) ÷ cantidad de porciones del envase",
        },
        {
          type: "p",
          text: "Compará productos con la misma dosis por porción y la misma forma del nutriente; si uno trae el doble por cápsula, ajustá la cuenta.",
        },
        {
          type: "p",
          text: "**3. Mirá quién vende.** Preferí tiendas oficiales o vendedores con buena reputación, muchas ventas y opiniones sobre ese producto puntual.",
        },
        {
          type: "p",
          text: "**4. Pedí ver la etiqueta.** Las fotos tienen que mostrar la tabla con dosis y %VD, el RNPA, el RNE, el lote y el vencimiento.",
        },
        {
          type: "p",
          text: "**5. Desconfiá de los importados sin rótulo en castellano** o sin RNPA argentino, y de los envases a granel o fraccionados.",
        },
        {
          type: "p",
          text: "Para ver con qué criterios analizamos las publicaciones, leé [cómo analizamos los suplementos en Mercado Libre](/metodologia). guía de vitaminas y minerales para deportistas · omega 3 en Mercado Libre · magnesio para deportistas",
        },
        {
          type: "guideBox",
          lead: "¿Ya sabés qué buscar? Mirá qué cubre la comida y qué no en el artículo:",
          href: "/articulos/vitaminas-para-quien-entrena",
          label: "Vitaminas para quien entrena: qué cubre la comida y cuándo hace falta un suplemento",
        },
      ],
    },
  ],
};
