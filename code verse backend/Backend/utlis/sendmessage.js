const twilio = require("twilio");

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

const sendMessage = async (to, message, type = "sms") => {
  try {
    if (!to || !message) {
      throw new Error("Both 'to' and 'message' are required");
    }

    let toNumber = type === "whatsapp" ? `whatsapp:${to}` : to;

    const sentMessage = await client.messages.create({
      body: message,
      from:
        type === "whatsapp"
          ? process.env.TWILIO_WHATSAPP_NUMBER
          : process.env.TWILIO_SMS_NUMBER,
      to: toNumber,
    });

    return {
      success: true,
      to,
      type,
      sid: sentMessage.sid,
      status: sentMessage.status,
    };
  } catch (error) {
    console.error("Twilio Error:", error);
    return { success: false, to, type, error: error.message };
  }
};

const sendWhatsAppMessage = async (to, message) => {
  try {
    const whatsappNumber = `whatsapp:${to}`;

    const sentMessage = await client.messages.create({
      body: message,
      from: process.env.TWILIO_WHATSAPP_NUMBER,
      to: whatsappNumber,
    });

    return { success: true, sid: sentMessage.sid };
  } catch (error) {
    console.error("Twilio WhatsApp Error:", error);
    return { success: false, error: error.message };
  }
};

module.exports = { sendMessage, sendWhatsAppMessage };
