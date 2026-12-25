---
n: 42
title: "Human-in-the-loop: cuándo NO automatizar con IA"
slug: "human-in-the-loop-cuando-no-automatizar"
description: "Cómo decidir qué automatizar y qué dejar en manos humanas: matriz de riesgo, puntos de aprobación y el costo real de un error automatizado."
category: "Automatización"
keyword: "human in the loop ia"
tipo: "satelite"
tags: ["human in the loop","gobernanza","riesgo","automatización"]
---

**La pregunta no es si automatizar, sino dónde poner a la persona.** Toda automatización con IA tiene un punto donde el juicio humano debe intervenir. Diseñar bien ese punto es lo que separa un sistema confiable de un incidente esperando a ocurrir.

> **Oferta:** la primera versión de tu proceso la construimos sin costo, en 5 días hábiles; el precio cerrado solo se habla si te gusta. [Agenda 15 minutos](/es/agenda) para reunir lo necesario (no es una llamada de ventas).

---

### La matriz de decisión

Es el criterio que usamos para decidir dónde va la persona. Dos ejes: **reversibilidad** del error y **frecuencia** de la tarea.

| | Error reversible | Error irreversible |
|---|---|---|
| **Alta frecuencia** | **Automatizar** con muestreo de control | **Automatizar con aprobación** por lote o por umbral |
| **Baja frecuencia** | Automatizar si el volumen lo justifica | **No automatizar.** Asistir, no decidir |

**Reversible** significa: si sale mal, ¿puedo deshacerlo en minutos sin daño permanente?

Clasificar mal un correo interno es reversible. Enviar una comunicación a toda tu base de clientes no lo es. Borrar un registro con respaldo es reversible. Ejecutar una transferencia no lo es.

---

### Los cuatro modos de intervención humana

**Modo 1 — Aprobación previa.**
Nada se ejecuta sin que una persona apruebe. Máximo control, mínimo ahorro de tiempo. Correcto para operaciones irreversibles de alto impacto.

**Modo 2 — Revisión posterior por muestreo.**
Se ejecuta automáticamente; una persona revisa una parte de los casos. Buen equilibrio para alto volumen con error reversible. La proporción se ajusta según la tasa de error observada: se empieza revisando todo y baja conforme la confianza aumenta.

**Modo 3 — Excepción por umbral.**
Se ejecuta automáticamente salvo que se cruce una condición: monto alto, cliente importante, confianza baja del modelo, patrón inusual. Es el modo más eficiente cuando puedes definir bien los umbrales.

**Modo 4 — Asistencia sin ejecución.**
El sistema prepara y recomienda; la persona decide y ejecuta. Es lo correcto para decisiones que afectan a personas: contratación, crédito, sanciones, diagnósticos.

---

### Dónde NO automatizar, sin discusión

**Decisiones que afectan derechos o acceso a servicios.**
Contratación, despido, aprobación de crédito, admisión, sanciones. Además del riesgo ético, hay riesgo regulatorio: en la Unión Europea, el Reglamento de IA exige que los sistemas de alto riesgo se diseñen para que personas puedan supervisarlos de forma efectiva mientras se usan [1], y el reglamento de protección de datos (GDPR) reconoce el derecho a no ser objeto de una decisión basada únicamente en tratamiento automatizado cuando produce efectos jurídicos o afecta de modo similar y significativo a la persona [2]. Son normas europeas; si tu empresa opera en otro país, valida con tu abogado cuál te aplica.

**Comunicación de malas noticias.**
Rechazos, cancelaciones, incidentes. La eficiencia no compensa el daño relacional.

**Contenido que compromete legalmente.**
Contratos, dictámenes, declaraciones ante autoridad, comunicaciones con implicaciones regulatorias.

**Operaciones financieras irreversibles.**
Transferencias, pagos, movimientos de fondos. Doble autorización humana por encima de un umbral, siempre.

**Cualquier cosa donde un error tenga consecuencias físicas o de salud.**

---

### Cómo diseñar un buen punto de aprobación

La calidad del control depende de que la revisión sea real, no ceremonial.

**1. Da contexto suficiente para decidir en pocos segundos.**
Si aprobar requiere abrir tres sistemas, la persona va a aprobar sin mirar. Un mal control es peor que ninguno, porque genera falsa confianza.

**2. Muestra el nivel de confianza.**
Si el sistema puede indicar qué tan seguro está, muéstralo. Ayuda a priorizar la atención.

**3. Haz visible lo que va a cambiar.**
No "¿apruebas esta acción?" sino "se enviará este mensaje exacto a estas personas", con la lista a la vista. Muestra el diff.

**4. Permite rechazar con motivo.**
El motivo del rechazo es tu principal fuente de mejora del sistema. Captúralo de forma estructurada.

**5. Pon un plazo y un comportamiento por defecto.**
¿Qué pasa si nadie aprueba a tiempo? Define si expira, escala o se ejecuta. Sin esto, tienes tareas colgadas indefinidamente.

**6. Registra todo.**
Quién aprobó, cuándo, qué vio. Es tu evidencia ante una auditoría o una reclamación.

---

### El fenómeno del sello de goma

Es el riesgo principal de este diseño: cuando casi todas las propuestas son correctas, la persona deja de revisar y aprueba en automático. El control existe en el papel y no en la práctica.

**Cómo combatirlo:**

- **Inserta casos de control.** Propuestas deliberadamente incorrectas de vez en cuando. Si se aprueban, sabes que la revisión no está ocurriendo.
- **Mide el tiempo de revisión.** Si el tiempo promedio baja a un par de segundos, tienes sello de goma.
- **Rota a los revisores.** La fatiga de atención es real y se acumula.
- **Reduce el volumen de aprobaciones.** Si alguien aprueba cientos de cosas al día, ninguna se revisa bien. Sube los umbrales para que solo lleguen los casos que de verdad requieren juicio.

Este último punto es el más importante y el menos aplicado: **menos aprobaciones y mejor revisadas vale más que muchas aprobaciones superficiales.**

---

### Cómo reducir la supervisión con el tiempo

No fijes el nivel de control para siempre. Debe evolucionar con los datos. Estas fases son nuestro punto de partida orientativo, no una estadística ni una norma: los porcentajes y los plazos se ajustan a tu caso y a lo que midas.

**Fase 1 (primeros meses):** aprobación previa en todos los casos. Registra la tasa de aprobación sin cambios.

**Fase 2:** si la tasa de aprobación sin cambios es alta y estable, pasa a revisión por muestreo en los casos de bajo riesgo. Los de alto riesgo siguen en aprobación previa.

**Fase 3:** muestreo reducido en bajo riesgo, umbrales definidos para excepciones, aprobación previa solo en alto riesgo.

**Nunca llegues a cero supervisión en operaciones con impacto externo.** El sistema se degrada, los datos cambian, los modelos se actualizan. Un muestreo mínimo permanente es tu sistema de alarma.

---

### Preguntas frecuentes

**¿Cuánta gente necesito para revisar?**
Depende del volumen y del tiempo por revisión. Calcula: casos que requieren aprobación × minutos por revisión. Si el número no cabe en la jornada de nadie, tus umbrales están mal calibrados.

**¿Y si el humano se equivoca más que la IA?**
Puede ocurrir en tareas de alto volumen y baja complejidad. Ahí conviene invertir la relación: la IA ejecuta y verifica, la persona interviene solo ante excepciones señaladas.

**¿Esto no anula el ahorro de la automatización?**
No, si está bien diseñado. Pasar de redactar a revisar sigue siendo una reducción de tiempo. Lo que anula el ahorro es una revisión mal diseñada que obliga a rehacer el trabajo.

---

### Cómo lo hacemos: primero lo ves, después decides

La consultoría de Carlos Anaya Ruiz diseña automatizaciones con IA dejando por escrito dónde interviene una persona. Yo dirijo cada proyecto (PMP y Scrum Master).

1. **Llamada de 15 minutos con uno de nuestros Project Managers (no es de ventas ni de precios)** para reunir lo necesario: qué proceso quieres automatizar y qué errores serían caros.
2. **Construimos una primera versión sin costo con tu propio proceso:** un proceso, cinco días hábiles, con el punto de aprobación ya diseñado.
3. **Tú decides.** Si no te sirve, te quedas con lo que viste y no pagas nada.
4. **Si te gusta:** alcance por escrito, precio cerrado, construcción con pruebas, despliegue y documentación.

### Siguiente paso

Si quieres ver dónde cabría la persona en tu proceso, la primera versión la construimos sin costo, en 5 días hábiles; el precio cerrado solo se habla si te gusta.

**[Agenda 15 minutos y arma tu primera versión sin costo →](/es/agenda)**

### Fuentes

1. Artificial Intelligence Act (UE), artículo 14, "Human oversight": https://artificialintelligenceact.eu/article/14/
2. Reglamento General de Protección de Datos (UE), artículo 22, "Automated individual decision-making, including profiling": https://gdpr-info.eu/art-22-gdpr/

Precios del servicio: /es/precios.
