// src/app/tracker/rollo.ts
// Narrative layer for the tracker: the full story of each project in my own voice,
// plus the inside-joke lines. Everything here is built from facts already in the
// project notes (numbers, bugs, decisions). No invented events.

export type Rollo = { rollo: string[]; sabes: string[] };

export const INTRO: string[] = [
  "Esto no es un CV. Es mi bitácora: el rollo completo de lo que he armado, lo que sirvió, lo que sigue medio chueco y lo que todavía está en veremos. Casi todo es TBM, porque ahí es donde me tocó meterle mano a camiones, datos y sistemas que no se hablan entre sí.",
  "Cada proyecto tiene tres capas: lo formal (objetivo, alcance, números), el rollo (cómo estuvo la cosa de verdad) y unas líneas de 'si sabes, sabes' para los que ya hemos pasado por el mismo infierno de McLeod, Samsara y Excel. Si no entiendes un chiste, no pasa nada, es que no te ha tocado un 406.",
];

export const ROLLO: Record<number, Rollo> = {
  1: {
    rollo: [
      "El punto de arranque era simple y bien incómodo: alguien tenía que bajar a mano el reporte de McLeod, abrirlo, pegarlo en el libro del Southbound y rezar para que las fórmulas aguantaran. Yo quería que eso se hiciera solo y que el planner nada más viera su ETA fresca.",
      "Lo complicado nunca fue jalar los datos, fue que los números cuadraran con lo que la gente ya conocía. Las horas disponibles salen de Samsara (el ciclo restante dividido entre 3,600,000 para pasarlo a horas, confirmado a dos decimales), no de los campos de McLeod, que son los límites diarios de 11 y 14 horas y no el ciclo de 70. Ahí me di cuenta de que mucho de lo que parecía 'la fórmula' era conocimiento que nadie había escrito.",
      "Después vino lo clásico: el bug de UTC contra hora local que dejaba las horas corridas, los timeouts del Office Script (que no eran por el volumen sino porque Excel recalculaba en cada escritura, se arregló con modo de cálculo manual y un solo recálculo al final), y el feed viejo que el sistema rechaza a propósito para no mostrar datos mentirosos. La prueba escribió 283 filas y marcó 61 estatus vacíos como advertencias, justo como debía.",
    ],
    sabes: [
      "Si las horas del ETA salen corridas, no es magia, es UTC contra hora local.",
      "El Office Script no se tardaba por los datos, se tardaba por las fórmulas recalculando. Modo manual y a vivir.",
      "Antes de decir 'sigue fallando', checa la hora de la corrida contra la hora del deploy. El historial viejo de corridas se ve igualito a una falla de hoy.",
    ],
  },
  2: {
    rollo: [
      "Flota App es la idea de dejar de abrir cinco reportes y tres sistemas para saber dónde está cada cosa. La regla de oro desde el día uno: solo lectura. Nada de modificar registros de producción, solo mirar, calcular y recomendar.",
      "McLeod es la fuente principal, TMT/TMW sirve para verificar equipo y mantenimiento, y el GPS de Samsara entra como apoyo. Lo más pesado fue descubrir qué endpoints sí contestan, cuáles te cierran la puerta y dónde los datos se contradicen, y diseñar cálculos alternos cuando el sistema simplemente no te da el dato directo.",
    ],
    sabes: [
      "Solo lectura no es falta de ambición, es instinto de supervivencia.",
      "Cuando el endpoint no existe, se inventa la fórmula. Cuando la fórmula no se puede demostrar, se pone NOT CALCULABLE.",
    ],
  },
  3: {
    rollo: [
      "Este fue el de los números grandes. Un spec de 33 secciones y un reporte de 19 hojas para contestar preguntas que parecen básicas y no lo son: ¿cuántos trailers tenemos de verdad, dónde están y quién se los está quedando de más?",
      "El censo dice 2,120 trailers, pero activos son 1,077 y los operativos de verdad 1,006. De ahí salen 780 elegibles de 53 pies, 517 pools y 347 con meta definida. La parte que más me gustó: ver que 43 pools iban a quedar cortos y 47 sobrados al mismo tiempo, y que Nuevo Laredo tenía 52 trailers por salir contra 26 por entrar en siete días. Un 50% de desbalance a simple vista.",
      "Lo que más cuidé fue la honestidad del dato. Si falta información, el dashboard dice NOT CALCULABLE y no un cero bonito. Y el §28 del spec lo repetí hasta el cansancio: los eventos de flujo (órdenes) no son lo mismo que trailers físicos. Mezclarlos es faltarle al spec. También hubo un bug que dejaba el desbalance en 0.0% cuando había excedente, ya corregido.",
    ],
    sabes: [
      "Evento no es trailer. Repítelo conmigo.",
      "STORAGE, STOR-PD, ETMSTORA, SALE, OTR-SALE, SHOP, TEST, RENT y X-RENT no cuentan para lo operativo. Quien sabe, sabe.",
      "Cuando /locations está bloqueado, el zone_id de las órdenes te salva la vida.",
    ],
  },
  4: {
    rollo: [
      "Aquí la pregunta era cuánto nos cuesta arreglar lo mismo una y otra vez. Con los registros de TMT de 2001 a 2026 se puede ver qué unidades y qué componentes se vuelven crónicos, y cuánto dinero se va en fallas repetidas.",
      "El corrido: 19.2 millones históricos en correctivo, 2,459,135 en los últimos 12 meses, 353,683 en carretera, y 901 combinaciones unidad-componente crónicas. Lo que más pega: el 55.7% del gasto en carretera viene de fallas que se repiten en menos de 180 días. Si se redujera 20% el correctivo, el escenario modelado da 491,827 al año.",
      "Ojo con cómo se lee: es oportunidad identificada, no ahorro logrado, y las categorías se traslapan. Por eso nunca se suman. Los escenarios de 10, 20, 30 y 40% son alternativos, no acumulativos.",
    ],
    sabes: [
      "Los porcentajes son escenarios, no una escalera. No los sumes.",
      "Si un camión se tira dos veces por lo mismo en seis meses, ya no es mala suerte, es un patrón.",
    ],
  },
  5: {
    rollo: [
      "Del análisis grande salió algo que se puede hacer el lunes: las fugas de aire. Se repiten, cuestan, y el 86% de los eventos se concentra en Mexicali, que es el lugar obvio para probar.",
      "La regla es sencilla: si una unidad tiene una segunda reparación de fuga de aire en 90 días, se le hace un diagnóstico completo en vez de otro parche. Los números dan 84,379 al año en reparaciones, 2,531 eventos en 1,011 unidades (o sea, unas 2.5 reparaciones por unidad), 26,776 en emergencias de carretera y entre 390 y 400 unidades crónicas.",
      "Entregables: lista de unidades objetivo, plan de implementación y el plan de acción en español para quien lo va a ejecutar. Lo que falta es lo más importante: medir si de verdad bajó. Hasta que eso exista, es un plan bien cuantificado y nada más.",
    ],
    sabes: [
      "Parchar la fuga cuatro veces no es mantenimiento, es una suscripción.",
      "Mexicali concentra el 86%. No es casualidad, es dónde hay que empezar.",
    ],
  },
  6: {
    rollo: [
      "Con Samsara se puede ver quién maneja bien, quién no y quién se está deteriorando, y también quién sirve de referencia para coachear a los demás. Hasta ahí, lo normal.",
      "Lo interesante fue lo que no cuadró: cinco flotas sin registros de planner que se pudieran rastrear. En vez de culpar al operador, lo traté como problema de datos. Si no puedes conectar el score con quién planeó y cómo, cualquier conclusión sobre conducta es una apuesta.",
    ],
    sabes: [
      "Un mal score sin planner trazable es una pregunta, no un veredicto.",
    ],
  },
  7: {
    rollo: [
      "HOS parece cuestión de manejar bien y ya, pero el sistema de despacho también pesa. Quise ver si las violaciones se explicaban por cómo se planea, no solo por quién maneja.",
      "La hipótesis inicial era que las violaciones altas de Diamond se debían a un despacho muy apretado. La probé, no se sostuvo, y la descarté. Eso vale más que una conclusión bonita: separar lo que se demuestra de lo que se supone. Quedó pendiente conseguir historial fechado de quién manejó qué unidad, porque sin eso hay preguntas que no se pueden cerrar.",
    ],
    sabes: [
      "Probar que te equivocaste también es resultado.",
      "Sin historial de asignación operador-unidad, medio análisis se queda en el aire.",
    ],
  },
  8: {
    rollo: [
      "La idea: un solo número, un menú, y que el Fleet Manager deje de contestar la misma llamada veinte veces al día. Lo urgente pasa directo a una persona. Lo no urgente lo atiende una IA que hace cuatro o cinco preguntas, clasifica el caso y manda el ticket al departamento correcto. De noche, Night Dispatch.",
      "Evalué RingCentral AIR, Augie y la opción de construirlo yo mismo. La recomendación fue arrancar con un solo equipo de FMs antes de abrirlo a todos. En la práctica el plan fue evolucionando: V1 es el IVR más los correos de lead del AI Receptionist a Outlook, y se cambió WhatsApp por Teams y Outlook mientras IT concede el permiso de Microsoft Graph en Azure.",
      "Con Ernesto del lado de operaciones y Kevin dando feedback del ruteo de FMs, la lección fue la misma de siempre: el proyecto no se trata de la IA, se trata de que el ticket llegue completo a quien debe.",
    ],
    sabes: [
      "'Fuera de servicio' en TBM es una orden OOS del DOT, no que se descompuso el camión.",
      "WhatsApp mañana, Teams hoy. El permiso de Graph decide todo.",
    ],
  },
  9: {
    rollo: [
      "A diferencia de la propuesta de voz, este sí llegó a prueba interna. Una emergencia entra, se convierte en ticket, se clasifica en tres niveles de severidad y se escala a Fleet Managers y Safety, con SMS inmediato y un tablero en vivo.",
      "Ya quedó validado el JWT de RingCentral. Faltan la configuración de AIR, activar WhatsApp, los webhooks, pruebas controladas y los procedimientos escritos. IT hizo el primer boceto y yo lo estoy llevando a la mejor versión posible, con una decisión tomada a propósito: el protocolo de robo de carga en México se queda fuera del sistema.",
    ],
    sabes: [
      "Un sistema de emergencias sin procedimiento escrito es un tablero bonito.",
      "Lo que decides dejar fuera también es diseño.",
    ],
  },
  10: {
    rollo: [
      "Mucho del manejo de operadores en esta industria es castigo. Este programa le da la vuelta: medir con datos verificables, reconocer lo bueno, desarrollar con coaching y corregir solo cuando hay evidencia y revisión humana. Los cuatro verbos: medir, reconocer, desarrollar, corregir.",
      "En Box quedó el brief ejecutivo, el programa consolidado en español, el SOP y la guía de notificaciones. Involucra a Operaciones, Seguridad y Recursos Humanos y toca temas que duelen: cómo perciben los operadores el sistema, qué unidad les toca y cómo se aplican las medidas disciplinarias. Lo que falta es la parte honesta: adopción y resultados medidos.",
    ],
    sabes: [
      "El mejor operador también lee el reglamento. Y se acuerda.",
      "Reconocer sin medir es aplauso. Medir sin reconocer es multa.",
    ],
  },
  11: {
    rollo: [
      "Cada quien con su PLAUD, cada quien con su carpeta, y la reunión importante grabada en un aparato que nadie sube. La automatización se encarga: recoge grabaciones, transcripciones y resúmenes y los manda a Box.",
      "Corre cada 30 minutos de 6 de la mañana a 10 de la noche, con reporte de estado a las 8:30 pm entre semana, y atrapa fallas de autorización, transcripciones faltantes y subidas incompletas. Hoy el flujo funciona, y para los que no suben mandamos recordatorios por Outlook con copia a Jose.",
      "Lo que realmente preocupa al CEO es otra cosa: que no todos están grabando. Por eso quiero un reporte semanal que compare tiempo en llamadas contra tiempo grabado.",
    ],
    sabes: [
      "Todos los usuarios de PLAUD tienen su propio asiento de Claude. Sí, todos.",
      "Mi parte es construir. Servidores, accesos y escritorios remotos son de IT.",
    ],
  },
  12: {
    rollo: [
      "La pregunta incómoda de siempre: ¿de verdad usamos todo lo que pagamos? Con Evisort la respuesta fue revisar qué hace de verdad (OCR y procesamiento de documentos) y si eso se puede lograr dentro de Box, que ya tenemos.",
      "La dirección que se tomó: construir lo necesario sobre Box y bajar licencias, capacitación, mantenimiento y soporte. Falta cerrar precio, implementación y la cancelación de Evisort.",
    ],
    sabes: [
      "Pagar dos plataformas por lo mismo es un clásico.",
    ],
  },
  13: {
    rollo: [
      "ExpertFuel es la base de datos del cumplimiento de combustible. La idea era tener una réplica local de solo lectura en SQL Server para alimentar Power BI y Excel sin tocar el sistema vivo, conectándose con DBeaver o VS Code, y con el gateway de Power BI para el acceso corporativo.",
      "El riesgo que más importa: si filtras mal por corrida de reporte, los números se inflan hasta seis veces y nadie lo nota. Ojo con una cosa: lo que consta es el entorno y los requisitos, no que yo haya montado la réplica.",
    ],
    sabes: [
      "Seis veces el número real también se ve convincente. Ese es el problema.",
      "Si el filtro de corrida no está bien, el dashboard miente con mucha seguridad.",
    ],
  },
  14: {
    rollo: [
      "Llegó una propuesta de una plataforma externa de IA para analítica financiera. En lugar de decir sí o no por impresión, lo llevé a Operaciones y pedí una evaluación entre áreas: ¿es relevante para operación?, ¿Finanzas aprueba los cálculos?, ¿cuánta carga técnica trae?, ¿qué pasa con la protección de datos? y la clave, ¿qué valor agrega sobre lo que ya tenemos?",
      "Los casos de uso eran buenos: recuperación de combustible, rentabilidad por lane y por cliente, millas vacías, utilización de activos y cargos accesorios sin facturar. Hasta hoy es evaluación, sin vendor elegido ni piloto aprobado.",
    ],
    sabes: [
      "Antes de comprar IA, pregunta qué hace que Claude y Excel no hagan ya.",
    ],
  },
  15: {
    rollo: [
      "Cartas de trabajo, cartas de recomendación, gafetes, formatos FAST, requisitos de Nogales. Son pocos documentos que se repiten sin parar y siempre se arman a mano. Hay plantillas y Excel de apoyo en Box.",
      "En el trabajo de CONTPAQ identifiqué ocho formatos candidatos a automatizar desde McLeod. El camino todavía tiene baches: el endpoint de operadores no trae puesto ni tarifa, y en un registro hay un tabulador literal entre los apellidos. Cosas que solo ves cuando llevas semanas peleándote con los datos.",
    ],
    sabes: [
      "Un tabulador entre dos apellidos. Sí. Pasó.",
      "Plantilla lista no es automatización lista.",
    ],
  },
  16: {
    rollo: [
      "Comparar a TBM contra DSV puede sonar a broma, pero el ejercicio sirve porque obliga a ver dónde sí se puede ganar. No copiando una escala global, sino compitiendo donde TBM es fuerte: ejecución cruzando la frontera, activos propios y cadena de custodia.",
      "El análisis de seis dimensiones concluyó que el camino es ejecución transfronteriza superior más capacidades digitales más fuertes, con iniciativas, responsables e inversión identificados.",
    ],
    sabes: [
      "No tienes que ser grande para ser mejor en la frontera.",
    ],
  },
  17: {
    rollo: [
      "Después de varios prototipos sueltos, la pregunta es qué hay que construir de fondo para que esto escale: datos confiables, validación de números, cruce entre sistemas, analítica comparativa, modelos, pronósticos, predicción, flujos agénticos y una fuerza de trabajo de agentes coordinados.",
      "Hoy eso es un catálogo de construcción y un playbook, no nueve cosas terminadas. Del lado de tbmcarriers.ai, el CEO pidió un agente CEO más supervisores por departamento, pocos pero capaces, y yo lo estoy armando. Es mi primera vez construyendo agentes. El módulo de Billing fue el primero del set, con tres vistas (Billing, FMs y CSRs) y login de Microsoft.",
    ],
    sabes: [
      "Planear nueve capacidades no es lo mismo que haberlas construido. Aquí no se infla el CV.",
      "Pocos agentes buenos, no una manada de agentes mediocres.",
    ],
  },
  18: {
    rollo: [
      "Aquí cae lo que no es transporte pero sí me ha tocado mover: DJClub en San Diego, Altura Solaris, el análisis de departamentos y los archivos de fotos de FLD y MaruDJ. Sale de Box, así que no todo lo originé yo, y lo dejo claro.",
      "Vía del Sol en Mexicali es el que más números tiene: el costo total objetivo de 126 MDP da cerca de 8.28% de yield on cost. Los dos problemas: el DSCR sale en 0.91 con 65% de LTC (hay que bajar apalancamiento a 45-50%) y la eficiencia del edificio es 54%, así que probablemente hay que rediseñar hacia 75%. Cap rates de 16 a 18% no existen en vivienda en México, el rango real es 4 a 7%.",
      "DJClub, el Theatre Box en el Gaslamp, es otro mundo: renta base de unos 75 mil al mes, sin TI, entregado como está, y la licencia de alcohol de ABC es el riesgo que manda sobre todo lo demás.",
    ],
    sabes: [
      "La renta promedio de Mexicali no aplica en Zona Dorada. Usa la de Zona Dorada.",
      "Primero la licencia de ABC. Lo demás es decoración.",
    ],
  },
};

export const REGLAS_DE_LA_CASA: string[] = [
  "Celda vacía en un Excel de TBM casi siempre es $0.00, pero confírmalo antes de asumir.",
  "Dry-run primero, producción después. Y que alguien lo revise.",
  "Si el endpoint contesta 406, no eres tú: la consulta viaja como un solo string. Prueba con q= y exacto.",
  "Si contesta 'No approval received' en un _ById, es otro bug distinto. Sí, hay dos.",
  "Nunca adivinar. Si no se sabe, se pregunta.",
  "Si Samsara contesta error de autenticación, revisa primero el token.",
  "Lo que se mide se mejora. Lo que se infla se descubre.",
];
