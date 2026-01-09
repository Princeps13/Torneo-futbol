"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function TablaPage() {
  const [partidos] = useState([
    { local: "Boca Juniors", visitante: "River Plate", golesLocal: 2, golesVisitante: 1, jugado: true },
    { local: "Racing Club", visitante: "Independiente", golesLocal: 1, golesVisitante: 1, jugado: true },
    { local: "Boca Juniors", visitante: "Racing Club", golesLocal: 3, golesVisitante: 0, jugado: true },
    { local: "River Plate", visitante: "Independiente", golesLocal: 2, golesVisitante: 2, jugado: true },
  ])

  const [tablaPosiciones, setTablaPosiciones] = useState([])

  useEffect(() => {
    calcularTabla()
  }, [partidos])

  const calcularTabla = () => {
    const equiposMap = new Map()

    // Inicializar equipos
    partidos.forEach((partido) => {
      if (!equiposMap.has(partido.local)) {
        equiposMap.set(partido.local, {
          nombre: partido.local,
          puntos: 0,
          pj: 0,
          pg: 0,
          pe: 0,
          pp: 0,
          gf: 0,
          gc: 0,
          dif: 0,
        })
      }
      if (!equiposMap.has(partido.visitante)) {
        equiposMap.set(partido.visitante, {
          nombre: partido.visitante,
          puntos: 0,
          pj: 0,
          pg: 0,
          pe: 0,
          pp: 0,
          gf: 0,
          gc: 0,
          dif: 0,
        })
      }
    })

    // Calcular estadísticas
    partidos.forEach((partido) => {
      if (partido.jugado) {
        const local = equiposMap.get(partido.local)
        const visitante = equiposMap.get(partido.visitante)

        local.pj++
        visitante.pj++
        local.gf += partido.golesLocal
        local.gc += partido.golesVisitante
        visitante.gf += partido.golesVisitante
        visitante.gc += partido.golesLocal

        if (partido.golesLocal > partido.golesVisitante) {
          local.pg++
          local.puntos += 3
          visitante.pp++
        } else if (partido.golesLocal < partido.golesVisitante) {
          visitante.pg++
          visitante.puntos += 3
          local.pp++
        } else {
          local.pe++
          visitante.pe++
          local.puntos++
          visitante.puntos++
        }

        local.dif = local.gf - local.gc
        visitante.dif = visitante.gf - visitante.gc
      }
    })

    // Ordenar tabla
    const tabla = Array.from(equiposMap.values()).sort((a, b) => {
      if (b.puntos !== a.puntos) return b.puntos - a.puntos
      if (b.dif !== a.dif) return b.dif - a.dif
      return b.gf - a.gf
    })

    setTablaPosiciones(tabla)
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
            Tabla de <span className="text-primary">Posiciones</span>
          </h1>
          <p className="mt-2 text-muted-foreground">Clasificación actualizada del torneo</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">Clasificación General</CardTitle>
          </CardHeader>
          <CardContent>
            {tablaPosiciones.length === 0 ? (
              <div className="py-8 text-center text-muted-foreground">
                No hay datos para mostrar. Registra equipos y partidos primero.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="pb-3 text-left text-sm font-semibold text-muted-foreground">#</th>
                      <th className="pb-3 text-left text-sm font-semibold text-muted-foreground">Equipo</th>
                      <th className="pb-3 text-center text-sm font-semibold text-muted-foreground">PJ</th>
                      <th className="pb-3 text-center text-sm font-semibold text-muted-foreground">PG</th>
                      <th className="pb-3 text-center text-sm font-semibold text-muted-foreground">PE</th>
                      <th className="pb-3 text-center text-sm font-semibold text-muted-foreground">PP</th>
                      <th className="pb-3 text-center text-sm font-semibold text-muted-foreground">GF</th>
                      <th className="pb-3 text-center text-sm font-semibold text-muted-foreground">GC</th>
                      <th className="pb-3 text-center text-sm font-semibold text-muted-foreground">DIF</th>
                      <th className="pb-3 text-center text-sm font-semibold text-primary">PTS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tablaPosiciones.map((equipo, index) => (
                      <tr key={equipo.nombre} className={`border-b border-border ${index === 0 ? "bg-primary/5" : ""}`}>
                        <td className="py-4 text-sm font-bold text-foreground">{index + 1}</td>
                        <td className="py-4 text-sm font-semibold text-foreground">{equipo.nombre}</td>
                        <td className="py-4 text-center text-sm text-foreground">{equipo.pj}</td>
                        <td className="py-4 text-center text-sm text-foreground">{equipo.pg}</td>
                        <td className="py-4 text-center text-sm text-foreground">{equipo.pe}</td>
                        <td className="py-4 text-center text-sm text-foreground">{equipo.pp}</td>
                        <td className="py-4 text-center text-sm text-foreground">{equipo.gf}</td>
                        <td className="py-4 text-center text-sm text-foreground">{equipo.gc}</td>
                        <td
                          className={`py-4 text-center text-sm font-semibold ${equipo.dif > 0 ? "text-primary" : equipo.dif < 0 ? "text-destructive" : "text-foreground"}`}
                        >
                          {equipo.dif > 0 ? "+" : ""}
                          {equipo.dif}
                        </td>
                        <td className="py-4 text-center text-lg font-bold text-primary">{equipo.puntos}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Leyenda */}
        <div className="mt-6">
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-2 gap-3 text-sm md:grid-cols-5">
                <div>
                  <span className="font-semibold text-foreground">PJ:</span>{" "}
                  <span className="text-muted-foreground">Partidos Jugados</span>
                </div>
                <div>
                  <span className="font-semibold text-foreground">PG:</span>{" "}
                  <span className="text-muted-foreground">Partidos Ganados</span>
                </div>
                <div>
                  <span className="font-semibold text-foreground">PE:</span>{" "}
                  <span className="text-muted-foreground">Partidos Empatados</span>
                </div>
                <div>
                  <span className="font-semibold text-foreground">PP:</span>{" "}
                  <span className="text-muted-foreground">Partidos Perdidos</span>
                </div>
                <div>
                  <span className="font-semibold text-foreground">DIF:</span>{" "}
                  <span className="text-muted-foreground">Diferencia de Gol</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
