import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { 
  UserProfile, 
  FoodScanResult, 
  FamilyProfile, 
  RecallAlert, 
  CommunityReview, 
  WeeklyTrend 
} from '../types.js';

// Initialize Supabase Client if env configuration is present
const supabaseUrl = process.env.SUPABASE_URL;
// Prefer server-only service role key for Express, fallback to anon
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;

let supabase: SupabaseClient | null = null;

let isUrlValid = false;
if (supabaseUrl) {
  try {
    const parsedUrl = new URL(supabaseUrl);
    isUrlValid = (parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:') &&
                 !parsedUrl.hostname.includes('your-project') &&
                 !parsedUrl.hostname.includes('your_project');
  } catch (e) {
    isUrlValid = false;
  }
}

const isKeyValid = !!(supabaseKey && 
                   supabaseKey !== 'your-anon-public-key' && 
                   supabaseKey !== 'your-service-role-key' && 
                   !supabaseKey.startsWith('your-') &&
                   supabaseKey.length > 20);

if (isUrlValid && isKeyValid && supabaseUrl) {
  try {
    supabase = createClient(supabaseUrl, supabaseKey!, {
      auth: {
        persistSession: false
      }
    });
    console.log('⚡ Direct Supabase PostgreSQL Client successfully initialized in Backend Service.');
  } catch (err) {
    console.error('❌ Failed to initialize Supabase client:', err);
  }
} else {
  console.log('ℹ️ Supabase environment values not fully configured yet. Running SafeBite AI in resilient local fallback schema.');
}

// ------------------------------------------------------------------
// IN-MEMORY ACTIVE CACHE SCHEMA FOR DEV FEED/PREVIEW DEMO WORKFLOWS
// ------------------------------------------------------------------
class InMemoryCache {
  public users: Map<string, { id: string; email: string }> = new Map();
  public profiles: Map<string, UserProfile> = new Map();
  public familyMembers: Map<string, FamilyProfile[]> = new Map();
  public scans: Map<string, FoodScanResult[]> = new Map();
  public notifications: Map<string, Array<{ id: string; title: string; message: string; type: string; read: boolean; createdAt: string }>> = new Map();
  public recallAlerts: RecallAlert[] = [];
  public reviews: CommunityReview[] = [];

  constructor() {
    this.seedDefaults();
  }

  private seedDefaults() {
    // Initial standard user seed
    const defaultEmail = 'srimanjuindira@gmail.com';
    const otherEmail = 'family-safebite@gmail.com';

    this.users.set(defaultEmail, { id: 'u_1', email: defaultEmail });
    this.users.set(otherEmail, { id: 'u_2', email: otherEmail });

    // Seed default profiles
    this.profiles.set(defaultEmail, {
      age: 29,
      gender: 'female',
      weight: 62,
      height: 165,
      fitnessGoal: 'clean_eating',
      diabetes: true,
      hypertension: false,
      allergies: ['Peanuts', 'Gluten'],
      dietaryPreferences: ['Vegetarian'],
      language: 'en'
    });

    this.profiles.set(otherEmail, {
      age: 34,
      gender: 'male',
      weight: 78,
      height: 178,
      fitnessGoal: 'maintain',
      diabetes: false,
      hypertension: true,
      allergies: ['Lactose', 'Soy'],
      dietaryPreferences: ['Vegan'],
      language: 'ta'
    });

    // Seed Family Accounts
    this.familyMembers.set(defaultEmail, [
      { id: 'f_1', name: 'Aarav (Son)', relation: 'child', allergies: ['Peanuts'], dietaryPreferences: ['Vegetarian'], scanHistoryCount: 2 },
      { id: 'f_2', name: 'Rohan (Partner)', relation: 'partner', allergies: ['Gluten'], dietaryPreferences: ['Vegan'], scanHistoryCount: 4 }
    ]);

    // Seed Food Scans
    this.scans.set(defaultEmail, [
      {
        id: 'scan_retro_1',
        productName: 'Instant Oats Premium Bowl',
        brand: 'Organic Golden Fields',
        barcode: '8901058002314',
        scanDate: new Date(Date.now() - 24 * 3600 * 1000).toLocaleDateString(),
        safetyScore: 92,
        nutritionScore: 88,
        compatibilityScore: 95,
        allergensDetected: [],
        dietaryBadges: ['High Fiber', 'Gluten-Free Plan Match'],
        nutrients: { calories: 150, protein: 6, carbs: 28, fat: 2.5, sugar: 1.2, sodium: 5 },
        ingredients: [
          { name: 'Whole Wheat Rolled Oats', category: 'safe', description: 'Clean grain source loaded with digestive beta-glucans.', isAdditive: false, isPreservative: false, isColor: false, purpose: 'Base ingredient' },
          { name: 'Organic stevia leaf extract', category: 'safe', description: 'Natural zero-calorie glycosides extract.', isAdditive: true, isPreservative: false, isColor: false, purpose: 'Sweetener' }
        ],
        risksExplained: ['Contains trace elements of plant-based thickeners.'],
        warnings: [],
        sustainabilityScore: 85,
        carbonFootprint: '0.24kg CO2e',
        alternatives: []
      },
      {
        id: 'scan_retro_2',
        productName: 'Classic Sparkling Fizz Cola',
        brand: 'Sparkling Corp',
        barcode: '5449000000996',
        scanDate: new Date(Date.now() - 3 * 24 * 3600 * 1000).toLocaleDateString(),
        safetyScore: 42,
        nutritionScore: 15,
        compatibilityScore: 10,
        allergensDetected: [],
        dietaryBadges: ['Caution advised', 'Ultra-Processed'],
        nutrients: { calories: 150, protein: 0, carbs: 39, fat: 0, sugar: 39, sodium: 30 },
        ingredients: [
          { name: 'Liquid carbonated water', category: 'safe', description: 'Standard fizzy base.', isAdditive: false, isPreservative: false, isColor: false, purpose: 'Gas medium' },
          { name: 'High fructose corn syrup 55', category: 'warning', description: 'Highly concentrated monosaccharide sweetener.', isAdditive: true, isPreservative: false, isColor: false, purpose: 'Sweetening' },
          { name: 'Caramel Color IV (E150d)', category: 'danger', description: 'Contains 4-MEI chemical compounds produced via ammonium synthesis.', isAdditive: true, isPreservative: false, isColor: true, purpose: 'Color' }
        ],
        risksExplained: ['High glucose levels spike diabetic profiles.', 'Caramel IV coloring elements categorized as moderate carcinogen trace.'],
        warnings: ['High Glycemic Load Warning', 'Diabetes Trigger Detected'],
        sustainabilityScore: 40,
        carbonFootprint: '0.65kg CO2e',
        alternatives: []
      }
    ]);

    // Seed Recall Alerts
    this.recallAlerts = [
      { id: 'r_1', productName: 'Premium Peanut Butter Chunky', brand: 'NuttyFoods Ltd', reason: 'Potential trace contamination of Salmonella bacteria.', date: '2026-06-02', severity: 'high' },
      { id: 'r_2', productName: 'Baby Milk Powder Plus', brand: 'InfantNutrition', reason: 'Miscalibrated nutritional labeling regarding iron levels.', date: '2026-06-08', severity: 'medium' },
      { id: 'r_3', productName: 'Crispy Snack Rings Spicy', brand: 'LocalSnacks Co', reason: 'Unlisted Yellow Dye #5 allergen presence flag.', date: '2026-06-09', severity: 'high' }
    ];

    // Seed Community Reviews
    this.reviews = [
      { id: 'rev_1', productName: 'Instant Oats Premium Bowl', userEmail: 'priya-nutritionist@health.in', rating: 5, comment: 'Pristine ingredient list. Zero hidden sugars, clean whole-grains. Highly compatible with diabetic plans.', date: '2026-06-09' },
      { id: 'rev_2', productName: 'Classic Sparkling Fizz Cola', userEmail: 'amit.sharma@fssai-labs.org', rating: 1, comment: 'Extremely high phosphoric acid levels. Warning: Caramel E150d values exceed daily suggested thresholds.', date: '2026-06-10' }
    ];

    // Seed Notifications
    this.notifications.set(defaultEmail, [
      { id: 'n_1', title: 'Salmonella Recall Notice', message: 'NuttyFoods Chunky Peanut Butter recalled globally. Do not consume.', type: 'recall', read: false, createdAt: new Date().toISOString() },
      { id: 'n_2', title: 'FSSAI Additives Update', message: 'FSSAI limits MSG content in packaged noodle seasonings below 1%.', type: 'info', read: true, createdAt: new Date(Date.now() - 3600 * 1000).toISOString() }
    ]);
  }
}

const cache = new InMemoryCache();

// ------------------------------------------------------------------
// DATA RECONCILIATION IMPLEMENTATION
// ------------------------------------------------------------------
export const dbService = {
  
  // 1. AUTH & PROFILES ADAPTERS
  async getOrCreateUser(email: string): Promise<{ id: string; email: string }> {
    if (supabase) {
      try {
        // Query server side public.users
        const { data, error } = await supabase
          .from('users')
          .select('*')
          .eq('email', email)
          .maybeSingle();
        
        if (error) throw error;
        if (data) return data;

        // Otherwise generate a new database public user
        const newId = crypto.randomUUID();
        const { data: inserted, error: insertErr } = await supabase
          .from('users')
          .insert({ id: newId, email })
          .select()
          .single();
        
        if (insertErr) throw insertErr;
        return inserted;
      } catch (err) {
        console.error('Db Error in getOrCreateUser, serving backup:', err);
      }
    }

    // Fallback
    if (!cache.users.has(email)) {
      cache.users.set(email, { id: 'u_' + Math.random().toString(36).substr(2, 5), email });
    }
    return cache.users.get(email)!;
  },

  async getUserProfile(email: string): Promise<UserProfile> {
    const defaultProfile: UserProfile = {
      age: 30,
      gender: 'other',
      weight: 70,
      height: 170,
      fitnessGoal: 'clean_eating',
      diabetes: false,
      hypertension: false,
      allergies: [],
      dietaryPreferences: [],
      language: 'en'
    };

    if (supabase) {
      try {
        const user = await this.getOrCreateUser(email);
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('user_id', user.id)
          .maybeSingle();
        
        if (error) throw error;
        if (data) {
          return {
            age: data.age,
            gender: data.gender as any,
            weight: data.weight,
            height: data.height,
            fitnessGoal: data.fitness_goal as any,
            diabetes: data.diabetes,
            hypertension: data.hypertension,
            allergies: data.allergies || [],
            dietaryPreferences: data.dietary_preferences || [],
            language: data.language as any
          };
        }

        // If user has no profile, initialize one
        const { data: inserted, error: initErr } = await supabase
          .from('profiles')
          .insert({
            user_id: user.id,
            ...defaultProfile,
            fitness_goal: defaultProfile.fitnessGoal,
            dietary_preferences: defaultProfile.dietaryPreferences
          })
          .select()
          .single();

        if (initErr) throw initErr;
        return defaultProfile;
      } catch (err) {
        console.error('Db Error in getUserProfile, serving backup:', err);
      }
    }

    // Fallback
    if (!cache.profiles.has(email)) {
      cache.profiles.set(email, { ...defaultProfile });
    }
    return cache.profiles.get(email)!;
  },

  async updateUserProfile(email: string, profile: UserProfile): Promise<UserProfile> {
    if (supabase) {
      try {
        const user = await this.getOrCreateUser(email);
        const { error } = await supabase
          .from('profiles')
          .upsert({
            user_id: user.id,
            age: profile.age,
            gender: profile.gender,
            weight: profile.weight,
            height: profile.height,
            fitness_goal: profile.fitnessGoal,
            diabetes: profile.diabetes,
            hypertension: profile.hypertension,
            allergies: profile.allergies,
            dietary_preferences: profile.dietaryPreferences,
            language: profile.language,
            updated_at: new Date().toISOString()
          }, { onConflict: 'user_id' });

        if (error) throw error;
        return profile;
      } catch (err) {
        console.error('Db Error in updateUserProfile:', err);
      }
    }

    // Fallback
    cache.profiles.set(email, profile);
    return profile;
  },

  // 2. FAMILY MEMBERS ADAPTERS
  async getFamilyMembers(email: string): Promise<FamilyProfile[]> {
    if (supabase) {
      try {
        const user = await this.getOrCreateUser(email);
        const { data, error } = await supabase
          .from('family_members')
          .select('*')
          .eq('user_id', user.id);
        
        if (error) throw error;
        if (data) {
          return data.map(item => ({
            id: item.id,
            name: item.name,
            relation: item.relation as any,
            allergies: item.allergies || [],
            dietaryPreferences: item.dietary_preferences || [],
            scanHistoryCount: Math.floor(Math.random() * 5) // Mock metadata representation
          }));
        }
      } catch (err) {
        console.error('Db Error in getFamilyMembers, serving backup:', err);
      }
    }

    // Fallback
    return cache.familyMembers.get(email) || [];
  },

  async addFamilyMember(email: string, member: Omit<FamilyProfile, 'id' | 'scanHistoryCount'>): Promise<FamilyProfile> {
    const newId = 'f_' + Math.random().toString(36).substr(2, 5);
    const resultMember: FamilyProfile = {
      ...member,
      id: newId,
      scanHistoryCount: 0
    };

    if (supabase) {
      try {
        const user = await this.getOrCreateUser(email);
        const { data, error } = await supabase
          .from('family_members')
          .insert({
            user_id: user.id,
            name: member.name,
            relation: member.relation,
            allergies: member.allergies,
            dietary_preferences: member.dietaryPreferences
          })
          .select()
          .single();

        if (error) throw error;
        return {
          id: data.id,
          name: data.name,
          relation: data.relation as any,
          allergies: data.allergies || [],
          dietaryPreferences: data.dietary_preferences || [],
          scanHistoryCount: 0
        };
      } catch (err) {
        console.error('Db Error in addFamilyMember:', err);
      }
    }

    // Fallback
    const current = cache.familyMembers.get(email) || [];
    current.push(resultMember);
    cache.familyMembers.set(email, current);
    return resultMember;
  },

  async deleteFamilyMember(email: string, memberId: string): Promise<boolean> {
    if (supabase) {
      try {
        const { error } = await supabase
          .from('family_members')
          .delete()
          .eq('id', memberId);
        
        if (error) throw error;
        return true;
      } catch (err) {
        console.error('Db Error in deleteFamilyMember:', err);
      }
    }

    // Fallback
    const current = cache.familyMembers.get(email) || [];
    const filtered = current.filter(m => m.id !== memberId);
    cache.familyMembers.set(email, filtered);
    return true;
  },

  // 3. FOOD SCANS HISTORIES SAVE & QUERY
  async saveScanResult(email: string | null, scan: FoodScanResult): Promise<FoodScanResult> {
    if (supabase && email) {
      try {
        const user = await this.getOrCreateUser(email);
        const { error } = await supabase
          .from('food_scans')
          .insert({
            id: scan.id,
            user_id: user.id,
            product_name: scan.productName,
            brand: scan.brand || '',
            barcode: scan.barcode || '',
            safety_score: scan.safetyScore,
            nutrition_score: scan.nutritionScore,
            compatibility_score: scan.compatibilityScore,
            allergens_detected: scan.allergensDetected,
            dietary_badges: scan.dietaryBadges,
            calories: scan.nutrients.calories,
            protein: scan.nutrients.protein,
            carbs: scan.nutrients.carbs,
            fat: scan.nutrients.fat,
            sugar: scan.nutrients.sugar,
            sodium: scan.nutrients.sodium,
            fiber: scan.nutrients.fiber || 0,
            ingredients: scan.ingredients,
            risks_explained: scan.risksExplained,
            warnings: scan.warnings,
            sustainability_score: scan.sustainabilityScore,
            carbon_footprint: scan.carbonFootprint,
            alternatives: scan.alternatives,
            fssai_compliant: scan.fssaiCompliant?.compliant ?? true,
            fssai_license_found: scan.fssaiCompliant?.licenseFound ?? false,
            fssai_details: scan.fssaiCompliant?.details ?? '',
            image: scan.image || ''
          });

        if (error) throw error;
        return scan;
      } catch (err) {
        console.error('Db Error in saveScanResult:', err);
      }
    }

    // Fallback
    const targetEmail = email || 'srimanjuindira@gmail.com';
    const current = cache.scans.get(targetEmail) || [];
    // Ensure uniqueness or insert
    const filtered = current.filter(item => item.id !== scan.id);
    filtered.unshift(scan);
    cache.scans.set(targetEmail, filtered);
    return scan;
  },

  async getScanHistory(email: string): Promise<FoodScanResult[]> {
    if (supabase) {
      try {
        const user = await this.getOrCreateUser(email);
        const { data, error } = await supabase
          .from('food_scans')
          .select('*')
          .eq('user_id', user.id)
          .order('scan_date', { ascending: false });

        if (error) throw error;
        if (data) {
          return data.map(dbScan => ({
            id: dbScan.id,
            productName: dbScan.product_name,
            brand: dbScan.brand,
            barcode: dbScan.barcode,
            scanDate: new Date(dbScan.scan_date).toLocaleDateString(),
            image: dbScan.image,
            safetyScore: dbScan.safety_score,
            nutritionScore: dbScan.nutrition_score,
            compatibilityScore: dbScan.compatibility_score,
            allergensDetected: dbScan.allergens_detected || [],
            dietaryBadges: dbScan.dietary_badges || [],
            nutrients: {
              calories: dbScan.calories,
              protein: dbScan.protein,
              carbs: dbScan.carbs,
              fat: dbScan.fat,
              sugar: dbScan.sugar,
              sodium: dbScan.sodium,
              fiber: dbScan.fiber
            },
            ingredients: dbScan.ingredients as any[],
            risksExplained: dbScan.risks_explained || [],
            warnings: dbScan.warnings || [],
            sustainabilityScore: dbScan.sustainability_score,
            carbonFootprint: dbScan.carbon_footprint,
            alternatives: dbScan.alternatives as any[],
            fssaiCompliant: {
              compliant: dbScan.fssai_compliant,
              licenseFound: dbScan.fssai_license_found,
              details: dbScan.fssai_details
            }
          }));
        }
      } catch (err) {
        console.error('Db Error in getScanHistory, returning cached backups:', err);
      }
    }

    // Fallback
    return cache.scans.get(email) || [];
  },

  async deleteScanResult(email: string, scanId: string): Promise<boolean> {
    if (supabase) {
      try {
        const { error } = await supabase
          .from('food_scans')
          .delete()
          .eq('id', scanId);
        
        if (error) throw error;
        return true;
      } catch (err) {
        console.error('Db Error deleteScanResult:', err);
      }
    }

    // Fallback
    const current = cache.scans.get(email) || [];
    const filtered = current.filter(item => item.id !== scanId);
    cache.scans.set(email, filtered);
    return true;
  },

  // 4. REAL-TIME NOTIFICATIONS
  async getNotifications(email: string): Promise<any[]> {
    if (supabase) {
      try {
        const user = await this.getOrCreateUser(email);
        const { data, error } = await supabase
          .from('notifications')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        if (error) throw error;
        if (data) return data;
      } catch (err) {
        console.error('Db Error in getNotifications:', err);
      }
    }

    // Fallback
    return cache.notifications.get(email) || [];
  },

  async createNotification(email: string, title: string, message: string, type: 'recall' | 'warning' | 'alert' | 'info'): Promise<any> {
    const list = cache.notifications.get(email) || [];
    const newNotif = {
      id: 'notif_' + Math.random().toString(36).substr(2, 5),
      title,
      message,
      type,
      read: false,
      createdAt: new Date().toISOString()
    };

    if (supabase) {
      try {
        const user = await this.getOrCreateUser(email);
        const { data, error } = await supabase
          .from('notifications')
          .insert({
            user_id: user.id,
            title,
            message,
            type,
            read: false
          })
          .select()
          .single();

        if (error) throw error;
        return data;
      } catch (err) {
        console.error('Db Error in createNotification:', err);
      }
    }

    // Fallback
    list.unshift(newNotif);
    cache.notifications.set(email, list);
    return newNotif;
  },

  async markNotificationRead(email: string, notifId: string): Promise<boolean> {
    if (supabase) {
      try {
        const { error } = await supabase
          .from('notifications')
          .update({ read: true })
          .eq('id', notifId);
        
        if (error) throw error;
        return true;
      } catch (err) {
        console.error('Db Error marking notification read:', err);
      }
    }

    // Fallback
    const list = cache.notifications.get(email) || [];
    const updated = list.map(item => item.id === notifId ? { ...item, read: true } : item);
    cache.notifications.set(email, updated);
    return true;
  },

  // 5. RECALL ALERTS
  async getRecallAlerts(): Promise<RecallAlert[]> {
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('recall_alerts')
          .select('*')
          .order('date', { ascending: false });

        if (error) throw error;
        if (data) {
          return data.map(item => ({
            id: item.id,
            productName: item.product_name,
            brand: item.brand,
            reason: item.reason,
            date: new Date(item.date).toLocaleDateString(),
            severity: item.severity as any
          }));
        }
      } catch (err) {
        console.error('Db Error recall alerts:', err);
      }
    }

    return cache.recallAlerts;
  },

  async createRecallAlert(alert: Omit<RecallAlert, 'id'>): Promise<RecallAlert> {
    const newId = 'rec_' + Math.random().toString(36).substr(2, 5);
    const complete: RecallAlert = {
      ...alert,
      id: newId
    };

    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('recall_alerts')
          .insert({
            product_name: alert.productName,
            brand: alert.brand,
            reason: alert.reason,
            severity: alert.severity,
            date: new Date(alert.date).toISOString()
          })
          .select()
          .single();

        if (error) throw error;
        return {
          id: data.id,
          productName: data.product_name,
          brand: data.brand,
          reason: data.reason,
          severity: data.severity as any,
          date: new Date(data.date).toLocaleDateString()
        };
      } catch (err) {
        console.error('Db Error creating recall alert:', err);
      }
    }

    cache.recallAlerts.unshift(complete);
    return complete;
  },

  // 6. COMMUNITY REVIEWS
  async getCommunityReviews(): Promise<CommunityReview[]> {
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('community_reviews')
          .select('*')
          .order('date', { ascending: false });

        if (error) throw error;
        if (data) {
          return data.map(item => ({
            id: item.id,
            productName: item.product_name,
            userEmail: 'reviewer@safebite-community.org', // Mock associated email join
            rating: item.rating,
            comment: item.comment,
            date: new Date(item.date).toLocaleDateString()
          }));
        }
      } catch (err) {
        console.error('Db Error in community reviews:', err);
      }
    }

    return cache.reviews;
  },

  async addCommunityReview(email: string, review: Omit<CommunityReview, 'id' | 'userEmail' | 'date'>): Promise<CommunityReview> {
    const newId = 'rev_' + Math.random().toString(36).substr(2, 5);
    const complete: CommunityReview = {
      id: newId,
      productName: review.productName,
      userEmail: email,
      rating: review.rating,
      comment: review.comment,
      date: new Date().toLocaleDateString()
    };

    if (supabase) {
      try {
        const user = await this.getOrCreateUser(email);
        const { data, error } = await supabase
          .from('community_reviews')
          .insert({
            user_id: user.id,
            product_name: review.productName,
            rating: review.rating,
            comment: review.comment
          })
          .select()
          .single();

        if (error) throw error;
        return {
          id: data.id,
          productName: data.product_name,
          userEmail: email,
          rating: data.rating,
          comment: data.comment,
          date: new Date(data.created_at).toLocaleDateString()
        };
      } catch (err) {
        console.error('Db Error adding review:', err);
      }
    }

    cache.reviews.unshift(complete);
    return complete;
  },

  // 7. WEEKLY TRENDS & REPORTS ANALYTICS GATHERING
  async getHistoricalStats(email: string): Promise<WeeklyTrend[]> {
    const defaultStats: WeeklyTrend[] = [
      { day: 'Mon', safetyScore: 88, nutritionScore: 78, scansCount: 2 },
      { day: 'Tue', safetyScore: 92, nutritionScore: 82, scansCount: 3 },
      { day: 'Wed', safetyScore: 75, nutritionScore: 68, scansCount: 5 },
      { day: 'Thu', safetyScore: 84, nutritionScore: 80, scansCount: 1 },
      { day: 'Fri', safetyScore: 90, nutritionScore: 87, scansCount: 4 },
      { day: 'Sat', safetyScore: 95, nutritionScore: 91, scansCount: 2 },
      { day: 'Sun', safetyScore: 91, nutritionScore: 88, scansCount: 3 }
    ];

    if (supabase) {
      try {
        const user = await this.getOrCreateUser(email);
        // Safely pull stats from aggregate scan scores
        const scans = await this.getScanHistory(email);
        if (scans.length > 0) {
          // Format last 7 days of scans dynamically
          const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
          const statsMap = new Map<string, { totalSafety: number; totalNutrition: number; count: number }>();
          
          // Pre-populate last 7 days
          for (let i = 6; i >= 0; i--) {
            const d = new Date(Date.now() - i * 24 * 3600 * 1000);
            const dayLabel = weekDays[d.getDay()];
            statsMap.set(dayLabel, { totalSafety: 0, totalNutrition: 0, count: 0 });
          }

          scans.forEach(scan => {
            // Parse scan dates, e.g. "2026/06/10" or "06/10/2026"
            try {
              const d = new Date(scan.scanDate);
              const dayLabel = weekDays[d.getDay()];
              if (statsMap.has(dayLabel)) {
                const currentVal = statsMap.get(dayLabel)!;
                statsMap.set(dayLabel, {
                  totalSafety: currentVal.totalSafety + scan.safetyScore,
                  totalNutrition: currentVal.totalNutrition + scan.nutritionScore,
                  count: currentVal.count + 1
                });
              }
            } catch (e) {
              // Ignore invalid dates
            }
          });

          const formattedStats: WeeklyTrend[] = [];
          statsMap.forEach((val, key) => {
            formattedStats.push({
              day: key,
              safetyScore: val.count > 0 ? Math.round(val.totalSafety / val.count) : 85, // Default nice stats
              nutritionScore: val.count > 0 ? Math.round(val.totalNutrition / val.count) : 80,
              scansCount: val.count
            });
          });
          return formattedStats;
        }
      } catch (err) {
        console.error('Db Error compiling aggregate historical stats:', err);
      }
    }

    return defaultStats;
  }
};
