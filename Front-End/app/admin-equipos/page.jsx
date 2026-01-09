"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"

export default function AdminEquiposPage() {
  const [equipos, setEquipos] = useState([
    { id: 1, nombre: "Boca Juniors", escudo: "🔵🟡" },
    { id: 2, nombre: "River Plate", escudo: "🔴⚪" },
  ])
  const [nuevoEquipo, setNuevoEquipo] = useState({ nombre: "", escudo: "" })

  const agregarEquipo = (e) => {
    e.preventDefault()
    if (nuevoEquipo.nombre.trim()) {
      setEquipos([
        ...equipos,
        {
          id: Date.now(),
          nombre: nuevoEquipo.nombre,
          escudo: nuevoEquipo.escudo || "⚽",
        },
      ])
      setNuevoEquipo({ nombre: "", escudo: "" })
    }
  }

  const eliminarEquipo = (id) => {
    setEquipos(equipos.filter((eq) => eq.id !== id))
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                <svg className="h-6 w-6 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </div>
              <span className="text-lg font-semibold text-foreground">Volver</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-black uppercase text-foreground">
            Administración de <span className="text-primary">Equipos</span>
          </h1>
          <p className="mt-2 text-muted-foreground">Registra y gestiona los equipos participantes del torneo</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Formulario */}
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Agregar Nuevo Equipo</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={agregarEquipo} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="nombre">Nombre del Equipo</Label>
                  <Input
                    id="nombre"
                    value={nuevoEquipo.nombre}
                    onChange={(e) => setNuevoEquipo({ ...nuevoEquipo, nombre: e.target.value })}
                    placeholder="Ej: Barcelona FC"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="escudo">Emoji del Escudo (opcional)</Label>
                  <Input
                    id="escudo"
                    value={nuevoEquipo.escudo}
                    onChange={(e) => setNuevoEquipo({ ...nuevoEquipo, escudo: e.target.value })}
                    placeholder="Ej: ⚽ 🔵 🔴"
                    maxLength={2}
                  />
                </div>
                <Button type="submit" className="w-full">
                  Agregar Equipo
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Lista de Equipos */}
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Equipos Registrados ({equipos.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {equipos.length === 0 ? (
                <div className="py-8 text-center text-muted-foreground">No hay equipos registrados todavía</div>
              ) : (
                <div className="space-y-3">
                  {equipos.map((equipo) => (
                    <div
                      key={equipo.id}
                      className="flex items-center justify-between rounded-lg border border-border bg-card p-4"
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-3xl">{equipo.escudo}</div>
                        <span className="font-semibold text-foreground">{equipo.nombre}</span>
                      </div>
                      <Button variant="destructive" size="sm" onClick={() => eliminarEquipo(equipo.id)}>
                        Eliminar
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Estadísticas */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary">{equipos.length}</div>
                <div className="mt-2 text-sm text-muted-foreground">Equipos Totales</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary">
                  {equipos.length > 0 ? Math.floor((equipos.length * (equipos.length - 1)) / 2) : 0}
                </div>
                <div className="mt-2 text-sm text-muted-foreground">Partidos Totales</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary">{equipos.length > 0 ? equipos.length - 1 : 0}</div>
                <div className="mt-2 text-sm text-muted-foreground">Jornadas</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
