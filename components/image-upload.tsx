"use client"

import { useCallback, useState } from "react"
import { Upload, X, ImageIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface ImageUploadProps {
  onImageSelect: (file: File) => void
  selectedImage: string | null
  onClear: () => void
  isAnalyzing: boolean
}

export function ImageUpload({ onImageSelect, selectedImage, onClear, isAnalyzing }: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const selectFile = useCallback((file: File | undefined) => {
    setError(null)

    if (!file) return

    if (!file.type.startsWith("image/")) {
      setError("Selecione um arquivo de imagem valido.")
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("A imagem precisa ter ate 10MB.")
      return
    }

    onImageSelect(file)
  }, [onImageSelect])

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }, [])

  const handleDragIn = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }, [])

  const handleDragOut = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)

    selectFile(e.dataTransfer.files[0])
  }, [selectFile])

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    selectFile(e.target.files?.[0])
    e.target.value = ""
  }, [selectFile])

  if (selectedImage) {
    return (
      <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-border/50 bg-card/30 backdrop-blur">
        <img
          src={selectedImage}
          alt="Imagem selecionada"
          className="w-full h-full object-cover"
        />
        {!isAnalyzing && (
          <button
            onClick={onClear}
            className="absolute top-3 right-3 p-2 bg-background/80 backdrop-blur hover:bg-background text-foreground rounded-full transition-colors border border-border/50"
            aria-label="Remover imagem"
          >
            <X className="w-5 h-5" />
          </button>
        )}
        {isAnalyzing && (
          <div className="absolute inset-0 bg-background/70 backdrop-blur-sm flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/30 blur-xl rounded-full animate-pulse" />
                <div className="relative w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
              </div>
              <span className="text-foreground font-medium">Analisando...</span>
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-2">
      <label
        className={cn(
          "relative block w-full aspect-video rounded-xl border transition-all duration-300 cursor-pointer overflow-hidden",
          isDragging
            ? "border-primary bg-primary/10"
            : "border-border/50 bg-card/30 backdrop-blur hover:border-primary/50 hover:bg-card/50"
        )}
        onDragEnter={handleDragIn}
        onDragLeave={handleDragOut}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        {isDragging && (
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 pointer-events-none" />
        )}
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp,image/*"
          onChange={handleFileInput}
          className="sr-only"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center pointer-events-none">
          <div className={cn(
            "relative transition-all duration-300",
            isDragging && "scale-110"
          )}>
            {isDragging && (
              <div className="absolute inset-0 bg-primary/30 blur-xl rounded-full" />
            )}
            <div className={cn(
              "relative p-4 rounded-full transition-colors",
              isDragging ? "bg-primary/20" : "bg-secondary/50"
            )}>
              {isDragging ? (
                <Upload className="w-8 h-8 text-primary" />
              ) : (
                <ImageIcon className="w-8 h-8 text-muted-foreground" />
              )}
            </div>
          </div>
          <div>
            <p className="font-semibold text-foreground">
              {isDragging ? "Solte a imagem aqui" : "Arraste uma imagem ou clique para selecionar"}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              PNG, JPG, WEBP ate 10MB
            </p>
          </div>
        </div>
      </label>
      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}
    </div>
  )
}
