---
n: 106
title: "¿ERP o software a la medida? Cómo decidir según tu operación"
slug: "erp-o-software-a-la-medida"
seoTitle: "ERP o software a la medida: cómo decidir según tu operación"
description: "¿ERP o software a la medida? Señales, costos totales, opción intermedia y tabla de decisión. Primera versión sin costo con tu proceso real."
category: "Desarrollo"
keyword: "erp o software a la medida"
tipo: "satelite"
tags: ["erp","software a la medida","integraciones","desarrollo","costos"]
publishedAt: "2026-11-09T14:00:00Z"
cluster: "Desarrollo full-stack moderno"
---
Si tu operación funciona como la de casi todas las empresas de tu giro, te conviene un ERP. Si lo que te hace diferente es justo un proceso que ningún ERP resuelve bien, te conviene software a la medida. Y muchas veces lo más sensato es combinar los dos: el ERP para contabilidad, inventario y facturación, y un módulo a la medida conectado para lo que es tuyo. En este artículo te explico cómo decidir entre ERP o software a la medida: las señales de cada camino, cómo se ve la opción intermedia, qué costos totales conviene sumar y una tabla para ubicar tu caso.

> **Oferta:** te armo una versión inicial sin costo con tu propio proceso; si te gusta y te funciona, seguimos con un precio cerrado. [Agenda 15 minutos](/es/agenda) para reunir lo necesario (no es una llamada de ventas).

### La pregunta real no es «ERP contra a la medida»

Un ERP es un paquete. Trae procesos estándar ya pensados: contabilidad, compras, ventas, inventario, nómina. Tú adaptas tu forma de trabajar al sistema. El software a la medida va al revés: se construye alrededor de tu proceso.

El error más común es comparar el costo de la licencia contra el costo del desarrollo. La comparación que sirve es otra: **cuánto te cuesta en total cada camino y qué tan bien cubre tu operación real**. Un ERP barato que obliga a tu equipo a trabajar en Excel por fuera no salió barato. Un sistema a la medida que reinventa la contabilidad tampoco.

### Los ERP más comunes en México, en corto

No te doy precios de licencias. Los pone cada fabricante o su distribuidor, y cambian. Lo que sí importa es cómo se venden y qué tan fácil es conectarlos:

- **SAP Business One.** Según SAP, SAP Business One se vende, se implementa y se soporta a través de su red de partners. [3] Eso significa que la licencia y la implementación pasan por un partner.
- **Odoo.** Tiene dos ediciones: Community, de código abierto, y Enterprise, que requiere suscripción.
- **CONTPAQi.** Tiene una línea de escritorio y otra en la nube. Según su base de conocimiento, los productos con SDK son Comercial Premium, Factura Electrónica y Contabilidad/Bancos; Nóminas no tiene SDK. [5]
- **Aspel.** Muy extendido en pymes para contabilidad, facturación y nómina. Qué tan conectable es depende del producto y la versión: hay que revisarlo caso por caso.
- **Microsoft Dynamics 365 Business Central.** Publica una API REST; por ejemplo, su documentación muestra cómo crear un objeto de pedido de venta en Dynamics 365 Business Central
 por API. [4]

Aclaro algo: no soy partner de SAP, Odoo, CONTPAQi ni Microsoft. Me conecto a estos sistemas por los medios que cada fabricante documenta.

### Señales de que te conviene un ERP

- Tus procesos son estándar para tu industria: compras, ventas, inventario, cuentas por cobrar.
- Necesitas contabilidad, facturación CFDI y nómina con soporte del fabricante cuando cambian las reglas.
- Vas a crecer en usuarios y sucursales, y quieres un sistema que ya trae permisos, auditoría y reportes básicos.
- No tienes (ni quieres tener) a alguien que mantenga software propio.
- Tu diferencia frente a la competencia no está en cómo procesas pedidos, sino en otra cosa: precio, servicio, producto.

### Señales de que te conviene software a la medida

- Tu proceso clave no existe en ningún ERP o existe a medias: un cotizador con reglas propias, un flujo de aprobaciones de obra, una logística de rutas muy tuya.
- Tu equipo ya trabaja «por fuera» del ERP: hojas de cálculo, WhatsApp, correos con adjuntos.
- Necesitas que tus clientes o proveedores entren a ver información (un portal), y el ERP no lo ofrece o lo ofrece a un costo por usuario que no cuadra.
- Quieres una experiencia simple para gente que no es de oficina: vendedores en campo, operadores, técnicos.
- Pagas módulos completos del ERP para usar 10 % de ellos.

### La opción intermedia: ERP + módulo a la medida conectado

En la práctica, es la que más recomiendo. El ERP sigue siendo la **fuente de verdad** de lo fiscal y contable: clientes, productos, facturas, inventario. El módulo a la medida resuelve el proceso que te distingue y se comunica con el ERP por su API, su SDK o una exportación confiable.

Ejemplos típicos:

- Un portal de clientes que lee pedidos, facturas y saldos del ERP.
- Un cotizador con tus reglas de precio que, al aprobarse, crea el pedido en el ERP.
- Una app de campo que registra entregas y actualiza el estado en el ERP.
- Un tablero que junta el ERP con el CRM y la tienda en línea.

Antes de diseñar, hay que confirmar que tu plan y tu versión permiten conectarse. Un ejemplo de por qué importa: en Odoo, según la documentación de Odoo que cita una guía de integración, el acceso a datos por la API externa solo está disponible en sus planes Custom; en One App Free y Standard no hay API externa. [2] Y Odoo avisa que las APIs XML-RPC y JSON-RPC se retirarán en Odoo Online 21.1 (invierno de 2027) y en Odoo 22 (otoño de 2028), con la API externa JSON-2 como reemplazo. [1] Una integración bien hecha considera eso desde el inicio.

Si quieres ver cómo trabajo estas conexiones, está en [integraciones de sistemas, APIs y ERP](/es/integraciones-api-erp). Si usas CONTPAQi, hay una guía específica para [integrarlo con tu tienda en línea o tu CRM](/es/blog/integrar-contpaqi-tienda-en-linea-crm).

### Tabla de decisión: tu caso → qué conviene

| Tu caso | Qué conviene | Por qué |
|---|---|---|
| Procesos estándar, poca gente, sin sistema hoy | ERP | Resuelve contabilidad y facturación desde el día uno |
| Ya tienes ERP y tu equipo trabaja en Excel por fuera | ERP + módulo a la medida | Conservas lo fiscal; digitalizas lo que falta |
| Necesitas portal para clientes o proveedores | ERP + portal conectado | El ERP no suele estar pensado para usuarios externos |
| Tu proceso central es único (cotizador, obra, rutas) | A la medida, conectado al ERP para lo fiscal | Lo que te distingue no cabe en un paquete |
| Usas 10 % de un ERP caro | Evaluar un ERP más simple + módulo a la medida | Pagas por lo que usas |
| Startup con modelo de negocio aún cambiando | Ni ERP grande ni sistema grande: algo mínimo | Primero estabiliza el proceso |

### Costos totales: lo que cobra el fabricante vs lo que cuesta desarrollar

**Del lado del ERP** suma: licencias o suscripciones (las cobra el fabricante o su distribuidor y varían por usuarios y módulos), la implementación del partner, las personalizaciones, el hosting si aplica, la capacitación y las actualizaciones de versión. Pide todo eso por escrito; la licencia sola no es el costo.

**Del lado a la medida** suma: el desarrollo, el hosting (casi siempre bajo), el soporte mensual y los ajustes cuando cambia tu proceso o cambian las reglas del SAT.

**En la opción intermedia** pagas el ERP (lo que ya pagas) más el módulo y su conexión.

### Cuánto cuesta el camino a la medida o la opción intermedia

Lo primero no cuesta: te armo una versión inicial sin costo con tu propio proceso, en 5 días hábiles. Si te gusta y te funciona, te doy alcance por escrito y precio cerrado. Mis precios publicados (MXN, más IVA) están en [precios](/es/precios):

- **Primera versión:** $0.
- **Arranque:** $6,500, precio fijo, 7 días hábiles: un proceso manual, su mapa y el primer pedazo funcionando.
- **Automatización de un proceso:** desde $15,000.
- **Tablero de indicadores:** desde $25,000.
- **Portal de clientes o cotizador en línea:** desde $45,000.
- **Soporte mensual:** desde $2,500 al mes.

Las licencias del ERP no están incluidas: las cobra el fabricante o su partner.

### Cuándo NO conviene software a la medida

- **Si tu proceso es estándar.** Rehacer contabilidad, nómina o facturación desde cero rara vez tiene sentido. Usa un ERP.
- **Si el proceso cambia cada semana.** Primero se estabiliza; luego se programa.
- **Si nadie en tu empresa va a ser dueño del sistema.** Todo software necesita a alguien que decida qué se cambia.
- **Si el problema es de datos sucios.** Un sistema nuevo sobre un catálogo de clientes con errores solo mueve el error de lugar.
- **Si buscas ahorrar la licencia del ERP construyendo uno propio.** Casi nunca sale más barato a mediano plazo.

### Ejemplo hipotético: Acme Industrial

*Ejemplo ilustrativo; la empresa y los datos son ficticios.* Acme Industrial usa un ERP para facturar e inventario. Sus vendedores cotizan en Excel con reglas de descuento por volumen y por familia de producto. Cada cotización aprobada se recaptura en el ERP.

Opciones: (a) cambiar de ERP buscando uno con cotizador, (b) programar todo a la medida, (c) un cotizador a la medida que lee precios y existencias del ERP y, al aprobarse, crea el pedido ahí. La (c) conserva lo fiscal donde está, elimina la recaptura y se puede probar con una versión inicial antes de comprometer nada.

### Cómo lo hago: primero lo ves, después decides

Cada proyecto lo dirijo yo (PMP y Scrum Master). Construyo la interfaz con Next.js y TypeScript, y el servidor con Python (FastAPI) o Node sobre PostgreSQL. Más detalle en [desarrollo web y software a la medida](/es/desarrollo-web).

1. **Llamada de 15 minutos (no es de ventas ni de precios)** para reunir lo que necesito: qué ERP usas, qué proceso te duele y un ejemplo de tus datos.
2. **Te armo una versión inicial sin costo con tu propio proceso:** un proceso, cinco días hábiles.
3. **Tú decides.** Si no te sirve, te quedas con lo que viste y no pagas nada.
4. **Si te gusta y te funciona:** alcance por escrito, precio cerrado, construcción con pruebas, despliegue y documentación.

### Preguntas frecuentes

**¿Tengo que cambiar de ERP para tener algo a la medida?**
Normalmente no. Si tu ERP tiene API, SDK o una exportación confiable, el módulo se conecta a lo que ya tienes.

**¿El software a la medida reemplaza al ERP?**
En la mayoría de los casos, no debería. Lo complementa. Reemplazarlo solo tiene sentido si usas muy poco del ERP y lo fiscal se resuelve de otra forma.

**¿Qué pasa si mi ERP no tiene API?**
Se evalúan alternativas: SDK local, lectura de base de datos o archivos de importación. Te digo cuál es viable y cuál no antes de construir.

**¿Eres partner de algún ERP?**
No. Me conecto con los medios documentados por cada fabricante. Licencias y soporte del ERP los da su fabricante o partner.

**¿Atiendes empresas fuera de la Ciudad de México?**
Sí, en todo México y en otros países. El trabajo es remoto, con videollamadas, y hay visitas presenciales cuando el proyecto lo pide.

### Siguiente paso

Si dudas entre ERP o software a la medida, lo más barato es probar con tu proceso real antes de firmar nada. En 15 minutos reúno lo necesario para armar tu versión inicial sin costo.

**[Agenda 15 minutos y arma tu versión inicial sin costo →](/es/agenda)**

Ver también: [integraciones con ERP](/es/integraciones-api-erp), [portal de clientes](/es/portal-de-clientes) y [precios](/es/precios).

### Fuentes

[1] Odoo, "External RPC API — Odoo 19.0 documentation": https://www.odoo.com/documentation/19.0/developer/reference/external_rpc_api.html
[2] Apideck, "How to Integrate with the Odoo API (JSON-2 and XML-RPC)" (cita la referencia de API de Odoo sobre planes Custom): https://www.apideck.com/blog/how-to-integrate-with-the-odoo-api
[3] SAP Support, "SAP Business One support": https://support.sap.com/en/offerings-programs/support-small-medium-enterprises/business-one.html
[4] Microsoft Learn, "Create salesOrders - Business Central": https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/api-reference/v2.0/api/dynamics_salesorder_create
[5] CONTPAQi, base de conocimiento, "¿Cuáles son los manuales del SDK?": https://conocimiento.blob.core.windows.net/conocimiento/2026/Soporte_Tecnico/Tips_ST_75/contpaqi_comercial_premium_.htm
Precios del servicio: /es/precios.
