// server/api/order.ts
import twilio from "twilio";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  if (!body.message) {
    throw createError({
      statusCode: 400,
      message: "Recipient and message required",
    });
  }

  const { twilioAccountSid, twilioAuthToken, twilioWhatsappNumber } =
    useRuntimeConfig(event);
  console.log("twilioAccountSid", twilioAccountSid);
  console.log("twilioAuthToken", twilioAuthToken);
  console.log("twilioWhatsappNumber", twilioWhatsappNumber);

  // init twilio client
  const client = twilio(twilioAccountSid, twilioAuthToken);

  try {
    const response = await client.messages.create({
      from: twilioWhatsappNumber, // Twilio sender
      to: `whatsapp:+233208232081`, // Customer number
      body: body.message, // Message content
    });

    return { success: true, sid: response.sid };
  } catch (error: any) {
    console.error("Twilio error:", error);
    throw createError({ statusCode: 500, message: error.message });
  }
});

// Sendchamp API

// export default defineEventHandler(async (event) => {
//   const body = await readBody(event);
//   const { message } = body;
//   const { sendchampApiKey } = useRuntimeConfig(event);

//   console.log("sendchampApiKey", sendchampApiKey);
//   console.log("message", message);

//   // Send message via Sendchamp API
//   const res = await fetch(
//     "https://api.sendchamp.com/api/v1/whatsapp/message/send",
//     {
//       method: "POST",
//       headers: {
//         Authorization: `Bearer ${sendchampApiKey}`,
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         sender: "+233208232081", // Bakery WhatsApp number
//         recipient: "+233208232081", // Bakery WhatsApp number
//         message: message,
//         type: "text",
//       }),
//     }
//   );

//   const data = await res.json();
//   if (res.ok) {
//     return { success: true, data };
//   } else {
//     throw createError({
//       statusCode: res.status,
//       statusMessage: res.statusText,
//       data: data,
//     });
//   }
// });
