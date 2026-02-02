import React, { useState } from 'react';

// Mock health data
const healthData = {
  sleepScore: 72,
  hrv: 38,
  vitaminD: 28,
  ferritin: 45,
  omega3Index: 4.2,
  bodyFatPercent: 24,
  muscleMass: 142,
  vo2Max: 38,
  cortisol: "elevated",
  inflammation: "moderate",
  boneMineral: "normal",
  cholesterol: "borderline",
  liverEnzymes: "elevated",
};

// Products user already owns (inferred from connected devices)
const ownedProducts = [
  { productId: 'eight-sleep-pod-5', source: "8 Sleep connected" },
  { productId: 'oura-ring', source: "Oura Ring connected" },
];

const isOwned = (productId) => ownedProducts.some(p => p.productId === productId);
const getOwnedSource = (productId) => ownedProducts.find(p => p.productId === productId)?.source;

// Connected data sources and discount system
const dataSources = [
  { id: 'oura', name: 'Oura Ring', icon: '💍', connected: true, category: 'wearable' },
  { id: '8sleep', name: '8 Sleep', icon: '🛏️', connected: true, category: 'sleep' },
  { id: 'apple', name: 'Apple Health', icon: '❤️', connected: true, category: 'health' },
  { id: 'bloodwork', name: 'Blood Work', icon: '🩸', connected: true, category: 'labs' },
  { id: 'dexa', name: 'DEXA Scan', icon: '🦴', connected: true, category: 'imaging' },
  { id: 'whoop', name: 'Whoop', icon: '⌚', connected: false, category: 'wearable' },
  { id: 'garmin', name: 'Garmin', icon: '🏃', connected: false, category: 'fitness' },
  { id: 'prenuvo', name: 'Prenuvo MRI', icon: '🔬', connected: false, category: 'imaging' },
  { id: 'continuous_glucose', name: 'CGM', icon: '📈', connected: false, category: 'metabolic' },
  { id: 'genetic', name: 'Genetic Test', icon: '🧬', connected: false, category: 'labs' },
];

const connectedCount = dataSources.filter(s => s.connected).length;
const totalSources = dataSources.length;

// Discount tiers
const discountTiers = [
  { minSources: 2, discount: 3, name: 'Bronze' },
  { minSources: 4, discount: 7, name: 'Silver' },
  { minSources: 6, discount: 12, name: 'Gold' },
  { minSources: 8, discount: 18, name: 'Platinum' },
];

const getCurrentTier = () => {
  return discountTiers.reduce((best, tier) => 
    connectedCount >= tier.minSources ? tier : best
  , { minSources: 0, discount: 0, name: 'Base' });
};

const getNextTier = () => {
  const currentTier = getCurrentTier();
  const nextIndex = discountTiers.findIndex(t => t.name === currentTier.name) + 1;
  return nextIndex < discountTiers.length ? discountTiers[nextIndex] : null;
};

const currentTier = getCurrentTier();
const nextTier = getNextTier();
const sourcesToNextTier = nextTier ? nextTier.minSources - connectedCount : 0;

const getDiscountedPrice = (price) => {
  const discount = currentTier.discount;
  return Math.round(price * (1 - discount / 100) * 100) / 100;
};

// REAL TRUEMED CATALOG
const products = [
  // ===== SUPPLEMENTS =====
  {
    id: 'thorne-vitamin-d',
    name: "Vitamin D-5000",
    brand: "Thorne",
    price: 29,
    image: "/images/thorne-vitamin-d.png",
    category: "Supplements",
    productType: "Vitamin Supplement",
    hsaEligible: true,
    healthTags: ["vitamin-d", "immune", "bone-health", "mood"],
    description: "5,000 IU Vitamin D3 for optimal absorption and immune support",
    trustScore: 9.2,
    recommendedFor: {
      metric: "Vitamin D",
      value: "28 ng/mL",
      reason: "Your Vitamin D is below optimal (40-60 ng/mL). Supplementing can improve immune function, mood, and bone health."
    }
  },
  {
    id: 'thorne-creatine',
    name: "Creatine",
    brand: "Thorne",
    price: 49,
    image: "/images/thorne-creatine.png",
    category: "Supplements",
    productType: "Supplement",
    hsaEligible: true,
    healthTags: ["muscle", "strength", "recovery", "cognitive"],
    description: "NSF Certified creatine monohydrate for muscle and cognitive support",
    trustScore: 9.4,
    recommendedFor: null
  },
  {
    id: 'thorne-deep-sleep',
    name: "Deep Sleep Complex",
    brand: "Thorne",
    price: 79,
    image: "/images/thorne-deep-sleep.png",
    category: "Supplements",
    productType: "Sleep Supplement",
    hsaEligible: true,
    healthTags: ["sleep", "recovery", "stress"],
    description: "Comprehensive sleep support formula",
    trustScore: 8.7,
    recommendedFor: {
      metric: "Sleep Score",
      value: "72",
      reason: "Your sleep score has been averaging 72. This formula supports deeper, more restorative sleep phases."
    }
  },
  {
    id: 'thorne-magnesium',
    name: "Magnesium Glycinate",
    brand: "Thorne",
    price: 42,
    image: "/images/thorne-magnesium-glycinate.png",
    category: "Supplements",
    productType: "Mineral Supplement",
    hsaEligible: true,
    healthTags: ["sleep", "recovery", "stress", "muscle"],
    description: "Highly absorbable magnesium for sleep, muscle relaxation, and stress support",
    trustScore: 9.3,
    recommendedFor: {
      metric: "HRV",
      value: "38ms",
      reason: "Your HRV is below baseline. Magnesium supports nervous system regulation and may help improve HRV and sleep quality."
    }
  },
  {
    id: 'thorne-omega-3',
    name: "Super EPA Pro",
    brand: "Thorne",
    price: 56,
    image: "/images/thorne-omega-3.png",
    category: "Supplements",
    productType: "Fish Oil Supplement",
    hsaEligible: true,
    healthTags: ["inflammation", "heart", "brain", "recovery"],
    description: "High-concentration EPA omega-3 for inflammation and cardiovascular support",
    trustScore: 9.1,
    recommendedFor: {
      metric: "hs-CRP",
      value: "Moderate",
      reason: "Your inflammation markers are elevated. EPA omega-3s are clinically shown to reduce hs-CRP and support cardiovascular health."
    }
  },
  {
    id: 'dose-cholesterol',
    name: "Dose for Cholesterol",
    brand: "Dose",
    price: 99,
    image: "/images/dose-cholesterol.png",
    category: "Supplements",
    productType: "Supplement",
    hsaEligible: true,
    healthTags: ["cholesterol", "heart", "cardiovascular"],
    description: "Clinically-studied ingredients for healthy cholesterol levels",
    trustScore: 8.3,
    recommendedFor: {
      metric: "Cholesterol",
      value: "Borderline",
      reason: "Your cholesterol markers are borderline. This formula contains plant sterols and berberine to support healthy levels."
    }
  },
  {
    id: 'dose-liver',
    name: "Dose for your Liver",
    brand: "Dose",
    price: 99,
    image: "/images/dose-liver.png",
    category: "Supplements",
    productType: "Supplement",
    hsaEligible: true,
    healthTags: ["liver", "detox", "metabolic"],
    description: "Liver support with milk thistle and NAC",
    trustScore: 8.1,
    recommendedFor: {
      metric: "Liver Enzymes",
      value: "Elevated",
      reason: "Your liver enzymes are slightly elevated. This formula supports liver function and detoxification."
    }
  },
  {
    id: 'blueprint-longevity',
    name: "Longevity Mix",
    brand: "Blueprint by Bryan Johnson",
    price: 79,
    image: "/images/blueprint-longevity.png",
    category: "Supplements",
    productType: "Supplement Mix",
    hsaEligible: true,
    healthTags: ["longevity", "inflammation", "antioxidant"],
    description: "Bryan Johnson's comprehensive longevity supplement stack",
    trustScore: 8.5,
    recommendedFor: {
      metric: "Inflammation",
      value: "Moderate",
      reason: "Your hs-CRP indicates moderate inflammation. This stack includes curcumin, omega-3s, and antioxidants to address systemic inflammation."
    }
  },
  {
    id: 'blueprint-antioxidants',
    name: "Advanced Antioxidants",
    brand: "Blueprint by Bryan Johnson",
    price: 89,
    image: "/images/blueprint-antioxidants.png",
    category: "Supplements",
    productType: "Supplement",
    hsaEligible: true,
    healthTags: ["antioxidant", "aging", "cellular"],
    description: "Comprehensive antioxidant formula for cellular protection",
    recommendedFor: null
  },
  {
    id: 'blueprint-capsules',
    name: "Essential Capsules",
    brand: "Blueprint by Bryan Johnson",
    price: 79,
    image: "/images/blueprint-capsules.png",
    category: "Supplements",
    productType: "Supplement",
    hsaEligible: true,
    healthTags: ["foundational", "vitamins", "minerals"],
    description: "Daily essential vitamins and minerals",
    recommendedFor: null
  },
  {
    id: 'heart-soil-beef-organs',
    name: "Beef Organs",
    brand: "Heart & Soil",
    price: 49,
    image: "/images/heart-soil-beef-organs.png",
    category: "Supplements",
    productType: "Organ Supplement",
    hsaEligible: true,
    healthTags: ["iron", "b-vitamins", "energy", "ancestral"],
    description: "Grass-fed beef organ complex",
    trustScore: 9.6,
    recommendedFor: {
      metric: "Ferritin",
      value: "45 ng/mL",
      reason: "Your ferritin is on the lower end of optimal. Organ supplements are nature's multivitamin for bioavailable iron and B vitamins."
    }
  },
  {
    id: 'heart-soil-liver',
    name: "Pure American Liver",
    brand: "Heart & Soil",
    price: 49,
    image: "/images/heart-soil-liver.png",
    category: "Supplements",
    productType: "Liver Supplement",
    hsaEligible: true,
    healthTags: ["liver", "iron", "vitamin-a", "energy"],
    description: "100% grass-fed beef liver capsules",
    recommendedFor: null
  },
  {
    id: 'onnit-alpha-brain',
    name: "Alpha BRAIN®",
    brand: "ONNIT",
    price: 99,
    image: "/images/onnit-alpha-brain.png",
    category: "Supplements",
    productType: "Supplement",
    hsaEligible: true,
    healthTags: ["cognitive", "focus", "memory"],
    description: "Clinically studied nootropic for focus and memory",
    trustScore: 7.4,
    recommendedFor: null
  },
  {
    id: 'naked-whey',
    name: "Grass Fed Whey Protein",
    brand: "Naked Nutrition",
    price: 79,
    image: "/images/naked-whey.png",
    category: "Supplements",
    productType: "Protein Powder",
    hsaEligible: true,
    healthTags: ["protein", "muscle", "recovery"],
    description: "100% grass-fed whey protein, no additives",
    trustScore: 9.1,
    recommendedFor: null
  },
  {
    id: 'naked-collagen',
    name: "Collagen Peptides Protein",
    brand: "Naked Nutrition",
    price: 69,
    image: "/images/naked-collagen.png",
    category: "Supplements",
    productType: "Collagen",
    hsaEligible: true,
    healthTags: ["collagen", "skin", "joints", "gut"],
    description: "Grass-fed collagen peptides for skin and joint support",
    recommendedFor: null
  },
  {
    id: 'just-adrenal',
    name: "Adrenal Complex",
    brand: "Just Ingredients",
    price: 59,
    image: "/images/just-adrenal.png",
    category: "Supplements",
    productType: "Supplement",
    hsaEligible: true,
    healthTags: ["stress", "cortisol", "energy", "adrenal"],
    description: "Adaptogenic herbs for stress and adrenal support",
    trustScore: 8.2,
    recommendedFor: {
      metric: "Cortisol",
      value: "Elevated",
      reason: "Your cortisol levels are elevated. Adaptogenic herbs can help regulate your stress response and support adrenal health."
    }
  },

  // ===== SLEEP =====
  {
    id: 'eight-sleep-pod-5',
    name: "Pod 5",
    brand: "Eight Sleep",
    price: 2995,
    image: "/images/eight-sleep-pod-5.png",
    category: "Sleep",
    productType: "Smart Mattress Cover",
    hsaEligible: true,
    healthTags: ["sleep", "recovery", "temperature"],
    description: "Smart mattress cover with temperature regulation",
    recommendedFor: {
      metric: "Sleep Score",
      value: "72",
      reason: "Your sleep score has averaged 72. Temperature regulation can improve deep sleep by 20-30%."
    }
  },
  {
    id: 'eight-sleep-pod-5-ultra',
    name: "Pod 5 Ultra",
    brand: "Eight Sleep",
    price: 3495,
    image: "/images/eight-sleep-pod-5-ultra.png",
    category: "Sleep",
    productType: "Premium Smart Cover",
    hsaEligible: true,
    healthTags: ["sleep", "recovery", "temperature", "snoring"],
    description: "Premium smart cover with snoring detection and elevation",
    recommendedFor: null
  },
  {
    id: 'sleep-number-c4',
    name: "c4 Smart Bed",
    brand: "Sleep Number",
    price: 2899,
    image: "/images/sleep-number-c4.png",
    category: "Sleep",
    productType: "Smart Mattress",
    hsaEligible: true,
    healthTags: ["sleep", "pressure-relief", "adjustable"],
    description: "Adjustable firmness smart mattress with sleep tracking",
    recommendedFor: null
  },
  {
    id: 'sleep-number-climate360',
    name: "Climate360® Smart Bed",
    brand: "Sleep Number",
    price: 3499,
    image: "/images/sleep-number-climate360.png",
    category: "Sleep",
    productType: "Climate-Controlled Bed",
    hsaEligible: true,
    healthTags: ["sleep", "temperature", "climate"],
    description: "Full climate control with heating and cooling",
    recommendedFor: null
  },
  {
    id: 'hatch-restore',
    name: "Restore",
    brand: "Hatch",
    price: 129,
    image: "/images/hatch-restore.png",
    category: "Sleep",
    productType: "Smart Sleep Device",
    hsaEligible: true,
    healthTags: ["sleep", "circadian", "light-therapy"],
    description: "Sunrise alarm and sleep sounds device",
    recommendedFor: {
      metric: "Sleep Score",
      value: "72",
      reason: "Light exposure timing affects sleep quality. A sunrise alarm can help regulate your circadian rhythm for better sleep."
    }
  },
  {
    id: 'helix-midnight',
    name: "Helix Midnight",
    brand: "Helix Sleep",
    price: 1199,
    image: "/images/helix-midnight.png",
    category: "Sleep",
    productType: "Hybrid Mattress",
    hsaEligible: true,
    healthTags: ["sleep", "pressure-relief", "side-sleeper"],
    description: "Hybrid mattress designed for side sleepers",
    recommendedFor: null
  },
  {
    id: 'helix-midnight-luxe',
    name: "Helix Midnight Luxe",
    brand: "Helix Sleep",
    price: 2099,
    image: "/images/helix-midnight-luxe.png",
    category: "Sleep",
    productType: "Luxury Hybrid Mattress",
    hsaEligible: true,
    healthTags: ["sleep", "pressure-relief", "cooling"],
    description: "Premium hybrid with cooling technology",
    recommendedFor: null
  },
  {
    id: 'bearaby-weighted',
    name: "Cotton Weighted Blanket",
    brand: "Bearaby",
    price: 199,
    image: "/images/bearaby-weighted.png",
    category: "Sleep",
    productType: "Weighted Blanket",
    hsaEligible: true,
    healthTags: ["sleep", "anxiety", "stress"],
    description: "Organic cotton weighted blanket for deep pressure therapy",
    recommendedFor: {
      metric: "Cortisol",
      value: "Elevated",
      reason: "Elevated cortisol can disrupt sleep. Weighted blankets provide deep pressure stimulation that activates the parasympathetic nervous system."
    }
  },
  {
    id: 'cozy-earth-comforter',
    name: "Bamboo Viscose Comforter",
    brand: "Cozy Earth",
    price: 449,
    image: "/images/cozy-earth-comforter.png",
    category: "Sleep",
    productType: "Comforter",
    hsaEligible: true,
    healthTags: ["sleep", "temperature", "comfort"],
    description: "Temperature-regulating bamboo comforter",
    recommendedFor: null
  },
  {
    id: 'saatva-classic',
    name: "Saatva Classic",
    brand: "Saatva",
    price: 1299,
    image: "/images/saatva-classic.png",
    category: "Sleep",
    productType: "Classic Mattress",
    hsaEligible: true,
    healthTags: ["sleep", "back-support", "luxury"],
    description: "Luxury innerspring mattress with lumbar support",
    recommendedFor: null
  },

  // ===== FITNESS EQUIPMENT =====
  {
    id: 'peloton-bike',
    name: "Peloton Bike",
    brand: "Peloton",
    price: 1495,
    image: "/images/peloton-bike.png",
    category: "Fitness",
    productType: "Exercise Bike",
    hsaEligible: true,
    healthTags: ["cardio", "vo2max", "cycling"],
    description: "Connected fitness bike with live and on-demand classes",
    recommendedFor: {
      metric: "VO2 Max",
      value: "38 mL/kg/min",
      reason: "Your VO2 max is average for your age. Consistent cardio training can improve cardiovascular health and longevity markers."
    }
  },
  {
    id: 'peloton-bike-plus',
    name: "Peloton Bike+",
    brand: "Peloton",
    price: 1995,
    image: "/images/peloton-bike-plus.png",
    category: "Fitness",
    productType: "Premium Exercise Bike",
    hsaEligible: true,
    healthTags: ["cardio", "vo2max", "cycling", "strength"],
    description: "Premium bike with rotating screen and auto-resistance",
    recommendedFor: null
  },
  {
    id: 'peloton-tread',
    name: "Peloton Tread+",
    brand: "Peloton",
    price: 2495,
    image: "/images/peloton-tread.png",
    category: "Fitness",
    productType: "Treadmill",
    hsaEligible: true,
    healthTags: ["cardio", "running", "vo2max"],
    description: "Premium treadmill with immersive running experience",
    recommendedFor: null
  },
  {
    id: 'peloton-row',
    name: "Peloton Row+",
    brand: "Peloton",
    price: 2295,
    image: "/images/peloton-row.png",
    category: "Fitness",
    productType: "Rowing Machine",
    hsaEligible: true,
    healthTags: ["cardio", "full-body", "low-impact"],
    description: "Connected rowing machine with form feedback",
    recommendedFor: null
  },
  {
    id: 'tonal-2',
    name: "Tonal 2",
    brand: "Tonal",
    price: 3995,
    image: "/images/tonal-2.png",
    category: "Fitness",
    productType: "Wall-Mounted Strength Machine",
    hsaEligible: true,
    healthTags: ["strength", "muscle", "resistance"],
    description: "AI-powered digital weight system",
    recommendedFor: {
      metric: "Muscle Mass",
      value: "142 lbs",
      reason: "Resistance training is essential for maintaining and building muscle mass. Tonal's adaptive resistance adjusts to your strength in real-time."
    }
  },
  {
    id: 'tonal-refurbished',
    name: "Tonal 1 Certified Refurbished",
    brand: "Tonal",
    price: 1799,
    image: "/images/tonal-refurbished.png",
    category: "Fitness",
    productType: "Wall-Mounted Machine (Refurbished)",
    hsaEligible: true,
    healthTags: ["strength", "muscle", "resistance"],
    description: "Certified refurbished Tonal with full warranty",
    recommendedFor: null
  },
  {
    id: 'concept2-rowerg',
    name: "RowErg",
    brand: "Concept2",
    price: 1299,
    image: "/images/concept2-rowerg.png",
    category: "Fitness",
    productType: "Rowing Machine",
    hsaEligible: true,
    healthTags: ["cardio", "full-body", "vo2max"],
    description: "The gold standard in rowing machines",
    recommendedFor: null
  },
  {
    id: 'concept2-bikeerg',
    name: "BikeErg",
    brand: "Concept2",
    price: 1099,
    image: "/images/concept2-bikeerg.png",
    category: "Fitness",
    productType: "Stationary Bike",
    hsaEligible: true,
    healthTags: ["cardio", "cycling", "vo2max"],
    description: "Air resistance stationary bike",
    recommendedFor: null
  },
  {
    id: 'rogue-echo-bike',
    name: "Rogue Echo Bike V3.0",
    brand: "Rogue Fitness",
    price: 695,
    image: "/images/rogue-echo-bike.png",
    category: "Fitness",
    productType: "Fan Bike",
    hsaEligible: true,
    healthTags: ["cardio", "hiit", "conditioning"],
    description: "Belt-driven air bike for high-intensity training",
    recommendedFor: null
  },
  {
    id: 'ergatta-rower',
    name: "The Ergatta Rower",
    brand: "Ergatta",
    price: 2999,
    image: "/images/ergatta-rower.png",
    category: "Fitness",
    productType: "Premium Rower",
    hsaEligible: true,
    healthTags: ["cardio", "full-body", "gaming"],
    description: "Water rower with gamified workout experience",
    recommendedFor: null
  },
  {
    id: 'wahoo-kickr-run',
    name: "KICKR RUN Treadmill",
    brand: "Wahoo",
    price: 1999,
    image: "/images/wahoo-kickr-run.png",
    category: "Fitness",
    productType: "Smart Treadmill",
    hsaEligible: true,
    healthTags: ["cardio", "running", "smart"],
    description: "Smart treadmill with auto-incline and Zwift integration",
    recommendedFor: null
  },
  {
    id: 'stepr-plus',
    name: "STEPR+",
    brand: "STEPR",
    price: 2995,
    image: "/images/stepr-plus.png",
    category: "Fitness",
    productType: "Stair Climber",
    hsaEligible: true,
    healthTags: ["cardio", "stairs", "lower-body"],
    description: "Connected stair climber with classes",
    recommendedFor: null
  },
  {
    id: 'technogym-run',
    name: "Technogym Run",
    brand: "Technogym",
    price: 2499,
    image: "/images/technogym-run.png",
    category: "Fitness",
    productType: "Treadmill",
    hsaEligible: true,
    healthTags: ["cardio", "running", "premium"],
    description: "Premium treadmill with biorhythm training",
    recommendedFor: null
  },

  // ===== RECOVERY =====
  {
    id: 'theragun-pro',
    name: "Theragun PRO",
    brand: "Therabody",
    price: 449,
    image: "/images/theragun-pro.png",
    category: "Recovery",
    productType: "Percussive Therapy",
    hsaEligible: true,
    healthTags: ["recovery", "muscle", "soreness"],
    description: "Professional-grade percussive therapy device",
    recommendedFor: {
      metric: "Cortisol",
      value: "Elevated",
      reason: "Elevated cortisol can impair recovery. Percussive therapy activates parasympathetic response and accelerates muscle recovery."
    }
  },
  {
    id: 'power-plate-move',
    name: "MOVE",
    brand: "Power Plate",
    price: 1995,
    image: "/images/power-plate-move.png",
    category: "Recovery",
    productType: "Vibration Plate",
    hsaEligible: true,
    healthTags: ["recovery", "circulation", "bone-density"],
    description: "Whole-body vibration platform for recovery",
    recommendedFor: null
  },
  {
    id: 'wahoo-tickr',
    name: "TICKR FIT Heart Rate Monitor",
    brand: "Wahoo",
    price: 149,
    image: "/images/wahoo-tickr.png",
    category: "Wearables",
    productType: "Heart Rate Monitor",
    hsaEligible: true,
    healthTags: ["heart-rate", "training", "monitoring"],
    description: "Armband heart rate monitor for workouts",
    recommendedFor: null
  },

  // ===== MORE FITNESS =====
  {
    id: 'major-fitness-b52',
    name: "B52 PRO All-in-One Smith Machine",
    brand: "Major Fitness",
    price: 2499,
    image: "/images/major-fitness-b52.png",
    category: "Fitness",
    productType: "All-in-One Smith Machine",
    hsaEligible: true,
    healthTags: ["strength", "home-gym", "versatile"],
    description: "Complete home gym solution with Smith machine, cable system, and more",
    recommendedFor: null
  },
  {
    id: 'ritfit-smith',
    name: "M1 PRO Smith Machine Home Gym Package",
    brand: "RITFIT",
    price: 1799,
    image: "/images/ritfit-smith.png",
    category: "Fitness",
    productType: "Smith Machine Package",
    hsaEligible: true,
    healthTags: ["strength", "home-gym", "versatile"],
    description: "All-in-one workout system for home",
    recommendedFor: null
  },
  {
    id: 'titan-functional-trainer',
    name: "Functional Trainer",
    brand: "Titan Fitness",
    price: 1099,
    image: "/images/titan-functional-trainer.png",
    category: "Fitness",
    productType: "Cable Machine",
    hsaEligible: true,
    healthTags: ["strength", "cable", "functional"],
    description: "Dual adjustable pulley system",
    recommendedFor: null
  },
  {
    id: 'fightcamp-elite',
    name: "FightCamp Elite",
    brand: "FightCamp",
    price: 499,
    image: "/images/fightcamp-elite.png",
    category: "Fitness",
    productType: "Premium Boxing System",
    hsaEligible: true,
    healthTags: ["cardio", "boxing", "stress-relief"],
    description: "At-home boxing with punch tracking",
    recommendedFor: {
      metric: "Cortisol",
      value: "Elevated",
      reason: "Boxing is highly effective for stress relief. The combination of cardio and striking movements helps regulate cortisol levels."
    }
  },
  {
    id: 'speediance-gym-monster',
    name: "Speediance Gym Monster",
    brand: "SPEEDIANCE",
    price: 2999,
    image: "/images/speediance-gym-monster.png",
    category: "Fitness",
    productType: "Multi-Function Machine",
    hsaEligible: true,
    healthTags: ["strength", "cable", "smart"],
    description: "AI-powered cable machine with touchscreen",
    recommendedFor: null
  },
  {
    id: 'canyon-gravel',
    name: "Grizl CF 7 Escape",
    brand: "Canyon",
    price: 2299,
    image: "/images/canyon-gravel.png",
    category: "Fitness",
    productType: "Gravel Bike",
    hsaEligible: true,
    healthTags: ["cardio", "outdoor", "cycling"],
    description: "Carbon gravel bike for adventure riding",
    recommendedFor: null
  },
];

const categories = ["All", "Supplements", "Sleep", "Fitness", "Recovery", "Wearables"];

// Components
const HealthSignal = ({ icon, label, value, status }) => {
  const statusColors = {
    good: "bg-emerald-50 text-emerald-700 border-emerald-200",
    warning: "bg-teal-50 text-teal-800 border-teal-200",
    alert: "bg-rose-50 text-rose-700 border-rose-200"
  };
  
  return (
    <div className={`px-4 py-3 rounded-2xl border ${statusColors[status]}`}>
      <div className="text-xs opacity-70 uppercase tracking-wide">{label}</div>
      <div className="font-semibold">{value}</div>
    </div>
  );
};

const ProductCard = ({ product, onClick, compact = false, showDiscount = true }) => {
  const owned = isOwned(product.id);
  const discountedPrice = getDiscountedPrice(product.price);
  const hasDiscount = showDiscount && currentTier.discount > 0 && !owned;
  const showTrustScore = product.trustScore && product.trustScore >= 8.0 && !product.brand.includes('Blueprint');
  const getTrustLabel = (score) => score >= 9.0 ? 'Excellent' : 'Very Good';
  
  const formatPrice = (price) => {
    return price >= 1000 ? price.toLocaleString() : price;
  };
  
  if (compact) {
    return (
      <button 
        onClick={onClick}
        className="flex items-center gap-3 p-3 bg-white rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all text-left w-full"
      >
        <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 overflow-hidden">
          {product.image.startsWith('http') || product.image.startsWith('/') ? (
            <img src={product.image} alt={product.name} className="w-full h-full object-contain p-1" />
          ) : (
            product.image
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-gray-500">{product.brand}</span>
            {showTrustScore && (
              <span className="inline-flex items-center text-xs font-medium text-teal-700 bg-teal-50 px-1.5 py-0.5 rounded">
                {product.trustScore} {getTrustLabel(product.trustScore)}
              </span>
            )}
          </div>
          <div className="font-medium text-gray-900 truncate">{product.name}</div>
          {owned ? (
            <div className="text-sm text-emerald-600 font-medium">Owned ✓</div>
          ) : hasDiscount ? (
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-gray-900">${formatPrice(discountedPrice)}</span>
              <span className="text-xs text-gray-400 line-through">${formatPrice(product.price)}</span>
            </div>
          ) : (
            <div className="text-sm font-semibold text-gray-900">${formatPrice(product.price)}</div>
          )}
        </div>
      </button>
    );
  }
  
  return (
    <button 
      onClick={onClick}
      className={`bg-white rounded-3xl border overflow-hidden hover:shadow-md transition-all text-left flex flex-col ${owned ? 'border-emerald-200' : 'border-gray-100 hover:border-gray-200'}`}
    >
      <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center text-5xl relative flex-shrink-0 overflow-hidden">
        {product.image.startsWith('http') || product.image.startsWith('/') ? (
          <img src={product.image} alt={product.name} className="w-full h-full object-contain p-4" />
        ) : (
          product.image
        )}
        {owned && (
          <div className="absolute top-3 right-3 bg-emerald-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
            Owned
          </div>
        )}
        {hasDiscount && !owned && (
          <div className="absolute top-3 right-3 bg-teal-700 text-white text-xs font-semibold px-2 py-1 rounded-full">
            {currentTier.discount}% OFF
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-gray-500 uppercase tracking-wide">{product.brand}</span>
          {showTrustScore && (
            <span className="inline-flex items-center text-xs font-medium text-teal-700 bg-teal-50 px-1.5 py-0.5 rounded">
              {product.trustScore} {getTrustLabel(product.trustScore)}
            </span>
          )}
        </div>
        <div className="font-semibold text-gray-900 mt-1 line-clamp-2 min-h-[2.5rem]">{product.name}</div>
        <div className="flex items-center justify-between mt-2">
          {owned ? (
            <span className="text-sm text-emerald-600 font-medium">You own this</span>
          ) : hasDiscount ? (
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg">${formatPrice(discountedPrice)}</span>
              <span className="text-sm text-gray-400 line-through">${formatPrice(product.price)}</span>
              {product.recommendedFor && (
                <span className="text-teal-600" title="Recommended for you">✨</span>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg">${formatPrice(product.price)}</span>
              {product.recommendedFor && (
                <span className="text-teal-600" title="Recommended for you">✨</span>
              )}
            </div>
          )}
        </div>
      </div>
    </button>
  );
};

const RecommendationCard = ({ product, onClick, lmnCoverage }) => {
  const [expanded, setExpanded] = React.useState(false);
  const discountedPrice = getDiscountedPrice(product.price);
  const hasDiscount = currentTier.discount > 0;
  
  const formatPrice = (price) => {
    return price >= 1000 ? price.toLocaleString() : price;
  };
  
  return (
    <div className="bg-white rounded-3xl p-5 text-left hover:shadow-xl transition-all shadow-lg border border-gray-100 w-full">
      <button
        onClick={onClick}
        className="w-full text-left"
      >
        <div className="flex items-start gap-4">
          <div className="w-24 h-24 bg-gray-50 rounded-2xl flex items-center justify-center text-4xl shadow-sm flex-shrink-0 overflow-hidden">
            {product.image.startsWith('http') || product.image.startsWith('/') ? (
              <img src={product.image} alt={product.name} className="w-full h-full object-contain p-3" />
            ) : (
              product.image
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <div className="text-xs text-teal-700 font-semibold uppercase tracking-wide">
                Based on your {product.recommendedFor.metric}
              </div>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setExpanded(!expanded);
                }}
                className="p-1"
              >
                <span className={`text-teal-600 text-xs transition-transform inline-block ${expanded ? 'rotate-180' : ''}`}>▼</span>
              </button>
            </div>
            <div className="font-bold text-gray-900 mt-1">{product.name}</div>
            <div className="text-sm text-gray-600 mt-0.5">{product.brand}</div>
            <div className="mt-2">
              {hasDiscount ? (
                <div className="flex items-center gap-2">
                  <span className="font-bold text-lg">${formatPrice(discountedPrice)}</span>
                  <span className="text-xs text-gray-400 line-through">${formatPrice(product.price)}</span>
                  <span className="text-xs text-teal-700 font-semibold">{currentTier.discount}% off</span>
                </div>
              ) : (
                <div className="font-bold text-lg">${formatPrice(product.price)}</div>
              )}
            </div>
          </div>
        </div>
      </button>
      
      {/* Expanded explanation */}
      {expanded && (
        <div className="mt-3 p-3 bg-white border border-gray-100 rounded-xl">
          <div className="text-sm text-gray-700 leading-relaxed">
            {product.recommendedFor.reason}
          </div>
        </div>
      )}

      {/* LMN coverage line and Trust Score */}
      {lmnCoverage && (
        <div className="mt-3 flex items-center justify-between">
          <span className="inline-block px-3 py-2 bg-teal-50 rounded-xl text-xs text-teal-800 font-medium">
            ✓ LMN on file. Expires {new Date(lmnCoverage.expires).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
          {product.trustScore && product.trustScore >= 8.0 && !product.brand.includes('Blueprint') && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-amber-50 rounded-lg text-xs text-amber-700 font-medium border border-amber-200">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {product.trustScore} Trust Score
            </span>
          )}
        </div>
      )}
    </div>
  );
};

// Carousel Card - simplified card for horizontal carousels (For You section only)
const CarouselCard = ({ product, onClick }) => {
  const discountedPrice = getDiscountedPrice(product.price);
  const hasDiscount = currentTier.discount > 0;

  const formatPrice = (price) => {
    return price >= 1000 ? price.toLocaleString() : price;
  };

  return (
    <button
      onClick={onClick}
      className="flex-shrink-0 w-36 bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-all text-left"
    >
      <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center overflow-hidden">
        {product.image.startsWith('http') || product.image.startsWith('/') ? (
          <img src={product.image} alt={product.name} className="w-full h-full object-contain p-2" />
        ) : (
          <span className="text-4xl">{product.image}</span>
        )}
      </div>
      <div className="p-3">
        <div className="text-xs text-gray-500 uppercase tracking-wide truncate">{product.brand}</div>
        <div className="font-medium text-gray-900 text-sm mt-0.5 line-clamp-2 min-h-[2.5rem]">{product.name}</div>
        <div className="mt-1.5">
          {hasDiscount ? (
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-sm">${formatPrice(discountedPrice)}</span>
              <span className="text-xs text-gray-400 line-through">${formatPrice(product.price)}</span>
            </div>
          ) : (
            <span className="font-bold text-sm">${formatPrice(product.price)}</span>
          )}
        </div>
      </div>
    </button>
  );
};

// Carousel Section - horizontal scrolling row with header
const CarouselSection = ({ title, products, onProductClick, onHeaderClick }) => {
  if (!products || products.length === 0) return null;

  return (
    <div className="mb-6">
      <button
        onClick={() => onHeaderClick && onHeaderClick(title, products)}
        className="px-6 mb-3 flex items-center justify-between w-full text-left group"
      >
        <h3 className="font-semibold text-gray-900">{title}</h3>
        <svg className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>
      <div
        className="flex gap-3 overflow-x-auto px-6 pb-2 hide-scrollbar"
        style={{scrollbarWidth: 'none', msOverflowStyle: 'none'}}
      >
        {products.map(product => (
          <CarouselCard
            key={product.id}
            product={product}
            onClick={() => onProductClick(product)}
          />
        ))}
      </div>
    </div>
  );
};

// Main App
export default function FSAHealthApp() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedProductLmn, setSelectedProductLmn] = useState(null);
  const [shopScrollPosition, setShopScrollPosition] = useState(0);
  const shopScrollRef = React.useRef(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [cartConfirmation, setCartConfirmation] = useState(null); // product just added
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDocument, setSelectedDocument] = useState(null); // { type: 'lmn' | 'receipt', order: order }
  const [showSubscriptionsOnly, setShowSubscriptionsOnly] = useState(false);
  const [showProfileDrawer, setShowProfileDrawer] = useState(false);
  const [showBalanceDrawer, setShowBalanceDrawer] = useState(false);
  const [lmnActiveTab, setLmnActiveTab] = useState('letter'); // 'letter' | 'eligible'
  const [expandedBalanceSections, setExpandedBalanceSections] = useState({
    reimbursements: false,
    subscriptions: false,
    outside: false,
  });
  const [manualEntries, setManualEntries] = useState([
    { id: 'manual-1', description: 'CVS - First Aid Kit', amount: 45.99, date: '2025-01-15' },
    { id: 'manual-2', description: 'Walgreens - Prescription', amount: 127.50, date: '2025-01-22' },
  ]);
  const [newEntryDescription, setNewEntryDescription] = useState('');
  const [newEntryAmount, setNewEntryAmount] = useState('');
  
  // Split payment state
  const [paymentMethod, setPaymentMethod] = useState('fsa'); // 'fsa', 'visa', 'apple', 'split-visa', 'split-apple'
  const [splitPercentFSA, setSplitPercentFSA] = useState(50);
  const [showSplitPayment, setShowSplitPayment] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState('cart'); // 'cart' or 'payment'
  const [showCartItems, setShowCartItems] = useState(false); // collapsed cart items on payment step

  // Restore shop scroll position when returning from product detail
  React.useEffect(() => {
    if (!selectedProduct && currentView === 'shop' && shopScrollRef.current && shopScrollPosition > 0) {
      shopScrollRef.current.scrollTop = shopScrollPosition;
    }
  }, [selectedProduct, currentView]);

  // Scroll to top when entering product detail
  React.useEffect(() => {
    if (selectedProduct && shopScrollRef.current) {
      shopScrollRef.current.scrollTop = 0;
    }
  }, [selectedProduct]);

  // Order confirmation state
  const [showOrderConfirmation, setShowOrderConfirmation] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [expandedRetailers, setExpandedRetailers] = useState({});

  // Category filter view state (for For You page)
  const [showCategoryFilter, setShowCategoryFilter] = useState(false);
  const [filterCategory, setFilterCategory] = useState(null);
  const [homeSearchQuery, setHomeSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [recentSearches, setRecentSearches] = useState(['bulking up', 'animal-based', 'peloton', 'mattresses']);
  const [searchInputFocused, setSearchInputFocused] = useState(false);
  const [expandedCarousel, setExpandedCarousel] = useState(null); // { title, products }
  const [aiInsightsExpanded, setAiInsightsExpanded] = useState(false);
  const [showAiRecommendations, setShowAiRecommendations] = useState(false);

  // Scroll to top when order confirmation page is shown
  React.useEffect(() => {
    if (showOrderConfirmation) {
      window.scrollTo(0, 0);
    }
  }, [showOrderConfirmation]);

  const fsaBalance = 2847.52;
  
  // Order history with LMNs and receipts
  const [orders, setOrders] = useState([
    {
      id: 'order-001',
      product: {
        name: "Pod 5",
        brand: "Eight Sleep",
        image: "/images/eight-sleep-pod-5.png",
        price: 2995,
      },
      purchaseDate: '2024-11-15',
      status: 'delivered',
      isSubscription: false,
      paymentMethod: 'fsa', // 'fsa' or 'credit'
      reimbursementStatus: null, // null, 'pending', 'submitted', 'approved'
      lmn: {
        id: 'lmn-001',
        provider: 'Dr. Sarah Chen, MD',
        diagnosis: 'Insomnia (G47.00), Sleep-Wake Disorder',
        issued: '2024-11-10',
        expires: '2025-11-10',
        status: 'valid'
      },
      receipt: {
        id: 'rcpt-001',
        total: 2785.35,
        discount: 209.65,
        date: '2024-11-15',
      }
    },
    {
      id: 'order-002',
      product: {
        name: "Vitamin C",
        brand: "Thorne",
        image: "/images/thorne-vitamin-d.png",
        price: 32,
      },
      purchaseDate: '2024-12-02',
      status: 'delivered',
      isSubscription: true,
      subscriptionFrequency: 'Monthly',
      nextDelivery: '2025-02-02',
      paymentMethod: 'credit',
      reimbursementStatus: 'approved',
      lmn: {
        id: 'lmn-002',
        provider: 'Dr. Sarah Chen, MD',
        diagnosis: 'Vitamin B Deficiency (E53.8)',
        issued: '2024-12-01',
        expires: '2025-12-01',
        status: 'valid'
      },
      receipt: {
        id: 'rcpt-002',
        total: 29.76,
        discount: 2.24,
        date: '2024-12-02',
      }
    },
    {
      id: 'order-003',
      product: {
        name: "Theragun PRO",
        brand: "Therabody",
        image: "/images/theragun-pro.png",
        price: 449,
      },
      purchaseDate: '2024-12-20',
      status: 'delivered',
      isSubscription: false,
      paymentMethod: 'apple',
      reimbursementStatus: 'pending', // Needs action!
      lmn: {
        id: 'lmn-003',
        provider: 'Dr. Michael Torres, PT',
        diagnosis: 'Chronic Muscle Pain (M79.1), Myofascial Pain Syndrome',
        issued: '2024-12-18',
        expires: '2025-12-18',
        status: 'valid'
      },
      receipt: {
        id: 'rcpt-003',
        total: 417.57,
        discount: 31.43,
        date: '2024-12-20',
      }
    },
    {
      id: 'order-004',
      product: {
        name: "TICKR Fit Heart Rate Monitor",
        brand: "Wahoo",
        image: "/images/wahoo-tickr.png",
        price: 79,
      },
      purchaseDate: '2025-01-08',
      status: 'shipped',
      isSubscription: false,
      trackingNumber: '1Z999AA10123456784',
      paymentMethod: 'fsa',
      reimbursementStatus: null,
      lmn: {
        id: 'lmn-004',
        provider: 'Dr. Sarah Chen, MD',
        diagnosis: 'Cardiovascular Monitoring (Z13.6)',
        issued: '2025-01-05',
        expires: '2026-01-05',
        status: 'valid'
      },
      receipt: {
        id: 'rcpt-004',
        total: 73.47,
        discount: 5.53,
        date: '2025-01-08',
      }
    },
    {
      id: 'order-005',
      product: {
        name: "Blueberry Nut Mix",
        brand: "Blueprint by Bryan Johnson",
        image: "/images/blue-berry-nut-mix.png",
        price: 79,
      },
      purchaseDate: '2025-01-20',
      status: 'delivered',
      isSubscription: true,
      subscriptionFrequency: 'Monthly',
      nextDelivery: '2025-02-20',
      paymentMethod: 'credit',
      reimbursementStatus: 'pending', // Needs action!
      lmn: {
        id: 'lmn-005',
        provider: 'Dr. Sarah Chen, MD',
        diagnosis: 'Chronic Inflammation (R68.89)',
        issued: '2025-01-18',
        expires: '2026-01-18',
        status: 'valid'
      },
      receipt: {
        id: 'rcpt-005',
        total: 73.47,
        discount: 5.53,
        date: '2025-01-20',
      }
    },
  ]);
  const recommendedProducts = products.filter(p => p.recommendedFor && !isOwned(p.id));

  // Carousel category filters for For You section
  const bloodworkTags = ['vitamin-d', 'cholesterol', 'liver', 'iron', 'b-vitamins', 'ferritin', 'immune', 'inflammation'];
  const sleepTags = ['sleep', 'recovery', 'stress', 'circadian', 'temperature'];
  const workoutTags = ['cardio', 'strength', 'muscle', 'vo2max', 'running', 'cycling', 'hiit', 'conditioning', 'full-body'];

  const bloodworkProducts = products.filter(p =>
    !isOwned(p.id) && p.healthTags?.some(t => bloodworkTags.includes(t))
  ).slice(0, 10);

  const sleepProducts = products.filter(p =>
    !isOwned(p.id) && p.healthTags?.some(t => sleepTags.includes(t))
  ).slice(0, 10);

  const workoutProducts = products.filter(p =>
    !isOwned(p.id) && p.healthTags?.some(t => workoutTags.includes(t))
  ).slice(0, 10);

  // LMN expiring soon - products that would typically have LMN coverage
  const lmnExpiringProducts = products.filter(p =>
    !isOwned(p.id) && p.healthTags?.some(t =>
      ['sleep', 'vitamin-d', 'cholesterol', 'liver', 'inflammation', 'recovery', 'cardio', 'strength'].includes(t)
    )
  ).slice(0, 8);

  // High trust score products
  const highTrustProducts = products.filter(p =>
    !isOwned(p.id) && p.trustScore && p.trustScore >= 8.5
  ).slice(0, 10);

  // Light Labs tested products (Thorne and Heart & Soil)
  const lightLabsProducts = products.filter(p =>
    !isOwned(p.id) && (p.brand === 'Thorne' || p.brand === 'Heart & Soil')
  ).slice(0, 10);

  // Discover more - products not in any carousel
  const carouselProductIds = new Set([
    ...bloodworkProducts.map(p => p.id),
    ...sleepProducts.map(p => p.id),
    ...workoutProducts.map(p => p.id),
    ...lightLabsProducts.map(p => p.id),
    ...lmnExpiringProducts.map(p => p.id),
    ...highTrustProducts.map(p => p.id),
  ]);
  const discoverMoreProducts = products.filter(p =>
    !isOwned(p.id) && !carouselProductIds.has(p.id)
  );

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const notOwned = !isOwned(p.id);
    return matchesCategory && matchesSearch && notOwned;
  });

  const addToCart = (product) => {
    setCart([...cart, product]);
    setCartConfirmation(product);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const cartTotal = cart.reduce((sum, item) => sum + getDiscountedPrice(item.price), 0);
  
  const formatPrice = (price) => {
    return price >= 1000 ? price.toLocaleString() : price;
  };

  // Cart View
  if (showCart) {
    const fsaBalanceAfterPurchase = fsaBalance - cartTotal;
    
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-md mx-auto bg-white min-h-screen">
          {/* Header */}
          <div className="sticky top-0 bg-white/90 backdrop-blur-lg z-10 px-4 py-3 flex items-center gap-4 border-b border-gray-100">
            <button
              onClick={() => {
                if (checkoutStep === 'payment') {
                  setCheckoutStep('cart');
                } else {
                  setShowCart(false);
                  setCheckoutStep('cart');
                }
              }}
              className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center"
            >
              ←
            </button>
            <span className="font-medium">{checkoutStep === 'payment' ? 'Review order' : 'Your Cart'}</span>
            <span className="ml-auto text-sm text-gray-500">{cart.length} item{cart.length !== 1 ? 's' : ''}</span>
          </div>

          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="text-6xl mb-4">🛒</div>
              <div className="text-xl font-semibold text-gray-900 mb-2">Your cart is empty</div>
              <p className="text-gray-500 mb-6">Add some products to get started</p>
              <button
                onClick={() => {
                  setShowCart(false);
                  setCheckoutStep('cart');
                  setCurrentView('shop');
                }}
                className="px-6 py-3 bg-gray-900 text-white rounded-xl font-semibold"
              >
                Browse Products
              </button>
            </div>
          ) : (
            <>
              {/* Cart Items - Cart Step Only */}
              {checkoutStep === 'cart' && (
              <div className="p-6 space-y-3">
                {cart.map((item, index) => {
                  const discountedPrice = getDiscountedPrice(item.price);
                  const hasDiscount = currentTier.discount > 0;
                  
                  return (
                    <div key={`${item.id}-${index}`} className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                      <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center text-3xl flex-shrink-0 overflow-hidden">
                        {item.image.startsWith('http') || item.image.startsWith('/') ? (
                          <img src={item.image} alt={item.name} className="w-full h-full object-contain p-2" />
                        ) : (
                          item.image
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-gray-900 truncate">{item.name}</div>
                        <div className="text-sm text-gray-500">{item.brand}</div>
                        {hasDiscount ? (
                          <div className="flex items-center gap-2 mt-1">
                            <span className="font-bold text-gray-900">${formatPrice(discountedPrice)}</span>
                            <span className="text-xs text-gray-400 line-through">${formatPrice(item.price)}</span>
                          </div>
                        ) : (
                          <div className="font-bold text-gray-900 mt-1">${formatPrice(item.price)}</div>
                        )}
                      </div>
                      <button 
                        onClick={() => removeFromCart(index)}
                        className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 hover:bg-red-100 hover:text-red-600 flex items-center justify-center transition-colors"
                      >
                        ✕
                      </button>
                    </div>
                  );
                })}
              </div>
              )}

              {/* Order Summary - Cart Step Only */}
              {checkoutStep === 'cart' && (
              <div className="px-6 pb-44">
                <div className="bg-gray-50 rounded-2xl p-5">
                  <div className="text-sm font-semibold text-gray-900 mb-3">Order Summary</div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Subtotal</span>
                      <span className="text-gray-900">${formatPrice(cart.reduce((sum, item) => sum + item.price, 0).toFixed(2))}</span>
                    </div>
                    {currentTier.discount > 0 && (
                      <div className="flex justify-between text-teal-700">
                        <span>{currentTier.name} Discount ({currentTier.discount}%)</span>
                        <span>-${formatPrice((cart.reduce((sum, item) => sum + item.price, 0) - cartTotal).toFixed(2))}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-gray-500">Shipping & Handling</span>
                      <span className="text-emerald-600 font-medium">Free</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-gray-200">
                      <div>
                        <span className="font-semibold text-gray-900">Total</span>
                        <span className="text-xs text-gray-500 ml-1">Before tax</span>
                      </div>
                      <span className="font-bold text-lg text-gray-900">${formatPrice(cartTotal.toFixed(2))}</span>
                    </div>
                  </div>
                </div>

                {/* LMN Ready Message */}
                <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center gap-3">
                  <span className="text-2xl">⚡</span>
                  <div>
                    <div className="font-semibold text-amber-900">Ready to go — no paperwork needed!</div>
                    <div className="text-sm text-amber-700">Your LMNs are on file. Just tap checkout.</div>
                  </div>
                </div>
              </div>
              )}

              {/* Order Details - Payment Step */}
              {checkoutStep === 'payment' && (
              <div className="px-6 pt-4 pb-4 space-y-4">
                {/* Collapsible Cart Items */}
                <div className="bg-gray-50 rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setShowCartItems(!showCartItems)}
                    className="w-full p-4 flex items-center justify-between text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex -space-x-2">
                        {cart.slice(0, 3).map((item, idx) => (
                          <div key={idx} className="w-8 h-8 bg-white rounded-lg border border-gray-200 flex items-center justify-center overflow-hidden">
                            {item.image.startsWith('http') || item.image.startsWith('/') ? (
                              <img src={item.image} alt="" className="w-full h-full object-contain p-1" />
                            ) : (
                              <span className="text-xs">{item.image}</span>
                            )}
                          </div>
                        ))}
                        {cart.length > 3 && (
                          <div className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center text-xs font-medium text-gray-600">
                            +{cart.length - 3}
                          </div>
                        )}
                      </div>
                      <span className="text-sm font-medium text-gray-900">{cart.length} item{cart.length !== 1 ? 's' : ''}</span>
                    </div>
                    <svg
                      className={`w-5 h-5 text-gray-400 transition-transform ${showCartItems ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {showCartItems && (
                    <div className="px-4 pb-4 space-y-2">
                      {cart.map((item, index) => (
                        <div key={`${item.id}-${index}`} className="flex items-center gap-3 p-2 bg-white rounded-xl">
                          <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">
                            {item.image.startsWith('http') || item.image.startsWith('/') ? (
                              <img src={item.image} alt={item.name} className="w-full h-full object-contain p-1" />
                            ) : (
                              item.image
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-gray-900 truncate">{item.name}</div>
                            <div className="text-xs text-gray-500">{item.brand}</div>
                          </div>
                          <div className="text-sm font-semibold text-gray-900">${formatPrice(getDiscountedPrice(item.price))}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Shipping Details */}
                <div className="bg-gray-50 rounded-2xl p-5">
                  <div className="text-sm font-semibold text-gray-900 mb-3">Shipping Details</div>
                  <div className="text-sm">
                    <div className="text-gray-500 mb-1">Ship to:</div>
                    <div className="text-gray-900 font-medium">Veronica Tong</div>
                    <div className="text-gray-600">123 South Congress Ave, Austin, TX 78700</div>
                  </div>
                </div>

              </div>
              )}

              {/* Checkout Button - Cart Step */}
              {checkoutStep === 'cart' && (
                <div className="fixed bottom-16 left-0 right-0 bg-white border-t border-gray-100 p-4 z-30">
                  <div className="max-w-md mx-auto">
                    <button
                      onClick={() => setCheckoutStep('payment')}
                      className="w-full py-4 bg-gray-900 text-white rounded-2xl font-semibold text-lg hover:bg-gray-800 transition-colors"
                    >
                      Checkout
                    </button>
                  </div>
                </div>
              )}

              {/* Payment Method - Payment Step */}
              {checkoutStep === 'payment' && (
              <div className="px-6 pb-44">
                <div className="text-sm font-semibold text-gray-900 mb-3">Payment Method</div>
                <div className="space-y-2">
                  {/* FSA Only */}
                  <button 
                    onClick={() => setPaymentMethod('fsa')}
                    className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                      paymentMethod === 'fsa' 
                        ? 'bg-emerald-50 border-emerald-200' 
                        : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-900">FSA Debit •••• 4821</div>
                      <div className="text-xs text-gray-500">Primary · FSA Eligible</div>
                    </div>
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-white text-xs ${
                      paymentMethod === 'fsa' ? 'bg-emerald-500' : 'border-2 border-gray-300'
                    }`}>
                      {paymentMethod === 'fsa' && '✓'}
                    </span>
                  </button>
                  
                  {/* Visa Only */}
                  <button 
                    onClick={() => setPaymentMethod('visa')}
                    className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                      paymentMethod === 'visa' 
                        ? 'bg-blue-50 border-blue-200' 
                        : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-900">Credit Card •••• 7892</div>
                      <div className="text-xs text-gray-500">Personal Card</div>
                    </div>
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-white text-xs ${
                      paymentMethod === 'visa' ? 'bg-blue-500' : 'border-2 border-gray-300'
                    }`}>
                      {paymentMethod === 'visa' && '✓'}
                    </span>
                  </button>
                  
                  {/* Apple Pay Only */}
                  <button 
                    onClick={() => setPaymentMethod('apple')}
                    className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                      paymentMethod === 'apple' 
                        ? 'bg-gray-900 border-gray-900' 
                        : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex-1">
                      <div className={`text-sm font-medium ${paymentMethod === 'apple' ? 'text-white' : 'text-gray-900'}`}>Apple Pay</div>
                      <div className={`text-xs ${paymentMethod === 'apple' ? 'text-gray-300' : 'text-gray-500'}`}>Express checkout</div>
                    </div>
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${
                      paymentMethod === 'apple' ? 'bg-white text-gray-900' : 'border-2 border-gray-300'
                    }`}>
                      {paymentMethod === 'apple' && '✓'}
                    </span>
                  </button>
                </div>
                
                {/* Split Payment Options - Collapsible */}
                <div className="mt-4">
                  <button
                    onClick={() => setShowSplitPayment(!showSplitPayment)}
                    className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <span className="text-sm font-medium text-gray-600">Split Payment</span>
                    <svg
                      className={`w-5 h-5 text-gray-400 transition-transform ${showSplitPayment || paymentMethod.startsWith('split-') ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {(showSplitPayment || paymentMethod.startsWith('split-')) && (
                    <div className="space-y-2 mt-3">
                      {/* Split with Visa */}
                      <button
                        onClick={() => setPaymentMethod('split-visa')}
                        className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                          paymentMethod === 'split-visa'
                            ? 'bg-gradient-to-r from-emerald-50 to-blue-50 border-teal-300'
                            : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                        }`}
                      >
                        <div className="flex-1">
                          <div className="text-sm font-medium text-gray-900">FSA + Visa</div>
                          <div className="text-xs text-gray-500">Split between both cards</div>
                        </div>
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-white text-xs ${
                          paymentMethod === 'split-visa' ? 'bg-teal-700' : 'border-2 border-gray-300'
                        }`}>
                          {paymentMethod === 'split-visa' && '✓'}
                        </span>
                      </button>

                      {/* Split with Apple Pay */}
                      <button
                        onClick={() => setPaymentMethod('split-apple')}
                        className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                          paymentMethod === 'split-apple'
                            ? 'bg-gradient-to-r from-emerald-50 to-gray-100 border-teal-300'
                            : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                        }`}
                      >
                        <div className="flex-1">
                          <div className="text-sm font-medium text-gray-900">FSA + Apple Pay</div>
                          <div className="text-xs text-gray-500">Split between FSA and Apple Pay</div>
                        </div>
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-white text-xs ${
                          paymentMethod === 'split-apple' ? 'bg-teal-700' : 'border-2 border-gray-300'
                        }`}>
                          {paymentMethod === 'split-apple' && '✓'}
                        </span>
                      </button>
                    </div>
                  )}
                </div>
                
                {/* Split Payment Configuration */}
                {(paymentMethod === 'split-visa' || paymentMethod === 'split-apple') && (
                  <div className="mt-4 p-4 bg-teal-50 rounded-2xl border border-teal-100">
                    <div className="text-sm font-semibold text-gray-900 mb-4">Configure Split</div>
                    
                    {/* Percentage Slider */}
                    <div className="mb-4">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={splitPercentFSA}
                        onChange={(e) => setSplitPercentFSA(Number(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-teal-700"
                      />
                    </div>
                    
                    {/* Split Display */}
                    <div className="grid grid-cols-2 gap-3">
                      {/* FSA Portion */}
                      <div className="bg-white rounded-xl p-3 border border-emerald-200">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm">🏦</span>
                          <span className="text-xs font-medium text-gray-700">FSA Debit</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            min="0"
                            max="100"
                            value={splitPercentFSA}
                            onChange={(e) => {
                              const val = Math.min(100, Math.max(0, Number(e.target.value) || 0));
                              setSplitPercentFSA(val);
                            }}
                            className="w-14 px-2 py-1 text-lg font-bold text-emerald-600 bg-emerald-50 rounded-lg border border-emerald-200 text-center focus:outline-none focus:ring-2 focus:ring-emerald-300"
                          />
                          <span className="text-gray-500 text-lg font-medium">%</span>
                        </div>
                        <div className="text-lg font-bold text-emerald-600 mt-2">
                          ${formatPrice((cartTotal * splitPercentFSA / 100).toFixed(2))}
                        </div>
                      </div>
                      
                      {/* Second Payment Method Portion */}
                      <div className={`bg-white rounded-xl p-3 border ${paymentMethod === 'split-visa' ? 'border-blue-200' : 'border-gray-300'}`}>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm">{paymentMethod === 'split-visa' ? '💳' : ''}</span>
                          <span className="text-xs font-medium text-gray-700">
                            {paymentMethod === 'split-visa' ? 'Visa' : 'Apple Pay'}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            min="0"
                            max="100"
                            value={100 - splitPercentFSA}
                            onChange={(e) => {
                              const val = Math.min(100, Math.max(0, Number(e.target.value) || 0));
                              setSplitPercentFSA(100 - val);
                            }}
                            className={`w-14 px-2 py-1 text-lg font-bold rounded-lg border text-center focus:outline-none focus:ring-2 ${
                              paymentMethod === 'split-visa' 
                                ? 'text-blue-600 bg-blue-50 border-blue-200 focus:ring-blue-300' 
                                : 'text-gray-700 bg-gray-50 border-gray-200 focus:ring-gray-300'
                            }`}
                          />
                          <span className="text-gray-500 text-lg font-medium">%</span>
                        </div>
                        <div className={`text-lg font-bold mt-2 ${paymentMethod === 'split-visa' ? 'text-blue-600' : 'text-gray-700'}`}>
                          ${formatPrice((cartTotal * (100 - splitPercentFSA) / 100).toFixed(2))}
                        </div>
                      </div>
                    </div>
                    
                    {/* Quick Split Buttons */}
                    <div className="flex gap-2 mt-3">
                      {[25, 50, 75].map((pct) => (
                        <button
                          key={pct}
                          onClick={() => setSplitPercentFSA(pct)}
                          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                            splitPercentFSA === pct
                              ? 'bg-teal-700 text-white'
                              : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                          }`}
                        >
                          {pct}% FSA
                        </button>
                      ))}
                    </div>
                    
                    {/* FSA Balance Warning */}
                    {(cartTotal * splitPercentFSA / 100) > fsaBalance && (
                      <div className="mt-3 p-3 bg-teal-50 rounded-xl border border-teal-200">
                        <div className="flex items-center gap-2 text-teal-800 text-sm">
                          <span>⚠️</span>
                          <span>FSA portion exceeds your balance (${fsaBalance.toLocaleString()})</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Order details */}
                <div className="bg-gray-50 rounded-2xl p-5 mt-4">
                  <div className="text-sm font-semibold text-gray-900 mb-3">Order details</div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Total Before Tax</span>
                      <span className="text-gray-900">${formatPrice(cartTotal.toFixed(2))}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Shipping & Handling</span>
                      <span className="text-emerald-600 font-medium">Free</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Tax</span>
                      <span className="text-gray-900">${formatPrice((cartTotal * 0.0875).toFixed(2))}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-gray-200">
                      <span className="font-semibold text-gray-900">Order Total</span>
                      <span className="font-bold text-lg text-gray-900">${formatPrice((cartTotal * 1.0875).toFixed(2))}</span>
                    </div>
                  </div>
                </div>
              </div>
              )}

              {/* Confirm Button - Payment Step */}
              {checkoutStep === 'payment' && (
              <div className="fixed bottom-16 left-0 right-0 bg-white border-t border-gray-100 p-4 z-30">
                <div className="max-w-md mx-auto">
                <button
                  onClick={() => {
                    const orderData = {
                      id: `ORD-${Date.now()}`,
                      items: [...cart],
                      subtotal: cart.reduce((sum, item) => sum + item.price, 0),
                      discount: cart.reduce((sum, item) => sum + item.price, 0) - cartTotal,
                      total: cartTotal,
                      paymentMethod,
                      splitPercentFSA: paymentMethod.startsWith('split-') ? splitPercentFSA : null,
                      fsaAmount: paymentMethod === 'fsa'
                        ? cartTotal
                        : paymentMethod.startsWith('split-')
                          ? cartTotal * splitPercentFSA / 100
                          : 0,
                      secondaryAmount: paymentMethod.startsWith('split-')
                        ? cartTotal * (100 - splitPercentFSA) / 100
                        : paymentMethod !== 'fsa'
                          ? cartTotal
                          : 0,
                      date: new Date().toISOString(),
                      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }),
                    };
                    setConfirmedOrder(orderData);
                    setShowOrderConfirmation(true);
                    setShowCart(false);

                    // Add each item as an order to the orders list
                    const today = new Date().toISOString().split('T')[0];
                    const newOrders = cart.map((item, index) => ({
                      id: `order-${Date.now()}-${index}`,
                      product: {
                        name: item.name,
                        brand: item.brand,
                        image: item.image,
                        price: item.price,
                      },
                      purchaseDate: today,
                      status: 'processing',
                      isSubscription: false,
                      paymentMethod: paymentMethod.startsWith('split-') ? paymentMethod.replace('split-', '') : paymentMethod,
                      reimbursementStatus: paymentMethod === 'fsa' || paymentMethod.startsWith('split-') ? null : 'pending',
                      lmn: {
                        id: `lmn-${Date.now()}-${index}`,
                        provider: 'Dr. Sarah Chen, MD',
                        diagnosis: item.recommendedFor?.metric ? `${item.recommendedFor.metric} Support` : 'Preventive Health',
                        issued: today,
                        expires: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                        status: 'valid'
                      },
                      receipt: {
                        id: `rcpt-${Date.now()}-${index}`,
                        total: getDiscountedPrice(item.price),
                        discount: item.price - getDiscountedPrice(item.price),
                        date: today,
                      }
                    }));
                    setOrders(prev => [...newOrders, ...prev]);

                    setCart([]);
                    setCheckoutStep('cart');
                  }}
                  className="w-full py-4 bg-gray-900 text-white rounded-2xl font-semibold text-lg hover:bg-gray-800 transition-colors"
                >
                  Place Order
                </button>
                <div className="flex items-center justify-center gap-2 mt-3 text-sm text-gray-600">
                  <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>LMNs & receipts saved instantly to Orders</span>
                </div>
                </div>
              </div>
              )}
            </>
          )}
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-40">
          <div className="max-w-md mx-auto flex">
            {/* Home */}
            <button
              onClick={() => {
                setShowCart(false);
                setCurrentView('home');
              }}
              className={`flex-1 py-4 flex flex-col items-center gap-1 transition-colors ${
                currentView === 'home' ? 'text-teal-700' : 'text-gray-400'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
              </svg>
              <span className="text-xs font-medium">Home</span>
            </button>

            {/* Insights */}
            <button
              onClick={() => {
                setShowCart(false);
                setCurrentView('insights');
              }}
              className={`flex-1 py-4 flex flex-col items-center gap-1 transition-colors ${
                currentView === 'insights' ? 'text-teal-700' : 'text-gray-400'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
              </svg>
              <span className="text-xs font-medium">Insights</span>
            </button>

            {/* Rewards */}
            <button
              onClick={() => {
                setShowCart(false);
                setCurrentView('rewards');
              }}
              className={`flex-1 py-4 flex flex-col items-center gap-1 transition-colors ${
                currentView === 'rewards' ? 'text-teal-700' : 'text-gray-400'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
              </svg>
              <span className="text-xs font-medium">Rewards</span>
            </button>

            {/* Orders */}
            <button
              onClick={() => {
                setShowCart(false);
                setCurrentView('orders');
              }}
              className={`flex-1 py-4 flex flex-col items-center gap-1 transition-colors ${
                currentView === 'orders' ? 'text-teal-700' : 'text-gray-400'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0l-3-3m3 3l3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
              </svg>
              <span className="text-xs font-medium">Orders</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Order Confirmation Page
  if (showOrderConfirmation && confirmedOrder) {
    // Group items by brand/retailer
    const itemsByRetailer = confirmedOrder.items.reduce((acc, item) => {
      const retailer = item.brand;
      if (!acc[retailer]) acc[retailer] = [];
      acc[retailer].push(item);
      return acc;
    }, {});

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-md mx-auto bg-white min-h-screen relative pb-20">
          {/* Top Navigation Header */}
          <div className="bg-teal-700 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10"/>
                  <circle cx="12" cy="7.5" r="2"/>
                  <path d="M12 9.5v4M8 12h8M12 13.5l-2.5 4M12 13.5l2.5 4" strokeLinecap="round"/>
                </svg>
                <span className="text-xl font-bold text-white">Truemed</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    setShowOrderConfirmation(false);
                    setConfirmedOrder(null);
                    setShowCart(true);
                  }}
                  className="relative w-9 h-9 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors shadow-sm"
                >
                  <svg className="w-5 h-5 text-teal-700" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                  </svg>
                </button>
                <button
                  onClick={() => {
                    setShowOrderConfirmation(false);
                    setConfirmedOrder(null);
                    setShowProfileDrawer(true);
                  }}
                  className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-teal-700 font-semibold text-sm shadow-sm hover:shadow-md transition-shadow"
                >
                  V
                </button>
              </div>
            </div>
          </div>

          {/* Success Header */}
          <div className="bg-gradient-to-br from-teal-700 to-teal-600 px-6 py-8 text-white">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                  <svg className="w-10 h-10 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
            </div>
            <h1 className="text-2xl font-bold text-center mb-2">Order Confirmed!</h1>
            <p className="text-teal-200 text-center text-sm">
              Order #{confirmedOrder.id.slice(-8).toUpperCase()}
            </p>
          </div>

          {/* Order Items by Retailer */}
          <div className="px-6 py-5">
            <h2 className="text-sm font-semibold text-gray-900 mb-4">Your Items</h2>
            
            {Object.entries(itemsByRetailer).map(([retailer, items]) => (
              <div key={retailer} className="mb-4 last:mb-0">
                {/* Retailer Header - Expandable */}
                <button 
                  onClick={() => setExpandedRetailers(prev => ({
                    ...prev,
                    [retailer]: !prev[retailer]
                  }))}
                  className="w-full flex items-center gap-2 mb-2 pb-2 border-b border-gray-100 text-left"
                >
                  <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">
                    <span className="text-xs">🏷️</span>
                  </div>
                  <span className="text-xs font-medium text-gray-500 uppercase tracking-wider flex-1">
                    Shipped by {retailer}
                  </span>
                  <span className={`text-gray-400 text-xs transition-transform ${expandedRetailers[retailer] ? 'rotate-180' : ''}`}>
                    ▼
                  </span>
                </button>
                
                {/* Expanded Info */}
                {expandedRetailers[retailer] && (
                  <div className="mb-3 px-1">
                    <p className="text-xs text-gray-500">
                      Your items will be shipped directly by {retailer}. You will receive a confirmation email and tracking information from {retailer}.
                    </p>
                  </div>
                )}
                
                {/* Items */}
                <div className="space-y-3">
                  {items.map((item, idx) => (
                    <div key={`${item.id}-${idx}`} className="flex items-center gap-3">
                      <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 overflow-hidden">
                        {item.image.startsWith('http') || item.image.startsWith('/') ? (
                          <img src={item.image} alt={item.name} className="w-full h-full object-contain p-1" />
                        ) : (
                          item.image
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-gray-900 text-sm truncate">{item.name}</div>
                        <div className="text-xs text-gray-500">{item.productType || item.category}</div>
                      </div>
                      <div className="text-sm font-semibold text-gray-900">
                        ${formatPrice(getDiscountedPrice(item.price).toFixed(2))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Payment Summary */}
          <div className="px-6 py-5 bg-gray-50 border-t border-gray-100">
            <h2 className="text-sm font-semibold text-gray-900 mb-3">Payment Summary</h2>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span className="text-gray-900">${formatPrice(confirmedOrder.subtotal.toFixed(2))}</span>
              </div>
              
              {confirmedOrder.discount > 0 && (
                <div className="flex justify-between text-teal-700">
                  <span>{currentTier.name} Discount</span>
                  <span>-${formatPrice(confirmedOrder.discount.toFixed(2))}</span>
                </div>
              )}
              
              <div className="flex justify-between">
                <span className="text-gray-500">Shipping</span>
                <span className="text-emerald-600 font-medium">FREE</span>
              </div>
              
              <div className="pt-3 mt-3 border-t border-gray-200">
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-gray-900">Total</span>
                  <span className="font-bold text-lg text-gray-900">${formatPrice(confirmedOrder.total.toFixed(2))}</span>
                </div>
                
                {/* Payment Method Breakdown */}
                <div className="mt-3 p-3 bg-white rounded-xl space-y-2">
                  {confirmedOrder.fsaAmount > 0 && (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm">🏦</span>
                        <span className="text-sm text-gray-600">FSA Debit •••• 4821</span>
                      </div>
                      <span className="text-sm font-semibold text-emerald-600">
                        ${formatPrice(confirmedOrder.fsaAmount.toFixed(2))}
                      </span>
                    </div>
                  )}
                  
                  {confirmedOrder.secondaryAmount > 0 && confirmedOrder.paymentMethod !== 'fsa' && (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm">
                          {confirmedOrder.paymentMethod === 'visa' || confirmedOrder.paymentMethod === 'split-visa' ? '💳' : ''}
                        </span>
                        <span className="text-sm text-gray-600">
                          {confirmedOrder.paymentMethod === 'visa' || confirmedOrder.paymentMethod === 'split-visa' 
                            ? 'Credit Card •••• 7892' 
                            : 'Apple Pay'}
                        </span>
                      </div>
                      <span className="text-sm font-semibold text-gray-700">
                        ${formatPrice(confirmedOrder.secondaryAmount.toFixed(2))}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* HSA/FSA Documentation */}
          {confirmedOrder.fsaAmount > 0 && (
            <div className="px-6 py-5 border-t border-gray-100">
              <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xl">📋</span>
                  <span className="font-semibold text-gray-900">HSA/FSA Documentation</span>
                </div>
                <p className="text-sm text-gray-600">
                  Your Letter of Medical Necessity (LMN) and itemized receipt are now available in Orders.
                </p>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="px-6 py-6 border-t border-gray-100">
            <button 
              onClick={() => {
                setShowOrderConfirmation(false);
                setConfirmedOrder(null);
                setShowCart(false);
                setCurrentView('orders');
              }}
              className="w-full py-4 bg-gray-900 text-white rounded-2xl font-semibold text-lg hover:bg-gray-800 transition-colors"
            >
              View Order Details
            </button>
          </div>
        </div>
        
        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-40">
          <div className="max-w-md mx-auto flex">
            {/* Home */}
            <button
              onClick={() => {
                setShowOrderConfirmation(false);
                setConfirmedOrder(null);
                setCurrentView('home');
              }}
              className={`flex-1 py-4 flex flex-col items-center gap-1 transition-colors ${
                currentView === 'home' ? 'text-teal-700' : 'text-gray-400'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
              </svg>
              <span className="text-xs font-medium">Home</span>
            </button>

            {/* Insights */}
            <button
              onClick={() => {
                setShowOrderConfirmation(false);
                setConfirmedOrder(null);
                setCurrentView('insights');
              }}
              className={`flex-1 py-4 flex flex-col items-center gap-1 transition-colors ${
                currentView === 'insights' ? 'text-teal-700' : 'text-gray-400'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
              </svg>
              <span className="text-xs font-medium">Insights</span>
            </button>

            {/* Rewards */}
            <button
              onClick={() => {
                setShowOrderConfirmation(false);
                setConfirmedOrder(null);
                setCurrentView('rewards');
              }}
              className={`flex-1 py-4 flex flex-col items-center gap-1 transition-colors ${
                currentView === 'rewards' ? 'text-teal-700' : 'text-gray-400'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
              </svg>
              <span className="text-xs font-medium">Rewards</span>
            </button>

            {/* Orders */}
            <button
              onClick={() => {
                setShowOrderConfirmation(false);
                setConfirmedOrder(null);
                setCurrentView('orders');
              }}
              className={`flex-1 py-4 flex flex-col items-center gap-1 transition-colors ${
                currentView === 'orders' ? 'text-teal-700' : 'text-gray-400'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0l-3-3m3 3l3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
              </svg>
              <span className="text-xs font-medium">Orders</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Document Detail Modal
  if (selectedDocument) {
    const { type, order } = selectedDocument;
    
    if (type === 'lmn') {
      // Get eligible products based on LMN diagnosis
      const getEligibleProducts = () => {
        const diagnosis = order.lmn.diagnosis.toLowerCase();
        return products.filter(p => {
          if (diagnosis.includes('insomnia') || diagnosis.includes('sleep')) {
            return p.healthTags?.some(t => ['sleep', 'recovery', 'stress', 'circadian'].includes(t));
          }
          if (diagnosis.includes('vitamin d')) {
            return p.healthTags?.some(t => ['vitamin-d', 'immune', 'bone-health'].includes(t));
          }
          if (diagnosis.includes('muscle') || diagnosis.includes('pain') || diagnosis.includes('myofascial')) {
            return p.healthTags?.some(t => ['muscle', 'recovery', 'stress', 'massage'].includes(t));
          }
          if (diagnosis.includes('obesity') || diagnosis.includes('cardiovascular')) {
            return p.healthTags?.some(t => ['cardio', 'vo2max', 'cycling', 'running', 'strength', 'full-body'].includes(t));
          }
          if (diagnosis.includes('inflammation')) {
            return p.healthTags?.some(t => ['inflammation', 'longevity', 'antioxidant', 'omega'].includes(t));
          }
          if (diagnosis.includes('cholesterol')) {
            return p.healthTags?.some(t => ['cholesterol', 'heart', 'cardiovascular'].includes(t));
          }
          return false;
        }).filter(p => !isOwned(p.id)).slice(0, 8);
      };

      const eligibleProducts = getEligibleProducts();

      return (
        <div className="min-h-screen bg-white">
          <div className="max-w-md mx-auto bg-white min-h-screen">
            {/* Header */}
            <div className="sticky top-0 bg-white/90 backdrop-blur-lg z-10 px-4 py-3 flex items-center gap-4 border-b border-gray-100">
              <button 
                onClick={() => {
                  setSelectedDocument(null);
                  setLmnActiveTab('letter');
                }}
                className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center"
              >
                ←
              </button>
              <span className="font-medium">Letter of Medical Necessity</span>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-200">
              <button
                onClick={() => setLmnActiveTab('letter')}
                className={`flex-1 py-3 text-sm font-medium transition-colors relative ${
                  lmnActiveTab === 'letter' ? 'text-teal-700' : 'text-gray-500'
                }`}
              >
                Letter
                {lmnActiveTab === 'letter' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-700" />
                )}
              </button>
              <button
                onClick={() => setLmnActiveTab('eligible')}
                className={`flex-1 py-3 text-sm font-medium transition-colors relative ${
                  lmnActiveTab === 'eligible' ? 'text-teal-700' : 'text-gray-500'
                }`}
              >
                Eligible Items
                {eligibleProducts.length > 0 && (
                  <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${
                    lmnActiveTab === 'eligible' ? 'bg-teal-100 text-teal-700' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {eligibleProducts.length}
                  </span>
                )}
                {lmnActiveTab === 'eligible' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-700" />
                )}
              </button>
            </div>

            {/* Letter Tab Content */}
            {lmnActiveTab === 'letter' && (
              <div className="p-6">
                {/* Status Badge */}
                <div className="flex items-center justify-between mb-6">
                  <span className={`px-3 py-1.5 rounded-full text-sm font-semibold ${
                    order.lmn.status === 'valid' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {order.lmn.status === 'valid' ? '✓ Valid Document' : '⚠ Expired'}
                  </span>
                  <span className="text-sm text-gray-500">ID: {order.lmn.id.toUpperCase()}</span>
                </div>

                {/* Document Preview */}
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                  <div className="text-center mb-6">
                    <div className="text-xs text-gray-500 uppercase tracking-wide">Letter of Medical Necessity</div>
                    <div className="text-lg font-bold mt-1">FSA/HSA Eligible Purchase</div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between py-3 border-b border-gray-200">
                      <span className="text-gray-500">Patient</span>
                      <span className="font-medium">Veronica T.</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-gray-200">
                      <span className="text-gray-500">Provider</span>
                      <span className="font-medium text-right">{order.lmn.provider}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-gray-200">
                      <span className="text-gray-500">Date Issued</span>
                      <span className="font-medium">{new Date(order.lmn.issued).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-gray-200">
                      <span className="text-gray-500">Valid Until</span>
                      <span className="font-medium">{new Date(order.lmn.expires).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                    <div className="py-3 border-b border-gray-200">
                      <span className="text-gray-500 block mb-1">Diagnosis</span>
                      <span className="font-medium">{order.lmn.diagnosis}</span>
                    </div>
                    <div className="py-3 border-b border-gray-200">
                      <span className="text-gray-500 block mb-1">Prescribed Item</span>
                      <span className="font-medium">{order.product.name}</span>
                      <span className="text-gray-500 text-sm block">{order.product.brand}</span>
                    </div>
                    <div className="py-3">
                      <span className="text-gray-500 block mb-2">Medical Justification</span>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        This item is medically necessary for the treatment and/or management of the above diagnosis. 
                        The prescribed item will help improve the patient's condition and quality of life.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <div className="text-xs text-gray-500 text-center">
                      Electronically signed by {order.lmn.provider}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mt-6">
                  <button className="flex-1 py-4 bg-gray-900 text-white rounded-2xl font-semibold flex items-center justify-center gap-2">
                    <span>⬇️</span>
                    <span>Download PDF</span>
                  </button>
                  <button className="flex-1 py-4 bg-gray-100 text-gray-700 rounded-2xl font-semibold flex items-center justify-center gap-2">
                    <span>🖨️</span>
                    <span>Print</span>
                  </button>
                </div>

                {/* Related Order */}
                <div className="mt-6 p-4 bg-gray-50 rounded-xl">
                  <div className="text-xs text-gray-500 uppercase tracking-wide mb-2">Related Purchase</div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-xl overflow-hidden">
                      {order.product.image.startsWith('http') || order.product.image.startsWith('/') ? (
                        <img src={order.product.image} alt={order.product.name} className="w-full h-full object-contain p-1" />
                      ) : (
                        order.product.image
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-sm">{order.product.name}</div>
                      <div className="text-xs text-gray-500">{new Date(order.purchaseDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                    </div>
                    <div className="font-semibold">${order.receipt.total.toLocaleString()}</div>
                  </div>
                </div>

                {/* Upsell to Eligible Items */}
                {eligibleProducts.length > 0 && (
                  <button 
                    onClick={() => setLmnActiveTab('eligible')}
                    className="w-full mt-4 p-4 bg-teal-50 border border-teal-200 rounded-xl text-left"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-teal-800">Shop more eligible items</div>
                        <div className="text-sm text-teal-700">{eligibleProducts.length} products covered by this LMN</div>
                      </div>
                      <span className="text-teal-600">→</span>
                    </div>
                  </button>
                )}
              </div>
            )}

            {/* Eligible Items Tab Content */}
            {lmnActiveTab === 'eligible' && (
              <div className="p-6">
                {/* Header */}
                <div className="mb-6">
                  <h2 className="text-lg font-bold text-gray-900">Covered by this LMN</h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Products eligible under your "{order.lmn.diagnosis.split('(')[0].trim()}" diagnosis
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">
                      ✓ Pre-approved for FSA/HSA
                    </span>
                    <span className="text-xs bg-teal-100 text-teal-800 px-2 py-1 rounded-full">
                      Expires {new Date(order.lmn.expires).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                </div>

                {/* Product Grid */}
                <div className="space-y-3">
                  {eligibleProducts.map(product => (
                    <button
                      key={product.id}
                      onClick={() => {
                        setSelectedDocument(null);
                        setLmnActiveTab('letter');
                        setSelectedProduct(product);
                        setSelectedProductLmn(null);
                      }}
                      className="w-full flex items-center gap-4 p-4 bg-white border border-gray-100 rounded-2xl hover:border-teal-200 hover:shadow-sm transition-all text-left"
                    >
                      <div className="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 overflow-hidden">
                        {product.image.startsWith('http') || product.image.startsWith('/') ? (
                          <img src={product.image} alt={product.name} className="w-full h-full object-contain p-1" />
                        ) : (
                          product.image
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-gray-900">{product.name}</div>
                        <div className="text-sm text-gray-500">{product.brand}</div>
                        <div className="text-xs text-teal-700 mt-1">
                          {product.healthTags?.slice(0, 2).join(' • ')}
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="font-bold text-gray-900">${getDiscountedPrice(product.price).toLocaleString()}</div>
                        {currentTier.discount > 0 && (
                          <div className="text-xs text-teal-700">{currentTier.discount}% off</div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                {eligibleProducts.length === 0 && (
                  <div className="text-center py-12">
                    <div className="text-4xl mb-3">📋</div>
                    <div className="text-gray-500">No additional eligible products found</div>
                  </div>
                )}

                {/* Browse More CTA */}
                <button 
                  onClick={() => {
                    setSelectedDocument(null);
                    setLmnActiveTab('letter');
                    setCurrentView('shop');
                  }}
                  className="w-full mt-6 py-4 bg-gray-900 text-white rounded-2xl font-semibold"
                >
                  Browse All Products
                </button>
              </div>
            )}
          </div>
        </div>
      );
    }

    if (type === 'receipt') {
      return (
        <div className="min-h-screen bg-white">
          <div className="max-w-md mx-auto bg-white min-h-screen">
            {/* Header */}
            <div className="sticky top-0 bg-white/90 backdrop-blur-lg z-10 px-4 py-3 flex items-center gap-4 border-b border-gray-100">
              <button 
                onClick={() => setSelectedDocument(null)}
                className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center"
              >
                ←
              </button>
              <span className="font-medium">Receipt</span>
            </div>

            {/* Receipt Document */}
            <div className="p-6">
              {/* Receipt Preview */}
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                <div className="text-center mb-6">
                  <div className="text-2xl mb-2">🧾</div>
                  <div className="text-lg font-bold">Purchase Receipt</div>
                  <div className="text-sm text-gray-500">Order #{order.id.split('-')[1].toUpperCase()}</div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-500">Date</span>
                    <span className="font-medium">{new Date(order.receipt.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-500">Payment Method</span>
                    <span className="font-medium">
                      {order.paymentMethod === 'fsa' ? 'FSA Debit •••• 4821' : 'Credit Card •••• 7892'}
                    </span>
                  </div>
                </div>

                {/* Line Items */}
                <div className="mt-6">
                  <div className="text-xs text-gray-500 uppercase tracking-wide mb-3">Items</div>
                  <div className="flex items-center gap-3 py-3 border-b border-gray-200">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-2xl overflow-hidden">
                      {order.product.image.startsWith('http') || order.product.image.startsWith('/') ? (
                        <img src={order.product.image} alt={order.product.name} className="w-full h-full object-contain p-1" />
                      ) : (
                        order.product.image
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{order.product.name}</div>
                      <div className="text-sm text-gray-500">{order.product.brand}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">${order.product.price.toLocaleString()}</div>
                    </div>
                  </div>
                </div>

                {/* Totals */}
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between py-2">
                    <span className="text-gray-500">Subtotal</span>
                    <span>${order.product.price.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between py-2 text-emerald-600">
                    <span>Member Discount ({currentTier.discount}%)</span>
                    <span>-${order.receipt.discount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-500">Shipping</span>
                    <span>Free</span>
                  </div>
                  <div className="flex justify-between py-3 border-t border-gray-300 font-bold text-lg">
                    <span>Total</span>
                    <span>${order.receipt.total.toLocaleString()}</span>
                  </div>
                </div>

                <div className="mt-6 p-3 bg-emerald-50 rounded-xl">
                  <div className="flex items-center gap-2 text-emerald-700 text-sm font-medium">
                    <span>✓</span>
                    <span>FSA Eligible Purchase</span>
                  </div>
                  <p className="text-xs text-emerald-600 mt-1">This receipt can be used for FSA reimbursement or tax documentation.</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-6">
                <button className="flex-1 py-4 bg-gray-900 text-white rounded-2xl font-semibold flex items-center justify-center gap-2">
                  <span>⬇️</span>
                  <span>Download PDF</span>
                </button>
                <button className="flex-1 py-4 bg-gray-100 text-gray-700 rounded-2xl font-semibold flex items-center justify-center gap-2">
                  <span>🖨️</span>
                  <span>Print</span>
                </button>
              </div>

              {/* LMN Link */}
              <button 
                onClick={() => setSelectedDocument({ type: 'lmn', order })}
                className="w-full mt-4 p-4 bg-teal-50 rounded-xl flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                  <span className="text-teal-700">📋</span>
                </div>
                <div className="flex-1 text-left">
                  <div className="font-medium text-sm text-gray-900">View Letter of Medical Necessity</div>
                  <div className="text-xs text-gray-500">{order.lmn.provider}</div>
                </div>
                <span className="text-gray-400">→</span>
              </button>
            </div>
          </div>
        </div>
      );
    }
  }

  // Helper function to render product detail content
  const renderProductDetail = () => {
    if (!selectedProduct) return null;

    const owned = isOwned(selectedProduct.id);
    const ownedSource = getOwnedSource(selectedProduct.id);
    const discountedPrice = getDiscountedPrice(selectedProduct.price);
    const hasDiscount = currentTier.discount > 0 && !owned;

    return (
      <>
        {/* Product Detail Header */}
        <div className="sticky top-0 bg-white z-30 px-4 pt-6 pb-3 flex items-center justify-between border-b border-gray-100 shadow-sm">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSelectedProduct(null)}
              className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center"
            >
              ←
            </button>
            <span className="font-medium">Product Details</span>
          </div>
          <div className="flex items-center gap-3">
            {/* Cart Icon */}
            <button
              onClick={() => setShowCart(true)}
              className="relative w-9 h-9 bg-teal-700 rounded-full flex items-center justify-center hover:bg-teal-800 transition-colors shadow-sm"
            >
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
              </svg>
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-white text-teal-700 text-xs font-bold rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>
            {/* Profile */}
            <button
              onClick={() => setShowProfileDrawer(true)}
              className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center text-gray-700 font-semibold text-sm hover:bg-gray-200 transition-colors"
            >
              V
            </button>
          </div>
        </div>

        {/* Product Image */}
        <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center text-8xl relative overflow-hidden">
          {selectedProduct.image.startsWith('http') || selectedProduct.image.startsWith('/') ? (
            <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-contain p-8" />
          ) : (
            selectedProduct.image
          )}
          {owned && (
            <div className="absolute top-4 right-4 bg-emerald-500 text-white text-sm font-semibold px-3 py-1.5 rounded-full">
              Owned
            </div>
          )}
          {/* Price overlay - bottom right */}
          {!owned && (
            <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-2 shadow-lg">
              {hasDiscount ? (
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-gray-900">${formatPrice(discountedPrice)}</span>
                  <span className="text-sm text-gray-400 line-through">${formatPrice(selectedProduct.price)}</span>
                  <span className="px-2 py-0.5 bg-teal-700 text-white text-xs font-semibold rounded-full">
                    {currentTier.discount}% OFF
                  </span>
                </div>
              ) : (
                <span className="text-xl font-bold text-gray-900">${formatPrice(selectedProduct.price)}</span>
              )}
            </div>
          )}
          {!owned && selectedProductLmn && (
            <div className="absolute bottom-4 left-4 right-24 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-emerald-600">✓</span>
                <span className="text-gray-700 font-medium">LMN on file</span>
                <span className="text-gray-400">·</span>
                <span className="text-gray-500">Expires {new Date(selectedProductLmn.expires).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
              </div>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-6 pb-4">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm text-gray-500 uppercase tracking-wide">{selectedProduct.brand}</span>
            {selectedProduct.trustScore && selectedProduct.trustScore >= 8.0 && !selectedProduct.brand.includes('Blueprint') && (
              <span className="inline-flex items-center gap-1 text-xs bg-amber-50 text-amber-700 border border-amber-200 px-2 py-1 rounded-full font-medium">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                {selectedProduct.trustScore} Trust Score
              </span>
            )}
          </div>
          <h1 className="text-2xl font-bold mt-2">{selectedProduct.name}</h1>
          <p className="text-gray-500 text-sm mt-1">{selectedProduct.productType}</p>
          <p className="text-gray-600 mt-2">{selectedProduct.description}</p>

          {/* Light Labs Testing Badge - for Thorne and Heart & Soil */}
          {(selectedProduct.brand === 'Thorne' || selectedProduct.brand === 'Heart & Soil') && (() => {
            const lightLabsData = {
              'thorne-vitamin-d': { month: 'JAN 2025', passed: 32, total: 32 },
              'thorne-magnesium': { month: 'DEC 2024', passed: 28, total: 28 },
              'thorne-omega-3': { month: 'FEB 2025', passed: 45, total: 45 },
              'thorne-b-complex': { month: 'NOV 2024', passed: 36, total: 36 },
              'heart-soil-beef-organs': { month: 'JAN 2025', passed: 24, total: 24 },
              'heart-soil-liver': { month: 'DEC 2024', passed: 18, total: 18 },
            };
            const data = lightLabsData[selectedProduct.id] || { month: 'FEB 2025', passed: 32, total: 32 };
            return (
              <div className="mt-4 p-3 bg-gray-50 rounded-xl flex items-center gap-3">
                <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-gray-900 font-medium">Tested by Light Labs in</span>
                    <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded text-xs font-semibold">{data.month}</span>
                  </div>
                  <div className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                    <span>{data.passed} of {data.total} tests passed for purity</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </div>
                </div>
              </div>
            );
          })()}

          {owned && (
            <div className="mt-6 p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
              <div className="flex items-center gap-2 text-emerald-700 font-semibold">
                <span>✓</span>
                <span>You already own this</span>
              </div>
              <p className="mt-2 text-sm text-emerald-600">
                Detected via {ownedSource}
              </p>
            </div>
          )}

          {selectedProduct.recommendedFor && !owned && (
            <div className="mt-6 p-4 bg-white rounded-2xl shadow-md border border-gray-100">
              <div className="flex items-center gap-2 text-teal-700 font-semibold text-sm">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
                </svg>
                <span>Recommended based on your health data</span>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <div className="px-3 py-2 bg-gray-50 rounded-xl">
                  <div className="text-xs text-gray-500">{selectedProduct.recommendedFor.metric}</div>
                  <div className="font-bold text-gray-800">{selectedProduct.recommendedFor.value}</div>
                </div>
              </div>
              <p className="mt-3 text-sm text-gray-700 leading-relaxed">
                {selectedProduct.recommendedFor.reason}
              </p>
            </div>
          )}

          {!owned && (
            <div className="mt-4 p-4 bg-gray-50 rounded-2xl">
              <div className="flex items-center justify-between mb-3">
                <span className="text-gray-600">Your FSA Balance</span>
                <span className="font-bold text-lg">${fsaBalance.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">After purchase</span>
                <span className="font-bold text-lg text-emerald-600">
                  ${(fsaBalance - discountedPrice).toLocaleString()}
                </span>
              </div>
              {lmnExpiringProducts.some(p => p.id === selectedProduct.id) && (
                <div className="mt-3 pt-3 border-t border-gray-200 flex items-center gap-2 text-sm">
                  <span>⚡</span>
                  <span className="text-gray-700">LMN already on file. Expires Dec 1. <span className="font-semibold text-teal-700">Buy now</span></span>
                </div>
              )}
            </div>
          )}

          {owned && (
            <div className="mt-8">
              <h3 className="font-semibold text-gray-900 mb-3">Related products</h3>
              <div className="space-y-2">
                {products.filter(p => !isOwned(p.id) && p.healthTags.some(t => selectedProduct.healthTags.includes(t))).slice(0, 3).map(p => (
                  <ProductCard key={p.id} product={p} onClick={() => setSelectedProduct(p)} compact />
                ))}
              </div>
            </div>
          )}
        </div>
      </>
    );
  };

  return (
    <div className="h-screen bg-white flex justify-center">
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      <div className="w-full max-w-md bg-white h-full relative flex flex-col overflow-hidden">
        
        {/* Profile Drawer - slides over content */}
        {showProfileDrawer && (
          <>
            <div 
              className="absolute inset-0 bg-black/20 z-40"
              onClick={() => setShowProfileDrawer(false)}
            />
            <div className="absolute top-0 right-0 h-full w-80 bg-white z-50 shadow-2xl overflow-hidden">
          {/* Drawer Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-600 to-teal-700 rounded-full flex items-center justify-center text-white font-bold">
                V
              </div>
              <div>
                <div className="font-semibold text-gray-900">Veronica T.</div>
                <div className="text-xs text-gray-500">veronica@email.com</div>
              </div>
            </div>
            <button 
              onClick={() => setShowProfileDrawer(false)}
              className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>

          {/* Drawer Content - Scrollable */}
          <div className="overflow-y-auto h-[calc(100%-64px)]">
            {/* Tier Badge */}
            <div className="p-4 bg-gradient-to-r from-teal-50 to-teal-50 mx-4 mt-4 rounded-xl">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-teal-700 font-medium">{currentTier.name} Member</div>
                  <div className="text-lg font-bold text-teal-800">{currentTier.discount}% off everything</div>
                </div>
                <div className="text-3xl">🏆</div>
              </div>
            </div>

            {/* LMN Section */}
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold text-gray-900">My LMN Documents</span>
                <span className="text-xs bg-teal-100 text-teal-700 px-2 py-0.5 rounded-full font-medium">
                  {orders.filter(o => o.lmn?.status === 'valid').length} Active
                </span>
              </div>
              <div className="space-y-2">
                {orders.slice(0, 3).map(order => (
                  <button
                    key={order.lmn.id}
                    onClick={() => {
                      setSelectedDocument({ type: 'lmn', order });
                      setShowProfileDrawer(false);
                    }}
                    className="w-full flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left"
                  >
                    <span className="text-xl w-8 h-8 flex items-center justify-center overflow-hidden">
                      {order.product.image.startsWith('http') || order.product.image.startsWith('/') ? (
                        <img src={order.product.image} alt={order.product.name} className="w-full h-full object-contain" />
                      ) : (
                        order.product.image
                      )}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm text-gray-900 truncate">{order.product.name}</div>
                      <div className="text-xs text-gray-500 truncate">{order.lmn.provider}</div>
                    </div>
                    <span className={`text-xs px-1.5 py-0.5 rounded ${
                      order.lmn.status === 'valid' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {order.lmn.status === 'valid' ? '✓' : '!'}
                    </span>
                  </button>
                ))}
              </div>
              {orders.length > 3 && (
                <button className="w-full mt-2 py-2 text-sm text-teal-700 font-medium hover:bg-teal-50 rounded-lg transition-colors">
                  View all {orders.length} documents →
                </button>
              )}
              <button className="w-full mt-2 py-2 border border-dashed border-gray-200 rounded-lg text-gray-500 text-sm hover:border-teal-300 hover:text-teal-700 transition-colors">
                + Request New LMN
              </button>
            </div>

            {/* Payment Methods */}
            <div className="px-4 pb-4">
              <span className="font-semibold text-gray-900">Payment Methods</span>
              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-3 p-3 bg-emerald-50 rounded-xl">
                  <span className="text-lg">🏦</span>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-900">FSA Debit •••• 4821</div>
                    <div className="text-xs text-gray-500">Primary</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <span className="text-lg">💳</span>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-900">Credit Card •••• 7892</div>
                    <div className="text-xs text-gray-500">Personal Card</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <span className="text-lg"></span>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-900">Apple Pay</div>
                    <div className="text-xs text-gray-500">Connected</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Menu Items */}
            <div className="px-4 pb-4">
              <div className="border-t border-gray-100 pt-4">
                {[
                  { icon: '👤', label: 'Personal Info' },
                  { icon: '📍', label: 'Shipping Address' },
                  { icon: '🔔', label: 'Notifications' },
                  { icon: '🔒', label: 'Security' },
                  { icon: '🔐', label: 'Privacy' },
                  { icon: '💬', label: 'Help Center' },
                ].map(item => (
                  <button 
                    key={item.label}
                    className="w-full flex items-center gap-3 py-3 hover:bg-gray-50 rounded-lg transition-colors text-left"
                  >
                    <span>{item.icon}</span>
                    <span className="text-sm text-gray-700">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Sign Out */}
            <div className="px-4 pb-8">
              <button className="w-full py-3 bg-gray-100 text-gray-600 rounded-xl font-medium hover:bg-gray-200 transition-colors text-sm">
                Sign Out
              </button>
              <div className="text-center mt-3 text-xs text-gray-400">
                Version 1.0.0
              </div>
            </div>
          </div>
        </div>
          </>
        )}

        {/* Balance Drawer - slides over content from right */}
        {showBalanceDrawer && (
          <>
            <div 
              className="absolute inset-0 bg-black/20 z-40"
              onClick={() => setShowBalanceDrawer(false)}
            />
            <div className="absolute top-0 right-0 h-full w-80 bg-white z-50 shadow-2xl overflow-hidden">
              {/* Drawer Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <div className="font-semibold text-gray-900">FSA Balance Tracker</div>
                <button 
                  onClick={() => setShowBalanceDrawer(false)}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

          {/* Drawer Content - Scrollable */}
          <div className="overflow-y-auto h-[calc(100%-64px)]">
            {/* Connected Provider */}
            <div className="px-4 pt-4 pb-2">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
                <span>Connected to <span className="font-medium text-gray-700">Navia</span></span>
              </div>
            </div>

            {/* Both Balances at Top */}
            <div className="px-4 pb-4">
              <div className="grid grid-cols-2 gap-3">
                {/* Current Balance */}
                <div className="bg-gray-100 rounded-xl p-4">
                  <div className="text-xs text-gray-500">Current Balance</div>
                  <div className="text-2xl font-bold text-gray-900 mt-1">${fsaBalance.toLocaleString()}</div>
                </div>
                {/* Actual Available */}
                <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl p-4 text-white">
                  <div className="text-xs text-teal-200">Actual Available</div>
                  <div className="text-2xl font-bold mt-1">
                    ${(fsaBalance - 491.04 - 100.44 - manualEntries.reduce((sum, e) => sum + e.amount, 0)).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                  </div>
                </div>
              </div>
              </div>

            {/* Show of Proof */}
            <div className="px-4 pb-4">
              <div className="text-xs text-gray-500 uppercase tracking-wide mb-3">Calculation Breakdown</div>
              
              {/* Starting Balance */}
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <span className="text-sm text-gray-600">Starting Balance</span>
                <span className="text-sm font-semibold text-gray-900">${fsaBalance.toLocaleString()}</span>
              </div>

              {/* Pending Reimbursements */}
              <div className="border-b border-gray-100">
                <button 
                  onClick={() => setExpandedBalanceSections(prev => ({ ...prev, reimbursements: !prev.reimbursements }))}
                  className="w-full flex items-center justify-between py-3"
                >
                  <div className="flex items-center gap-2">
                    <span className={`text-gray-400 text-xs transition-transform ${expandedBalanceSections.reimbursements ? 'rotate-90' : ''}`}>▶</span>
                    <span className="text-sm text-gray-600">Pending Reimbursements</span>
                  </div>
                  <span className="text-sm font-semibold text-red-600">-$491.04</span>
                </button>
                {expandedBalanceSections.reimbursements && (
                  <div className="pl-6 pb-3 space-y-1 text-xs text-gray-500">
                    <div className="flex justify-between">
                      <span>Theragun PRO</span>
                      <span>-$417.57</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Blueberry Mix</span>
                      <span>-$73.47</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Upcoming Subscriptions */}
              <div className="border-b border-gray-100">
                <button 
                  onClick={() => setExpandedBalanceSections(prev => ({ ...prev, subscriptions: !prev.subscriptions }))}
                  className="w-full flex items-center justify-between py-3"
                >
                  <div className="flex items-center gap-2">
                    <span className={`text-gray-400 text-xs transition-transform ${expandedBalanceSections.subscriptions ? 'rotate-90' : ''}`}>▶</span>
                    <span className="text-sm text-gray-600">Upcoming Subscriptions</span>
                  </div>
                  <span className="text-sm font-semibold text-red-600">-$100.44</span>
                </button>
                {expandedBalanceSections.subscriptions && (
                  <div className="pl-6 pb-3 space-y-1 text-xs text-gray-500">
                    <div className="flex justify-between">
                      <span>Vitamin C (Nov 2)</span>
                      <span>-$26.97</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Blueberry Mix (Nov 20)</span>
                      <span>-$73.47</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Outside Purchases */}
              <div className="border-b border-gray-100">
                <button 
                  onClick={() => setExpandedBalanceSections(prev => ({ ...prev, outside: !prev.outside }))}
                  className="w-full flex items-center justify-between py-3"
                >
                  <div className="flex items-center gap-2">
                    <span className={`text-gray-400 text-xs transition-transform ${expandedBalanceSections.outside ? 'rotate-90' : ''}`}>▶</span>
                    <span className="text-sm text-gray-600">Outside Purchases</span>
                  </div>
                  <span className="text-sm font-semibold text-red-600">
                    -${manualEntries.reduce((sum, e) => sum + e.amount, 0).toFixed(2)}
                  </span>
                </button>
                {expandedBalanceSections.outside && (
                  <div className="pl-6 pb-3 space-y-1 text-xs text-gray-500">
                    {manualEntries.map(entry => (
                      <div key={entry.id} className="flex items-center justify-between">
                        <span className="flex-1">{entry.description}</span>
                        <span className="mr-2">-${entry.amount.toFixed(2)}</span>
                        <button
                          onClick={(ev) => {
                            ev.stopPropagation();
                            setManualEntries(manualEntries.filter(item => item.id !== entry.id));
                          }}
                          className="w-4 h-4 rounded-full bg-gray-200 text-gray-500 hover:bg-red-100 hover:text-red-600 flex items-center justify-center text-xs transition-colors"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                    {manualEntries.length === 0 && (
                      <div className="text-gray-400 italic">No outside purchases added</div>
                    )}
                  </div>
                )}
              </div>

              {/* Actual Available Total */}
              <div className="flex items-center justify-between py-3 bg-gray-50 -mx-4 px-4 mt-0">
                <span className="text-sm font-semibold text-gray-900">Actual Available</span>
                <span className="text-sm font-bold text-emerald-600">
                  ${(fsaBalance - 491.04 - 100.44 - manualEntries.reduce((sum, e) => sum + e.amount, 0)).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                </span>
              </div>
            </div>

            {/* Add Manual Entry */}
            <div className="px-4 pb-8">
              <div className="text-xs text-gray-500 uppercase tracking-wide mb-3">Add Outside Purchase</div>
              <div className="bg-white border border-gray-200 rounded-xl p-4">
                <input
                  type="text"
                  placeholder="Description (e.g., CVS Pharmacy)"
                  value={newEntryDescription}
                  onChange={(e) => setNewEntryDescription(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-50 rounded-lg text-sm mb-2 focus:outline-none focus:ring-2 focus:ring-teal-700"
                />
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                    <input
                      type="number"
                      placeholder="0.00"
                      value={newEntryAmount}
                      onChange={(e) => setNewEntryAmount(e.target.value)}
                      className="w-full pl-7 pr-3 py-2 bg-gray-50 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-700"
                    />
                  </div>
                  <button 
                    onClick={() => {
                      if (newEntryDescription && newEntryAmount) {
                        setManualEntries([...manualEntries, {
                          id: `manual-${Date.now()}`,
                          description: newEntryDescription,
                          amount: parseFloat(newEntryAmount),
                          date: new Date().toISOString().split('T')[0]
                        }]);
                        setNewEntryDescription('');
                        setNewEntryAmount('');
                      }
                    }}
                    className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
          </>
        )}

        {/* CATEGORY FILTER VIEW - full page slides in from right */}
        {showCategoryFilter && (
          <div className="absolute inset-0 bg-white z-[60] animate-slide-in-right flex flex-col">
            {/* Header with back button */}
            <div className="bg-white border-b border-gray-100 px-4 pt-12 pb-4 flex items-center gap-3 flex-shrink-0">
              <button
                onClick={() => {
                  setShowCategoryFilter(false);
                  setFilterCategory(null);
                }}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
              >
                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h1 className="text-xl font-bold text-gray-900">{filterCategory}</h1>
            </div>

            {/* Product Grid - scrollable */}
            <div className="flex-1 overflow-y-auto px-6 py-4 pb-4 hide-scrollbar" style={{scrollbarWidth: 'none', msOverflowStyle: 'none'}}>
              <p className="text-sm text-gray-500 mb-3">
                {products.filter(p => p.category === filterCategory && !isOwned(p.id)).length} products
              </p>
              <div className="grid grid-cols-2 gap-3 items-start">
                {products
                  .filter(p => p.category === filterCategory && !isOwned(p.id))
                  .map(product => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onClick={() => {
                        setSelectedProduct(product);
                        setSelectedProductLmn(null);
                      }}
                    />
                  ))}
              </div>
            </div>

            {/* Bottom Navigation */}
            <div className="bg-white border-t border-gray-100 flex-shrink-0">
              <div className="flex">
                {/* Home */}
                <button
                  onClick={() => {
                    setShowCategoryFilter(false);
                    setFilterCategory(null);
                    setCurrentView('home');
                  }}
                  className="flex-1 py-4 flex flex-col items-center gap-1 text-teal-700"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                  </svg>
                  <span className="text-xs font-medium">Home</span>
                </button>

                {/* Insights */}
                <button
                  onClick={() => {
                    setShowCategoryFilter(false);
                    setFilterCategory(null);
                    setCurrentView('insights');
                  }}
                  className="flex-1 py-4 flex flex-col items-center gap-1 text-gray-400"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                  </svg>
                  <span className="text-xs font-medium">Insights</span>
                </button>

                {/* Rewards */}
                <button
                  onClick={() => {
                    setShowCategoryFilter(false);
                    setFilterCategory(null);
                    setCurrentView('rewards');
                  }}
                  className="flex-1 py-4 flex flex-col items-center gap-1 text-gray-400"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                  </svg>
                  <span className="text-xs font-medium">Rewards</span>
                </button>

                {/* Orders */}
                <button
                  onClick={() => {
                    setShowCategoryFilter(false);
                    setFilterCategory(null);
                    setCurrentView('orders');
                  }}
                  className="flex-1 py-4 flex flex-col items-center gap-1 text-gray-400"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0l-3-3m3 3l3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                  </svg>
                  <span className="text-xs font-medium">Orders</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SEARCH RESULTS VIEW - full page slides in from right */}
        {showSearchResults && (
          <div className="absolute inset-0 bg-white z-[60] animate-slide-in-right flex flex-col">
            {/* Header with back button and search input */}
            <div className="bg-white border-b border-gray-100 px-4 pt-12 pb-4 flex items-center gap-3 flex-shrink-0">
              <button
                onClick={() => {
                  setShowSearchResults(false);
                  setHomeSearchQuery('');
                }}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors flex-shrink-0"
              >
                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div className="relative flex-1">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search products..."
                  value={homeSearchQuery}
                  onChange={(e) => setHomeSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  autoFocus
                />
              </div>
            </div>

            {/* Search Results - scrollable */}
            <div className="flex-1 overflow-y-auto px-6 py-4 pb-4 hide-scrollbar" style={{scrollbarWidth: 'none', msOverflowStyle: 'none'}}>
              {(() => {
                const query = homeSearchQuery.toLowerCase();

                // Special search mappings for curated searches
                const searchResults = products.filter(p => {
                  if (isOwned(p.id)) return false;

                  // "bulking up" - protein, muscle, strength, resistance products
                  if (query === 'bulking up') {
                    return p.healthTags?.some(t => ['protein', 'muscle', 'strength', 'resistance'].includes(t)) ||
                           p.productType?.toLowerCase().includes('protein') ||
                           p.name.toLowerCase().includes('protein') ||
                           p.name.toLowerCase().includes('creatine');
                  }

                  // "animal-based" - whey products and Heart & Soil brand
                  if (query === 'animal-based') {
                    return p.brand === 'Heart & Soil' ||
                           p.name.toLowerCase().includes('whey') ||
                           p.description?.toLowerCase().includes('whey');
                  }

                  // "mattresses" - all mattress products
                  if (query === 'mattresses' || query === 'mattress') {
                    return p.productType?.toLowerCase().includes('mattress') ||
                           p.name.toLowerCase().includes('mattress');
                  }

                  // Default search - name, brand, description, healthTags, productType
                  return p.name.toLowerCase().includes(query) ||
                         p.brand.toLowerCase().includes(query) ||
                         p.description?.toLowerCase().includes(query) ||
                         p.productType?.toLowerCase().includes(query) ||
                         p.healthTags?.some(tag => tag.toLowerCase().includes(query));
                });
                return (
                  <>
                    <p className="text-sm text-gray-500 mb-3">
                      {searchResults.length} results for "{homeSearchQuery}"
                    </p>
                    {searchResults.length > 0 ? (
                      <div className="grid grid-cols-2 gap-3 items-start">
                        {searchResults.map(product => (
                          <ProductCard
                            key={product.id}
                            product={product}
                            onClick={() => {
                              setSelectedProduct(product);
                              setSelectedProductLmn(null);
                            }}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <div className="text-4xl mb-3">🔍</div>
                        <p className="text-gray-500">No products found</p>
                        <p className="text-sm text-gray-400 mt-1">Try a different search term</p>
                      </div>
                    )}
                  </>
                );
              })()}
            </div>

            {/* Bottom Navigation */}
            <div className="bg-white border-t border-gray-100 flex-shrink-0">
              <div className="flex">
                {/* Home */}
                <button
                  onClick={() => {
                    setShowSearchResults(false);
                    setHomeSearchQuery('');
                    setCurrentView('home');
                  }}
                  className="flex-1 py-4 flex flex-col items-center gap-1 text-teal-700"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                  </svg>
                  <span className="text-xs font-medium">Home</span>
                </button>

                {/* Insights */}
                <button
                  onClick={() => {
                    setShowSearchResults(false);
                    setHomeSearchQuery('');
                    setCurrentView('insights');
                  }}
                  className="flex-1 py-4 flex flex-col items-center gap-1 text-gray-400"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                  </svg>
                  <span className="text-xs font-medium">Insights</span>
                </button>

                {/* Rewards */}
                <button
                  onClick={() => {
                    setShowSearchResults(false);
                    setHomeSearchQuery('');
                    setCurrentView('rewards');
                  }}
                  className="flex-1 py-4 flex flex-col items-center gap-1 text-gray-400"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                  </svg>
                  <span className="text-xs font-medium">Rewards</span>
                </button>

                {/* Orders */}
                <button
                  onClick={() => {
                    setShowSearchResults(false);
                    setHomeSearchQuery('');
                    setCurrentView('orders');
                  }}
                  className="flex-1 py-4 flex flex-col items-center gap-1 text-gray-400"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0l-3-3m3 3l3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                  </svg>
                  <span className="text-xs font-medium">Orders</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* EXPANDED CAROUSEL VIEW - full page slides in from right */}
        {expandedCarousel && (
          <div className="absolute inset-0 bg-white z-[60] animate-slide-in-right flex flex-col">
            {/* Header with back button */}
            <div className="bg-white border-b border-gray-100 px-4 pt-12 pb-4 flex items-center gap-3 flex-shrink-0">
              <button
                onClick={() => setExpandedCarousel(null)}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
              >
                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h1 className="text-xl font-bold text-gray-900">{expandedCarousel.title}</h1>
            </div>

            {/* Product Grid - scrollable */}
            <div className="flex-1 overflow-y-auto px-6 py-4 pb-24 hide-scrollbar" style={{scrollbarWidth: 'none', msOverflowStyle: 'none'}}>
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-gray-500">
                  {expandedCarousel.products.length} products
                </p>
                <button
                  onClick={() => {
                    expandedCarousel.products.forEach(product => {
                      if (!cart.some(item => item.id === product.id)) {
                        setCart(prev => [...prev, product]);
                      }
                    });
                  }}
                  className="text-sm font-semibold text-teal-700 hover:text-teal-800"
                >
                  Add all to cart
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3 items-start">
                {expandedCarousel.products.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onClick={() => {
                      setSelectedProduct(product);
                      setSelectedProductLmn(null);
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Fixed Add All Button */}
            <div className="absolute bottom-16 left-0 right-0 p-4 bg-gradient-to-t from-white via-white to-transparent pt-8">
              <button
                onClick={() => {
                  expandedCarousel.products.forEach(product => {
                    if (!cart.some(item => item.id === product.id)) {
                      setCart(prev => [...prev, product]);
                    }
                  });
                  setExpandedCarousel(null);
                  setShowCart(true);
                }}
                className="w-full py-4 bg-teal-700 text-white rounded-2xl font-semibold text-lg hover:bg-teal-800 transition-colors shadow-lg"
              >
                Add all {expandedCarousel.products.length} items to cart
              </button>
            </div>

            {/* Bottom Navigation */}
            <div className="bg-white border-t border-gray-100 flex-shrink-0">
              <div className="flex">
                {/* Home */}
                <button
                  onClick={() => {
                    setExpandedCarousel(null);
                    setCurrentView('home');
                  }}
                  className="flex-1 py-4 flex flex-col items-center gap-1 text-teal-700"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                  </svg>
                  <span className="text-xs font-medium">Home</span>
                </button>

                {/* Insights */}
                <button
                  onClick={() => {
                    setExpandedCarousel(null);
                    setCurrentView('insights');
                  }}
                  className="flex-1 py-4 flex flex-col items-center gap-1 text-gray-400"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                  </svg>
                  <span className="text-xs font-medium">Insights</span>
                </button>

                {/* Rewards */}
                <button
                  onClick={() => {
                    setExpandedCarousel(null);
                    setCurrentView('rewards');
                  }}
                  className="flex-1 py-4 flex flex-col items-center gap-1 text-gray-400"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                  </svg>
                  <span className="text-xs font-medium">Rewards</span>
                </button>

                {/* Orders */}
                <button
                  onClick={() => {
                    setExpandedCarousel(null);
                    setCurrentView('orders');
                  }}
                  className="flex-1 py-4 flex flex-col items-center gap-1 text-gray-400"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0l-3-3m3 3l3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                  </svg>
                  <span className="text-xs font-medium">Orders</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* AI RECOMMENDATIONS VIEW - full page slides in from right */}
        {showAiRecommendations && (
          <div className="absolute inset-0 bg-white z-[60] animate-slide-in-right flex flex-col">
            {/* Header with back button */}
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 px-4 pt-12 pb-4 flex items-center gap-3 flex-shrink-0">
              <button
                onClick={() => setShowAiRecommendations(false)}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-lg font-bold text-white">Recommended for You</h1>
                  <p className="text-xs text-white/70">Based on your health data</p>
                </div>
              </div>
            </div>

            {/* Products - scrollable */}
            <div className="flex-1 overflow-y-auto px-6 py-4 pb-24 hide-scrollbar" style={{scrollbarWidth: 'none', msOverflowStyle: 'none'}}>
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-gray-500">3 products recommended for you</p>
                <button
                  onClick={() => {
                    const recProducts = ['thorne-vitamin-d', 'thorne-magnesium', 'thorne-omega-3'];
                    recProducts.forEach(id => {
                      const product = products.find(p => p.id === id);
                      if (product && !cart.some(item => item.id === id)) {
                        setCart(prev => [...prev, product]);
                      }
                    });
                  }}
                  className="text-sm font-semibold text-teal-700 hover:text-teal-800"
                >
                  Add all to cart
                </button>
              </div>

              <div className="space-y-4">
                {/* Vitamin D Card */}
                {(() => {
                  const vitD = products.find(p => p.id === 'thorne-vitamin-d');
                  if (!vitD) return null;
                  return (
                    <button
                      onClick={() => {
                        setSelectedProduct(vitD);
                        setSelectedProductLmn(null);
                        setShowAiRecommendations(false);
                      }}
                      className="w-full bg-white rounded-xl border border-gray-200 p-4 text-left hover:border-emerald-300 hover:shadow-md transition-all"
                    >
                      <div className="flex gap-4">
                        <img src={vitD.image} alt={vitD.name} className="w-20 h-20 object-contain rounded-lg bg-gray-50" />
                        <div className="flex-1">
                          <div className="text-xs text-gray-500 mb-1">{vitD.brand}</div>
                          <div className="font-semibold text-gray-900 mb-1">{vitD.name}</div>
                          <div className="text-sm font-bold text-teal-700">${vitD.price}</div>
                        </div>
                      </div>
                      <div className="mt-3 bg-emerald-50 rounded-lg p-3 border border-emerald-100">
                        <div className="flex items-start gap-2">
                          <svg className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                          </svg>
                          <div>
                            <p className="text-xs font-medium text-emerald-800">Why this is recommended</p>
                            <p className="text-xs text-emerald-700 mt-1">Your Vitamin D is at 28 ng/mL — continue supplementing to reach optimal levels (40-60 ng/mL). You've improved from 19 ng/mL over 3 months!</p>
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })()}

                {/* Magnesium Card */}
                {(() => {
                  const mag = products.find(p => p.id === 'thorne-magnesium');
                  if (!mag) return null;
                  return (
                    <button
                      onClick={() => {
                        setSelectedProduct(mag);
                        setSelectedProductLmn(null);
                        setShowAiRecommendations(false);
                      }}
                      className="w-full bg-white rounded-xl border border-gray-200 p-4 text-left hover:border-emerald-300 hover:shadow-md transition-all"
                    >
                      <div className="flex gap-4">
                        <img src={mag.image} alt={mag.name} className="w-20 h-20 object-contain rounded-lg bg-gray-50" />
                        <div className="flex-1">
                          <div className="text-xs text-gray-500 mb-1">{mag.brand}</div>
                          <div className="font-semibold text-gray-900 mb-1">{mag.name}</div>
                          <div className="text-sm font-bold text-teal-700">${mag.price}</div>
                        </div>
                      </div>
                      <div className="mt-3 bg-emerald-50 rounded-lg p-3 border border-emerald-100">
                        <div className="flex items-start gap-2">
                          <svg className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                          </svg>
                          <div>
                            <p className="text-xs font-medium text-emerald-800">Why this is recommended</p>
                            <p className="text-xs text-emerald-700 mt-1">Your HRV is running 15% below baseline at 38ms, and your sleep score dropped to 72. Magnesium glycinate may help improve both sleep quality and HRV.</p>
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })()}

                {/* Omega-3 Card */}
                {(() => {
                  const omega = products.find(p => p.id === 'thorne-omega-3');
                  if (!omega) return null;
                  return (
                    <button
                      onClick={() => {
                        setSelectedProduct(omega);
                        setSelectedProductLmn(null);
                        setShowAiRecommendations(false);
                      }}
                      className="w-full bg-white rounded-xl border border-gray-200 p-4 text-left hover:border-emerald-300 hover:shadow-md transition-all"
                    >
                      <div className="flex gap-4">
                        <img src={omega.image} alt={omega.name} className="w-20 h-20 object-contain rounded-lg bg-gray-50" />
                        <div className="flex-1">
                          <div className="text-xs text-gray-500 mb-1">{omega.brand}</div>
                          <div className="font-semibold text-gray-900 mb-1">{omega.name}</div>
                          <div className="text-sm font-bold text-teal-700">${omega.price}</div>
                        </div>
                      </div>
                      <div className="mt-3 bg-emerald-50 rounded-lg p-3 border border-emerald-100">
                        <div className="flex items-start gap-2">
                          <svg className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                          </svg>
                          <div>
                            <p className="text-xs font-medium text-emerald-800">Why this is recommended</p>
                            <p className="text-xs text-emerald-700 mt-1">Your hs-CRP shows moderate inflammation. High-concentration EPA omega-3s are clinically proven to reduce inflammatory markers and support recovery.</p>
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })()}
              </div>
            </div>

            {/* Fixed Add All Button */}
            <div className="absolute bottom-16 left-0 right-0 p-4 bg-gradient-to-t from-white via-white to-transparent pt-8">
              <button
                onClick={() => {
                  const recProducts = ['thorne-vitamin-d', 'thorne-magnesium', 'thorne-omega-3'];
                  recProducts.forEach(id => {
                    const product = products.find(p => p.id === id);
                    if (product && !cart.some(item => item.id === id)) {
                      setCart(prev => [...prev, product]);
                    }
                  });
                  setShowAiRecommendations(false);
                  setShowCart(true);
                }}
                className="w-full py-4 bg-teal-700 text-white rounded-2xl font-semibold text-lg hover:bg-teal-800 transition-colors shadow-lg"
              >
                Add all 3 items to cart
              </button>
            </div>

            {/* Bottom Navigation */}
            <div className="bg-white border-t border-gray-100 flex-shrink-0">
              <div className="flex">
                {/* Home */}
                <button
                  onClick={() => {
                    setShowAiRecommendations(false);
                    setCurrentView('home');
                  }}
                  className="flex-1 py-4 flex flex-col items-center gap-1 text-gray-400"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                  </svg>
                  <span className="text-xs font-medium">Home</span>
                </button>
                {/* Insights */}
                <button
                  onClick={() => {
                    setShowAiRecommendations(false);
                    setCurrentView('insights');
                  }}
                  className="flex-1 py-4 flex flex-col items-center gap-1 text-teal-700"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                  </svg>
                  <span className="text-xs font-medium">Insights</span>
                </button>
                {/* Rewards */}
                <button
                  onClick={() => {
                    setShowAiRecommendations(false);
                    setCurrentView('rewards');
                  }}
                  className="flex-1 py-4 flex flex-col items-center gap-1 text-gray-400"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                  </svg>
                  <span className="text-xs font-medium">Rewards</span>
                </button>
                {/* Orders */}
                <button
                  onClick={() => {
                    setShowAiRecommendations(false);
                    setCurrentView('orders');
                  }}
                  className="flex-1 py-4 flex flex-col items-center gap-1 text-gray-400"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0l-3-3m3 3l3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                  </svg>
                  <span className="text-xs font-medium">Orders</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Scrollable content area */}
        <div
          ref={shopScrollRef}
          className="flex-1 overflow-y-auto overflow-x-hidden bg-white hide-scrollbar"
          style={{scrollbarWidth: 'none', msOverflowStyle: 'none'}}
          onScroll={(e) => {
            if (currentView === 'shop' && !selectedProduct) {
              setShopScrollPosition(e.target.scrollTop);
            }
          }}
        >

        {/* Persistent Top Header - hidden when viewing product details */}
        {!selectedProduct && (
        <div className="sticky top-0 z-30 bg-teal-700 relative overflow-hidden">
          {/* Subtle wave overlay */}
          <div className="absolute inset-0 opacity-30" style={{
            background: `
              radial-gradient(ellipse 80% 50% at 20% 120%, rgba(0,0,0,0.15) 0%, transparent 50%),
              radial-gradient(ellipse 60% 40% at 70% 110%, rgba(0,0,0,0.12) 0%, transparent 45%),
              radial-gradient(ellipse 90% 60% at 90% 130%, rgba(0,0,0,0.1) 0%, transparent 55%)
            `
          }} />
          {/* Header Bar */}
          <div className="px-6 pt-4 pb-7 relative z-10">
            {/* Logo row */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                {/* Truemed Logo */}
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10"/>
                  <circle cx="12" cy="7.5" r="2"/>
                  <path d="M12 9.5v4M8 12h8M12 13.5l-2.5 4M12 13.5l2.5 4" strokeLinecap="round"/>
                </svg>
                <span className="text-xl font-bold text-white">Truemed</span>
              </div>
              <div className="flex items-center gap-3">
                {/* Cart Icon */}
                <button 
                  onClick={() => setShowCart(true)}
                  className="relative w-9 h-9 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors shadow-sm"
                >
                  <svg className="w-5 h-5 text-teal-700" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                  </svg>
                  {cart.length > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-teal-700 text-white text-xs font-bold rounded-full flex items-center justify-center">
                      {cart.length}
                    </span>
                  )}
                </button>
                {/* Profile Avatar */}
                <button 
                  onClick={() => {
                    setShowProfileDrawer(true);
                    setShowBalanceDrawer(false);
                  }}
                  className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-teal-700 font-semibold text-sm shadow-sm hover:shadow-md transition-shadow"
                >
                  V
                </button>
              </div>
            </div>
            
            {/* Balance section - shows on home */}
            {!selectedProduct && currentView === 'home' && (
              <button 
                onClick={() => {
                  setShowBalanceDrawer(true);
                  setShowProfileDrawer(false);
                }}
                className="text-left w-full"
              >
                <div className="flex justify-between gap-6">
                  <div>
                    <div className="text-teal-200 text-sm mb-1">FSA Balance</div>
                    <div className="text-3xl font-bold text-white">${Math.floor(fsaBalance).toLocaleString()}</div>
                  </div>
                  <div className="text-right flex items-start gap-1">
                    <div>
                      <div className="text-teal-200 text-sm mb-1">Available to Spend</div>
                      <div className="text-3xl font-bold text-white">
                        ${(fsaBalance - 491.04 - 100.44 - manualEntries.reduce((sum, e) => sum + e.amount, 0)).toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0})}
                      </div>
                      <span className="inline-block text-sm bg-white/20 text-white px-3 py-1.5 rounded-full font-medium mt-3">72 days left</span>
                    </div>
                    <span className="text-teal-300 text-2xl pt-6">›</span>
                  </div>
                </div>
              </button>
            )}
            
            {/* Page title for other views */}
            {!selectedProduct && currentView === 'shop' && (
              <div className="w-full">
                <h1 className="text-2xl font-bold text-white">Shop</h1>
                <div className="bg-white/20 px-3 py-1.5 rounded-full inline-block mt-2">
                  <span className="text-white text-sm font-medium">{currentTier.discount}% off · {currentTier.name}</span>
                </div>
              </div>
            )}
            {!selectedProduct && currentView === 'orders' && (
              <div>
                <h1 className="text-2xl font-bold text-white">Orders</h1>
                <p className="text-teal-200 text-sm">Track your purchases</p>
              </div>
            )}
            {!selectedProduct && currentView === 'rewards' && (
              <div className="flex justify-between items-end w-full">
                <div>
                  <p className="text-teal-200 text-sm">Total Saved</p>
                  <h1 className="text-3xl font-bold text-white">$353.29</h1>
                </div>
                <div className="text-right">
                  <p className="text-teal-200 text-sm">Health Data Connected</p>
                  <h1 className="text-3xl font-bold text-white">{connectedCount}</h1>
                </div>
              </div>
            )}
            {!selectedProduct && currentView === 'insights' && (
              <div>
                <h1 className="text-2xl font-bold text-white">Insights</h1>
                <p className="text-teal-200 text-sm">Your health data</p>
              </div>
            )}
          </div>
        </div>
        )}

        {/* White content area with rounded top corners */}
        <div className={`bg-white rounded-t-3xl -mt-6 relative z-20 min-h-screen pt-3 ${selectedProduct ? 'pb-4' : 'pb-20'}`}>

        {/* PRODUCT DETAIL VIEW - shown when a product is selected */}
        {selectedProduct && renderProductDetail()}

        {/* HOME VIEW */}
        {!selectedProduct && currentView === 'home' && !showCategoryFilter && !showSearchResults && !expandedCarousel && (
          <>
            {/* Search Bar */}
            <div className="px-6 pt-6 pb-3 relative">
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search products..."
                  value={homeSearchQuery}
                  onChange={(e) => setHomeSearchQuery(e.target.value)}
                  onFocus={() => setSearchInputFocused(true)}
                  onBlur={() => setTimeout(() => setSearchInputFocused(false), 200)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && homeSearchQuery.trim()) {
                      setRecentSearches(prev => [homeSearchQuery.trim(), ...prev.filter(s => s !== homeSearchQuery.trim())].slice(0, 10));
                      setShowSearchResults(true);
                      setSearchInputFocused(false);
                    }
                  }}
                  className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              {/* Recent Searches Dropdown */}
              {searchInputFocused && recentSearches.length > 0 && (
                <div className="absolute left-6 right-6 top-full mt-1 bg-white rounded-xl shadow-lg border border-gray-100 z-50 overflow-hidden">
                  <div className="px-4 py-2 text-xs font-medium text-gray-500 uppercase tracking-wide border-b border-gray-100">Recent Searches</div>
                  {recentSearches.slice(0, 5).map((search, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setHomeSearchQuery(search);
                        setShowSearchResults(true);
                        setSearchInputFocused(false);
                      }}
                      className="w-full px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
                    >
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {search}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="px-6 pb-4">
              <div className="flex gap-2 overflow-x-auto pb-2 -mx-6 px-6 hide-scrollbar" style={{scrollbarWidth: 'none', msOverflowStyle: 'none'}}>
                {categories.filter(cat => cat !== 'All').map(cat => (
                  <button
                    key={cat}
                    onClick={() => {
                      setFilterCategory(cat);
                      setShowCategoryFilter(true);
                    }}
                    className="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Carousels */}
            <div className="pt-2">
              <CarouselSection
                title="Based on your blood work"
                products={bloodworkProducts}
                onProductClick={(product) => {
                  setSelectedProduct(product);
                  setSelectedProductLmn(null);
                }}
                onHeaderClick={(title, products) => setExpandedCarousel({ title, products })}
              />

              <CarouselSection
                title="Based on your sleep trends"
                products={sleepProducts}
                onProductClick={(product) => {
                  setSelectedProduct(product);
                  setSelectedProductLmn(null);
                }}
                onHeaderClick={(title, products) => setExpandedCarousel({ title, products })}
              />

              <CarouselSection
                title="Based on your workout stats"
                products={workoutProducts}
                onProductClick={(product) => {
                  setSelectedProduct(product);
                  setSelectedProductLmn(null);
                }}
                onHeaderClick={(title, products) => setExpandedCarousel({ title, products })}
              />

              <CarouselSection
                title="Tested by Light Labs"
                products={lightLabsProducts}
                onProductClick={(product) => {
                  setSelectedProduct(product);
                  setSelectedProductLmn(null);
                }}
                onHeaderClick={(title, products) => setExpandedCarousel({ title, products })}
              />

              <CarouselSection
                title="LMN expiring soon"
                products={lmnExpiringProducts}
                onProductClick={(product) => {
                  setSelectedProduct(product);
                  setSelectedProductLmn(null);
                }}
                onHeaderClick={(title, products) => setExpandedCarousel({ title, products })}
              />

              <CarouselSection
                title="High trust score"
                products={highTrustProducts}
                onProductClick={(product) => {
                  setSelectedProduct(product);
                  setSelectedProductLmn(null);
                }}
                onHeaderClick={(title, products) => setExpandedCarousel({ title, products })}
              />
            </div>

            {/* Discover More Section */}
            {discoverMoreProducts.length > 0 && (
              <div className="px-6 pt-6 pb-8">
                <h3 className="font-semibold text-gray-900 mb-4">Discover more</h3>
                <div className="grid grid-cols-2 gap-3 items-start">
                  {discoverMoreProducts.map(product => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onClick={() => {
                        setSelectedProduct(product);
                        setSelectedProductLmn(null);
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
          </>
        )}


        {/* RECOMMENDATIONS VIEW */}
        {!selectedProduct && currentView === 'recommendations' && (
          <>
            <div className="px-6 pt-12 pb-6">
              <h1 className="text-2xl font-bold">Recommended for You</h1>
              <p className="text-gray-500 mt-1">Based on your health data from Oura, 8 Sleep, and recent bloodwork</p>
            </div>
            
            <div className="px-6 space-y-4">
              {recommendedProducts.map(product => (
                <RecommendationCard
                  key={product.id}
                  product={product}
                  onClick={() => {
                    setSelectedProduct(product);
                    setSelectedProductLmn(null);
                  }}
                />
              ))}
            </div>
          </>
        )}

        {/* SHOP VIEW */}
        {!selectedProduct && currentView === 'shop' && (
          <>
            <div className="px-6 pt-6 pb-4">
              {/* Search */}
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>
            
            {/* Category Filter */}
            <div className="px-6 mb-4">
              <div className="flex gap-2 overflow-x-auto pb-2 -mx-6 px-6">
                {categories.map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                      selectedCategory === cat 
                        ? 'bg-teal-700 text-white' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Product Grid */}
            <div className="px-6">
              <p className="text-sm text-gray-500 mb-3">{filteredProducts.length} products</p>
              <div className="grid grid-cols-2 gap-3 items-start">
                {filteredProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onClick={() => {
                      setSelectedProduct(product);
                      setSelectedProductLmn(null);
                    }}
                  />
                ))}
              </div>
            </div>
          </>
        )}

        {/* INSIGHTS VIEW */}
        {!selectedProduct && currentView === 'insights' && (
          <>
            {/* AI Functional Doctor Box */}
            <div className="px-6 pt-6 mb-6">
              <div
                className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-4 border border-emerald-200"
                style={{ boxShadow: '0 8px 32px -4px rgba(16, 185, 129, 0.25), 0 4px 16px -2px rgba(20, 184, 166, 0.15)' }}
              >
                {/* Header */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-500 via-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-teal-200">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-gray-900 text-sm">Your Daily Health Brief</span>
                      <span className="px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded">Beta</span>
                    </div>
                    <div className="text-xs text-gray-500">AI Insights · Updated 2h ago</div>
                  </div>
                </div>

                {/* AI Message Content */}
                <div className={`relative ${!aiInsightsExpanded ? 'max-h-36 overflow-hidden' : ''}`}>
                  <div className="text-sm text-gray-700 space-y-3">
                    {/* 24h Update */}
                    <p>
                      <span className="font-medium text-emerald-700">Today:</span> Your sleep score dropped to 72 last night, down from your 7-day average of 78. Your HRV is also running 15% below your baseline at 38ms — this could indicate accumulated stress or under-recovery.
                    </p>

                    {/* 3-Month Trends */}
                    <p>
                      <span className="font-medium text-teal-700">3-Month Trend:</span> Your Vitamin D has improved from 19 ng/mL → 28 ng/mL since starting supplementation, but you're still below optimal (40-60 ng/mL). Ferritin is stable but on the lower end. Your liver enzymes have been slightly elevated for 2 consecutive tests — worth discussing with your doctor.
                    </p>

                    {/* Warning */}
                    <div className="flex items-start gap-2 bg-amber-50 rounded-lg p-2 border border-amber-200">
                      <span className="text-amber-500 mt-0.5">⚠️</span>
                      <p className="text-amber-800 text-xs">
                        <span className="font-medium">Watch:</span> Elevated hs-CRP combined with poor sleep may indicate systemic inflammation. Consider prioritizing recovery this week.
                      </p>
                    </div>

                    {/* Motivation */}
                    <p>
                      <span className="font-medium text-emerald-700">Win:</span> Your body fat dropped 1.2% and muscle mass increased 3 lbs since your last DEXA — your training is paying off! Keep it up.
                    </p>

                    {/* Recommendations - Tappable */}
                    <button
                      onClick={() => setShowAiRecommendations(true)}
                      className="w-full bg-white/60 rounded-lg p-3 border border-emerald-100 hover:bg-white/80 hover:border-emerald-200 transition-colors text-left group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium text-gray-900 text-xs">Recommended for you:</p>
                        <svg className="w-4 h-4 text-gray-400 group-hover:text-emerald-600 transition-colors" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                      <div className="space-y-1.5 text-xs text-gray-600">
                        <div className="flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-emerald-500" />
                          <span><span className="font-medium">Thorne Vitamin D</span> — continue to reach optimal levels</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-emerald-500" />
                          <span><span className="font-medium">Thorne Magnesium</span> — may help improve sleep & HRV</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-emerald-500" />
                          <span><span className="font-medium">Thorne Omega-3</span> — supports inflammation markers</span>
                        </div>
                      </div>
                    </button>
                  </div>

                  {/* Fade overlay when collapsed */}
                  {!aiInsightsExpanded && (
                    <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-emerald-50 to-transparent pointer-events-none" />
                  )}
                </div>

                {/* Expand/Collapse Button */}
                <button
                  onClick={() => setAiInsightsExpanded(!aiInsightsExpanded)}
                  className="mt-3 w-full flex items-center justify-center gap-1 text-xs font-medium text-emerald-700 hover:text-emerald-800"
                >
                  {aiInsightsExpanded ? (
                    <>
                      Show less
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                      </svg>
                    </>
                  ) : (
                    <>
                      Read full brief
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Health Signals Summary */}
            <div className="px-6 mb-6">
              <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="font-semibold text-gray-900">Your Health Signals</h2>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <HealthSignal icon="😴" label="Sleep Score" value="72" status="warning" />
                  <HealthSignal icon="💜" label="HRV" value="38ms" status="warning" />
                  <HealthSignal icon="☀️" label="Vitamin D" value="28 ng/mL" status="alert" />
                  <HealthSignal icon="🔥" label="Inflammation" value="Moderate" status="warning" />
                </div>
                <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
                  <span>📱</span>
                  <span>Last synced: Oura, 8 Sleep, Apple Health · 2h ago</span>
                </div>
              </div>
            </div>

            {/* All Metrics */}
            <div className="px-6 mb-6">
              <h2 className="font-semibold text-gray-900 mb-3">Your Metrics</h2>
              <div className="space-y-2">
                {[
                  { label: 'Sleep Score', value: '72', source: 'Oura', status: 'warning' },
                  { label: 'HRV', value: '38ms', source: 'Oura', status: 'warning' },
                  { label: 'Vitamin D', value: '28 ng/mL', source: 'Blood Work', status: 'alert' },
                  { label: 'Ferritin', value: '45 ng/mL', source: 'Blood Work', status: 'warning' },
                  { label: 'Cholesterol', value: 'Borderline', source: 'Blood Work', status: 'warning' },
                  { label: 'Liver Enzymes', value: 'Elevated', source: 'Blood Work', status: 'alert' },
                  { label: 'hs-CRP', value: 'Moderate', source: 'Blood Work', status: 'warning' },
                  { label: 'VO2 Max', value: '38', source: 'Apple Health', status: 'warning' },
                  { label: 'Body Fat %', value: '24%', source: 'DEXA', status: 'good' },
                  { label: 'Muscle Mass', value: '142 lbs', source: 'DEXA', status: 'good' },
                ].map(metric => (
                  <div key={metric.label} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div>
                      <div className="font-medium">{metric.label}</div>
                      <div className="text-xs text-gray-500">{metric.source}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{metric.value}</span>
                      <span className={`w-2 h-2 rounded-full ${
                        metric.status === 'good' ? 'bg-emerald-500' :
                        metric.status === 'warning' ? 'bg-teal-600' : 'bg-rose-500'
                      }`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Data Sources */}
            <div className="px-6 mb-6">
              <h2 className="font-semibold text-gray-900 mb-3">Data Sources</h2>
              
              {/* Connected */}
              <div className="mb-4">
                <div className="text-xs text-gray-500 uppercase tracking-wide mb-2">Connected ({dataSources.filter(s => s.connected).length})</div>
                <div className="space-y-2">
                  {dataSources.filter(s => s.connected).map(source => (
                    <div key={source.id} className="flex items-center gap-3 p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                      <span className="text-2xl">{source.icon}</span>
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">{source.name}</div>
                        <div className="text-xs text-emerald-600">Synced</div>
                      </div>
                      <span className="text-emerald-500">✓</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Not Connected */}
              <div>
                {/* Discount incentive banner */}
                {nextTier && (
                  <div className="mb-3 p-3 bg-gradient-to-r from-teal-50 to-teal-50 border border-teal-200 rounded-xl">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">⚡</span>
                      <div className="flex-1">
                        <div className="text-sm font-semibold text-teal-800">
                          Add {sourcesToNextTier} more to unlock {nextTier.discount}% off
                        </div>
                        <div className="text-xs text-teal-700">
                          You're currently at {currentTier.discount}% • Next level: {nextTier.name}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  {dataSources.filter(s => !s.connected).map(source => (
                    <div key={source.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                      <span className="text-2xl opacity-50">{source.icon}</span>
                      <div className="flex-1">
                        <div className="font-medium text-gray-700">{source.name}</div>
                        <div className="text-xs text-gray-400">{source.category}</div>
                      </div>
                      <button className="px-3 py-1.5 bg-gray-900 text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors">
                        Add
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {/* ORDERS VIEW */}
        {!selectedProduct && currentView === 'orders' && (
          <>
            <div className="px-6 pt-6 pb-4">
              {/* Toggle */}
              <div className="flex bg-gray-100 rounded-xl p-1">
                <button 
                  onClick={() => setShowSubscriptionsOnly(false)}
                  className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${
                    !showSubscriptionsOnly ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'
                  }`}
                >
                  All Orders
                </button>
                <button 
                  onClick={() => setShowSubscriptionsOnly(true)}
                  className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${
                    showSubscriptionsOnly ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'
                  }`}
                >
                  Subscriptions
                </button>
              </div>
            </div>

            {/* Orders List */}
            <div className="px-6">
              <div className="space-y-3">
                {orders
                  .filter(order => !showSubscriptionsOnly || order.isSubscription)
                  .map(order => (
                  <div key={order.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-md">
                    {/* Order Header */}
                    <div className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-16 h-16 bg-gray-50 rounded-xl flex items-center justify-center text-2xl overflow-hidden flex-shrink-0">
                          {order.product.image.startsWith('http') || order.product.image.startsWith('/') ? (
                            <img src={order.product.image} alt={order.product.name} className="w-full h-full object-contain p-2" />
                          ) : (
                            order.product.image
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-gray-900">{order.product.name}</span>
                            {order.isSubscription && (
                              <span className="text-xs px-1.5 py-0.5 bg-teal-100 text-teal-800 rounded font-medium">
                                {order.subscriptionFrequency}
                              </span>
                            )}
                          </div>
                          <div className="text-sm text-gray-500">{order.product.brand}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-gray-900">${order.receipt.total.toLocaleString()}</div>
                          <div className="text-xs text-gray-400 mt-0.5">
                            {order.paymentMethod === 'fsa' ? 'FSA Debit' : order.paymentMethod === 'apple' ? 'Apple Pay' : 'Credit Card'}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Compact Documents Row */}
                    <div className="flex border-t border-gray-100">
                      <button 
                        onClick={() => setSelectedDocument({ type: 'lmn', order })}
                        className="flex-1 flex items-center justify-center gap-2 py-3 text-sm hover:bg-gray-50 transition-colors border-r border-gray-100"
                      >
                        <span>📋</span>
                        <span className="text-gray-600">LMN</span>
                      </button>
                      <button 
                        onClick={() => setSelectedDocument({ type: 'receipt', order })}
                        className="flex-1 flex items-center justify-center gap-2 py-3 text-sm hover:bg-gray-50 transition-colors"
                      >
                        <span>🧾</span>
                        <span className="text-gray-600">Receipt</span>
                      </button>
                    </div>
                  </div>
                ))}
                
                {/* Empty state for subscriptions */}
                {showSubscriptionsOnly && orders.filter(o => o.isSubscription).length === 0 && (
                  <div className="text-center py-12">
                    <div className="text-4xl mb-3">📦</div>
                    <div className="text-gray-500">No active subscriptions</div>
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {/* REWARDS VIEW */}
        {!selectedProduct && currentView === 'rewards' && (
          <>
            {/* Level Path */}
            <div className="px-6 pt-6 mb-6">
              <h2 className="font-bold text-gray-900 mb-4">Your Journey</h2>
              <div className="relative">
                {/* Connecting line */}
                <div className="absolute left-8 top-0 bottom-0 w-1 bg-gray-200 rounded-full" />
                
                <div className="space-y-4 relative">
                  {discountTiers.map((tier, idx) => {
                    const isUnlocked = connectedCount >= tier.minSources;
                    const isCurrent = currentTier.name === tier.name;
                    const isNext = nextTier?.name === tier.name;
                    
                    return (
                      <div key={tier.name} className="flex items-center gap-4">
                        <div className={`relative z-10 w-16 h-16 rounded-full flex items-center justify-center shadow-md transition-all ${
                          isCurrent ? 'bg-gradient-to-br from-teal-600 to-teal-600 scale-110' :
                          isUnlocked ? 'bg-gradient-to-br from-emerald-400 to-emerald-500' :
                          isNext ? 'bg-white border-2 border-dashed border-teal-300' :
                          'bg-gray-100'
                        }`}>
                          {isCurrent ? (
                            <div className="text-center text-white">
                              <div className="text-lg font-black leading-none">{tier.discount}%</div>
                              <div className="text-xs font-medium">off</div>
                            </div>
                          ) : isUnlocked ? (
                            <span className="text-2xl">{tier.name === 'Bronze' ? '📦' : '✓'}</span>
                          ) : (
                            <div className="text-center">
                              <div className={`text-lg font-black leading-none ${isNext ? 'text-teal-600' : 'text-gray-300'}`}>{tier.discount}%</div>
                              <div className={`text-xs font-medium ${isNext ? 'text-teal-600' : 'text-gray-300'}`}>off</div>
                            </div>
                          )}
                        </div>
                        <div className="flex-1">
                          <div className={`font-semibold ${isCurrent ? 'text-teal-700' : isUnlocked ? 'text-gray-900' : 'text-gray-400'}`}>
                            {tier.name}
                            {isCurrent && <span className="ml-2 text-xs bg-teal-100 text-teal-700 px-2 py-0.5 rounded-full">YOU</span>}
                          </div>
                          <div className="text-sm text-gray-500">
                            {tier.name === 'Bronze' ? 'Free shipping unlocked' :
                             tier.name === 'Silver' ? '7% off unlocked' :
                             `${tier.minSources} sources connected`}
                          </div>
                        </div>
                        {(isUnlocked || isCurrent) && (
                          <span className="text-teal-600 text-xl">✓</span>
                        )}
                        {!isUnlocked && !isCurrent && (
                          <span className="text-gray-400 text-xl">🔒</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Big CTA - Connect Sources */}
            <div className="px-6 mb-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">⚡</span>
                  <span className="font-bold text-lg text-gray-900">Level Up Now</span>
                </div>
                <p className="text-gray-600 text-sm mb-4">
                  You are {sourcesToNextTier} more health data connection{sourcesToNextTier !== 1 ? 's' : ''} away from {nextTier?.name} level: {nextTier?.discount}% off everything
                </p>

                {/* All unconnected sources */}
                <div className="space-y-2">
                  {dataSources.filter(s => !s.connected).map(source => (
                    <button
                      key={source.id}
                      className="w-full flex items-center gap-3 p-3 bg-teal-50 hover:bg-teal-100 rounded-xl transition-colors text-left"
                    >
                      <span className="text-2xl">{source.icon}</span>
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">{source.name}</div>
                      </div>
                      <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
                        <span className="text-lg text-teal-600">+</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

          </>
        )}

        </div>{/* End white content area */}
        </div>{/* End scrollable content area */}

        {/* Sticky Add to Cart Button - shows when viewing product detail */}
        {selectedProduct && !isOwned(selectedProduct.id) && (
          <div className="bg-white border-t border-gray-100 px-6 py-4 flex-shrink-0">
            <button
              onClick={() => {
                setCart([...cart, selectedProduct]);
                setCartConfirmation(selectedProduct);
              }}
              className="w-full py-4 bg-gray-900 text-white rounded-2xl font-semibold text-lg"
            >
              Add to Cart · ${formatPrice(getDiscountedPrice(selectedProduct.price))}
            </button>
          </div>
        )}

        {/* Bottom Navigation */}
        <div className="bg-white border-t border-gray-100 flex-shrink-0">
          <div className="flex">
            {/* Home */}
            <button
              onClick={() => {
                setCurrentView('home');
                setSelectedProduct(null);
                if (shopScrollRef.current) shopScrollRef.current.scrollTop = 0;
              }}
              className={`flex-1 py-4 flex flex-col items-center gap-1 transition-colors ${
                currentView === 'home' ? 'text-teal-700' : 'text-gray-400'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
              </svg>
              <span className="text-xs font-medium">Home</span>
            </button>

            {/* Insights */}
            <button
              onClick={() => {
                setCurrentView('insights');
                setSelectedProduct(null);
                if (shopScrollRef.current) shopScrollRef.current.scrollTop = 0;
              }}
              className={`flex-1 py-4 flex flex-col items-center gap-1 transition-colors ${
                currentView === 'insights' ? 'text-teal-700' : 'text-gray-400'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
              </svg>
              <span className="text-xs font-medium">Insights</span>
            </button>

            {/* Rewards */}
            <button
              onClick={() => {
                setCurrentView('rewards');
                setSelectedProduct(null);
                if (shopScrollRef.current) shopScrollRef.current.scrollTop = 0;
              }}
              className={`flex-1 py-4 flex flex-col items-center gap-1 transition-colors ${
                currentView === 'rewards' ? 'text-teal-700' : 'text-gray-400'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
              </svg>
              <span className="text-xs font-medium">Rewards</span>
            </button>

            {/* Orders */}
            <button
              onClick={() => {
                setCurrentView('orders');
                setSelectedProduct(null);
                if (shopScrollRef.current) shopScrollRef.current.scrollTop = 0;
              }}
              className={`flex-1 py-4 flex flex-col items-center gap-1 transition-colors ${
                currentView === 'orders' ? 'text-teal-700' : 'text-gray-400'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0l-3-3m3 3l3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
              </svg>
              <span className="text-xs font-medium">Orders</span>
            </button>
          </div>
        </div>

        {/* Cart Confirmation Bottom Sheet */}
        {cartConfirmation && (
          <>
            {/* Backdrop */}
            <div 
              className="absolute inset-0 bg-black/40 z-50"
              onClick={() => setCartConfirmation(null)}
            />
            {/* Bottom Sheet */}
            <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl z-50 p-6">
              <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4" />
              
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center text-3xl overflow-hidden">
                  {cartConfirmation.image.startsWith('http') || cartConfirmation.image.startsWith('/') ? (
                    <img src={cartConfirmation.image} alt={cartConfirmation.name} className="w-full h-full object-contain p-2" />
                  ) : (
                    cartConfirmation.image
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 text-emerald-600 font-medium mb-1">
                    <span>✓</span>
                    <span>Added to cart</span>
                  </div>
                  <div className="font-semibold text-gray-900">{cartConfirmation.name}</div>
                  <div className="text-sm text-gray-500">{cartConfirmation.brand}</div>
                </div>
              </div>

              <div className="flex gap-3 mb-4">
                <button
                  onClick={() => setCartConfirmation(null)}
                  className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold"
                >
                  Continue Shopping
                </button>
                <button
                  onClick={() => {
                    setCartConfirmation(null);
                    setSelectedProduct(null);
                    setShowCart(true);
                  }}
                  className="flex-1 py-3 bg-gray-900 text-white rounded-xl font-semibold flex items-center justify-center gap-2"
                >
                  <span>View Cart</span>
                  <span className="px-2 py-0.5 bg-white/20 rounded-full text-sm">{cart.length}</span>
                </button>
              </div>

              {/* Bottom Navigation */}
              <div className="border-t border-gray-100 -mx-6 px-6 pt-2">
                <div className="flex">
                  {/* Home */}
                  <button
                    onClick={() => {
                      setCartConfirmation(null);
                      setSelectedProduct(null);
                      setCurrentView('home');
                    }}
                    className={`flex-1 py-3 flex flex-col items-center gap-1 transition-colors ${
                      currentView === 'home' ? 'text-teal-700' : 'text-gray-400'
                    }`}
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                    </svg>
                    <span className="text-xs font-medium">Home</span>
                  </button>

                  {/* Insights */}
                  <button
                    onClick={() => {
                      setCartConfirmation(null);
                      setSelectedProduct(null);
                      setCurrentView('insights');
                    }}
                    className={`flex-1 py-3 flex flex-col items-center gap-1 transition-colors ${
                      currentView === 'insights' ? 'text-teal-700' : 'text-gray-400'
                    }`}
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                    </svg>
                    <span className="text-xs font-medium">Insights</span>
                  </button>

                  {/* Rewards */}
                  <button
                    onClick={() => {
                      setCartConfirmation(null);
                      setSelectedProduct(null);
                      setCurrentView('rewards');
                    }}
                    className={`flex-1 py-3 flex flex-col items-center gap-1 transition-colors ${
                      currentView === 'rewards' ? 'text-teal-700' : 'text-gray-400'
                    }`}
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                    </svg>
                    <span className="text-xs font-medium">Rewards</span>
                  </button>

                  {/* Orders */}
                  <button
                    onClick={() => {
                      setCartConfirmation(null);
                      setSelectedProduct(null);
                      setCurrentView('orders');
                    }}
                    className={`flex-1 py-3 flex flex-col items-center gap-1 transition-colors ${
                      currentView === 'orders' ? 'text-teal-700' : 'text-gray-400'
                    }`}
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0l-3-3m3 3l3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                    </svg>
                    <span className="text-xs font-medium">Orders</span>
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
