---
n: 41
title: "Atención a clientes por WhatsApp con IA: arquitectura real"
slug: "whatsapp-business-api-ia-atencion-clientes"
description: "Cómo montar atención al cliente por WhatsApp con IA: WhatsApp Business API, plantillas, ventana de 24 horas y escalamiento a humano."
category: "Automatización"
keyword: "whatsapp business api ia"
tipo: "satelite"
tags: ["whatsapp","atención a clientes","ia","integraciones"]
---

**Automatizar la atención por WhatsApp exige entender tres reglas de la plataforma que definen toda la arquitectura: la ventana de 24 horas, las plantillas aprobadas y la calidad de tus mensajes.** Este artículo explica cada una, cómo las diseñamos y cuándo pasar la conversación a una persona.

Ignorar cualquiera de las tres es cómo se bloquean los envíos.

> **Oferta:** la primera versión de tu proceso la construimos sin costo, en 5 días hábiles; el precio cerrado solo se habla si te gusta. [Agenda 15 minutos](/es/agenda) para reunir lo necesario (no es una llamada de ventas).

---

### Las tres reglas que definen el diseño

**1. La ventana de servicio de 24 horas.**
Cuando un usuario te escribe o te llama, empieza un temporizador de 24 horas, la «ventana de servicio al cliente», que se reinicia si vuelve a escribir. Mientras está abierta puedes responderle con mensajes libres; cuando se cierra, **solo puedes enviar plantillas previamente aprobadas**. [1] No hay forma de rodear esto.

Consecuencia de arquitectura: el sistema debe saber en todo momento si la ventana está abierta para cada contacto, y decidir el tipo de mensaje en función de eso.

**2. Plantillas aprobadas para mensajes iniciados por el negocio.**
Las plantillas son el único tipo de mensaje que se puede enviar fuera de la ventana de servicio. [2] Cada una se revisa de forma automática al crearla o editarla y solo puede enviarse si su estado es «aprobada»; ese estado puede cambiar después según el uso y las opiniones de los usuarios. [2] Se clasifican por categoría (marketing, utilidad y autenticación) y la categoría influye en lo que cobra Meta. [2][5]

Consecuencia: planeamos las plantillas desde el inicio del proyecto. Descubrir que hace falta una plantilla el día del lanzamiento es un retraso evitable.

**3. Calidad de los mensajes.**
Fuera de la ventana de servicio, Meta limita a cuántos contactos distintos puede escribir tu negocio en un periodo móvil de 24 horas, y una de las vías para subir ese límite exige enviar con plantillas de alta calidad. [3] Los envíos mal segmentados ponen en riesgo justo eso.

Consecuencia: **la calidad no es una métrica de marketing, es un límite operativo.** Un envío masivo mal segmentado puede dejarte con menos capacidad de la que necesitas.

---

### La arquitectura

```
Usuario escribe por WhatsApp
        ↓
[Webhook] → recibe y responde 200 INMEDIATAMENTE
        ↓
[Cola] → procesa de forma asíncrona
        ↓
[Identificación] → ¿contacto conocido? ¿conversación en curso?
        ↓
[Clasificador] → intención, urgencia, sentimiento
        ↓
[¿Escalar a humano?] ── sí ──→ [Bandeja de agentes] + notificación
        ↓ no
[Generador con RAG] → respuesta con catálogo/políticas propias
        ↓
[Envío] → registro en CRM + actualización de ventana
```

**El detalle que rompe implementaciones:** si tu servidor no contesta a Meta con un 200, Meta vuelve a enviar el aviso con menor frecuencia cada vez, hasta por 7 días, y esos reintentos pueden generar avisos duplicados. [4] Por eso nosotros respondemos el webhook de inmediato y procesamos la respuesta de IA aparte: recibimos, encolamos, respondemos y procesamos.

---

### Idempotencia: obligatoria, no opcional

Los avisos se reintentan y pueden llegar repetidos. [4] Vas a recibir el mismo mensaje más de una vez.

```ts
export async function POST(req: Request) {
  const cuerpo = await req.json()
  const mensaje = extraerMensaje(cuerpo)

  if (mensaje) {
    // Clave única del mensaje: si ya existe, se ignora
    await db.mensajeRecibido.upsert({
      where: { wamid: mensaje.id },
      create: { wamid: mensaje.id, payload: cuerpo, estado: 'pendiente' },
      update: {},   // Ya procesado: no hacer nada
    })

    await cola.enviar({ nombre: 'whatsapp/mensaje', datos: { wamid: mensaje.id } })
  }

  return new Response('OK', { status: 200 })
}
```

Sin esto, un cliente puede recibir la misma respuesta más de una vez.

---

### Cuándo escalar a un humano

Estas condiciones las dejamos codificadas, no al criterio del modelo. Son nuestras reglas de diseño, no una norma de la plataforma:

- **Petición explícita.** "Quiero hablar con una persona" se respeta de inmediato, sin insistir ni intentar retener.
- **Intención de compra clara.** No dejamos que un bot cierre una venta consultiva.
- **Frustración detectada.** Repetición de la misma pregunta, mayúsculas, groserías.
- **Reclamación formal o mención de temas legales.**
- **Varios turnos sin resolver.** Se acabó el intento. El número de turnos lo acordamos contigo en el alcance.
- **Fuera de la base de conocimiento.** Si la respuesta no está en tus documentos, no se inventa: se escala.

Y el traspaso debe ser limpio: el agente humano recibe el historial completo, no empieza preguntando "¿en qué le puedo ayudar?".

---

### Manejo de la ventana de 24 horas

```ts
async function responder(contactoId: string, texto: string) {
  const ventana = await obtenerVentana(contactoId)

  if (ventana.abierta) {
    return enviarMensajeLibre(contactoId, texto)
  }

  // Fuera de ventana: solo plantilla aprobada
  return enviarPlantilla(contactoId, 'seguimiento_conversacion', {
    parametros: [nombreContacto],
  })
}
```

**Diseñamos las plantillas pensando en reabrir la conversación**, no en vender. Una plantilla de utilidad que informa del estado de un trámite suele tener mejor recepción que una promocional, y cuida la calidad de tus envíos.

---

### Cumplimiento: la parte que no puedes saltarte

**Consentimiento previo.** Necesitas que el usuario haya aceptado recibir mensajes por este canal, con registro de cuándo y cómo lo dio. La ley mexicana de protección de datos personales en posesión de particulares regula tanto el consentimiento como el aviso de privacidad. [6] La validación legal de tu caso es de tu abogado.

**Aviso de privacidad.** Debe declarar el tratamiento de datos por este canal y las finalidades reales. [6]

**Baja simple.** Un mecanismo claro para dejar de recibir mensajes, respetado de inmediato. Ignorar una baja es la vía rápida a los reportes.

**Declarar que es un asistente automatizado.** No finjas ser humano: se descubre y destruye la confianza.

**Retención de conversaciones.** Define cuánto tiempo guardas los mensajes y por qué. Los historiales de WhatsApp contienen datos personales.

*Este texto es informativo y no es asesoría legal.*

---

### Métricas que importan

| Métrica | Por qué importa |
|---|---|
| Tiempo hasta primera respuesta útil | No solo hasta primera respuesta |
| Tasa de escalamiento | Muy baja puede significar que estás atrapando gente |
| Estado y calidad de tus plantillas | Es un límite operativo, vigílalo a diario |
| Tasa de bloqueo y reporte | Señal temprana de que algo va mal |
| Leads calificados por cada 100 conversaciones | La métrica de negocio real |
| Tasa de resolución sin escalar, **medida por satisfacción posterior** | No basta con no escalar: hay que resolver |

---

### Errores frecuentes

**Enviar promociones masivas sin segmentar.** El camino más rápido a perder capacidad de envío.

**Procesar la IA dentro del webhook.** Reintentos y mensajes duplicados.

**No manejar los estados de entrega.** Necesitas saber si el mensaje se entregó, se leyó o falló.

**Un solo número para todo.** Si mezclas soporte, ventas y cobranza en el mismo número, el volumen de reportes de un área afecta a las demás.

**No probar el flujo de baja.** Es el que más rápido genera reportes si falla.

---

### Preguntas frecuentes

**¿Puedo usar WhatsApp Business normal en vez de la API?**
Para volúmenes pequeños y atención manual, sí. Para automatización, integración con sistemas y varios agentes, necesitas la API.

**¿Cuánto cuesta?**
Meta cobra por mensaje, no por conversación: desde el 1 de julio de 2025 cobra solo los mensajes del negocio hacia el usuario, solo cuando se entregan, y la tarifa depende de la categoría del mensaje y del país. [5] Verifica las tarifas vigentes en la página de Meta: cambian con cierta frecuencia.

**¿Cuánto tarda montarlo?**
Depende de tu caso: verificación del negocio, aprobación de plantillas, desarrollo e integración con tus sistemas. Las verificaciones y aprobaciones de Meta dependen de un tercero y suelen ser el camino crítico, no el código. Las fechas por entregable se escriben en el alcance antes de empezar.

---

### Cómo lo hacemos: primero lo ves, después decides

La consultoría de Carlos Anaya Ruiz construye integraciones y automatizaciones con IA con alcance, fechas y precio por escrito. Yo dirijo cada proyecto (PMP y Scrum Master).

1. **Llamada de 15 minutos con uno de nuestros Project Managers (no es de ventas ni de precios)** para reunir lo necesario: cómo atiendes hoy a tus clientes y qué preguntas se repiten.
2. **Construimos una primera versión sin costo con tu propio proceso:** un proceso, cinco días hábiles.
3. **Tú decides.** Si no te sirve, te quedas con lo que viste y no pagas nada.
4. **Si te gusta:** alcance por escrito, precio cerrado, construcción con pruebas, despliegue y documentación.

### Siguiente paso

Si quieres ver cómo se vería esto en tu operación, la primera versión de tu proceso la construimos sin costo, en 5 días hábiles; el precio cerrado solo se habla si te gusta.

**[Agenda 15 minutos y arma tu primera versión sin costo →](/es/agenda)**

### Fuentes

1. Meta for Developers, "Send messages" (ventana de servicio al cliente de 24 horas): https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages
2. Meta for Developers, "Template fundamentals" (plantillas, revisión y estado): https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview
3. Meta for Developers, "Messaging limits": https://developers.facebook.com/documentation/business-messaging/whatsapp/messaging-limits
4. Meta for Developers, "WhatsApp webhooks" (fallas de entrega y reintentos): https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/overview
5. Meta for Developers, "Pricing on the WhatsApp Business Platform": https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing
6. Cámara de Diputados, Ley Federal de Protección de Datos Personales en Posesión de los Particulares (nueva ley, DOF 20-03-2025): https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf

Precios del servicio: /es/precios.
