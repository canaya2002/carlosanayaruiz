---
n: 111
title: "Portal de proveedores: qué es, módulos y cuánto cuesta en México"
slug: "portal-de-proveedores"
seoTitle: "Portal de proveedores: qué es, módulos y costo en México"
description: "Portal de proveedores: alta y expediente, órdenes de compra, carga y validación de CFDI y estado de pago. Desde $45,000 MXN + IVA; primera versión sin costo."
category: "Desarrollo"
keyword: "portal de proveedores"
tipo: "satelite"
tags: ["desarrollo","portal de proveedores","compras","cfdi","integraciones"]
publishedAt: "2026-12-15T06:12:33Z"
cluster: "Desarrollo full-stack moderno"
---
Un portal de proveedores es un sistema web donde tus proveedores se dan de alta, suben sus documentos, consultan sus órdenes de compra, cargan sus facturas (CFDI) y ven cuándo se les paga, sin correos ni llamadas de por medio. En este artículo explico qué módulos lleva, qué valida al recibir una factura, cuándo conviene uno propio en lugar del módulo de tu ERP y cuánto cuesta.

> **Oferta:** te armo una versión inicial sin costo con tu propio proceso de compras; si te gusta y te funciona, seguimos con un precio cerrado. [Agenda 15 minutos](/es/agenda) para reunir lo necesario (no es una llamada de ventas).

*Este texto es informativo y no es asesoría fiscal ni legal. Las reglas de cumplimiento de tus proveedores valídalas con tu contador.*

### Qué problema resuelve

En muchas empresas, cuentas por pagar vive en el correo. El proveedor manda la factura, alguien la descarga, la compara a ojo con la orden de compra, pregunta si ya llegó la mercancía y, semanas después, el proveedor llama para saber cuándo le pagan. Cada paso depende de que alguien se acuerde. Un portal pone reglas y estados claros a ese flujo.

### Módulos de un portal de proveedores

#### 1. Alta y expediente del proveedor

El proveedor se registra y sube sus documentos. El portal revisa que estén completos y avisa cuando algo vence. Lo típico:

- **Constancia de Situación Fiscal.** El SAT la describe como el trámite que te permite obtener tu Constancia de Situación Fiscal con Cédula de Identificación Fiscal (CIF). [2] Sirve para validar que el RFC, la razón social, el régimen y el código postal coincidan con lo que el proveedor pone en sus facturas. Para revisar un XML de CFDI antes de cargarlo, el [lector de CFDI a Excel](/es/herramientas/cfdi-a-excel) lo hace en el navegador.
- **Opinión del cumplimiento de obligaciones fiscales.** Según el SAT, es un documento emitido por el SAT que permite consultar la situación del cumplimiento de obligaciones fiscales, conforme al artículo 32-D del Código Fiscal de la Federación. [1] Muchas empresas la piden al alta y la renuevan cada cierto tiempo; el portal puede recordarle al proveedor que la actualice.
- **Revisión contra el listado 69-B.** El SAT publica una consulta que permite conocer si para el SAT algún contribuyente realiza operaciones inexistentes a través de la emisión de facturas. [4] El portal puede marcar para revisión a un proveedor que aparezca ahí.
- **Datos bancarios, contrato y documentos propios de tu industria** (certificados de calidad, pólizas, permisos).

Qué documentos pedir y con qué vigencia es una decisión de tu área fiscal y legal. El portal la hace cumplir.

#### 2. Órdenes de compra

El proveedor ve las órdenes que le emitiste, las confirma o propone cambios de fecha. Las órdenes salen de tu ERP; el portal solo las muestra y registra la respuesta. Si tienes almacén, también puede mostrar qué se recibió y qué quedó pendiente.

#### 3. Carga de CFDI y validación contra la orden

Este es el módulo que más tiempo ahorra. El proveedor sube el XML y el PDF, y el portal valida antes de que alguien lo toque.

| Validación | Contra qué se compara | Si falla |
|---|---|---|
| XML bien formado y versión vigente | Estructura del CFDI | Se rechaza con el motivo |
| RFC del emisor | Expediente del proveedor | Se rechaza |
| RFC, nombre, régimen y código postal del domicilio fiscal del receptor | Tus datos fiscales | Se rechaza; el proveedor debe corregir |
| Estatus del comprobante | Verificación ante el SAT | Queda en revisión |
| Orden de compra relacionada | Número de orden y saldo pendiente | Queda en revisión |
| Montos, moneda e impuestos | Orden y recepción en almacén | Queda en revisión con la diferencia |
| Factura duplicada | Folio fiscal (UUID) ya registrado | Se rechaza |

Sobre el estatus, el SAT ofrece un servicio de verificación con el que puedes verificar si el comprobante fue certificado por el SAT. [3] Cómo se automatiza esa consulta en el portal depende de los medios disponibles en tu caso, por ejemplo, los servicios que ofrezca tu proveedor de facturación.

El cruce entre orden, recepción y factura (lo que en compras se llama *three-way match*) es donde se detectan los errores caros: cobros de más, cantidades no recibidas o precios distintos a los pactados.

#### 4. Estado de pago

El proveedor ve en qué estado está cada factura: recibida, en revisión, aprobada, programada y pagada, con la fecha. Eso elimina la mayoría de las llamadas de «¿cuándo me pagan?».

Si tu proveedor te factura con método de pago PPD (pago en parcialidades o diferido), tiene una obligación adicional. El SAT indica que el CFDI con «Complemento para recepción de Pagos» debe emitirse a más tardar al quinto día natural del mes inmediato siguiente al que corresponda el o los pagos recibidos. [5] El portal puede pedirle al proveedor que cargue ese complemento cuando le pagas y avisarte si no llega.

#### 5. Comunicación

Mensajes ligados a cada orden o factura, con historial, en lugar de cadenas de correo. Avisos automáticos cuando una factura se rechaza, cuando un documento vence o cuando se programa un pago.

### Portal propio o módulo del ERP

Algunos ERP incluyen un portal de proveedores o lo ofrecen como módulo adicional. No siempre conviene construir uno.

| Tu caso | Qué conviene |
|---|---|
| Tu ERP ya tiene portal y cubre tus validaciones | Usar el del ERP |
| Pocos proveedores y facturas, proceso simple | Correo bien organizado o el módulo del ERP |
| Validaciones propias de tu industria o tus reglas de compra | Portal propio conectado al ERP |
| Varios sistemas de origen (ERP, almacén, otra empresa del grupo) | Portal propio que integre todo |
| Licencia del módulo cara por usuario o por proveedor | Comparar contra un portal propio |
| Quieres que el proveedor vea solo lo esencial, en una interfaz simple | Portal propio |

Un portal propio no reemplaza tu ERP: lee las órdenes y escribe las facturas validadas en él. La conexión está explicada en [integraciones de sistemas, APIs y ERP](/es/integraciones-api-erp), también si usas SAP Business One. Es muy común en [manufactura](/es/manufactura), donde hay muchas órdenes, recepciones parciales y proveedores recurrentes.

### Cuándo NO conviene un portal de proveedores

- **Pocos proveedores y pocas facturas.** Con una docena de facturas al mes, el costo no se justifica.
- **Tu ERP ya lo resuelve.** Si el módulo incluido cubre lo que necesitas, úsalo.
- **No hay órdenes de compra.** Si compras sin orden, el portal no tiene contra qué validar. Primero se ordena el proceso de compras.
- **Tus proveedores no lo van a usar.** Si son pocos y muy grandes, a veces imponen su propio portal. Evalúa quién tiene la fuerza en la relación.

### Cuánto cuesta un portal de proveedores

Lo primero no cuesta: te armo una versión inicial sin costo con tu propio proceso, por ejemplo, la carga de CFDI con validación contra tus órdenes reales. Si te gusta y te funciona, te doy precio cerrado. Según mis [precios](/es/precios), en pesos mexicanos más IVA:

- **Primera versión:** $0.
- **Portal:** desde $45,000. Es el precio publicado para un portal de clientes; uno de proveedores parte de la misma base y su precio cerrado depende del alcance.
- **Automatización de un proceso adicional** (por ejemplo, la conciliación de pagos): desde $15,000.
- **Soporte mensual:** desde $2,500 al mes.

Lo que mueve el precio: cuántos módulos necesitas, cuántos sistemas de origen hay, si tu ERP tiene API y cuántas reglas de validación propias tienes. Las licencias de tu ERP y los servicios de tu proveedor de facturación los cobra cada proveedor y varían. El desglose de un portal comparable está en [cuánto cuesta un portal de clientes en México](/es/blog/cuanto-cuesta-portal-de-clientes-mexico).

### Cómo lo hago: primero lo ves, después decides

Lo dirijo yo, Carlos Anaya (PMP y Scrum Master). Uso Next.js y TypeScript en la interfaz, Python (FastAPI) en el servidor y PostgreSQL. Puedes ver ejemplos en [casos de plataformas](/es/casos/plataformas) y el servicio en [portal de clientes](/es/portal-de-clientes), que comparte la misma base técnica.

1. **Llamada de 15 minutos con uno de nuestros Project Managers (no es de ventas ni de precios)** para reunir lo necesario: tu ERP, cómo recibes facturas hoy y algunos XML y órdenes de ejemplo.
2. **Te armo una versión inicial sin costo con tu propio proceso:** un proceso, cinco días hábiles.
3. **Tú decides.** Si no te sirve, te quedas con lo que viste y no pagas nada.
4. **Si te gusta y te funciona:** alcance por escrito, precio cerrado, construcción con pruebas, despliegue y documentación.

### Preguntas frecuentes

**¿Mis proveedores tienen que pagar por usar el portal?**
No necesariamente. Es tu sistema; tú decides. Lo común es que sea gratis para ellos, porque te conviene que lo usen.

**¿El portal sustituye la revisión de cuentas por pagar?**
No. Filtra lo que está mal y deja en revisión solo lo que tiene diferencias. La aprobación final sigue siendo de una persona.

**¿Se puede conectar con mi ERP?**
Si tu ERP tiene API, webhooks o una exportación confiable, sí. Lo revisamos con tus datos en la versión inicial.

**¿Puede revisar la opinión de cumplimiento de mis proveedores?**
Puede pedirla, guardarla, controlar su vigencia y avisar cuando vence. Qué hacer si es negativa lo decide tu área fiscal.

**¿Sirve para proveedores de otros países?**
Sí. El flujo de facturas extranjeras es distinto al del CFDI; se define en el alcance con tu contador.

### Siguiente paso

Si tu equipo de compras vive en el correo revisando facturas, vale la pena medirlo. En 15 minutos reúno lo necesario para armar tu versión inicial sin costo, con tu propio proceso; si te gusta, seguimos con precio cerrado.

**[Agenda 15 minutos y arma tu versión inicial sin costo →](/es/agenda)**

Ver también: [portal de clientes](/es/portal-de-clientes), [integraciones de sistemas, APIs y ERP](/es/integraciones-api-erp), [software para distribuidores](/es/distribuidores), [software para manufactura](/es/manufactura) y [desarrollador freelance senior en México](/es/desarrollador-freelance-mexico).

### Fuentes

1. SAT, "Opinión del cumplimiento": https://www.sat.gob.mx/portal/public/tramites/opinion-del-cumplimiento
2. SAT, "Constancia de Situación Fiscal": https://wwwmat.sat.gob.mx/tramites/17596/solicitud-de-generacion-de-constancia-de-situacion-fiscal-con-cif-para-personas-fisicas-a-traves-de-sat-id
3. SAT, "Verificación de comprobantes fiscales digitales por internet": https://verificacfdi.facturaelectronica.sat.gob.mx/
4. SAT, "Consulta la relación de contribuyentes que realizan operaciones inexistentes" (artículo 69-B del CFF): https://wwwmat.sat.gob.mx/consultas/76675/consulta-la-relacion-de-contribuyentes-que-realizan-operaciones-inexistentes
5. SAT, Resolución Miscelánea Fiscal para 2026 (DOF 28/12/2025), regla 2.7.1.32 "Expedición de CFDI por pagos realizados": https://www.sat.gob.mx/minisitio/NormatividadRMFyRGCE/documentos2026/rmf/rmf/RMF_2026-DOF-28122025.pdf

Precios del servicio: /es/precios.
