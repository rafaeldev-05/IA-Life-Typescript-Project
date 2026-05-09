import { NextResponse } from "next/server"
import type { NutritionData } from "@/lib/nutrition"

const OPENAI_RESPONSES_URL = "https://api.openai.com/v1/responses"
const MAX_IMAGE_BYTES = 8 * 1024 * 1024

const nutritionSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    name: {
      type: "string",
      description: "Nome curto do prato ou alimento identificado em portugues do Brasil.",
    },
    calories: {
      type: "integer",
      description: "Estimativa total de calorias do prato na porcao visivel.",
    },
    protein: {
      type: "number",
      description: "Proteinas estimadas em gramas.",
    },
    carbs: {
      type: "number",
      description: "Carboidratos estimados em gramas.",
    },
    fat: {
      type: "number",
      description: "Gorduras estimadas em gramas.",
    },
    fiber: {
      type: "number",
      description: "Fibras estimadas em gramas.",
    },
    sugar: {
      type: "number",
      description: "Acucares estimados em gramas.",
    },
    sodium: {
      type: "integer",
      description: "Sodio estimado em miligramas.",
    },
    servingSize: {
      type: "string",
      description: "Descricao da porcao analisada, incluindo peso ou volume aproximado.",
    },
    confidence: {
      type: "integer",
      description: "Confianca da estimativa, de 0 a 100.",
    },
    ingredients: {
      type: "array",
      description: "Principais ingredientes detectados visualmente.",
      items: {
        type: "string",
      },
    },
  },
  required: [
    "name",
    "calories",
    "protein",
    "carbs",
    "fat",
    "fiber",
    "sugar",
    "sodium",
    "servingSize",
    "confidence",
    "ingredients",
  ],
}

function getImageByteSize(dataUrl: string) {
  const base64 = dataUrl.split(",")[1] ?? ""
  return Math.ceil((base64.length * 3) / 4)
}

function extractOutputText(response: unknown): string | null {
  if (!response || typeof response !== "object") return null

  const directText = (response as { output_text?: unknown }).output_text
  if (typeof directText === "string") return directText

  const output = (response as { output?: unknown }).output
  if (!Array.isArray(output)) return null

  for (const item of output) {
    if (!item || typeof item !== "object") continue

    const content = (item as { content?: unknown }).content
    if (!Array.isArray(content)) continue

    for (const contentItem of content) {
      if (!contentItem || typeof contentItem !== "object") continue

      const text = (contentItem as { text?: unknown }).text
      if (typeof text === "string") return text
    }
  }

  return null
}

function normalizeNumber(value: number) {
  return Number(value.toFixed(1))
}

function normalizeNutritionData(data: NutritionData): NutritionData {
  return {
    name: data.name,
    calories: Math.max(0, Math.round(data.calories)),
    protein: normalizeNumber(Math.max(0, data.protein)),
    carbs: normalizeNumber(Math.max(0, data.carbs)),
    fat: normalizeNumber(Math.max(0, data.fat)),
    fiber: normalizeNumber(Math.max(0, data.fiber)),
    sugar: normalizeNumber(Math.max(0, data.sugar)),
    sodium: Math.max(0, Math.round(data.sodium)),
    servingSize: data.servingSize,
    confidence: Math.min(100, Math.max(0, Math.round(data.confidence))),
    ingredients: data.ingredients.slice(0, 12),
  }
}

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY

  if (!apiKey) {
    return NextResponse.json(
      { error: "Configure OPENAI_API_KEY no arquivo .env.local para analisar imagens." },
      { status: 500 },
    )
  }

  const body = (await request.json().catch(() => null)) as { image?: unknown } | null
  const image = body?.image

  if (typeof image !== "string" || !image.startsWith("data:image/")) {
    return NextResponse.json({ error: "Envie uma imagem valida para analise." }, { status: 400 })
  }

  if (getImageByteSize(image) > MAX_IMAGE_BYTES) {
    return NextResponse.json(
      { error: "A imagem e muito grande. Use uma imagem de ate 8 MB." },
      { status: 413 },
    )
  }

  const openAiResponse = await fetch(OPENAI_RESPONSES_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? "gpt-5.4",
      input: [
        {
          role: "system",
          content:
            "Voce e um nutricionista visual. Analise a imagem de comida e estime os nutrientes da porcao visivel. Responda em portugues do Brasil. Seja honesto: se a imagem estiver ambigua, reduza a confidence e use estimativas conservadoras.",
        },
        {
          role: "user",
          content: [
            {
              type: "input_text",
              text: "Identifique o alimento/prato na imagem e calcule calorias, macronutrientes e principais ingredientes da porcao visivel. Retorne somente os campos do schema.",
            },
            {
              type: "input_image",
              image_url: image,
              detail: "low",
            },
          ],
        },
      ],
      text: {
        format: {
          type: "json_schema",
          name: "nutrition_analysis",
          strict: true,
          schema: nutritionSchema,
        },
      },
    }),
  })

  const responseJson = await openAiResponse.json().catch(() => null)

  if (!openAiResponse.ok) {
    const message =
      responseJson && typeof responseJson === "object"
        ? (responseJson as { error?: { message?: string } }).error?.message
        : null

    return NextResponse.json(
      { error: message ?? "Nao foi possivel analisar a imagem agora." },
      { status: openAiResponse.status },
    )
  }

  const outputText = extractOutputText(responseJson)

  if (!outputText) {
    return NextResponse.json(
      { error: "A OpenAI nao retornou uma analise nutricional valida." },
      { status: 502 },
    )
  }

  const nutritionData = JSON.parse(outputText) as NutritionData

  return NextResponse.json(normalizeNutritionData(nutritionData))
}
