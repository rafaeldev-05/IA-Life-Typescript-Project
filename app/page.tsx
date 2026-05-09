"use client"

import { useState, useCallback } from "react"
import { ImageUpload } from "@/components/image-upload"
import { NutritionCard } from "@/components/nutrition-card"
import { StarsBackground } from "@/components/stars-background"
import type { NutritionData } from "@/lib/nutrition"
import { Button } from "@/components/ui/button"
import { Sparkles, RotateCcw, Zap, Shield, BarChart3 } from "lucide-react"

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [nutritionData, setNutritionData] = useState<NutritionData | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleImageSelect = useCallback((file: File) => {
    const reader = new FileReader()
    reader.onloadend = () => {
      setSelectedImage(reader.result as string)
      setNutritionData(null)
      setError(null)
    }
    reader.readAsDataURL(file)
  }, [])

  const handleClear = useCallback(() => {
    setSelectedImage(null)
    setNutritionData(null)
    setError(null)
  }, [])

  const handleAnalyze = async () => {
    if (!selectedImage) return

    setIsAnalyzing(true)
    setError(null)
    try {
      const response = await fetch("/api/analyze-food", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ image: selectedImage }),
      })

      const payload = await response.json()

      if (!response.ok) {
        throw new Error(payload.error ?? "Nao foi possivel analisar essa imagem.")
      }

      const data = payload as NutritionData
      setNutritionData(data)
    } catch (error) {
      setError(error instanceof Error ? error.message : "Nao foi possivel analisar essa imagem.")
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleNewAnalysis = () => {
    setSelectedImage(null)
    setNutritionData(null)
    setError(null)
  }

  return (
    <main className="min-h-screen relative overflow-hidden">
      <StarsBackground />
      
      {/* Gradient Overlays */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[150px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-chart-2/10 rounded-full blur-[200px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-border/50 bg-card/30 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/50 blur-lg rounded-xl" />
              <div className="relative p-2.5 bg-gradient-to-br from-primary to-accent rounded-xl">
                <Sparkles className="w-6 h-6 text-primary-foreground" />
              </div>
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground tracking-tight">IA-Life</h1>
              <p className="text-xs text-muted-foreground">Analisador Inteligente</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-secondary/50 backdrop-blur rounded-full border border-border/50">
            <span className="w-2 h-2 bg-chart-5 rounded-full animate-pulse" />
            <span className="text-xs text-muted-foreground">AI Online</span>
          </div>
        </div>
      </header>

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-8">
        {/* Hero Section */}
        {!nutritionData && !selectedImage && (
          <div className="text-center mb-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/50 backdrop-blur border border-border/50 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">Powered by AI</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance leading-tight">
              Descubra a{" "}
              <span className="bg-gradient-to-r from-primary via-accent to-chart-2 bg-clip-text text-transparent">
                nutricao
              </span>
              {" "}da sua refeicao
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
              Tire uma foto ou faca upload de uma imagem do seu prato e nossa IA ira analisar os ingredientes e calcular as calorias e macronutrientes.
            </p>
          </div>
        )}

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Upload Section */}
          <div className="space-y-4">
            {nutritionData && (
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-foreground">Imagem Analisada</h3>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={handleNewAnalysis} 
                  className="gap-2 bg-secondary/50 backdrop-blur border-border/50 hover:bg-secondary"
                >
                  <RotateCcw className="w-4 h-4" />
                  Nova Analise
                </Button>
              </div>
            )}
            
            <ImageUpload
              onImageSelect={handleImageSelect}
              selectedImage={selectedImage}
              onClear={handleClear}
              isAnalyzing={isAnalyzing}
            />

            {selectedImage && !nutritionData && !isAnalyzing && (
              <Button 
                onClick={handleAnalyze} 
                className="w-full gap-2 h-12 text-base bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
                size="lg"
              >
                <Sparkles className="w-5 h-5" />
                Analisar Alimento
              </Button>
            )}

            {error && (
              <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                {error}
              </div>
            )}

            {/* Features */}
            {!selectedImage && (
              <div className="grid grid-cols-3 gap-3 mt-6">
                <div className="group p-4 bg-card/50 backdrop-blur border border-border/50 rounded-xl text-center hover:border-primary/50 transition-colors">
                  <div className="relative mx-auto w-fit mb-2">
                    <div className="absolute inset-0 bg-primary/30 blur-lg rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative p-2 bg-secondary rounded-lg">
                      <Zap className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <p className="text-sm font-medium text-foreground">Rapido</p>
                  <p className="text-xs text-muted-foreground mt-1">Em segundos</p>
                </div>
                <div className="group p-4 bg-card/50 backdrop-blur border border-border/50 rounded-xl text-center hover:border-primary/50 transition-colors">
                  <div className="relative mx-auto w-fit mb-2">
                    <div className="absolute inset-0 bg-accent/30 blur-lg rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative p-2 bg-secondary rounded-lg">
                      <Shield className="w-5 h-5 text-accent" />
                    </div>
                  </div>
                  <p className="text-sm font-medium text-foreground">Preciso</p>
                  <p className="text-xs text-muted-foreground mt-1">IA avancada</p>
                </div>
                <div className="group p-4 bg-card/50 backdrop-blur border border-border/50 rounded-xl text-center hover:border-primary/50 transition-colors">
                  <div className="relative mx-auto w-fit mb-2">
                    <div className="absolute inset-0 bg-chart-2/30 blur-lg rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative p-2 bg-secondary rounded-lg">
                      <BarChart3 className="w-5 h-5 text-chart-2" />
                    </div>
                  </div>
                  <p className="text-sm font-medium text-foreground">Detalhado</p>
                  <p className="text-xs text-muted-foreground mt-1">Macros completos</p>
                </div>
              </div>
            )}
          </div>

          {/* Results Section */}
          <div>
            {nutritionData ? (
              <NutritionCard data={nutritionData} />
            ) : (
              <div className="h-full flex items-center justify-center">
                <div className="text-center p-8 bg-card/30 backdrop-blur border border-dashed border-border/50 rounded-xl w-full">
                  <div className="relative mx-auto w-fit mb-4">
                    <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
                    <div className="relative p-4 bg-secondary/50 rounded-full">
                      <BarChart3 className="w-8 h-8 text-muted-foreground" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Informacoes Nutricionais</h3>
                  <p className="text-sm text-muted-foreground">
                    Faca upload de uma imagem para ver a analise nutricional detalhada aqui.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-16 text-center">
          <p className="text-xs text-muted-foreground/60">
            Os valores nutricionais sao estimativas baseadas em analise de IA e podem variar.
          </p>
        </div>
      </div>
    </main>
  )
}
