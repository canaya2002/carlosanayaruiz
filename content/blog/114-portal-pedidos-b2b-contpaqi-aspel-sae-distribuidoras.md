---
n: 114
title: "Portal de pedidos B2B conectado a CONTPAQi o Aspel SAE para distribuidoras"
slug: "portal-pedidos-b2b-contpaqi-aspel-sae-distribuidoras"
seoTitle: "Portal de pedidos B2B con CONTPAQi o Aspel SAE: guía"
description: "Cómo conectar un portal de pedidos B2B con CONTPAQi o Aspel SAE: precios por cliente, existencias, crédito y qué revisar antes de cotizar en tu distribuidora."
category: "Desarrollo"
keyword: "portal de pedidos b2b contpaqi aspel sae"
tipo: "satelite"
tags: ["portal b2b","contpaqi","aspel sae","distribuidoras","pedidos"]
publishedAt: "2026-12-30T04:10:11Z"
cluster: "Desarrollo full-stack moderno"
---
Un portal de pedidos B2B deja que tus clientes de mayoreo consulten su catálogo, vean sus precios y armen el pedido sin llamar. Conectado a CONTPAQi o Aspel SAE, ese pedido llega a tu sistema sin que nadie lo vuelva a capturar. Esta guía explica cómo funciona la conexión, qué hay que revisar en tu instalación y por dónde empezar si diriges una distribuidora en México.

> **Oferta:** armo una primera versión sin costo con un pedido de tu operación, en 5 días hábiles. [Agenda 15 minutos](/es/agenda) y revisamos tu proceso.

*Este texto es informativo. No somos partner ni distribuidores de CONTPAQi ni de Aspel. Las licencias y el soporte del sistema los da el fabricante o su distribuidor.*

### El problema que resuelve

El pedido llega por WhatsApp, por correo o en una llamada. Alguien pregunta por la clave correcta, revisa la lista de precios, consulta existencias y captura todo en el sistema. Si el cliente cambia una partida, se repite la vuelta. En temporada alta, la captura se vuelve el cuello de botella y los errores se descubren en el almacén.

Con un portal, el cliente elige productos de un catálogo que ya tiene las claves correctas. Tu equipo revisa las excepciones y surte.

### Qué debe hacer un portal de mayoreo

- **Precio por cliente.** Cada cuenta ve su lista, sus descuentos y sus condiciones.
- **Existencias con contexto.** Disponible, por llegar o sobre pedido, según lo que tu operación pueda sostener.
- **Pedido recurrente.** Repetir el anterior y ajustar cantidades.
- **Reglas de venta.** Mínimos, múltiplos de empaque y productos restringidos.
- **Crédito.** Mostrar saldo y mandar a autorización los pedidos que rebasan el límite.
- **Estado del pedido.** Recibido, autorizado, surtido y entregado.
- **Documentos.** Facturas y complementos para descargar.

La primera versión puede cubrir solo las primeras tres. El resto se agrega cuando los clientes ya la usan.

### Cómo se conecta con CONTPAQi

La vía depende del producto. CONTPAQi documenta un SDK para Comercial Premium y Factura Electrónica [1], que corre en el equipo donde está instalado el sistema. En ese caso, el portal habla con un servicio intermedio y ese servicio usa el SDK para crear el documento. Para sus productos en la nube, CONTPAQi ofrece un portal de APIs [2].

El detalle por producto está en la guía para [integrar CONTPAQi con tu tienda en línea o tu CRM](/es/blog/integrar-contpaqi-tienda-en-linea-crm). El esquema es el mismo: cambia la tienda por el portal.

### Cómo se conecta con Aspel SAE

Aquí conviene revisar la instalación antes de prometer una vía. Las preguntas que hay que contestar son:

1. ¿Qué versión de SAE tienen y está actualizada?
2. ¿Dónde vive la base de datos y quién tiene acceso?
3. ¿Qué opciones de importación de documentos ofrece esa versión?
4. ¿Qué personalizaciones hay en campos, listas de precios o almacenes?

Leer catálogo, precios y existencias suele ser la parte sencilla. Escribir pedidos pide más cuidado: hay que usar una vía que respete las reglas del sistema y confirmarla con quien le da soporte. Si no hay una forma segura, el portal puede generar un archivo de importación que tu equipo revisa y carga. Se pierde inmediatez y aun así desaparece la recaptura.

### Tabla: qué dato vive en cada lado

| Dato | Dónde manda | Qué hace el portal |
|---|---|---|
| Clientes y condiciones | ERP | Los lee y da acceso por cuenta |
| Productos y claves | ERP | Los lee; puede agregar fotos y descripción |
| Precios y descuentos | ERP | Los aplica según el cliente |
| Existencias | ERP | Las muestra con la hora de la última lectura |
| Pedido en proceso | Portal | Lo guarda hasta que se confirma |
| Pedido confirmado | ERP | Lo envía y conserva el folio |
| Factura | ERP | La muestra para descarga |

Con esa división, tu contabilidad y tu facturación siguen trabajando donde siempre.

### Los riesgos que se resuelven antes de programar

**Pedidos duplicados.** Si se corta la conexión a mitad del envío, el portal tiene que reintentar sin crear dos documentos. Cada pedido lleva un identificador único que se revisa antes de escribir.

**El servidor apagado.** Si el sistema está en un equipo de la oficina, habrá momentos sin conexión. Los pedidos esperan en una fila y se envían cuando vuelve.

**Existencias atrasadas.** Dos clientes pueden pedir la última caja. Decide desde el principio si el portal aparta producto, si solo informa o si el almacén confirma.

**Precios mal capturados.** El portal va a mostrar lo que hay en el sistema. Revisa listas y descuentos antes de abrirlo a clientes.

**Vendedores que se sienten desplazados.** Asigna cada cuenta a su vendedor y dale visibilidad de los pedidos. El portal le quita captura y le deja tiempo para vender.

### Por dónde empezar

1. Elige una línea de producto y un grupo pequeño de clientes que ya piden seguido.
2. Junta sus últimos pedidos, tal como llegaron.
3. Marca qué se tuvo que corregir y por qué.
4. Confirma producto, versión y acceso a tu sistema.
5. Prueba con esos clientes antes de abrirlo a los demás.

### Cuándo conviene esperar

Si tienes pocos clientes que piden una vez al mes, una hoja de pedido bien hecha alcanza. Si vas a cambiar de ERP pronto, espera a tener el nuevo. Y si cada cliente negocia el precio en cada pedido, primero hay que definir las reglas.

### Cuánto cuesta

La primera versión no tiene costo. Un portal de clientes o cotizador en línea parte de $45,000 MXN más IVA según los [precios publicados](/es/precios), y el monto final depende de la conexión con tu sistema, de las reglas de precio y del número de tipos de usuario. La cifra se cierra por escrito antes de construir.

### Preguntas frecuentes

**¿El portal reemplaza a CONTPAQi o a Aspel SAE?**
No. Tu sistema conserva clientes, precios, inventario y facturación. El portal toma el pedido y se lo entrega.

**¿Se puede conectar con cualquier versión de Aspel SAE?**
Hay que revisarlo. Depende de la versión, de dónde está la base de datos y de qué opciones de importación tiene. Se confirma antes de cotizar.

**¿Mis clientes tienen que instalar algo?**
No. Entran desde el navegador, en computadora o celular, con su cuenta.

**¿Qué pasa con los clientes que prefieren WhatsApp?**
Pueden seguir escribiendo. Tu vendedor captura ese pedido en el mismo portal y todo llega al sistema por una sola vía.

**¿Necesito cambiar mi facturación?**
No. La factura se emite desde tu sistema actual, con la configuración que ya tienes.

### Siguiente paso

Manda un pedido reciente, sin datos sensibles, y dinos qué sistema usas. [Escríbelo por WhatsApp](https://wa.me/525569201203?text=Hola%20Carlos%2C%20tengo%20una%20distribuidora%20y%20quiero%20un%20portal%20de%20pedidos.%20Usamos%20el%20sistema%3A) o agenda la llamada.

**[Agenda 15 minutos →](/es/agenda)**

Ver también: [software para distribuidores](/es/distribuidores), [portal de clientes](/es/portal-de-clientes) e [integraciones con API y ERP](/es/integraciones-api-erp).

### Fuentes

1. CONTPAQi, base de conocimiento, "¿Cuáles son los manuales del SDK?": https://conocimiento.blob.core.windows.net/conocimiento/2026/Soporte_Tecnico/Tips_ST_75/contpaqi_comercial_premium_.htm
2. CONTPAQi, "CONTPAQi® Integra" (APIs de CONTPAQi Nube): https://integra.contpaqinube.com/

Precios del servicio: /es/precios.
