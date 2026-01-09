"use client"
import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { getCurrentUser, logout } from "@/lib/auth"
import Link from "next/link"

export default function MisTorneosPage() {
  const router = useRouter()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [torneos, setTorneos] = useState([])

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      router.push("/login")
      return
    }
    setUser(currentUser)

    // Cargar torneos del usuario
    const todosTorneos = JSON.parse(localStorage.getItem("torneos") || "[]")
    const misTorneos = todosTorneos.filter((t) => t.userId === currentUser.id)
    setTorneos(misTorneos)
    setLoading(false)
  }, [router])

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  const seleccionarTorneo = (torneo) => {
    localStorage.setItem("torneoActual", JSON.stringify(torneo))
    router.push("/")
  }

  const eliminarTorneo = (torneoId) => {
    if (!confirm("¿Estás seguro de eliminar este torneo?")) return

    const todosTorneos = JSON.parse(localStorage.getItem("torneos") || "[]")
    const nuevostorneos = todosTorneos.filter((t) => t.id !== torneoId)
    localStorage.setItem("torneos", JSON.stringify(nuevostorneos))

    setTorneos(torneos.filter((t) => t.id !== torneoId))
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
                <h1 className="text-2xl font-bold text-foreground">Mis Torneos</h1>
                <p className="text-sm text-muted-foreground">Hola, {user?.name}</p>
              </div>
            </div>
            <Button variant="destructive" onClick={handleLogout}>
              Cerrar Sesión
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-3xl font-bold text-foreground">Tus Torneos</h2>
          <Link href="/crear-torneo">
            <Button size="lg">
              <svg className="mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Crear Torneo
            </Button>
          </Link>
        </div>

        {torneos.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                <svg className="h-10 w-10 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">No tienes torneos aún</h3>
              <p className="text-muted-foreground mb-6">
                Crea tu primer torneo para comenzar a gestionar partidos y equipos
              </p>
              <Link href="/crear-torneo">
                <Button size="lg">Crear Mi Primer Torneo</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {torneos.map((torneo) => (
              <Card key={torneo.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">{torneo.nombre}</CardTitle>
                  <CardDescription>{torneo.descripcion || "Sin descripción"}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-sm text-muted-foreground">
                    <p>{torneo.equipos.length} equipos participantes</p>
                    <p className="text-xs mt-1">Creado: {new Date(torneo.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={() => seleccionarTorneo(torneo)} className="flex-1">
                      Ver Torneo
                    </Button>
                    <Button onClick={() => eliminarTorneo(torneo.id)} variant="outline" size="icon">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
