---
n: 110
title: "Cómo automatizar la cobranza y las cuentas por cobrar"
slug: "automatizar-cobranza-cuentas-por-cobrar"
seoTitle: "Automatizar cobranza y cuentas por cobrar: cómo y costo"
description: "Cómo automatizar cobranza: antigüedad de saldos, recordatorios, conciliación SPEI y complemento de pago. Desde $15,000 MXN + IVA; primera versión sin costo."
category: "Automatización"
keyword: "automatizar cobranza"
tipo: "satelite"
tags: ["automatización","cobranza","cuentas por cobrar","whatsapp","integraciones"]
publishedAt: "2026-12-15T06:12:33Z"
cluster: "Automatización e IA agéntica"
---
Automatizar la cobranza significa que un sistema calcule qué facturas vencen, mande recordatorios, concilie los pagos que llegan al banco y deje lista la documentación, incluido el complemento de pago cuando aplica. Tu equipo se queda con los casos que requieren criterio. En este artículo explico cada pieza, el flujo completo, qué no conviene automatizar, cuánto cuesta y un ejemplo con números hipotéticos.

> **Oferta:** te armo una versión inicial sin costo con tu propio proceso de cobranza; si te gusta y te funciona, seguimos con un precio cerrado. [Agenda 15 minutos](/es/agenda) para reunir lo necesario (no es una llamada de ventas).

*Este texto es informativo y no es asesoría fiscal. Para tu caso concreto, valida las reglas con tu contador.*

### Facturar no es cobrar

La emisión de facturas ya la traté en [automatizar la facturación CFDI 4.0](/es/blog/automatizar-facturacion-cfdi-4-0). Este artículo empieza donde aquel termina: la factura ya salió y ahora hay que cobrarla. Si primero quieres revisar un lote de XML sin subirlo a ningún servidor, el [lector de CFDI a Excel](/es/herramientas/cfdi-a-excel) corre en el navegador. Ahí es donde se pierden horas: hojas de Excel con saldos, llamadas repetidas, estados de cuenta revisados renglón por renglón y complementos de pago hechos a última hora.

### Las piezas de una cobranza automatizada

#### 1. Antigüedad de saldos siempre al día

Es la base. El sistema toma las facturas abiertas de tu ERP o sistema contable y las agrupa por días de vencimiento: por vencer, 1 a 30, 31 a 60, 61 a 90 y más de 90. Se actualiza solo, cada día, y cada cliente tiene un responsable. Sin este reporte confiable, todo lo demás se automatiza sobre datos dudosos.

#### 2. Recordatorios por correo y WhatsApp

Los recordatorios siguen un calendario: aviso antes del vencimiento, aviso el día que vence y seguimientos escalonados. Cada mensaje lleva el folio, el monto, la fecha y la forma de pago.

En WhatsApp hay reglas que el sistema debe respetar. Según la documentación de Meta, cuando un usuario te escribe o te llama, empieza un temporizador de 24 horas llamado ventana de atención al cliente, y cuando la ventana se cierra, solo puedes enviar mensajes con plantillas aprobadas previamente. [3] Además, solo puedes enviar mensajes a usuarios que aceptaron recibirlos. [3] En cobranza, casi todos los recordatorios salen fuera de esa ventana, así que necesitas plantillas aprobadas y el consentimiento del cliente registrado. Los mensajes los cobra Meta según sus tarifas, que varían; no los incluyo como cifra. Más detalle en [chatbot de WhatsApp para empresas](/es/blog/chatbot-whatsapp-empresas).

#### 3. Conciliación de pagos con el banco

Aquí suele concentrarse buena parte del trabajo manual. El sistema lee los movimientos del estado de cuenta (por archivo descargado o por la conexión que tu banco ofrezca) y los cruza con las facturas abiertas: por referencia, por monto, por RFC o cuenta del ordenante. Lo que cuadra se aplica solo. Lo que no cuadra va a una bandeja para que alguien lo revise.

Para transferencias SPEI hay una herramienta pública útil. Banco de México explica que, si el pago fue procesado por el SPEI y abonado en la cuenta receptora, la consulta arroja un Comprobante Electrónico de Pago (CEP), y que el CEP puede usarse como prueba fehaciente de que el participante receptor ya realizó la acreditación. [4] Si recibes muchos pagos, existe un servicio que permite descargar los CEP de hasta 500 transferencias por consulta, en formatos PDF y XML. [5] Sirve para validar el «ya te pagué» de un cliente que manda una captura de pantalla.

#### 4. Complemento de pago, cuando aplica

Si facturaste antes de cobrar (factura con método de pago PPD y forma de pago 99 «Por definir»), el cobro genera una obligación más. El SAT indica que los contribuyentes que al momento de expedir el CFDI no reciban el pago deben usar el mecanismo de la regla para reflejar el pago con el que se liquide la operación, y que el CFDI con «Complemento para recepción de Pagos» debe emitirse a más tardar al quinto día natural del mes inmediato siguiente al que corresponda el o los pagos recibidos. [1]

El SAT publica qué datos lleva: fecha, moneda, forma de pago y monto pagado; y de la factura que se paga, el folio fiscal, el número de parcialidad, el importe pagado, el saldo anterior y el saldo insoluto, entre otros. [2] Todos esos datos salen de la conciliación. Por eso, cuando el pago se aplica, el sistema puede preparar el complemento y mandarlo a timbrar con tu PAC, sin esperar al cierre de mes.

#### 5. Portal donde el cliente ve y descarga sus facturas

Muchas llamadas de cobranza son en realidad solicitudes de documentos: «mándame el XML», «¿cuánto debo?». Un [portal de clientes](/es/portal-de-clientes) resuelve eso: el cliente entra, ve su estado de cuenta, descarga facturas y complementos, y ve los datos para pagar. Si además tomas pedidos de mayoreo, el mismo flujo está descrito en el [portal de pedidos y cobranza para distribuidoras](/es/soluciones/portal-pedidos-cobranza-distribuidoras).

### El flujo completo

| Paso | Disparador | Qué hace el sistema | Quién interviene |
|---|---|---|---|
| 1. Saldos | Cada mañana | Actualiza antigüedad de saldos desde el ERP | Nadie |
| 2. Recordatorio | Fecha de vencimiento | Envía correo o plantilla de WhatsApp | Nadie |
| 3. Pago recibido | Movimiento en el banco | Cruza contra facturas abiertas | Nadie, si cuadra |
| 4. Pago dudoso | No cuadra | Lo manda a una bandeja de revisión | Cobranza |
| 5. Complemento | Pago aplicado a factura pendiente | Arma el CFDI de pago y lo timbra con tu PAC | Revisión opcional |
| 6. Escalamiento | Saldo con muchos días vencido | Alerta al responsable con el historial | Cobranza o dirección |
| 7. Consulta | El cliente lo pide | Portal con estado de cuenta y descargas | Nadie |

La conexión con tu ERP o sistema contable está explicada en [integraciones de sistemas, APIs y ERP](/es/integraciones-api-erp).

### Qué NO conviene automatizar

- **La negociación.** Un plan de pagos, una quita o una prórroga se decide entre personas. El sistema registra el acuerdo y ajusta los recordatorios; no lo negocia.
- **Los casos en disputa.** Si el cliente dice que la mercancía llegó incompleta, los recordatorios automáticos deben pausarse. Insistir solo empeora la relación.
- **Clientes estratégicos.** Con tus cuentas más grandes, a veces conviene que el primer contacto sea una llamada.
- **Decisiones fiscales.** Si no está claro cómo documentar un pago (compensaciones, anticipos, pagos en otra moneda), lo decide tu contador. El sistema ejecuta la decisión.
- **Volumen muy bajo.** Con diez facturas al mes, una hoja bien llevada y un recordatorio en tu calendario alcanzan.

### Ejemplo ilustrativo: Distribuidora del Bajío

*Ejemplo hipotético, con números inventados para mostrar la mecánica.*

Distribuidora del Bajío vende a crédito a 30 días. Una persona de cobranza dedica unas 25 horas a la semana a armar la antigüedad de saldos, llamar, revisar el estado de cuenta y hacer complementos de pago. Supongamos que, con el flujo automatizado, 15 de esas horas se liberan:

- 15 horas por semana × 52 semanas = **780 horas al año**.
- Con un costo de $150 MXN por hora, son **$117,000 MXN al año** de capacidad liberada.

Esas horas no desaparecen: se van a los casos difíciles, que son los que más dinero detienen. Los números son ilustrativos; los tuyos serán distintos y el ahorro real se confirma midiendo las primeras semanas, descontando el soporte.

### Cuánto cuesta automatizar la cobranza

Lo primero no cuesta: te armo una versión inicial sin costo con tu propio proceso (por ejemplo, la antigüedad de saldos automática o la conciliación de un mes de tu estado de cuenta). Si te gusta y te funciona, te doy precio cerrado. Según mis [precios](/es/precios), en pesos mexicanos más IVA:

- **Primera versión:** $0.
- **Automatización de un proceso:** desde $15,000. La cobranza completa suele tener varias piezas; cada una se cotiza en el alcance.
- **Tablero de indicadores** (cartera, días de cobro, cumplimiento por cliente): desde $25,000.
- **Portal de clientes:** desde $45,000.
- **Soporte mensual:** desde $2,500 al mes.

Aparte, el timbrado lo cobra tu PAC y los mensajes de WhatsApp los cobra Meta; los dos varían. Lo que mueve el precio: cuántos bancos y cuentas concilias, qué tan limpias están tus referencias de pago y si tu ERP tiene API.

### Cómo lo hago: primero lo ves, después decides

Lo dirijo yo, Carlos Anaya (PMP y Scrum Master). Normalmente uso Python con FastAPI y PostgreSQL para este tipo de flujos. Hay ejemplos en [casos de automatización](/es/casos/automatizacion) y el servicio completo está en [automatización e IA](/es/automatizacion-ia).

1. **Llamada de 15 minutos con uno de nuestros Project Managers (no es de ventas ni de precios)** para reunir lo necesario: cómo cobras hoy, qué ERP y qué bancos usas, y un ejemplo de tus datos.
2. **Te armo una versión inicial sin costo con tu propio proceso:** un proceso, cinco días hábiles.
3. **Tú decides.** Si no te sirve, te quedas con lo que viste y no pagas nada.
4. **Si te gusta y te funciona:** alcance por escrito, precio cerrado, construcción con pruebas, despliegue y documentación.

### Preguntas frecuentes

**¿Puedo mandar recordatorios por WhatsApp desde mi número actual?**
Para enviar a escala desde un sistema se usa la plataforma de WhatsApp Business con plantillas aprobadas y el consentimiento del cliente. Lo revisamos en la llamada.

**¿El sistema emite el complemento de pago solo?**
Puede prepararlo y timbrarlo con tu PAC cuando un pago se aplica a una factura pendiente. Si prefieres, queda en revisión antes de timbrar.

**¿Qué pasa con los pagos que no traen referencia?**
El sistema propone coincidencias por monto y ordenante, y lo que no cuadra va a una bandeja de revisión. Nada se aplica a ciegas.

**¿Funciona con varios bancos?**
Sí, siempre que puedas obtener los movimientos de cada uno, por archivo o por la conexión que ofrezca el banco.

**¿Sustituye a mi equipo de cobranza?**
No. Le quita el trabajo repetitivo para que se concentre en negociar y resolver disputas.

### Siguiente paso

Si tu equipo pasa la semana conciliando y llamando, vale la pena medirlo. En 15 minutos reúno lo necesario para armar tu versión inicial sin costo, con tu propio proceso; si te gusta, seguimos con precio cerrado.

**[Agenda 15 minutos y arma tu versión inicial sin costo →](/es/agenda)**

Ver también: [automatizar la facturación CFDI 4.0](/es/blog/automatizar-facturacion-cfdi-4-0), [portal de clientes](/es/portal-de-clientes), [portal de pedidos y cobranza para distribuidoras](/es/soluciones/portal-pedidos-cobranza-distribuidoras), [integraciones de sistemas, APIs y ERP](/es/integraciones-api-erp) y [consultora de software en México](/es/consultora-de-software-mexico).

### Fuentes

1. SAT, Resolución Miscelánea Fiscal para 2026 (DOF 28/12/2025), regla 2.7.1.32 "Expedición de CFDI por pagos realizados": https://www.sat.gob.mx/minisitio/NormatividadRMFyRGCE/documentos2026/rmf/rmf/RMF_2026-DOF-28122025.pdf
2. SAT, "Complemento de pagos" (documentación técnica, guía de llenado y preguntas frecuentes): https://wwwmat.sat.gob.mx/consultas/92764/comprobante-de-recepcion-de-pagos
3. Meta for Developers, "Service messages" (ventana de atención al cliente y consentimiento): https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages
4. Banco de México, "Consulta del estado de un pago": https://www.banxico.org.mx/spei/d/%7BE460DE66-0001-7892-DA29-3290E6946E98%7D.pdf
5. Banco de México, "MI SPEI, Comprobante Electrónico de Pago (CEP) por lotes": https://www.banxico.org.mx/servicios/mi-spei_-transferencias-ban.html

Precios del servicio: /es/precios. Cálculo de ahorro: calculadora y ejemplo de / (hipotético).
