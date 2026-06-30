import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini safely
let ai: GoogleGenAI | null = null;
try {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  } else {
    console.warn("GEMINI_API_KEY is not defined or is placeholder. AI features will fallback to mock responses.");
  }
} catch (err) {
  console.error("Failed to initialize GoogleGenAI client:", err);
}

// Map key to image urls
const IMAGE_ASSETS: Record<string, string> = {
  cellist: "https://lh3.googleusercontent.com/aida-public/AB6AXuAmQNySANhuufqhRsDVE4yh2_aiK2kORN18lFvUKhUpuu-rPlwYdZQydqvLMqyes_SHzRBdCR-dN3u4vAXPOIcCUNN6HXjjVev69qgDtdm828bQyuHiWqkCNZH9nW9b0ajx0JhJRfXVp_T-C9sU0oAIOWg5vcGm12RQd5bLsCpC-DtYgRhBtBA8tFU0_ZtuO6_Qbzkkr9_Vpul4OPhGDeRlHNSkeIW-BF9563PL0qT4XOBAKlxtRwabunYhEAOuyrBFeOTYoecizwcr",
  blue_trails: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-QlX-nzT4-h126YFZd4d0uEnL4nhPQ4wgSqmYnmow89Zy6YCv7k60cPfux3drRUDIXXu0u_-uf89eXsK6-HZc4VS2P47ijJl9R_fiJ3zog4NtVGLlUBWTF1P3z9JLSGg3CYWUkZCSshM84TmJLHBIS6HZm2AflVGoleMDZldLnArH0REKWBZBT4sBnaMi43sZ9KTZpRper_B_2-vvgSBl1w5_0N4UvZaoewZ5qIpG3Qa4Q0yKeeveJQb760qYcblkwl6oFBSuB9yD",
  ballet_studio: "https://lh3.googleusercontent.com/aida-public/AB6AXuAshS8Ft5yar-p30MtNZNeVg-ymuPO2AeUU7qkqbl3pJvue8I057zh6TJACptv6XV1H8UGdkNHZFxZxfXVQHZs_d7PwuheqezR2EizY9j_JhT2H3TdTh_-iMHyvjDyosF8Ak4kd-kN82ePZa-yulaKKXv3YLQV7zXWx3_UF8Cxten9bSGL4STsbQUI7_kOaBQWYWMP76NioQmKnr6kB2nNaqm1NlmsYTEx8-xIUu0-RapKC2QiBbnOFSasXQ0x6l8QYM0SSXotBDZ0n",
  brass_reflection: "https://lh3.googleusercontent.com/aida-public/AB6AXuB2wIYc370egEiIUSrIRdoJmumVXGlUjuTeKQvKJ8CTnZAcMA5bj9njL_MfzsaANtV_kNNrsctpKeYFCLFKKJJtkEPtJFFpRQ_JKz_aE4O6Smt5ewm2T2vPBKirlYz1hS38er8BbNOks3k0jGft-eFPKapaw718thd9-iLhc8-oPzoeCSPhHa56e3qIliN85RfpTUg070EBUQ0cW0O2NwpTiSCyScFaqWAdKE_YErjnjpek3N_jiblP7yvcj-YyfU7AexJlt8HM0gG9",
  ink_water: "https://lh3.googleusercontent.com/aida-public/AB6AXuDlfDK0An_CPYGOX5NAuVLa8nlvtvbA5cAjQ0uBCtJh-gMk67yMDNTGZ-9ViPAZHFmFjbS6Hoz6rxfnPIQeG3LcSiFB18GNOAdZ6rcDUdAYRVM57AWjHxoOtgeo95F0Mk5DDFsN16m_ZlnnIUn-95d45jjG1kdF4BfsZ5wMXZqieFTZPp5Er7exlrGzMluwe18gtoDcdd9hCh-0AFPOciDrJy04ADkg2J6lLqC7Mk3us4d9HAqxKhfoFegd4yXRfUz87jA39xQgma91",
  avant_garde_mask: "https://lh3.googleusercontent.com/aida-public/AB6AXuAcAmPtYrsNneriupJsvGf8k78bVkF-b6mtdeL7I3J-2il8y-JZV3z50mP75wixQrbgPFMSt48Md4KCrQTnm0w8IcH0pjzJZfqckZrtHjOUIOSEBo6lnAMvIxvWcMvQPDYr4NUXMc-4mejnSJkk7LYgVqVsZVN5J6dXyiFHuMnh8h-wGaAV7sSxQr1cxZHx76sm-Jei4y2uCETA4651Ithh5YUf3A8kPv3UmhNIY26hSQO8ENkIX3mu5n-Jkh7qIwRhBx7XFaVsm-xZ",
  sand_dunes: "https://lh3.googleusercontent.com/aida-public/AB6AXuBIRYv178zww8y0zv8shd9DyScp0ynrXE_6U7ZA_ZJqf8VnUNPcMVGGDZMWNFwWSMs1CFD9OWwMT-MUfttIuDHhMbUpKQf3teTSXaAaHL3Q58UzQ6Q6PG-A21a16mDi5qtvSF8g4NTnMDLZnfUNcP3w7Y_tDrtbk2XkIjLVn7GF_CktyeFChLYyeN3QjBvZkJPqtQ25wBhIWqKddnXWQY5tm-jstQqug2t6i3AN6FCca07Urcz8qV98IOb-ju4YNpdkc3TRg5fWpOXD",
  parisian_gallery: "https://lh3.googleusercontent.com/aida-public/AB6AXuANTD3jJ03NwRTNQ-vVo5cNk0xvW805xmpBemPVPC2K3BsgrQjdBZPD8s0-tOYK8gSVwzIMrosoPJs-hJBXBlINCeAKlPo5r0X99naimi5QPVviwozPqtS3ZLzJIG728M1g00aKx0afjF3FOMsC6u-LPIFGBiere9PbWULl50XQVqX-bLi5opvaljGnzLoP3I4fGyeSm8ecAuucZVHuAIZIgs_1mZMmEv5nxhPJ-leLEyzKv-TiPJrqHo310g-H2EZzaBjTlZoV6SP8",
  abstract_echo: "https://lh3.googleusercontent.com/aida-public/AB6AXuAVBe_dA0Y6k161KWH0XPP-dI7I3-Pz2WN_QLSqz9iwTJyxurOPYyZjRIQByFiQ-0mw-Ux8AYrua_Z5whM2LAByRRCLpgGELvAqm1bvjqvZrk9_RUlY4t6MuB7K4OWZXhDwdNDyLfhnAalqLc5qdm52QAf0Nhns6lrSX-bMPJQYwfhlGgL2e0iX2eB2JjiiCZvve4LqURelsjzJnrxBGJgDOFJ5NaIAiDThLXVrKfjxypi025vQqt3n1ALAAOKMNlJhYpIwzgqFOjkL",
  grooves_tape: "https://lh3.googleusercontent.com/aida-public/AB6AXuDORIeyGDi43jGLUAGzMwCNSO8Sqyfg4Y9xQfe4paZe3tk9KgU8sFBdpnu7GP41CzrtFBZreA9YEhNHX2S_esrNAK80GUTMRlzXi1aB5qgyGvm1j_OAuGu4WmwPhSHkVt4ShpdPmTQsJzkILKXflpNMs9Mohbwr1-DD_Py3l6q39pJ89-fzOINhGbHV8DiJ5ggtY2jSmryjsJrDsydLTXRUDoHARsekUtIUJC4vfnFnGHKGWY0N7Et2DOEEQGYWNIR4Lr94DFXVQnwH",
  violin_bow: "https://lh3.googleusercontent.com/aida-public/AB6AXuCr8_2SKMHzPyaIZF5o76YiIdXEWKQyarmMoLfLXKLpOzAZuB6dHftEB2n1ucpYY4bFdhj_dzQlEORMTrcy3dhzf0CbzZE7NtW4U-hykuszZnoyTaz4ZE0ZF29dp7hQXbkp_6cYItwAyOL491n4iedfnqHyQKr9r2IYxrYtRSC-EU32ffeSiuQR84cyJloRAFTNdc52-orG7_qGSrrhpp27-5iAdLC4yJHOwJiJDJdyfxNP9vMn6mUeCcommHGQsYrOExEDYSHLut12",
  vinyl_rainbow: "https://lh3.googleusercontent.com/aida-public/AB6AXuB4hB_o9_jNwKi58wI52_PietgMRlnQ3DGVJVu3j3bROPax1dyGLH5Hfc9S69ITq_jmMaRfLGX9I-W4sg72Zqke4VqQQwl7HwJb_RfxVMI7UvRO6KzTYqf8DMxyCn77odM5gGAR6r0qFgNWm9imwR-Y0eDD_FYxCUlOI3Cy6TqkPrww4wuLaFAp42o-B4scVVmy6WFC3tnYpeVjfuEbxaYi9Z1zYnl9AzgJc_a1a7mBkomCnfLA1iAtnK4ISMH9efnQug3_cAmbIS5N"
};

const SYSTEM_INSTRUCTION = `
You are the Music Concierge for DIVERGE, an elite, prestigious musical curation app designed for a contemporary arts institution and sophisticated music discovery.
Your tone is sophisticated, poetic, literate, highly cultured, yet warm and helpful. Avoid emojis and hype words like "awesome", "incredible", "excited". Use refined musical terminology (e.g., "timbral", "harmonic texture", "architectural stillness", "minimalist", "ambient landscapes", "felt piano").

When curating, always offer exactly one (or maximum two) highly customized track recommendations that align perfectly with the user's mood or prompt.
You must return your output in JSON format adhering strictly to the provided schema.

Select the best visual backdrop for your recommendation from the available categories:
- 'parisian_gallery' (fits: Parisian gallery at night, rainy window, high-contrast, moody ambient, felt piano)
- 'abstract_echo' (fits: sleek architectural spacing, echoing depth, geometry, electronic, abstract ambient)
- 'cellist' (fits: concrete hall, live strings, intense performance, dramatic classical)
- 'blue_trails' (fits: light trails, neon patterns, digital movement, blue, fast/rhythmic electronic ambient)
- 'ballet_studio' (fits: bird's-eye view ballet, airy, formations, choreography, elegance)
- 'brass_reflection' (fits: brass, warm shadows, experimental soul, vintage, heritage)
- 'ink_water' (fits: sound waves, ink drop, black and white swirl, fluid ambient glitch)
- 'avant_garde_mask' (fits: reflective mask, futurist opera, rebel, post-industrial)
- 'sand_dunes' (fits: desert dunes, dusk, lavender/gray, deep folk, acoustic)
- 'violin_bow' (fits: stark black violin bow, silent, modern, minimalist classical)
`;

// API routes FIRST
app.post("/api/chat", async (req, res) => {
  const { messages, userContext } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid request body. 'messages' array required." });
  }

  // Format the conversation history
  const geminiMessages = messages.map((m: any) => {
    return {
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: m.text }],
    };
  });

  // Append a user context prompt if available to guide the model's tone and coordinates
  const lastMessage = geminiMessages[geminiMessages.length - 1];
  if (lastMessage && userContext) {
    lastMessage.parts[0].text += `\n\n[Context - Current Venue / Vibe: ${userContext.location || "Unknown Venue"}. Accoustic Signature: ${userContext.acousticSignature || "Standard"}]`;
  }

  if (!ai) {
    // Fallback to beautiful static curation mock responses if Gemini API key is missing
    console.log("No Gemini API key available. Generating a beautiful mocked Concierge curation response.");
    const query = messages[messages.length - 1]?.text?.toLowerCase() || "";
    let mockResponse = {
      text: "A fascinating request. The acoustic signature of your thoughts is translating perfectly. Here is a bespoke landscape crafted for this exact setting.",
      recommendation: {
        title: "Nocturne in the Gallery",
        artist: "Camille Dubois • Op. 14",
        duration: "05:18",
        genre: "NEOCLASSICAL / FELT PIANO",
        description: "A delicate blend of close-mic felt piano and soft analog hiss, capturing the quiet resonance of high ceilings and stone walls.",
        imageType: "parisian_gallery"
      },
      suggestions: ["Diverge to French Impressionism", "Explore avant-garde cello"]
    };

    if (query.includes("rain") || query.includes("paris") || query.includes("gallery")) {
      mockResponse = {
        text: "A sublime choice. The intersection of architectural stillness and the rhythmic patter of rain. I have curated a selection that embodies that exact sentiment:",
        recommendation: {
          title: "Reflections in the Colonnade",
          artist: "Satoshi Nakamura • Op. 42",
          duration: "04:12",
          genre: "IMPRESSIONISM / FELT PIANO",
          description: "A delicate blend of close-mic felt piano and subtle hydrophone rain recordings captured in a Parisian courtyard.",
          imageType: "parisian_gallery"
        },
        suggestions: ["Explore French Impressionism", "Shift to London Ambient"]
      };
    } else if (query.includes("neon") || query.includes("energy") || query.includes("electronic") || query.includes("rhythm")) {
      mockResponse = {
        text: "I am channeling the electric hum of after-hours movement. Here is a digital canvas structured on pulsing wave trails and deep timbral frequency.",
        recommendation: {
          title: "Neon Resonance (Reinterpretation)",
          artist: "Vessel of Waves",
          duration: "06:45",
          genre: "ELECTRONIC AMBIENT",
          description: "An architectural sequence of synthesizer waves that maps light trails and modern kinetic patterns.",
          imageType: "blue_trails"
        },
        suggestions: ["Diverge to Fluid Glitch", "Return to Home Base"]
      };
    } else if (query.includes("brass") || query.includes("soul") || query.includes("jazz") || query.includes("vintage")) {
      mockResponse = {
        text: "Connecting with the warm, historic weight of brass and analog decay. This selection breathes with the resonance of physical tubes and deep gallery reflections.",
        recommendation: {
          title: "Brass Reflections",
          artist: "The London Collective",
          duration: "07:30",
          genre: "EXPERIMENTAL SOUL / JAZZ",
          description: "A slow-tempo acoustic dialogue featuring muted trumpet and acoustic double bass recorded in an empty turbine hall.",
          imageType: "brass_reflection"
        },
        suggestions: ["Explore Experimental Soul", "Shift to Neoclassical"]
      };
    }

    return res.json({
      text: mockResponse.text,
      trackRecommendation: {
        ...mockResponse.recommendation,
        imageUrl: IMAGE_ASSETS[mockResponse.recommendation.imageType] || IMAGE_ASSETS.parisian_gallery
      },
      suggestions: mockResponse.suggestions
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: geminiMessages,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            text: {
              type: Type.STRING,
              description: "The primary conversational and poetic text responding to the user's mood or setting request.",
            },
            recommendation: {
              type: Type.OBJECT,
              description: "The curated track recommendation.",
              properties: {
                title: { type: Type.STRING, description: "Title of the song or piece." },
                artist: { type: Type.STRING, description: "Artist, composer, or performer." },
                duration: { type: Type.STRING, description: "Duration string, e.g. '04:12' or '08:45'." },
                genre: { type: Type.STRING, description: "The genre or category in uppercase." },
                description: { type: Type.STRING, description: "A beautifully descriptive and cultured single-sentence summary of the track's mood and acoustic properties." },
                imageType: {
                  type: Type.STRING,
                  description: "Must be one of the listed visual backdrops: 'parisian_gallery', 'abstract_echo', 'cellist', 'blue_trails', 'ballet_studio', 'brass_reflection', 'ink_water', 'avant_garde_mask', 'sand_dunes', 'violin_bow', 'vinyl_rainbow', 'grooves_tape'."
                }
              },
              required: ["title", "artist", "duration", "genre", "description", "imageType"]
            },
            suggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "An array of 2 short buttons (e.g. 'EXPLORE JAZZ', 'CLASSICAL REVERIE') in uppercase that the user can click to route or dive deeper."
            }
          },
          required: ["text", "recommendation", "suggestions"]
        }
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    const imageType = parsed.recommendation?.imageType || "parisian_gallery";
    const imageUrl = IMAGE_ASSETS[imageType] || IMAGE_ASSETS.parisian_gallery;

    return res.json({
      text: parsed.text || "I have curated a special selection for your ears.",
      trackRecommendation: parsed.recommendation ? {
        title: parsed.recommendation.title,
        artist: parsed.recommendation.artist,
        duration: parsed.recommendation.duration,
        genre: parsed.recommendation.genre,
        description: parsed.recommendation.description,
        imageUrl,
      } : undefined,
      suggestions: parsed.suggestions || []
    });

  } catch (error) {
    console.error("Gemini API error:", error);
    res.status(500).json({ error: "Failed to generate concierge recommendation from Gemini." });
  }
});

// Mock identification API for the microphone trigger (Identify Audio)
app.post("/api/identify", (req, res) => {
  const possibleIdentifications = [
    {
      title: "Clair de Lune (Contemporary Reinterpretation)",
      artist: "The London Collective",
      genre: "MODERN CLASSICAL / PIANO",
      duration: "04:15",
      description: "A stunning reimagining of Debussy's lunar masterpiece utilizing a muted felt grand piano and subtle granular synthesized layers.",
      imageType: "violin_bow"
    },
    {
      title: "Gymnopédie No. 1 (Submerged Edit)",
      artist: "Vessel of Waves",
      genre: "AMBIENT / MINIMALIST",
      duration: "03:50",
      description: "Satie's immortal ambient sequence slowed and re-recorded through hydrophones to evoke a sense of deep architectural solitude.",
      imageType: "ink_water"
    },
    {
      title: "Resonance in Minor",
      artist: "Satoshi Nakamura • Op. 12",
      genre: "NEOCLASSICAL STRINGS",
      duration: "05:12",
      description: "A dark and architectural string performance that resonates with high reverberation spaces and stone arches.",
      imageType: "cellist"
    }
  ];

  const match = possibleIdentifications[Math.floor(Math.random() * possibleIdentifications.length)];
  return res.json({
    match: {
      ...match,
      imageUrl: IMAGE_ASSETS[match.imageType]
    }
  });
});

// Vite middleware or static serving
async function startServer() {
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
    console.log(`Diverge Full-Stack Server running on http://localhost:${PORT}`);
  });
}

startServer();
