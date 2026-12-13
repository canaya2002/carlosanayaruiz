---
n: 105
title: "Chatbot de WhatsApp para empresas: qué automatizar y cuánto cuesta"
slug: "chatbot-whatsapp-empresas"
seoTitle: "Chatbot de WhatsApp para empresas: qué automatizar y costo"
description: "Chatbot de WhatsApp para empresas: qué automatizar, cómo cobra Meta por mensaje y cuánto cuesta. Te armo una versión inicial sin costo con tu proceso."
category: "Automatización"
keyword: "chatbot de WhatsApp para empresas"
tipo: "satelite"
tags: ["chatbot","whatsapp","automatización","ia","atención a clientes"]
publishedAt: "2026-11-19T14:00:00Z"
cluster: "Automatización e IA agéntica"
---

En México, buena parte de las ventas y del servicio al cliente ya pasa por WhatsApp. Por eso la pregunta no es si conviene un chatbot, sino **qué conviene que conteste el bot y qué debe resolver una persona**, y cuánto cuesta mantenerlo. Aquí va una guía con las reglas de costo de Meta (verificadas en su documentación oficial) y mis precios de referencia.

> **Oferta:** te armo una versión inicial sin costo con tu propio proceso; si te gusta y te funciona, seguimos con un precio cerrado. [Agenda 15 minutos](/es/agenda) para reunir lo necesario (no es una llamada de ventas).

### Qué es (y qué no es) un chatbot de WhatsApp para empresas

Es un sistema conectado a la **API de la plataforma de WhatsApp Business** (la Cloud API de Meta) que recibe los mensajes de tus clientes, entiende qué piden y responde o los pasa a una persona. Puede usar reglas fijas, un modelo de lenguaje (IA) o una mezcla. No es la app de WhatsApp Business que usas en tu teléfono: esa es otra cosa, sin automatización avanzada.

Un buen bot no intenta reemplazar a tu equipo. Hace tres trabajos: responde lo que bloquea la decisión, califica sin interrogar y entrega a una persona en el momento correcto. En el artículo sobre [chatbots con IA que realmente venden](/es/blog/chatbot-con-inteligencia-artificial-que-vende) explico el diseño de la conversación.

### Qué conviene automatizar

- **Preguntas repetitivas:** horarios, cobertura, requisitos, métodos de pago, estado de un pedido.
- **Agendar y reagendar** citas o llamadas.
- **Calificar prospectos:** hacer dos o tres preguntas y pasar al asesor correcto con el contexto ya capturado.
- **Avisos transaccionales:** confirmación de pedido, cambio de estado de un envío, recordatorio de cita.
- **Recolección de datos y documentos:** que el cliente mande lo necesario antes de hablar con una persona.
- **Captura en tu CRM:** que cada conversación quede registrada sin que nadie copie nada.

### Qué no conviene automatizar

- **Quejas y reclamaciones formales:** deben pasar a una persona de inmediato.
- **Cualquier dictamen final** en un asunto legal, médico o financiero: lo firma una persona.
- **Ventas grandes y consultivas:** el bot califica y agenda; el cierre es humano.
- **Respuestas sin fuente:** si la información no está en tu base de conocimiento, el bot debe decir que no sabe y escalar, no improvisar.
- **Mensajes a quien no te dio permiso.** WhatsApp exige consentimiento (opt-in), explicado más abajo.

### Cómo funciona por dentro (versión corta)

1. El cliente escribe a tu número de empresa.
2. Meta envía el mensaje a tu sistema (un webhook).
3. Tu sistema clasifica la intención, consulta tu información y decide: responder, pedir un dato o pasar a una persona.
4. La respuesta sale por la API y la conversación queda registrada en tu CRM.

Cuando un cliente escribe, se abre una **ventana de atención de 24 horas** que se reinicia con cada mensaje suyo. Dentro de ella puedes responder con mensajes libres; fuera de ella solo puedes enviar plantillas previamente aprobadas. [1] [2]

### Cuánto cuesta: las tres partes

#### 1. Lo que cobra Meta por mensaje

Meta cobra por mensaje entregado, según la categoría (marketing, utilidad, autenticación y servicio) y el país del destinatario. Esto es lo que dice su documentación oficial: [1]

- Desde el 1 de julio de 2025 el cobro es por mensaje, y solo se cobra cuando el mensaje se **entrega**.
- Los mensajes de usuarios hacia tu negocio no se cobran.
- Los mensajes de **servicio** (respuestas libres dentro de la ventana de 24 horas) vuelven a cobrarse desde el 1 de octubre de 2026, y cada número de empresa tiene **1,000 mensajes de servicio gratis al mes**; el cobro empieza en el mensaje 1,001.
- Si el cliente te escribe desde un **anuncio que abre WhatsApp**, se abre una ventana de mensajes sin costo para las categorías de marketing, utilidad, autenticación y servicio. La documentación indica que puede durar hasta 7 días.
- México tiene tarifa propia en la tabla de Meta, y desde el 1 de enero de 2026 puede consultarse y pagarse en MXN.

No pongo aquí el centavo por mensaje porque Meta actualiza su tabla con frecuencia: consúltala en su lista de tarifas vigente antes de presupuestar.

Meta también ofrece su propio agente de IA (Meta Business Agent); sus mensajes se cobran aparte por mensaje entregado, incluso dentro de la ventana gratuita de anuncios. [1]

Un detalle de política: Meta tiene una política de precios específica para **proveedores de IA** (quienes ofrecen asistentes de propósito general como producto), vigente desde el 16 de febrero de 2026 y actualizada el 12 de mayo de 2026 (quienes ofrecen asistentes de propósito general como producto). Un bot de atención para tu propio negocio es otro caso, pero revisa los términos vigentes antes de lanzar. [3]

#### 2. El modelo de IA (si lo usa)

Si el bot usa un modelo de lenguaje, cada conversación consume tokens, y el costo depende del proveedor y de qué tan largas son las conversaciones. Se controla con diseño: caché para lo que se repite, un modelo elegido según la dificultad de la tarea y un panel donde puedes leer cuánto costó cada conversación.

#### 3. El desarrollo y el mantenimiento

Mis precios de referencia en [precios](/es/precios), en MXN antes de IVA, para después de ver tu versión inicial:

| Qué | Precio |
|---|---|
| **Versión inicial con tu proceso** (un proceso, 5 días hábiles) | **$0 MXN** |
| Arranque (un proceso a mano, 7 días hábiles, precio cerrado) | $6,500 MXN + IVA |
| Automatización de un proceso | desde $15,000 MXN + IVA |
| Soporte mensual | desde $2,500 MXN/mes + IVA |

Un bot con IA, integración a tu CRM y varios flujos es más grande que un solo proceso, y el precio final se fija por escrito antes de empezar. Si usas un proveedor intermedio de WhatsApp (en lugar de conectarte directo con Meta), pregunta si cobra una mensualidad aparte.

### Permiso del cliente: el opt-in

Meta exige que obtengas el consentimiento del cliente antes de escribirle: debe saber que acepta recibir mensajes de **tu empresa**, con tu nombre claro, y cumplir con la ley aplicable. Puede obtenerse por SMS, en tu sitio web, por teléfono o en persona, entre otros métodos. [4] Esto no es asesoría legal: revisa con quien lleve tu cumplimiento.

### Ejemplo hipotético

Una empresa de servicios recibe mensajes de WhatsApp todo el día y tres personas los contestan por turnos. El bot responde las preguntas frecuentes, pide los dos datos que el asesor siempre necesita y le pasa la conversación con el resumen. Con la calculadora del sitio puedes poner tus horas, personas y costo por hora; el ahorro real se confirma midiendo, y se descuenta el mantenimiento.

Hay una ficha de este tipo en mis casos: un **CRM de ventas por WhatsApp (2025–2026)** con panel unificado de conversaciones y un agente de IA que califica prospectos y los pasa a asesores humanos (Next.js, React, LLM APIs). Por confidencialidad no publico el nombre de la empresa y el resultado de la ficha es estimado. Más en [casos de portales y plataformas](/es/casos/plataformas) y [casos de IA aplicada](/es/casos/ia-aplicada).

### Cómo trabajo: primero lo ves, después decides

1. **Llamada de 15 minutos (no es de ventas ni de precios):** me cuentas qué preguntas repiten tus clientes y me compartes lo necesario para armar tu versión inicial.
2. **Te armo una versión inicial sin costo con tu propio proceso:** un flujo de conversación (por ejemplo, las cinco preguntas más frecuentes y el paso a una persona), en cinco días hábiles.
3. **Tú decides.** Si no te sirve, te quedas con lo que viste y no pagas nada.
4. **Si te gusta y te funciona:** alcance escrito (qué contesta, qué información nunca sale hacia el modelo, en qué punto pasa a una persona) y precio cerrado.

Más sobre este enfoque: [automatización e IA para pymes](/es/automatizacion-ia).

### Preguntas frecuentes

**¿Necesito la API de WhatsApp Business o me basta la app?**
Para automatizar con un bot necesitas la API (Cloud API de Meta). La app de WhatsApp Business del teléfono no ofrece la misma automatización.

**¿El bot puede contestar con inteligencia artificial?**
Sí, con contenido controlado: solo responde con la información que tú le das, y si no la tiene, pasa a una persona.

**¿Cuánto cobra Meta?**
Cobra por mensaje entregado, según categoría y país, y hay mensajes gratis en ciertos casos (1,000 de servicio al mes por número y la ventana desde anuncios). Consulta la tarifa vigente antes de presupuestar.

**¿Cuánto tarda en estar listo?**
La versión inicial de un flujo se arma en cinco días hábiles. El plazo de la versión completa depende del alcance escrito.

**¿Puedo ver cuánto cuesta cada conversación?**
Sí: se diseña un panel de uso para leerlo, junto con la lectura de conversaciones reales para ajustar.

### Siguiente paso

Cuéntame qué le preguntan tus clientes por WhatsApp todos los días. En 15 minutos reúno lo necesario para armar tu versión inicial sin costo, con tu propio proceso; si te gusta y te funciona, seguimos con precio cerrado.

**[Agenda 15 minutos y arma tu versión inicial sin costo →](/es/agenda)**

### Fuentes

[1] Meta, "Pricing on the WhatsApp Business Platform": https://developers.facebook.com/docs/whatsapp/pricing/ (también en https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing). La página indica que refleja cambios vigentes al 1 de octubre de 2026. Verificada el 13-dic-2026.
[2] Meta, "Service messages": https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages
[3] Meta, "New pricing policy for AI Providers leveraging the WhatsApp Business Platform": https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/ai-providers
[4] Meta, "Get opt-in for WhatsApp": https://developers.facebook.com/documentation/business-messaging/whatsapp/getting-opt-in
Precios del servicio: /es/precios. Caso "CRM de ventas por WhatsApp": /es/casos (ficha en el listado). La empresa de servicios del ejemplo es hipotética.
