"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"

export default function AdminPartidosPage() {
  const [equipos] = useState([
    { id: 1, nombre: "Boca Juniors", escudo: "🔵🟡" },
    { id: 2, nombre: "River Plate", escudo: "🔴⚪" },
    { id: 3, nombre: "Racing Club", escudo: "🔵⚪" },
    { id: 4, nombre: "Independiente", escudo: "🔴⚪" },
  ])

  const [partidos, setPartidos] = useState([
    {
      id: 1,
      local: "Boca Juniors",
      visitante: "River Plate",
      golesLocal: 2,
      golesVisitante: 1,
      fecha: "2025-01-15",
      jugado: true,
    },
  ])

  const [nuevoPartido, setNuevoPartido] = useState({
    local: "",
    visitante: "",
    golesLocal: "",
    golesVisitante: "",
    fecha: "",
    jugado: false,
  })

  const agregarPartido = (e) => {
    e.preventDefault()
    if (nuevoPartido.local && nuevoPartido.visitante && nuevoPartido.local !== nuevoPartido.visitante) {
      setPartidos([
        ...partidos,
        {
          id: Date.now(),
          ...nuevoPartido,
          golesLocal: nuevoPartido.golesLocal ? Number.parseInt(nuevoPartido.golesLocal) : 0,
          golesVisitante: nuevoPartido.golesVisitante ? Number.parseInt(nuevoPartido.golesVisitante) : 0,
        },
      ])
      setNuevoPartido({
        local: "",
        visitante: "",
        golesLocal: "",
        golesVisitante: "",
        fecha: "",
        jugado: false,
      })
    }
  }

  const actualizarResultado = (id, golesLocal, golesVisitante) => {
    setPartidos(
      partidos.map((p) =>
        p.id === id
          ? {
              ...p,
              golesLocal: Number.parseInt(golesLocal) || 0,
              golesVisitante: Number.parseInt(golesVisitante) || 0,
              jugado: true,
            }
          : p,
      ),
    )
  }

  const eliminarPartido = (id) => {
    setPartidos(partidos.filter((p) => p.id !== id))
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
              <svg className="h-6 w-6 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </div>
            <span className="text-lg font-semibold text-foreground">Volver</span>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-black uppercase text-foreground">
            Administración de <span className="text-primary">Partidos</span>
          </h1>
          <p className="mt-2 text-muted-foreground">Programa encuentros y actualiza resultados</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Formulario */}
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Crear Nuevo Partido</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={agregarPartido} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="local">Equipo Local</Label>
                  <Select
                    value={nuevoPartido.local}
                    onValueChange={(value) => setNuevoPartido({ ...nuevoPartido, local: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar equipo local" />
                    </SelectTrigger>
                    <SelectContent>
                      {equipos.map((equipo) => (
                        <SelectItem key={equipo.id} value={equipo.nombre}>
                          {equipo.escudo} {equipo.nombre}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="visitante">Equipo Visitante</Label>
                  <Select
                    value={nuevoPartido.visitante}
                    onValueChange={(value) => setNuevoPartido({ ...nuevoPartido, visitante: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar equipo visitante" />
                    </SelectTrigger>
                    <SelectContent>
                      {equipos.map((equipo) => (
                        <SelectItem key={equipo.id} value={equipo.nombre}>
                          {equipo.escudo} {equipo.nombre}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="golesLocal">Goles Local</Label>
                    <Input
                      id="golesLocal"
                      type="number"
                      min="0"
                      value={nuevoPartido.golesLocal}
                      onChange={(e) => setNuevoPartido({ ...nuevoPartido, golesLocal: e.target.value })}
                      placeholder="0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="golesVisitante">Goles Visitante</Label>
                    <Input
                      id="golesVisitante"
                      type="number"
                      min="0"
                      value={nuevoPartido.golesVisitante}
                      onChange={(e) => setNuevoPartido({ ...nuevoPartido, golesVisitante: e.target.value })}
                      placeholder="0"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fecha">Fecha del Partido</Label>
                  <Input
                    id="fecha"
                    type="date"
                    value={nuevoPartido.fecha}
                    onChange={(e) => setNuevoPartido({ ...nuevoPartido, fecha: e.target.value })}
                  />
                </div>

                <Button type="submit" className="w-full">
                  Crear Partido
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Lista de Partidos */}
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Partidos Programados ({partidos.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {partidos.length === 0 ? (
                <div className="py-8 text-center text-muted-foreground">No hay partidos programados todavía</div>
              ) : (
                <div className="space-y-4">
                  {partidos.map((partido) => (
                    <Card key={partido.id} className="border-2">
                      <CardContent className="p-4">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">{partido.fecha || "Sin fecha"}</span>
                            <span
                              className={`text-xs px-2 py-1 rounded ${partido.jugado ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}
                            >
                              {partido.jugado ? "Finalizado" : "Por jugar"}
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="text-sm font-semibold text-foreground">{partido.local}</div>
                            <div className="flex items-center gap-3">
                              <Input
                                type="number"
                                min="0"
                                className="w-16 text-center"
                                value={partido.golesLocal}
                                onChange={(e) =>
                                  actualizarResultado(partido.id, e.target.value, partido.golesVisitante)
                                }
                              />
                              <span className="font-bold text-muted-foreground">-</span>
                              <Input
                                type="number"
                                min="0"
                                className="w-16 text-center"
                                value={partido.golesVisitante}
                                onChange={(e) => actualizarResultado(partido.id, partido.golesLocal, e.target.value)}
                              />
                            </div>
                            <div className="text-sm font-semibold text-foreground">{partido.visitante}</div>
                          </div>

                          <Button
                            variant="destructive"
                            size="sm"
                            className="w-full"
                            onClick={() => eliminarPartido(partido.id)}
                          >
                            Eliminar Partido
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
