"use client"
import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useRouter } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import Link from "next/link"

export default function CrearTorneoPage() {
  const router = useRouter()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [nombreTorneo, setNombreTorneo] = useState("")
  const [descripcion, setDescripcion] = useState("")
  const [equiposSeleccionados, setEquiposSeleccionados] = useState([])
  const [equiposDisponibles, setEquiposDisponibles] = useState([])
  const [error, setError] = useState("")

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      router.push("/login")
      return
    }
    setUser(currentUser)

    // Cargar equipos disponibles
    const equipos = JSON.parse(localStorage.getItem("equipos") || "[]")
    setEquiposDisponibles(equipos)
    setLoading(false)
  }, [router])

  const toggleEquipo = (equipoId) => {
    if (equiposSeleccionados.includes(equipoId)) {
      setEquiposSeleccionados(equiposSeleccionados.filter((id) => id !== equipoId))
    } else {
      setEquiposSeleccionados([...equiposSeleccionados, equipoId])
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError("")

    if (!nombreTorneo.trim()) {
      setError("El nombre del torneo es requerido")
      return
    }

    if (equiposSeleccionados.length < 2) {
      setError("Debes seleccionar al menos 2 equipos")
      return
    }

    const torneos = JSON.parse(localStorage.getItem("torneos") || "[]")
    const nuevoTorneo = {
      id: Date.now().toString(),
      nombre: nombreTorneo,
      descripcion,
      equipos: equiposSeleccionados,
      userId: user.id,
      createdAt: new Date().toISOString(),
    }

    torneos.push(nuevoTorneo)
    localStorage.setItem("torneos", JSON.stringify(torneos))
    localStorage.setItem("torneoActual", JSON.stringify(nuevoTorneo))

    router.push("/")
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
          <p className="mt-4 text-muted-foreground">Cargando...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary cursor-pointer">
                  <svg
                    className="h-7 w-7 text-primary-foreground"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
                    />
                  </svg>
                </div>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Torneo de Fútbol</h1>
                <p className="text-sm text-muted-foreground">Hola, {user?.name}</p>
              </div>
            </div>
            <Link href="/mis-torneos">
              <Button variant="outline">Mis Torneos</Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl font-bold">Crear Nuevo Torneo</CardTitle>
              <CardDescription>Configura tu torneo y selecciona los equipos participantes</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="nombre">Nombre del Torneo</Label>
                  <Input
                    id="nombre"
                    placeholder="Ej: Copa Primavera 2024"
                    value={nombreTorneo}
                    onChange={(e) => setNombreTorneo(e.target.value)}
                    required
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="descripcion">Descripción (opcional)</Label>
                  <Textarea
                    id="descripcion"
                    placeholder="Describe el torneo..."
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value)}
                    rows={3}
                  />
                </div>

                <div className="space-y-3">
                  <Label>Seleccionar Equipos ({equiposSeleccionados.length} seleccionados)</Label>
                  {equiposDisponibles.length === 0 ? (
                    <div className="rounded-lg bg-muted p-6 text-center">
                      <p className="text-muted-foreground mb-4">No hay equipos registrados aún</p>
                      <Link href="/admin-equipos">
                        <Button>Agregar Equipos</Button>
                      </Link>
                    </div>
                  ) : (
                    <div className="grid gap-3 sm:grid-cols-2">
                      {equiposDisponibles.map((equipo) => (
                        <button
                          key={equipo.id}
                          type="button"
                          onClick={() => toggleEquipo(equipo.id)}
                          className={`flex items-center gap-3 rounded-lg border-2 p-4 text-left transition-all hover:scale-105 ${
                            equiposSeleccionados.includes(equipo.id)
                              ? "border-primary bg-primary/10"
                              : "border-border bg-card"
                          }`}
                        >
                          <span className="text-2xl">{equipo.emoji}</span>
                          <div className="flex-1">
                            <p className="font-semibold text-foreground">{equipo.nombre}</p>
                          </div>
                          {equiposSeleccionados.includes(equipo.id) && (
                            <svg className="h-5 w-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {error && (
                  <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-3 text-sm text-destructive">
                    {error}
                  </div>
                )}

                <div className="flex gap-3">
                  <Link href="/" className="flex-1">
                    <Button type="button" variant="outline" className="w-full bg-transparent">
                      Cancelar
                    </Button>
                  </Link>
                  <Button type="submit" className="flex-1">
                    Crear Torneo
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
