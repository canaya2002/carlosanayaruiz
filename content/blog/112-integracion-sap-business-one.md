---
n: 112
title: "Integración con SAP Business One: opciones, tiempos y costos"
slug: "integracion-sap-business-one"
seoTitle: "Integración SAP Business One: opciones, tiempos y costos"
description: "Integración con SAP Business One vía Service Layer o DI API: primera versión sin costo, casos típicos, tiempos y precios publicados en MXN + IVA."
category: "Desarrollo"
keyword: "integración sap business one"
tipo: "satelite"
tags: ["sap business one","integraciones","api","portal de clientes","dashboards"]
publishedAt: "2026-10-26T14:00:00Z"
cluster: "Desarrollo full-stack moderno"
---
La integración con SAP Business One se hace, en la mayoría de los casos nuevos, con el **Service Layer**, una API REST basada en OData; la **DI API** (basada en COM) sigue existiendo para complementos que corren en Windows junto al sistema. Lo que define tu caso es qué quieres conectar (una tienda, un portal, un tablero) y si el trabajo le toca a tu partner SAP o a un integrador. En este artículo explico las opciones técnicas, cuándo conviene cada quien, tres casos típicos, cómo se manejan los tiempos y qué cuesta.

> **Oferta:** te armo una versión inicial sin costo con tu propio proceso; si te gusta y te funciona, seguimos con un precio cerrado. [Agenda 15 minutos](/es/agenda) para reunir lo necesario (no es una llamada de ventas).

*Aclaración: no soy partner de SAP. Me conecto a SAP Business One con las interfaces que SAP documenta públicamente. Licencias, configuración del sistema y soporte del ERP los da tu partner.*

### Cómo se vende y se soporta SAP Business One

Esto importa para entender quién hace qué. SAP indica que SAP Business One se vende, se implementa y se soporta a través de su red de partners. [5] Tu partner tiene la relación de licencias, instala, configura y da soporte. Un integrador como yo construye lo que está alrededor: el portal, la conexión con la tienda, el tablero.

### Las opciones técnicas de integración

**Service Layer (REST/OData).**

Es la vía que uso por defecto. SAP lo describe como una API REST que permite consumir datos de SAP Business One siguiendo los estándares OData. [1] Un detalle de versión que hay que revisar: según la referencia oficial, a partir de SAP Business One FP 2405, OData Versión 3 está obsoleta y OData Versión 4 es el protocolo principal soportado en Service Layer. [2] En la práctica, OData v4 se usa en la ruta `/b1s/v2`; `/b1s/v1` (OData v3) sigue disponible por compatibilidad. [3]

Otros puntos útiles: Service Layer soporta HTTPS por defecto, [3] y las respuestas vienen paginadas. Según la guía oficial de SAP, el tamaño de página por defecto es de 20 registros y se puede ajustar por petición o en la configuración. [6] Además, Service Layer acepta peticiones por lotes en el endpoint `$batch`, útil para enviar varias operaciones en una sola llamada. [6] Si no se maneja la paginación, el portal «pierde» datos sin que nadie lo note.

**DI API (COM).**

La documentación de administración de SAP describe la DI API como una API basada en COM y un archivo DLL que permite a los complementos acceder y usar los objetos de negocio de SAP Business One. [4] Sirve para complementos (add-ons) que corren en Windows. Para conectar una aplicación web o una tienda en la nube, el Service Layer suele ser más directo.

**Base de datos: SQL Server o SAP HANA.**

SAP Business One tiene una versión para Microsoft SQL Server y otra para SAP HANA, y SAP publica una guía de administración para cada una. [6] Leer de la base de datos puede servir para reportes, con permiso de tu partner y sin escribir nunca directo: escribir por fuera de las interfaces oficiales se salta las reglas del sistema.

### Tabla: qué quieres hacer → qué vía conviene

| Qué quieres | Vía recomendada | Quién lo hace normalmente |
|---|---|---|
| Configurar módulos, usuarios, licencias | Configuración del sistema | Tu partner SAP |
| Un campo o pantalla adicional dentro de SAP | Add-on con DI API / UI API | Tu partner o un desarrollador de add-ons |
| Portal de clientes que lee pedidos y facturas | Service Layer (lectura) | Integrador |
| Tienda en línea → órdenes de venta en SAP | Service Layer (escritura con validaciones) | Integrador, coordinado con tu partner |
| Tablero de ventas, cartera e inventario | Service Layer o réplica de lectura | Integrador |
| Migración de datos de otro sistema | Herramientas de importación del ERP | Tu partner |

### Partner SAP o integrador: cuándo pedir a cada uno

**Pide a tu partner** lo que vive dentro de SAP: configuración, permisos, licencias, actualizaciones de versión, cambios en procesos estándar y add-ons dentro de la interfaz del ERP.

**Pide a un integrador** lo que vive fuera de SAP y se conecta: portales para clientes o proveedores, cotizadores, apps de campo, tableros, conexión con tienda en línea, CRM o pagos.

Lo ideal es que ambos se hablen. Yo pido un usuario técnico con permisos mínimos y un ambiente de pruebas, y coordino con tu partner cualquier cambio que toque al ERP.

### Tres casos típicos

**1. Portal de clientes que lee pedidos y facturas.** Tus clientes entran, ven el estado de sus pedidos, descargan facturas y consultan su saldo. El portal solo lee del Service Layer y guarda en caché lo que no cambia seguido, para no cargar al ERP. Es lo que hago en [portales de clientes](/es/portal-de-clientes).

**2. Tienda en línea → órdenes de venta.** Cada pedido de la tienda se convierte en orden de venta en SAP Business One. El trabajo fino está en validar el cliente, mapear el SKU al código de artículo y no duplicar órdenes si la tienda manda el aviso dos veces.

**3. Tablero de indicadores.** Ventas por vendedor, cliente y producto, cartera vencida e inventario, en un solo lugar y actualizado sin exportar a Excel. Lo explico en [dashboards a la medida](/es/dashboards).

### Tiempos: qué sí puedo decirte

No prometo el plazo de un proyecto completo antes de conocer tu instalación. Lo que sí está definido:

- **Versión inicial sin costo:** un proceso, 5 días hábiles, con tus datos de ejemplo.
- **Arranque:** 7 días hábiles, precio fijo.
- **El resto** se escribe en el alcance, con fechas por entregable, después de ver tu versión de SAP, tu Feature Pack, los permisos disponibles y si existe ambiente de pruebas.

Lo que más alarga una integración no es el código: es esperar accesos, usuarios técnicos y respuestas del partner. Por eso lo pido el primer día.

### Cuánto cuesta una integración con SAP Business One

Lo primero no cuesta: te armo una versión inicial sin costo con tu propio proceso. Si te gusta y te funciona, te doy alcance por escrito y precio cerrado. Mis precios publicados (MXN, más IVA), en [precios](/es/precios):

- **Primera versión:** $0.
- **Arranque:** $6,500, precio fijo, 7 días hábiles.
- **Automatización de un proceso** (por ejemplo, tienda → orden de venta): **desde $15,000**.
- **Tablero de indicadores:** desde $25,000.
- **Portal de clientes o cotizador en línea:** desde $45,000.
- **Soporte mensual:** desde $2,500 al mes.

**Lo que no está en mis precios:** licencias de SAP Business One, usuarios adicionales, hosting del ERP y horas de tu partner. Eso lo cobra el partner o el proveedor correspondiente, y varía; pídelo por escrito.

### Cuándo NO conviene integrar (o no conmigo)

- **Si lo que necesitas es configuración dentro de SAP.** Eso es trabajo de tu partner.
- **Si tu versión está por actualizarse.** Mejor integrar después de la actualización, sobre todo si la actualización te permite pasar a /b1s/v2 (OData v4).
- **Si no hay acceso a un ambiente de pruebas ni a un usuario técnico.** Sin eso, no escribo en producción.
- **Si el volumen es mínimo.** Pocas órdenes al mes se capturan más barato a mano.
- **Si los datos maestros están desordenados.** Primero se limpian artículos y clientes.

### Cómo lo hago: primero lo ves, después decides

Lo dirijo yo (PMP y Scrum Master). Uso Python (FastAPI) o Node para la integración, PostgreSQL para caché y bitácora de errores, y Next.js con TypeScript para portales y tableros. Más detalle en [integraciones de sistemas, APIs y ERP](/es/integraciones-api-erp).

1. **Llamada de 15 minutos (no es de ventas ni de precios)** para reunir lo que necesito: versión de SAP Business One, base de datos (SQL Server o HANA), qué quieres conectar y quién es tu partner.
2. **Te armo una versión inicial sin costo con tu propio proceso:** un proceso, cinco días hábiles.
3. **Tú decides.** Si no te sirve, te quedas con lo que viste y no pagas nada.
4. **Si te gusta y te funciona:** alcance por escrito, precio cerrado, construcción con pruebas, despliegue y documentación.

### Preguntas frecuentes

**¿Eres partner de SAP?**
No. Me conecto con las interfaces que SAP documenta (Service Layer y DI API). Las licencias y la configuración del ERP las da tu partner.

**¿Funciona igual con SQL Server y con HANA?**
El Service Layer es el mismo enfoque en ambos. Ojo: según la guía de SAP, en Windows (versión SQL Server) corre a partir de SAP Business One 10.0 PL01 [6]; si tu instalación es anterior, lo revisamos con tu partner. Lo demás son detalles de instalación y, si se leen datos directo, la sintaxis de las consultas.

**¿El portal puede escribir en SAP o solo leer?**
Las dos cosas. Empiezo leyendo; la escritura (pedidos, por ejemplo) se agrega con validaciones y reglas que acordamos con tu partner.

**¿Afecta el rendimiento de SAP?**
Si se diseña bien, no debería: paginación, caché y consultas acotadas. Se mide en pruebas antes de salir a producción.

**¿Trabajas con empresas fuera de México?**
Sí. Atiendo empresas en todo México y en otros países, de forma remota y con visitas cuando el proyecto lo pide.

### Siguiente paso

Si tienes SAP Business One y alguien recaptura pedidos o arma reportes a mano, en 15 minutos reúno lo necesario para armar tu versión inicial sin costo.

**[Agenda 15 minutos y arma tu versión inicial sin costo →](/es/agenda)**

Ver también: [cómo integrar CONTPAQi con tu tienda en línea o tu CRM](/es/blog/integrar-contpaqi-tienda-en-linea-crm), [ERP o software a la medida](/es/blog/erp-o-software-a-la-medida) y [portal de clientes](/es/portal-de-clientes).

### Fuentes

1. SAP Learning, "Introducing Service Layer API Terms and Documentation": https://learning.sap.com/courses/leveraging-the-sap-business-one-service-layer/introducing-service-layer-api-terms-and-documentation
2. SAP Help Portal, "Service Layer API Reference": https://help.sap.com/doc/056f69366b5345a386bb8149f1700c19/10.0/en-US/Service%20Layer%20API%20Reference.html
3. SAP Help Portal, "Consuming SAP Business One Service Layer": https://help.sap.com/docs/SAP_BUSINESS_ONE/f110a154dd0f4c20bf7f3ebca9eeb794/44fda5d585e94b0bbd9d711584db0b96.html
4. SAP Help Portal, "Administrator's Guide SAP Business One 10.0, version for SAP HANA": https://help.sap.com/doc/4e7c047f2c9e4cbe97800ffaf7b68f8e/10.0/en-US/B1_for_SAP_HANA_Admin_Guide.pdf
5. SAP Support, "SAP Business One support": https://support.sap.com/en/offerings-programs/support-small-medium-enterprises/business-one.html
6. SAP Help Portal, "Working with SAP Business One Service Layer" (User Guide 10.0): https://help.sap.com/doc/fc2f5477516c404c8bf9ad1315a17238/10.0/en-US/Working_with_SAP_Business_One_Service_Layer.pdf

Precios del servicio: /es/precios.
