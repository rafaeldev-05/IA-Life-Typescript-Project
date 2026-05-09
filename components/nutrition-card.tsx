"use client"

import type { NutritionData } from "@/lib/nutrition"
import { Flame, Beef, Wheat, Droplets, Leaf, Cookie, FlaskConical, Check } from "lucide-react"

interface NutritionCardProps {
  data: NutritionData
}

export function NutritionCard({ data }: NutritionCardProps) {
  const macroStyles = {
    "chart-2": { wrapper: "bg-chart-2/20", icon: "text-chart-2" },
    "chart-4": { wrapper: "bg-chart-4/20", icon: "text-chart-4" },
    accent: { wrapper: "bg-accent/20", icon: "text-accent" },
    "chart-5": { wrapper: "bg-chart-5/20", icon: "text-chart-5" },
  }

  const macros = [
    { label: "Proteinas", value: data.protein, unit: "g", icon: Beef, color: "chart-2" as const },
    { label: "Carboidratos", value: data.carbs, unit: "g", icon: Wheat, color: "chart-4" as const },
    { label: "Gorduras", value: data.fat, unit: "g", icon: Droplets, color: "accent" as const },
    { label: "Fibras", value: data.fiber, unit: "g", icon: Leaf, color: "chart-5" as const },
  ]

  const extras = [
    { label: "Acucar", value: data.sugar, unit: "g", icon: Cookie },
    { label: "Sodio", value: data.sodium, unit: "mg", icon: FlaskConical },
  ]

  const totalMacros = data.protein + data.carbs + data.fat
  const macroPercent = (value: number) => totalMacros > 0 ? Math.round((value / totalMacros) * 100) : 0

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="bg-card/50 backdrop-blur border border-border/50 rounded-xl p-5">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">{data.name}</h2>
            <p className="text-muted-foreground text-sm">{data.servingSize}</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-chart-5/20 border border-chart-5/30 text-chart-5 rounded-full text-sm font-medium">
            <Check className="w-4 h-4" />
            {data.confidence}%
          </div>
        </div>

        {/* Calories Highlight */}
        <div className="relative overflow-hidden flex items-center gap-4 p-4 bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 rounded-xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
          <div className="relative p-3 bg-gradient-to-br from-primary to-accent rounded-xl">
            <Flame className="w-7 h-7 text-primary-foreground" />
          </div>
          <div className="relative">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Calorias</p>
            <p className="text-3xl font-bold text-foreground">{data.calories} <span className="text-base font-normal text-muted-foreground">kcal</span></p>
          </div>
        </div>
      </div>

      {/* Macros Grid */}
      <div className="grid grid-cols-2 gap-3">
        {macros.map((macro) => {
          const styles = macroStyles[macro.color]
          return (
            <div
              key={macro.label}
              className="group bg-card/50 backdrop-blur border border-border/50 rounded-xl p-4 hover:border-primary/30 transition-all"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-lg ${styles.wrapper}`}>
                  <macro.icon className={`w-4 h-4 ${styles.icon}`} />
                </div>
                <span className="text-sm text-muted-foreground">{macro.label}</span>
              </div>
              <p className="text-2xl font-bold text-foreground">
                {macro.value}
                <span className="text-sm font-normal text-muted-foreground ml-1">{macro.unit}</span>
              </p>
            </div>
          )
        })}
      </div>

      {/* Macro Distribution Bar */}
      <div className="bg-card/50 backdrop-blur border border-border/50 rounded-xl p-4">
        <p className="text-xs font-medium text-muted-foreground mb-3 uppercase tracking-wider">Distribuicao de Macros</p>
        <div className="h-3 rounded-full overflow-hidden flex bg-secondary/50">
          <div
            className="bg-chart-2 transition-all duration-700"
            style={{ width: `${macroPercent(data.protein)}%` }}
          />
          <div
            className="bg-chart-4 transition-all duration-700"
            style={{ width: `${macroPercent(data.carbs)}%` }}
          />
          <div
            className="bg-accent transition-all duration-700"
            style={{ width: `${macroPercent(data.fat)}%` }}
          />
        </div>
        <div className="flex justify-between mt-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-chart-2" />
            Prot {macroPercent(data.protein)}%
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-chart-4" />
            Carb {macroPercent(data.carbs)}%
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-accent" />
            Gord {macroPercent(data.fat)}%
          </span>
        </div>
      </div>

      {/* Extra Info */}
      <div className="grid grid-cols-2 gap-3">
        {extras.map((extra) => (
          <div
            key={extra.label}
            className="bg-card/50 backdrop-blur border border-border/50 rounded-xl p-4"
          >
            <div className="flex items-center gap-2 mb-1">
              <extra.icon className="w-4 h-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">{extra.label}</span>
            </div>
            <p className="text-xl font-bold text-foreground">
              {extra.value}
              <span className="text-sm font-normal text-muted-foreground ml-1">{extra.unit}</span>
            </p>
          </div>
        ))}
      </div>

      {/* Ingredients */}
      <div className="bg-card/50 backdrop-blur border border-border/50 rounded-xl p-4">
        <p className="text-xs font-medium text-muted-foreground mb-3 uppercase tracking-wider">Ingredientes Detectados</p>
        <div className="flex flex-wrap gap-2">
          {data.ingredients.map((ingredient) => (
            <span
              key={ingredient}
              className="px-3 py-1.5 bg-secondary/50 text-foreground text-sm rounded-full border border-border/50 hover:border-primary/30 transition-colors"
            >
              {ingredient}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
