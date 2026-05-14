import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema } from "@shared/schema";
import { sendQuoteEmail, sendContactEmail, sendCareerEmail, sendBrochureEmail } from "./email";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      const submission = await storage.createContactSubmission(validatedData);
      
      // Send email notification
      try {
        await sendContactEmail({
          name: validatedData.name,
          email: validatedData.email,
          phone: validatedData.phone,
          company: validatedData.company || undefined,
          message: validatedData.message,
        });
      } catch (emailError) {
        console.error("Failed to send contact email:", emailError);
      }
      
      res.status(201).json({ success: true, id: submission.id });
    } catch (error) {
      console.error("Contact form submission error:", error);
      res.status(400).json({ success: false, error: "Invalid form data" });
    }
  });

  app.get("/api/contact", async (_req, res) => {
    try {
      const submissions = await storage.getContactSubmissions();
      res.json(submissions);
    } catch (error) {
      console.error("Error fetching contact submissions:", error);
      res.status(500).json({ success: false, error: "Failed to fetch submissions" });
    }
  });

  app.post("/api/quote", async (req, res) => {
    try {
      const { tireType, company, name, email, phone, additionalInfo } = req.body;
      
      if (!tireType || !company || !name || !phone) {
        return res.status(400).json({ success: false, error: "Missing required fields" });
      }

      // Send email notification
      await sendQuoteEmail({
        tireType,
        company,
        name,
        email: email || '',
        phone,
        additionalInfo,
      });
      
      res.status(201).json({ success: true, message: "Quote request sent successfully" });
    } catch (error) {
      console.error("Quote form submission error:", error);
      res.status(500).json({ success: false, error: "Failed to send quote request" });
    }
  });

  app.post("/api/career", async (req, res) => {
    try {
      const { name, phone, email, address, city, state, zipCode, howHeard, dateOfApplication, startDate } = req.body;
      
      if (!name || !phone || !email) {
        return res.status(400).json({ success: false, error: "Missing required fields" });
      }

      // Send email notification
      await sendCareerEmail({
        name,
        phone,
        email,
        address,
        city,
        state,
        zipCode,
        howHeard,
        dateOfApplication,
        startDate,
      });
      
      res.status(201).json({ success: true, message: "Application submitted successfully" });
    } catch (error) {
      console.error("Career form submission error:", error);
      res.status(500).json({ success: false, error: "Failed to submit application" });
    }
  });

  app.post("/api/brochure", async (req, res) => {
    try {
      const { name, email } = req.body;
      if (!name || !email) {
        return res.status(400).json({ success: false, error: "Name and email are required" });
      }

      const proto = req.headers["x-forwarded-proto"] || req.protocol;
      const host = req.headers["x-forwarded-host"] || req.get("host");
      const siteUrl = `${proto}://${host}`;

      await sendBrochureEmail({ name, email }, siteUrl);
      res.status(200).json({ success: true });
    } catch (error) {
      console.error("Brochure email error:", error);
      res.status(500).json({ success: false, error: "Failed to send brochure" });
    }
  });

  return httpServer;
}
