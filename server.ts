import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Store leads in memory (pre-seeded with examples for a realistic dashboard)
  const leads = [
    {
      id: "lead_1",
      name: "Somsak Dechawat",
      email: "somsak@example.com",
      phone: "081-234-5678",
      pestType: "Rats",
      address: "45 Sukhumvit Rd, Bangkok",
      message: "Hear scratching in the attic and spotted chew marks on wood. Need someone to check entry points.",
      status: "New",
      createdAt: new Date(Date.now() - 3600000 * 1.5).toISOString()
    },
    {
      id: "lead_2",
      name: "Chantana P.",
      email: "chantana@coffeeshop.co.th",
      phone: "089-876-5432",
      pestType: "Insects",
      address: "128 Nimmanahaeminda Rd, Chiang Mai",
      message: "Small ants invading our espresso bar countertop. Must be safe and pet-friendly as we have customers.",
      status: "Contacted",
      createdAt: new Date(Date.now() - 3600000 * 5).toISOString()
    },
    {
      id: "lead_3",
      name: "Richard Harrison",
      email: "richard.h@bangkokcondo.org",
      phone: "02-555-1234",
      pestType: "Termites",
      address: "Condo Tower B, Floor 12, Sathorn",
      message: "Discovered mud tubes behind the baseboard in the guest bedroom. Concerned about structural damage.",
      status: "Scheduled",
      createdAt: new Date(Date.now() - 3600000 * 24).toISOString()
    }
  ];

  // API - Get all leads
  app.get("/api/leads", (req, res) => {
    res.json(leads);
  });

  // API - Create new lead
  app.post("/api/leads", (req, res) => {
    const { name, email, phone, pestType, address, message } = req.body;
    if (!name || !email || !phone || !pestType) {
      return res.status(400).json({ error: "Missing required fields: name, email, phone, and pestType are required." });
    }
    const newLead = {
      id: "lead_" + Math.random().toString(36).substring(2, 9),
      name,
      email,
      phone,
      pestType,
      address: address || "",
      message: message || "",
      status: "New",
      createdAt: new Date().toISOString()
    };
    leads.unshift(newLead);
    res.status(201).json(newLead);
  });

  // API - Update lead status
  app.patch("/api/leads/:id", (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const leadIndex = leads.findIndex((l) => l.id === id);
    if (leadIndex === -1) {
      return res.status(404).json({ error: "Lead not found" });
    }
    if (status) {
      leads[leadIndex].status = status;
    }
    res.json(leads[leadIndex]);
  });

  // API - AI Pest Advisor using @google/genai
  app.post("/api/pest-advice", async (req, res) => {
    const { description, pestType } = req.body;
    if (!description) {
      return res.status(400).json({ error: "Please describe the pest situation." });
    }

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        console.warn("GEMINI_API_KEY environment variable is not defined.");
        return res.json({
          advice: `### 🚨 Aroimakka Pest Diagnosis: ${pestType || "General Pest"}\n\nThank you for reaching out to **Aroimakka**!\n\nHere is some professional advice to immediately manage your situation:\n\n1. **Immediate Precaution**: Keep children and pets away from active areas. Clean up any food debris, sweep crumbs, and ensure trash bins are tightly sealed.\n2. **Identify Entry Points**: Look for gaps, crevices, or cracks around windows, pipes, and baseboards. Mice can squeeze through a gap as small as a pencil!\n3. **Recommended Action**: We highly recommend booking our **"The Shield" (Quarterly Maintenance)** plan for continuous, year-round protection.\n\n*Submit the contact form below and our technician will contact you in less than 2 hours.*`,
          isMock: true
        });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `You are the lead entomologist and pest control expert at Aroimakka, a premium, trusted pest and insect control company.
The customer has encountered a pest problem.
Pest Category: ${pestType || "Unknown/General"}
Customer's description of the problem: "${description}"

Please provide professional, reassuring, and relief-oriented guidance. Your response MUST:
1. Explain what kind of pest is likely causing this and why they tend to enter human spaces.
2. Outline 3 immediate, pet-friendly, non-toxic preventative actions they can take right now.
3. Recommend the specific Aroimakka package that would resolve this:
   - "The Quick Fix" (One-Time Treatment) - Best for sudden, isolated sightings (starts at $149).
   - "The Shield" (Quarterly Maintenance) - Best for continuous protection, keeping pests away year-round (starts at $39/mo).
   - "The Fort Knox" (Commercial/Annual) - Best for business owners, restaurants, and industrial warehouses (Custom Pricing).
4. Emphasize that Aroimakka uses pet-friendly and non-toxic sprays to keep their home safe and clean.
5. Reassure them that we will eliminate the infestation fast!

Format your response in beautiful Markdown (using headings, bold key terms, and bullet lists). Use highly supportive, clean, and humble language. Avoid any system metadata or prompt leak indicators.`,
      });

      res.json({ advice: response.text });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: "Failed to generate pest advice. Please try again." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server", err);
});
