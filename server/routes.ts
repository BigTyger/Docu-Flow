import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { contactFormSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/contact", async (req, res) => {
    try {
      const result = contactFormSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          success: false, 
          error: "Invalid form data",
          details: result.error.flatten().fieldErrors 
        });
      }

      const { name, address, message, phone, email } = result.data;
      
      const botToken = process.env.TELEGRAM_BOT_TOKEN;
      const chatId = process.env.TELEGRAM_CHAT_ID;

      if (!botToken || !chatId) {
        console.error("Telegram credentials not configured");
        return res.status(500).json({ 
          success: false, 
          error: "Contact service temporarily unavailable" 
        });
      }

      const telegramMessage = `
New Contact Form Submission

Name: ${name}
Email: ${email}
Phone: ${phone}
Address: ${address}

Message:
${message}
      `.trim();

      const telegramResponse = await fetch(
        `https://api.telegram.org/bot${botToken}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text: telegramMessage,
            parse_mode: "HTML",
          }),
        }
      );

      if (!telegramResponse.ok) {
        console.error("Telegram API error:", await telegramResponse.text());
        return res.status(502).json({ 
          success: false, 
          error: "Failed to send message. Please try again." 
        });
      }

      return res.status(200).json({ success: true });
    } catch (error) {
      console.error("Contact form error:", error);
      return res.status(500).json({ 
        success: false, 
        error: "An unexpected error occurred" 
      });
    }
  });

  return httpServer;
}
