export interface NutritionData {
  name: string
  calories: number
  protein: number
  carbs: number
  fat: number
  fiber: number
  sugar: number
  sodium: number
  servingSize: string
  confidence: number
  ingredients: string[]
}

const mockFoods: Record<string, NutritionData> = {
  pizza: {
    name: "Pizza Margherita",
    calories: 266,
    protein: 11,
    carbs: 33,
    fat: 10,
    fiber: 2.3,
    sugar: 3.6,
    sodium: 598,
    servingSize: "1 fatia (107g)",
    confidence: 94,
    ingredients: ["Massa de pizza", "Molho de tomate", "Mozzarella", "Manjericão", "Azeite de oliva"]
  },
  salad: {
    name: "Salada Caesar",
    calories: 184,
    protein: 7,
    carbs: 8,
    fat: 14,
    fiber: 2.1,
    sugar: 1.8,
    sodium: 320,
    servingSize: "1 porção (200g)",
    confidence: 91,
    ingredients: ["Alface romana", "Parmesão", "Croutons", "Molho Caesar", "Frango grelhado"]
  },
  burger: {
    name: "Hambúrguer Artesanal",
    calories: 540,
    protein: 28,
    carbs: 40,
    fat: 31,
    fiber: 2.5,
    sugar: 8,
    sodium: 890,
    servingSize: "1 unidade (220g)",
    confidence: 88,
    ingredients: ["Pão brioche", "Carne bovina", "Queijo cheddar", "Alface", "Tomate", "Cebola roxa"]
  },
  pasta: {
    name: "Spaghetti à Bolonhesa",
    calories: 420,
    protein: 18,
    carbs: 52,
    fat: 16,
    fiber: 4.2,
    sugar: 6.8,
    sodium: 720,
    servingSize: "1 prato (350g)",
    confidence: 92,
    ingredients: ["Massa spaghetti", "Carne moída", "Molho de tomate", "Cebola", "Alho", "Parmesão"]
  },
  sushi: {
    name: "Sushi Mix",
    calories: 312,
    protein: 14,
    carbs: 48,
    fat: 6,
    fiber: 1.8,
    sugar: 4.2,
    sodium: 580,
    servingSize: "8 peças (180g)",
    confidence: 89,
    ingredients: ["Arroz japonês", "Salmão", "Atum", "Nori", "Pepino", "Abacate"]
  },
  rice_beans: {
    name: "Arroz com Feijão",
    calories: 285,
    protein: 12,
    carbs: 48,
    fat: 5,
    fiber: 8.5,
    sugar: 1.2,
    sodium: 420,
    servingSize: "1 porção (250g)",
    confidence: 96,
    ingredients: ["Arroz branco", "Feijão carioca", "Alho", "Cebola", "Sal", "Louro"]
  },
  acai: {
    name: "Açaí na Tigela",
    calories: 380,
    protein: 5,
    carbs: 62,
    fat: 12,
    fiber: 6.4,
    sugar: 42,
    sodium: 35,
    servingSize: "1 tigela (300ml)",
    confidence: 93,
    ingredients: ["Açaí", "Banana", "Morango", "Granola", "Mel", "Leite condensado"]
  },
  steak: {
    name: "Filé Mignon Grelhado",
    calories: 320,
    protein: 42,
    carbs: 0,
    fat: 16,
    fiber: 0,
    sugar: 0,
    sodium: 65,
    servingSize: "1 porção (200g)",
    confidence: 90,
    ingredients: ["Filé mignon", "Sal grosso", "Pimenta preta", "Alecrim", "Manteiga"]
  }
}

export function analyzeFood(): Promise<NutritionData> {
  return new Promise((resolve) => {
    // Simulate API delay
    const delay = Math.random() * 1500 + 1000
    setTimeout(() => {
      const foodKeys = Object.keys(mockFoods)
      const randomKey = foodKeys[Math.floor(Math.random() * foodKeys.length)]
      resolve(mockFoods[randomKey])
    }, delay)
  })
}
