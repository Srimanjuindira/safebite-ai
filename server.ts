import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { dbService } from './src/db/db-service';

dotenv.config();

const app = express();
const PORT = 3000;

// Body parsing with increased payload limits for images
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));

// Initialize SafeBite AI backend engine with telemetry headers
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
let geminiInitError: string | null = null;

if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'safebite-ai',
        },
      },
    });
    console.log('SafeBite AI backend system: Gemini SDK initialized.');
  } catch (err: any) {
    geminiInitError = err?.message || String(err);
    console.error('Error initializing Gemini SDK:', geminiInitError);
  }
  if (!ai) {
    console.log('Gemini appears configured but failed to initialize. Falling back to local analyzer.');
  }
} else {
  console.log('Gemini API key missing or default. Safe fallback mode enabled.');
}

// Helper to perform resilient Gemini generation with model fallback cascaded
async function generateContentWithFallback(params: {
  contents: any;
  config?: any;
}) {
  if (!ai) {
    throw new Error('Gemini client not initialized');
  }
  try {
    return await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      ...params,
    });
  } catch (err: any) {
    console.warn(`Primary model gemini-3.5-flash failed during execution: ${err.message || err}. Cascading fallback to gemini-3.1-flash-lite...`);
    return await ai.models.generateContent({
      model: 'gemini-3.1-flash-lite',
      ...params,
    });
  }
}

// ----------------------------------------------------
// API ROUTES
// ----------------------------------------------------

// Health Check API
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    aiEngineActive: !!ai,
    geminiConfigured: !!apiKey && apiKey !== 'MY_GEMINI_API_KEY',
    geminiInitError: geminiInitError,
    fallbackMode: !ai,
  });
});

// --- USER PROFILE ENDPOINTS ---
app.get('/api/profile', async (req, res) => {
  const email = (req.query.email as string) || 'srimanjuindira@gmail.com';
  try {
    const profile = await dbService.getUserProfile(email);
    res.json(profile);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/profile', async (req, res) => {
  const email = req.body.email || 'srimanjuindira@gmail.com';
  const profileData = req.body.profile;
  try {
    const updated = await dbService.updateUserProfile(email, profileData);
    res.json({ success: true, profile: updated });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// --- FAMILY ACCOUNTS ENDPOINTS ---
app.get('/api/family', async (req, res) => {
  const email = (req.query.email as string) || 'srimanjuindira@gmail.com';
  try {
    const members = await dbService.getFamilyMembers(email);
    res.json(members);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/family', async (req, res) => {
  const email = req.body.email || 'srimanjuindira@gmail.com';
  const memberData = req.body.member;
  try {
    const newMember = await dbService.addFamilyMember(email, memberData);
    res.json({ success: true, member: newMember });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/family/:id', async (req, res) => {
  const email = (req.query.email as string) || 'srimanjuindira@gmail.com';
  const memberId = req.params.id;
  try {
    const success = await dbService.deleteFamilyMember(email, memberId);
    res.json({ success });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// --- SCANS HISTORY ENDPOINTS ---
app.get('/api/scans', async (req, res) => {
  const email = (req.query.email as string) || 'srimanjuindira@gmail.com';
  try {
    const history = await dbService.getScanHistory(email);
    res.json(history);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/scans', async (req, res) => {
  const email = req.body.email || 'srimanjuindira@gmail.com';
  const { scan } = req.body;
  try {
    const saved = await dbService.saveScanResult(email, scan);
    res.json({ success: true, scan: saved });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/scans/:id', async (req, res) => {
  const email = (req.query.email as string) || 'srimanjuindira@gmail.com';
  const scanId = req.params.id;
  try {
    const success = await dbService.deleteScanResult(email, scanId);
    res.json({ success });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// --- REAL-TIME NOTIFICATIONS ENDPOINTS ---
app.get('/api/notifications', async (req, res) => {
  const email = (req.query.email as string) || 'srimanjuindira@gmail.com';
  try {
    const notifs = await dbService.getNotifications(email);
    res.json(notifs);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/notifications', async (req, res) => {
  const email = req.body.email || 'srimanjuindira@gmail.com';
  const { title, message, type } = req.body;
  try {
    const newNotif = await dbService.createNotification(email, title, message, type || 'info');
    res.json({ success: true, notification: newNotif });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/notifications/:id/read', async (req, res) => {
  const email = req.body.email || 'srimanjuindira@gmail.com';
  const notifId = req.params.id;
  try {
    const success = await dbService.markNotificationRead(email, notifId);
    res.json({ success });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// --- RECALL ALERTS ENDPOINTS ---
app.get('/api/recalls', async (req, res) => {
  try {
    const alerts = await dbService.getRecallAlerts();
    res.json(alerts);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/recalls', async (req, res) => {
  const { alert } = req.body;
  try {
    const created = await dbService.createRecallAlert(alert);
    res.json({ success: true, alert: created });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// --- COMMUNITY REVIEWS ENDPOINTS ---
app.get('/api/reviews', async (req, res) => {
  try {
    const reviews = await dbService.getCommunityReviews();
    res.json(reviews);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/reviews', async (req, res) => {
  const email = req.body.email || 'srimanjuindira@gmail.com';
  const { review } = req.body;
  try {
    const created = await dbService.addCommunityReview(email, review);
    res.json({ success: true, review: created });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// --- WEEKLY TRENDS STATISTICS ENDPOINT ---
app.get('/api/stats', async (req, res) => {
  const email = (req.query.email as string) || 'srimanjuindira@gmail.com';
  try {
    const stats = await dbService.getHistoricalStats(email);
    res.json(stats);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Mock/Fallback Food Analysis Generator (Saves tokens & supports offline/dev preview)
function generateMockAnalysis(productText: string, profile: any): any {
  const norm = productText.toLowerCase();
  
  let productName = "Healthy Harvest Oats";
  let brand = "SaaS Organics";
  let safetyScore = 92;
  let nutritionScore = 88;
  let allergensDetected: string[] = [];
  let warnings: string[] = [];
  let risksExplained: string[] = [];
  
  if (norm.includes("cola") || norm.includes("soda") || norm.includes("coke")) {
    productName = "Classic Fizz Cola";
    brand = "Sparkling Corp";
    safetyScore = 42;
    nutritionScore = 15;
    warnings.push("High Sugar Content", "Artificial Colors Detected");
    risksExplained.push(
      "High intake of sugar accelerates weight gain and blood glucose spikes.",
      "Contains Caramel Color IV which contains trace amounts of 4-MEI, a potential carcinogen.",
      "Phosphoric acid can leach calcium of teeth and bones over long-term consumption."
    );
  } else if (norm.includes("instant") || norm.includes("noodle") || norm.includes("maggi") || norm.includes("ramen")) {
    productName = "Spicy Curry Instant Noodles";
    brand = "NoodleQuick Ltd";
    safetyScore = 55;
    nutritionScore = 30;
    warnings.push("Excessive Sodium Level", "Contains MSG / Flavor Enhancers", "High Saturated Fat");
    risksExplained.push(
      "Monosodium Glutamate (MSG / E621) may cause mild sensitivity or headaches in some individuals.",
      "Provides 72% of recommended daily sodium intake in a single serving, increasing blood pressure risk.",
      "Palm oil refined at high temperatures produces fatty acid esters linked to metabolic issues."
    );
  } else if (norm.includes("peanut") || norm.includes("snickers") || norm.includes("chocolate") || norm.includes("bar")) {
    productName = "Peanut Crunch Chocolate Bar";
    brand = "SweetTreats";
    safetyScore = 75;
    nutritionScore = 45;
    allergensDetected.push("Peanuts", "Lactose", "Soy");
    warnings.push("Contains major food allergens", "High Saturated Fat and Added Sugars");
    risksExplained.push(
      "High allergen risk: peanuts, dairy, and soy are present and can trigger severe allergic reactions.",
      "High sucrose content promotes dental caries and immediate insulin spiking."
    );
  } else {
    // Custom input text fallback
    if (productText.length > 3) {
      productName = productText.split('\n')[0].substring(0, 40) || "Scanned Gourmet Snack";
    }
  }

  // Detect allergens based on profile
  if (profile && profile.allergies) {
    profile.allergies.forEach((allergy: string) => {
      const allergyLower = allergy.toLowerCase();
      if (norm.includes(allergyLower) || (allergyLower === "peanuts" && productName.toLowerCase().includes("peanut"))) {
        if (!allergensDetected.includes(allergy)) {
          allergensDetected.push(allergy);
        }
      }
    });
  }

  // Calculate compatibility score based on user profile
  let compatibilityScore = 95;
  if (allergensDetected.length > 0) {
    compatibilityScore -= 60;
  }
  if (profile) {
    if (profile.diabetes && (nutritionScore < 50 || norm.includes("sugar") || norm.includes("cola") || norm.includes("sweet"))) {
      compatibilityScore -= 35;
    }
    if (profile.hypertension && (norm.includes("sodium") || norm.includes("salt") || norm.includes("noodles") || nutritionScore < 40)) {
      compatibilityScore -= 25;
    }
    // Vegan / Vegetarian checks
    if (profile.dietaryPreferences && profile.dietaryPreferences.includes("Vegan")) {
      if (norm.includes("milk") || norm.includes("gelatin") || norm.includes("beef") || norm.includes("pork") || norm.includes("chicken") || norm.includes("egg")) {
        compatibilityScore -= 50;
      }
    }
  }
  compatibilityScore = Math.max(5, Math.min(100, compatibilityScore));

  return {
    id: 'scan_' + Math.random().toString(36).substr(2, 9),
    productName,
    brand,
    scanDate: new Date().toLocaleDateString(),
    safetyScore,
    nutritionScore,
    compatibilityScore,
    allergensDetected,
    dietaryBadges: compatibilityScore > 80 ? ["Highly Compatible", "Approved Ingredients"] : ["Caution Advised"],
    nutrients: {
      calories: norm.includes("cola") ? 150 : norm.includes("noodle") ? 380 : 210,
      protein: norm.includes("cola") ? 0 : norm.includes("noodle") ? 8 : 4,
      carbs: norm.includes("cola") ? 39 : norm.includes("noodle") ? 52 : 28,
      fat: norm.includes("cola") ? 0 : norm.includes("noodle") ? 15 : 9,
      sugar: norm.includes("cola") ? 39 : norm.includes("noodle") ? 2 : 18,
      sodium: norm.includes("cola") ? 30 : norm.includes("noodle") ? 1220 : 110,
    },
    ingredients: [
      {
        name: "Purified Water",
        category: "safe",
        description: "Standard base liquid, completely non-hazardous.",
        isAdditive: false,
        isPreservative: false,
        isColor: false,
        purpose: "Base medium"
      },
      {
        name: norm.includes("cola") ? "High Fructose Corn Syrup" : "Refined Flour",
        category: "warning",
        description: "Refined carbohydrate that causes glycemic spikes. Encouraged to consume in moderation.",
        isAdditive: true,
        isPreservative: false,
        isColor: false,
        purpose: "Sweetener / Bulk structure"
      },
      {
        name: norm.includes("cola") ? "Caramel Color IV (E150d)" : "Monosodium Glutamate (E621)",
        category: "danger",
        description: "Monitored chemical compound linked to potential issues when consumed over daily recommended values.",
        isAdditive: true,
        isPreservative: false,
        isColor: true,
        purpose: "Artificial Color / Flavor Enhancer"
      },
      {
        name: "Sodium Benzoate (E211)",
        category: "warning",
        description: "Common food preservative. May form benzene in reaction with citric acid under heat. Generally safe in food dosages.",
        isAdditive: false,
        isPreservative: true,
        isColor: false,
        purpose: "Preservation"
      }
    ],
    risksExplained,
    warnings,
    sustainabilityScore: norm.includes("cola") ? 45 : 75,
    carbonFootprint: norm.includes("cola") ? "0.45kg CO2e" : "0.22kg CO2e",
    alternatives: [
      {
        name: "Organic Sparkling Botanical Elixir",
        description: "Naturally sweetened water infused with herbal essential oils and zero sugars.",
        safetyScore: 98,
        nutritionScore: 92
      },
      {
        name: "Baked Brown Rice Crisps",
        description: "Unfried, low sodium grain puffs loaded with organic nutrition.",
        safetyScore: 95,
        nutritionScore: 85
      }
    ],
    fssaiCompliant: {
      compliant: true,
      licenseFound: true,
      details: "FSSAI License registered under Category 14 - Food Supplements & Proprietary Foods."
    }
  };
}

// Food Scanning & Label OCR API Route
app.post('/api/scan', async (req, res) => {
  const { image, textInput, profile } = req.body;

  // Use Local Mock generator directly if Gemini is offline or if no image/text
  if (!ai) {
    const backupText = textInput || (image ? "Scanned Uploaded Food Package" : "Standard Multivitamin Oats");
    const result = generateMockAnalysis(backupText, profile);
    const email = req.body.email || req.body.userEmail || 'srimanjuindira@gmail.com';
    try {
      dbService.saveScanResult(email, result);
    } catch (saveErr) {
      console.warn('Failed to auto-save scan to backup history:', saveErr);
    }
    return res.json({ result, isFallback: true });
  }

  try {
    let promptText = `
      You are an expert food safety scientist and certified nutritionist.
      Analyze the food product provided through the ingredient list, nutritional label, or image.
      Provide a highly accurate, granular nutritional and ingredient analysis.
      
      User Profile Constraints to customize compatibilityScore:
      - Age: ${profile?.age || 30}
      - Gender: ${profile?.gender || 'not specified'}
      - Fitness Goals: ${profile?.fitnessGoal || 'maintain'}
      - Diabetes: ${profile?.diabetes ? 'YES (highly restrict sugar/refined carbs)' : 'NO'}
      - Hypertension: ${profile?.hypertension ? 'YES (highly restrict sodium/salt)' : 'NO'}
      - Allergies reported: ${JSON.stringify(profile?.allergies || [])}
      - Vegetarian: ${profile?.dietaryPreferences?.includes('Vegetarian') ? 'YES' : 'NO'}
      - Vegan: ${profile?.dietaryPreferences?.includes('Vegan') ? 'YES' : 'NO'}
      - Halal Status: ${profile?.dietaryPreferences?.includes('Halal') ? 'YES' : 'NO'}
      - Kosher Status: ${profile?.dietaryPreferences?.includes('Kosher') ? 'YES' : 'NO'}
      - Target Language: ${profile?.language || 'en'}

      Return a JSON object conforming STRICTLY to this TypeScript interface:
      interface FoodScanResult {
        productName: string; // Identify the actual product name or likely product type
        brand: string; // The brand or manufacturer
        safetyScore: number; // 0 (toxic/prohibited) to 100 (entirely organic, safe)
        nutritionScore: number; // 0 (empty calories, high sugar/sodium) to 100 (nutrient dense)
        compatibilityScore: number; // 0 to 100 representing how well it fits this user's profile conditions, taking their allergies and diabetes/hypertension status as absolute factors. If they are allergic to any found ingredient, compatibilityScore MUST be 0.
        allergensDetected: string[]; // List of any top-10 allergens found (Peanuts, Gluten, Dairy/Lactose, Soy, Eggs, Fish, Shellfish, Tree Nuts, Sesame, Sulfites)
        dietaryBadges: string[]; // Badges like "Gluten-Free", "Vegan", "FSSAI Approved", "Low Sugar", etc.
        nutrients: {
          calories: number; // in kcal per 100g
          protein: number; // grams per 100g
          carbs: number; // grams per 100g
          fat: number; // grams per 100g
          sugar: number; // grams per 100g
          sodium: number; // milligrams per 100g
          fiber?: number; // grams per 100g
        };
        ingredients: Array<{
          name: string; // The common name
          category: 'safe' | 'warning' | 'danger'; // danger is for prohibited toxins, carcinogens, prohibited dyes; warning is for refined sugars, excessive preservatives, palm oil; safe for organic/whole foods.
          description: string; // Explain what this ingredient is in plain terms
          isAdditive: boolean;
          isPreservative: boolean;
          isColor: boolean;
          purpose: string; // e.g. "Preserving shelf life", "stabilizer", "nutrient fortification"
        }>;
        risksExplained: string[]; // Detailed descriptions explaining found safety risk objects or ingredient health concerns in simple human speech
        warnings: string[]; // High importance warning signs, especially matching allergies and diabetes/hypertension
        sustainabilityScore: number; // 0 - 100 based on farming practices, local vs import, palm oil use
        carbonFootprint: string; // Estimated greenhouse gas impact, e.g. "1.2kg CO2e"
        alternatives: Array<{
          name: string;
          description: string;
          safetyScore: number;
          nutritionScore: number;
        }>;
        fssaiCompliant?: {
          compliant: boolean; // Is it generally meeting FSSAI standards
          licenseFound: boolean; // Do ingredients suggest compliance
          details: string; // Tamil/Hindi details if relevant
        };
      }

      NOTE: Ensure all explanations, alerts, and detailed translations conform as closely as possible to the user's preferred language choice: ${profile?.language || 'en'}. If Tamil/Hindi is preferred, translate names and explanations elegantly so users can read what is in their food.
    `;

    let response;

    if (image && image.startsWith('data:')) {
      // Image base64 input
      const parts = image.split(',');
      const mimeType = parts[0].match(/:(.*?);/)?.[1] || 'image/png';
      const base64Data = parts[1];

      const imagePart = {
        inlineData: {
          mimeType,
          data: base64Data,
        },
      };

      const textPart = {
        text: promptText + `\nAnalyze the food label and ingredients shown in this image. Extract ingredients via OCR and parse meticulously. If the text is in Tamil or Hindi, handle it with care.`,
      };

      response = await generateContentWithFallback({
        contents: { parts: [imagePart, textPart] },
        config: {
          responseMimeType: 'application/json',
        },
      });
    } else {
      // Ingredients text input
      const textToAnalyze = textInput || "Enriched wheat flour, high fructose corn syrup, palm oil, salt, monosodium glutamate, sodium benzoate, yellow dye 5";
      const promptInput = promptText + `\nAnalyze the following food ingredient statement or text: "${textToAnalyze}"`;

      response = await generateContentWithFallback({
        contents: promptInput,
        config: {
          responseMimeType: 'application/json',
        },
      });
    }

    const cleanedText = response.text?.trim() || '';
    const resultObj = JSON.parse(cleanedText);
    
    // Add stable unique ID and date to results
    const fullResult = {
      id: 'scan_' + Math.random().toString(36).substr(2, 9),
      scanDate: new Date().toLocaleDateString(),
      ...resultObj,
    };

    // Auto-save the scan in database history
    const email = req.body.email || req.body.userEmail || 'srimanjuindira@gmail.com';
    try {
      await dbService.saveScanResult(email, fullResult);
    } catch (saveErr) {
      console.warn('Could not auto-save scan to history database:', saveErr);
    }

    res.json({ result: fullResult, isFallback: false });
  } catch (err: any) {
    console.error('Error during Gemini analysis:', err);
    // Graceful error fallback to mock generator (never crash app)
    const backupText = textInput || "Error Recovery Package";
    const result = generateMockAnalysis(backupText, profile);
    res.json({
      result,
      isFallback: true,
      errorInfo: err.message || 'Error executing AI model, fell back to local safety analyzer.',
    });
  }
});

// Context-aware food assistant chat API
app.post('/api/chat', async (req, res) => {
  const { messages, userProfile, currentProductContext } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Messages array is required' });
  }

  const userPrompt = messages[messages.length - 1]?.content || 'Hello';

  if (!ai) {
    // Highly interactive local backup rule-based food chatbot
    let reply = "I can tell you all about ingredients. Based on your diet preferences, I suggest focusing on whole organic foods. Is there a specific ingredient you want me to outline?";
    const p = userPrompt.toLowerCase();
    
    if (p.includes('sugar') || p.includes('diabetes')) {
      reply = "For individuals managing Diabetes, refined sugars like Sucrose, High Fructose Corn Syrup, and Maltodextrin can cause immediate glycemic spikes. Try to prefer foods with >5g of dietary fibers to slow absorption or natural alternatives like Stevia or Monk Fruit.";
    } else if (p.includes('sodium') || p.includes('hypertension') || p.includes('salt')) {
      reply = "If you have Hypertension, watching out for hidden sodium is critical. Packaged ramen noodles, frozen snacks, and canned sauces contain massive sodium values (often >1000mg per serving). FSSAI recommends keeping sodium consumption under 2000mg per day.";
    } else if (p.includes('msg') || p.includes('monosodium')) {
      reply = "Monosodium Glutamate (MSG, E621) is a flavor enhancer widely used to give an 'umami' taste. While recognized as safe by FSSAI, FDA, and WHO, some people experience headaches or sweating. It's often found in highly processed products with low fiber.";
    } else if (p.includes('preservative') || p.includes('sodium benzoate')) {
      reply = "Sodium Benzoate (E211) and Potassium Sorbate (E202) are popular antimicrobial preservatives. They prevent yeast and bacterial growth. If mixed with Citric Acid (Vitamin C) under high heat and light, they can create trace benzene. It's safe within FSSAI thresholds, but clean diets prefer fresh foods.";
    } else if (currentProductContext) {
      reply = `In reference to "${currentProductContext.productName}", it has a safety score of ${currentProductContext.safetyScore}% and nutrition score of ${currentProductContext.nutritionScore}%. Its ingredients list ${currentProductContext.ingredients?.map((i: any) => i.name).slice(0, 4).join(', ')}. What would you like to know about them?`;
    }

    return res.json({
      message: {
        id: 'msg_' + Math.random().toString(36).substr(2, 9),
        role: 'assistant',
        content: reply,
        timestamp: new Date().toISOString(),
      },
      isFallback: true,
    });
  }

  try {
    // Construct System Instruction context
    let systemInstruction = `
      You are the ultimate digital food safety concierge, health twin companion, and certified dietary nutritionist representing SafeBite AI.
      You help families understand what they eat, decode complex additives, ingredients, and chemical symbols (e.g. INS 211, E150), and provide tailored suggestions.
      
      User Personal Profile details:
      - Age: ${userProfile?.age || 28}
      - Gender: ${userProfile?.gender || 'other'}
      - Goals: ${userProfile?.fitnessGoal || 'clean eating'}
      - Diabetes: ${userProfile?.diabetes ? 'YES' : 'NO'}
      - Hypertension: ${userProfile?.hypertension ? 'YES' : 'NO'}
      - Allergies List: ${JSON.stringify(userProfile?.allergies || [])}
      - Diet Preferences: ${JSON.stringify(userProfile?.dietaryPreferences || [])}
      - Preferred language: ${userProfile?.language || 'en'}

      Always provide direct, conversational, actionable dietetics advice. Be objective, precise, and supportive. Emphasize FSSAI regulation parameters if they are Indian food issues. Use formatting (bolding, lists) to keep text highly readable in structured mobile chats. Keep answers under 250 words. Translate or speak in Tamil, Hindi, or English as requested by the user profile language: ${userProfile?.language || 'en'}.
    `;

    if (currentProductContext) {
      systemInstruction += `\n\nActive product context being investigated: ${JSON.stringify(currentProductContext)}`;
    }

    // Convert message history to format for Gemini
    // Format previous messages
    const formattedContents = messages.map((m: any) => {
      return {
        role: m.role === 'user' ? 'user' as const : 'model' as const,
        parts: [{ text: m.content }],
      };
    });

    const response = await generateContentWithFallback({
      contents: formattedContents,
      config: {
        systemInstruction,
        temperature: 0.8,
      },
    });

    const replyText = response.text || "I am analyzing your food query. Could you please provide further ingredient details?";

    res.json({
      message: {
        id: 'msg_' + Math.random().toString(36).substr(2, 9),
        role: 'assistant',
        content: replyText,
        timestamp: new Date().toISOString(),
      },
      isFallback: false,
    });

  } catch (err: any) {
    console.error('Error during Gemini chat:', err);
    res.json({
      message: {
        id: 'msg_' + Math.random().toString(36).substr(2, 9),
        role: 'assistant',
        content: "I had a minor network glitch connecting to the high-intelligence core. Based on nutritional advice, always check for hidden artificial sugars or flavor enhancers. What can I help clarify about standard additives?",
        timestamp: new Date().toISOString(),
      },
      errorInfo: err.message,
      isFallback: true,
    });
  }
});

// ----------------------------------------------------
// VITE DEV / PRODUCTION STATIC SERVER MIDDLEWARE
// ----------------------------------------------------

async function setupServer() {
  const isProduction = process.env.NODE_ENV === 'production' || process.env.npm_lifecycle_event === 'start';

  if (!isProduction) {
    // Development server with Vite middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log('Mounted Vite Development middleware.');
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log('App configured in PRODUCTION mode serving /dist.');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SafeBite AI Full-stack server running at http://0.0.0.0:${PORT}`);
  });
}

setupServer();
