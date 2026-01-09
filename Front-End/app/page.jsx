"use client"
import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { getCurrentUser } from "@/lib/auth"
import { useRouter } from "next/navigation"

export default function HomePage() {
  const router = useRouter()
  const [user, setUser] = useState(null)
  const [torneoActual, setTorneoActual] = useState(null)

  useEffect(() => {
    const currentUser = getCurrentUser()
    setUser(currentUser)

    const torneo = localStorage.getItem("torneoActual")
    if (torneo) {
      setTorneoActual(JSON.parse(torneo))
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary">
                <svg className="h-7 w-7 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Torneo de Fútbol</h1>
                <p className="text-sm text-muted-foreground">
                  {torneoActual ? torneoActual.nombre : user ? `Hola, ${user.name}` : "Sistema de gestión"}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              {user ? (
                <Link href="/mis-torneos">
                  <Button>Mis Torneos</Button>
                </Link>
              ) : (
                <>
                  <Link href="/login">
                    <Button variant="outline">Iniciar Sesión</Button>
                  </Link>
                  <Link href="/registro">
                    <Button>Registrarse</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-balance text-5xl font-black uppercase tracking-tight text-foreground md:text-7xl">
          Gestiona tu torneo
          <br />
          <span className="text-primary">de forma profesional</span>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground leading-relaxed">
          Administra equipos, programa partidos, actualiza resultados y visualiza la tabla de posiciones en tiempo real.
        </p>
        {!user && (
          <div className="mt-8 flex justify-center gap-4">
            <Link href="/registro">
              <Button size="lg" className="font-semibold">
                Comenzar Gratis
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="font-semibold bg-transparent">
                Ya tengo cuenta
              </Button>
            </Link>
          </div>
        )}
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 pb-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Link href="/admin-equipos">
            <Card className="transition-all hover:scale-105 hover:shadow-lg cursor-pointer h-full">
              <CardHeader>
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10">
                  <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <CardTitle className="text-foreground">Equipos</CardTitle>
                <CardDescription>Administra y registra los equipos participantes</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/admin-partidos">
            <Card className="transition-all hover:scale-105 hover:shadow-lg cursor-pointer h-full">
              <CardHeader>
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10">
                  <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                </div>
                <CardTitle className="text-foreground">Partidos</CardTitle>
                <CardDescription>Programa partidos y actualiza resultados</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/tabla">
            <Card className="transition-all hover:scale-105 hover:shadow-lg cursor-pointer h-full">
              <CardHeader>
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10">
                  <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                </div>
                <CardTitle className="text-foreground">Tabla de Posiciones</CardTitle>
                <CardDescription>Visualiza la clasificación actualizada</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/fixture">
            <Card className="transition-all hover:scale-105 hover:shadow-lg cursor-pointer h-full">
              <CardHeader>
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10">
                  <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <CardTitle className="text-foreground">Fixture</CardTitle>
                <CardDescription>Calendario completo de encuentros</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 pb-16">
        <Card className="border-2 border-primary bg-primary/5">
          <CardContent className="p-8 text-center">
            {user ? (
              <>
                <h3 className="text-3xl font-bold text-foreground">¿Listo para comenzar?</h3>
                <p className="mt-3 text-muted-foreground">
                  {torneoActual
                    ? "Administra tu torneo desde las secciones de arriba"
                    : "Crea tu primer torneo y comienza a gestionar partidos"}
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-4">
                  {!torneoActual ? (
                    <Link href="/crear-torneo">
                      <Button size="lg" className="font-semibold">
                        Crear Torneo
                      </Button>
                    </Link>
                  ) : (
                    <>
                      <Link href="/admin-equipos">
                        <Button size="lg" className="font-semibold">
                          Gestionar Equipos
                        </Button>
                      </Link>
                      <Link href="/fixture">
                        <Button size="lg" variant="outline" className="font-semibold bg-transparent">
                          Ver Fixture
                        </Button>
                      </Link>
                    </>
                  )}
                </div>
              </>
            ) : (
              <>
                <h3 className="text-3xl font-bold text-foreground">¿Listo para comenzar?</h3>
                <p className="mt-3 text-muted-foreground">
                  Regístrate gratis y comienza a gestionar tu torneo hoy mismo
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-4">
                  <Link href="/registro">
                    <Button size="lg" className="font-semibold">
                      Crear Cuenta Gratis
                    </Button>
                  </Link>
                  <Link href="/login">
                    <Button size="lg" variant="outline" className="font-semibold bg-transparent">
                      Iniciar Sesión
                    </Button>
                  </Link>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
