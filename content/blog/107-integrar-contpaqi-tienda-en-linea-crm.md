---
n: 107
title: "Cómo integrar CONTPAQi con tu tienda en línea o tu CRM"
slug: "integrar-contpaqi-tienda-en-linea-crm"
seoTitle: "Integrar CONTPAQi con tu tienda en línea o CRM: vías y costo"
description: "Conecta CONTPAQi con Shopify, WooCommerce, Mercado Libre o tu CRM y deja de recapturar pedidos. Vías por producto, riesgos y precio desde $15,000 MXN + IVA."
category: "Automatización"
keyword: "integrar contpaqi con tienda en línea"
tipo: "satelite"
tags: ["contpaqi","integraciones","ecommerce","crm","automatización"]
publishedAt: "2026-12-15T06:12:33Z"
updatedAt: "2026-12-30"
cluster: "Automatización e IA agéntica"
---
Para integrar CONTPAQi con tu tienda en línea o tu CRM, primero identifica qué producto y versión tienes: los de escritorio como Comercial Premium se integran con su SDK local y un servicio intermedio, y los productos en la nube se integran por API. Con eso claro, el flujo típico es pedido de la tienda → documento en CONTPAQi → factura, sin recaptura. En este artículo explicamos las vías de integración, una tabla por producto, los casos de Shopify, WooCommerce, Mercado Libre y CRM, y los riesgos que hay que resolver antes de programar.

> **Oferta:** agenda un diagnóstico con uno de nuestros Project Managers. Sobre tu proceso real armamos la primera versión sin costo en 5 días hábiles; si te gusta y te funciona, seguimos con un precio cerrado. [Agenda el diagnóstico](/es/agenda) (no es una llamada de ventas).

*Este texto es informativo. No somos partner ni distribuidores de CONTPAQi; nos conectamos con lo que el fabricante documenta. Licencias y soporte del sistema los da CONTPAQi o su distribuidor.*

### Primero: qué producto de CONTPAQi tienes

Bajo la marca CONTPAQi conviven productos con arquitecturas distintas. Esto define todo lo demás.

- **SDK de escritorio.** CONTPAQi publica un manual de referencia del SDK que, según describe, permite crear aplicaciones para el sistema de CONTPAQi Factura electrónica® y CONTPAQi Comercial Premium®. [2] En su nota de soporte sobre manuales del SDK, CONTPAQi lista con SDK a Comercial Premium, Factura Electrónica y Contabilidad/Bancos, y aclara que CONTPAQi Nóminas no cuenta con SDK. [1]
- **Base de datos.** Para Comercial Start/Pro, CONTPAQi incluye en su documentación un archivo con la estructura interna de la BDD formada por tablas e índices. [4] Sirve para leer información. Para escribir, no lo recomendamos: escribir directo en la base de datos se salta las reglas de negocio del sistema.
- **Nube.** CONTPAQi tiene un portal de APIs (CONTPAQi Integra) para conectarse con sus productos en la nube, con ambientes de prueba y llaves para producción. [3] Según una nota de prensa del sector, la empresa habilitó arquitecturas de APIs para que distribuidores y desarrolladores aliados adapten los productos a cada pyme. [5]

Antes de diseñar, confirma con tu distribuidor qué incluye tu licencia y tu versión. Es la pregunta que más tiempo ahorra.

### Tabla: tu producto → cómo se integra

| Tu producto / situación | Vía de integración | Qué tomar en cuenta |
|---|---|---|
| Comercial Premium (escritorio) | SDK local + servicio intermedio que expone una API | El SDK corre en el equipo donde está CONTPAQi; la tienda en la nube necesita un puente seguro |
| Factura Electrónica (escritorio) | SDK local | Mismo esquema que Comercial Premium |
| Comercial Start/Pro | Lectura de base de datos; captura asistida o archivos de importación para escribir | Validar con tu distribuidor qué opciones de importación tienes |
| Productos CONTPAQi en la nube | API en la nube | Verifica que tu plan incluya acceso a la API |
| Contabilidad / Bancos | SDK local | Útil para pólizas y movimientos bancarios, no para pedidos de la tienda |
| Nóminas | Sin SDK; archivos o lectura | Rara vez se integra con tienda o CRM |
| Cualquiera, volumen bajo | Archivos o Excel con plantilla | Más barato, pero con revisión humana |

Si el puente todavía es un lote de XML, el [lector de CFDI a Excel](/es/herramientas/cfdi-a-excel) abre CFDI 4.0 y 3.3 en el navegador, sin subir las facturas. Sirve para revisar el lote antes de decidir si hace falta la integración.

¿No sabes qué producto o versión tienes? [Manda una captura de la pantalla de inicio por WhatsApp](https://wa.me/525569201203?text=Hola%20Carlos%2C%20quiero%20integrar%20CONTPAQi%20con%20mi%20tienda%20o%20CRM.%20Mi%20producto%20y%20versi%C3%B3n%20son%3A) y te decimos qué vía aplica. El alcance completo del servicio está en [integraciones con API y ERP](/es/integraciones-api-erp).

### Cómo se ve la integración con tu tienda en línea

El flujo que más piden distribuidores y comercios:

1. **Entra un pedido** en Shopify, WooCommerce o un marketplace como Mercado Libre.
2. **El servicio de integración lo recibe.** En Shopify, por ejemplo, una app puede suscribirse al tema de webhook `orders/create`, que ocurre cada vez que se crea un pedido. [7] En otras plataformas se usa su API o webhooks, según lo que cada una documente.
3. **Se valida:** cliente, RFC si pide factura, productos mapeados, existencias.
4. **Se crea el documento en CONTPAQi** (pedido, remisión o factura, según tu proceso).
5. **Si toca factura, se timbra** con tu configuración actual. Detallamos este paso en [automatizar la facturación CFDI 4.0](/es/blog/automatizar-facturacion-cfdi-4-0).
6. **Se devuelve el estado** a la tienda: folio, factura, y existencias actualizadas.
7. **Los errores quedan registrados** en un lugar donde alguien los pueda resolver.

### Cómo se ve con tu CRM (HubSpot, Zoho u otro)

El CRM es donde vive la venta antes de ser venta. Los dos flujos típicos:

- **Cliente.** Cuando un prospecto se convierte en cliente en el CRM, se da de alta en CONTPAQi con sus datos fiscales completos. Así no se captura dos veces y no se escribe el nombre de dos formas.
- **Cotización → pedido.** La cotización aprobada en el CRM se convierte en documento en CONTPAQi. De regreso, el CRM puede mostrar si ya se facturó y si ya se cobró.

La regla que aplicamos: **cada dato tiene un solo dueño**. Los datos fiscales y el inventario los manda CONTPAQi; el seguimiento comercial lo manda el CRM. Si los dos sistemas pueden editar lo mismo, tarde o temprano no coinciden.

### Riesgos que hay que resolver antes de programar

#### Doble captura y duplicados

Si alguien sigue capturando a mano «por si acaso», tendrás pedidos duplicados. La integración debe usar un identificador único por pedido y negarse a crear dos veces el mismo documento.

#### Catálogos y claves del SAT

Cada producto que facturas necesita su clave de producto o servicio del catálogo del SAT. El SAT señala que esa identificación será responsabilidad del emisor de la factura, en razón de ser él quien conoce las características y la naturaleza del producto o servicio. [8] También indica que, si la clave no se encuentra en el catálogo, se debe registrar la clave "01010101". [8] En la práctica, el trabajo pesado está en mapear el SKU de la tienda contra el código de producto de CONTPAQi y su clave SAT. Esa decisión fiscal la valida tu contador; el sistema la guarda.

#### Existencias

Si vendes en tienda y en mostrador, ¿quién manda el inventario? Lo usual es que CONTPAQi sea la fuente y la tienda reciba actualizaciones periódicas. Hay que definir cada cuánto y qué pasa si se vende lo último en los dos canales a la vez.

#### Reintentos y orden de llegada

Las notificaciones fallan, se repiten o llegan desordenadas. Shopify, por ejemplo, advierte que no garantiza el orden dentro de un tema, ni entre temas distintos para el mismo recurso. [6] Por eso la integración necesita una cola, reintentos con límite y operaciones que se puedan repetir sin duplicar (idempotentes).

#### El equipo donde corre CONTPAQi

Con productos de escritorio, si el servidor se apaga, la integración se detiene. Los pedidos deben quedarse en cola y procesarse al volver, no perderse.

### Cuándo NO conviene integrar

- **Volumen bajo.** Con pocos pedidos a la semana, capturar a mano puede ser más barato que mantener una integración.
- **Catálogo sin orden.** Si los productos de la tienda y los de CONTPAQi no tienen códigos que se puedan relacionar, primero se limpia el catálogo.
- **Versión sin soporte.** Si tu versión ya no recibe actualizaciones, conviene actualizar antes de integrar.
- **Si ya vas a cambiar de sistema.** Integrar algo que vas a reemplazar en seis meses rara vez se paga. Lee [ERP o software a la medida](/es/blog/erp-o-software-a-la-medida) antes de decidir.

### Cuánto cuesta integrar CONTPAQi con tu tienda o CRM

Lo primero no cuesta: agendas un diagnóstico con uno de nuestros Project Managers y armamos la primera versión sin costo sobre tu proceso real (un flujo, por ejemplo pedido → documento), en 5 días hábiles. Si te gusta y te funciona, te damos un precio cerrado. Nuestros precios publicados (MXN, más IVA) están en [precios](/es/precios):

- **Primera versión:** $0.
- **Automatización de un proceso** (por ejemplo, pedido de la tienda → factura en CONTPAQi): **desde $15,000**.
- **Soporte mensual:** desde $2,500 al mes.

Lo que mueve el precio: cuántos canales de venta conectas, si hay CRM además de la tienda, cuántos productos hay que mapear y si hay que sincronizar existencias. Las licencias de CONTPAQi, de la tienda, del CRM y el timbrado los cobra cada proveedor y varían.

### Cómo lo hacemos: primero lo ves, después decides

El diagnóstico lo atiende uno de nuestros Project Managers. Trabajamos integraciones con Python (FastAPI) o Node y PostgreSQL para la cola y el registro de errores. Más detalle en [integraciones de sistemas, APIs y ERP](/es/integraciones-api-erp); si eres distribuidor, también en [software para distribuidores](/es/distribuidores). Si operas en la capital, el alcance local está en [desarrollo de software en CDMX](/es/desarrollo-de-software-cdmx).

1. **Diagnóstico de 15 minutos con uno de nuestros Project Managers (no es de ventas ni de precios)** para reunir lo necesario: qué producto y versión de CONTPAQi tienes, qué tienda o CRM usas y un ejemplo de pedido.
2. **Te armamos la primera versión sin costo sobre tu proceso real:** un flujo, 5 días hábiles.
3. **Tú decides.** Si no te sirve, te quedas con lo que viste y no pagas nada.
4. **Si te gusta y te funciona:** alcance por escrito, precio cerrado, construcción con pruebas, despliegue y documentación.

### Preguntas frecuentes

**¿CONTPAQi tiene API?**
Depende del producto. Los productos en la nube tienen API documentada en su portal de desarrolladores. Comercial Premium se integra con su SDK local y un servicio intermedio que expone una API.

**¿Puedo conectar Mercado Libre además de mi tienda?**
Sí, si el marketplace ofrece acceso a pedidos por API. Cada canal se suma como una fuente más hacia el mismo flujo.

**¿Se puede facturar en automático cada pedido?**
Sí, si los datos fiscales del cliente están completos y validados. Si falta algo, el sistema no timbra y avisa.

**¿Necesito cambiar de PAC o de versión?**
Normalmente no cambias de PAC. La versión sí puede importar: lo revisamos en la llamada.

**¿Trabajan con empresas fuera de la CDMX?**
Sí. Trabajamos con empresas de cualquier país, en remoto, y con visitas cuando el proyecto lo pide.

### Siguiente paso

Si hoy alguien recaptura pedidos de la tienda en CONTPAQi, vale la pena medirlo. Agenda un diagnóstico con uno de nuestros Project Managers: en 15 minutos reunimos lo necesario para armar la primera versión sin costo sobre tu proceso real, en 5 días hábiles.

**[Agenda el diagnóstico y la primera versión sin costo →](/es/agenda)**

Ver también: [lector de CFDI a Excel](/es/herramientas/cfdi-a-excel), [desarrollo de software en CDMX](/es/desarrollo-de-software-cdmx), [automatizar la facturación CFDI 4.0](/es/blog/automatizar-facturacion-cfdi-4-0), [casos de integraciones](/es/casos/integraciones) y [precios](/es/precios).

Si vendes por mayoreo, revisa también el [software para distribuidores](/es/distribuidores) y la guía de [portal de pedidos B2B con CONTPAQi o Aspel SAE](/es/blog/portal-pedidos-b2b-contpaqi-aspel-sae-distribuidoras).

Si tu ERP es SAP Business One y no CONTPAQi, lee [integración con SAP Business One](/es/blog/integracion-sap-business-one).

### Fuentes

1. CONTPAQi, base de conocimiento, "¿Cuáles son los manuales del SDK?": https://conocimiento.blob.core.windows.net/conocimiento/2026/Soporte_Tecnico/Tips_ST_75/contpaqi_comercial_premium_.htm
2. CONTPAQi, contenidos generales, "Manual de Referencia del SDK en CONTPAQi Factura Electrónica® y CONTPAQi Comercial Premium®": https://contenidos.contpaqi.com/generales
3. CONTPAQi, "CONTPAQi® Integra" (APIs de CONTPAQi Nube): https://integra.contpaqinube.com/
4. CONTPAQi, "Ficha de contenidos Comercial Start/Pro" (estructura de la base de datos): https://conocimiento.blob.core.windows.net/conocimiento/Contenidos/Fichas/Ficha_Contenidos_StartPro.pdf
5. IT Comunicación, "CONTPAQi se proyecta al futuro: Nube al 100 %, IA y una alianza para transformar a las PYMES": https://itcomunicacion.com.mx/contpaqi-se-proyecta-al-futuro-nube-al-100-ia-y-una-alianza-para-transformar-a-las-pymes/
6. Shopify, "About webhooks": https://shopify.dev/docs/apps/build/webhooks
7. Shopify, "WebhookSubscriptionTopic - GraphQL Admin": https://shopify.dev/docs/api/admin-graphql/latest/enums/WebhookSubscriptionTopic
8. SAT, "Anexo 20. Guía de llenado de los comprobantes fiscales digitales por Internet": http://omawww.sat.gob.mx/tramitesyservicios/Paginas/documentos/Anexo_20_Guia_de_llenado_CFDI.pdf

Precios del servicio: /es/precios.
