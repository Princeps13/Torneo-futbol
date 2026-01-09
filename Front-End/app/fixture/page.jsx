"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function FixturePage() {
  const [partidos] = useState([
    {
      id: 1,
      local: "Boca Juniors",
      visitante: "River Plate",
      golesLocal: 2,
      golesVisitante: 1,
      fecha: "2025-01-15",
      hora: "21:00",
      jornada: 1,
      jugado: true,
    },
    {
      id: 2,
      local: "Racing Club",
      visitante: "Independiente",
      golesLocal: 1,
      golesVisitante: 1,
      fecha: "2025-01-15",
      hora: "19:00",
      jornada: 1,
      jugado: true,
    },
    {
      id: 3,
      local: "Boca Juniors",
      visitante: "Racing Club",
      golesLocal: null,
      golesVisitante: null,
      fecha: "2025-01-22",
      hora: "20:30",
      jornada: 2,
      jugado: false,
    },
    {
      id: 4,
      local: "River Plate",
      visitante: "Independiente",
      golesLocal: null,
      golesVisitante: null,
      fecha: "2025-01-22",
      hora: "18:00",
      jornada: 2,
      jugado: false,
    },
  ])

  // Agrupar partidos por jornada
  const jornadasMap = new Map()
  partidos.forEach((partido) => {
    if (!jornadasMap.has(partido.jornada)) {
      jornadasMap.set(partido.jornada, [])
    }
    jornadasMap.get(partido.jornada).push(partido)
  })

  const jornadas = Array.from(jornadasMap.entries()).sort((a, b) => a[0] - b[0])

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
            Fixture del <span className="text-primary">Torneo</span>
          </h1>
          <p className="mt-2 text-muted-foreground">Calendario completo de todos los encuentros</p>
        </div>

        {jornadas.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              No hay partidos programados todavía. Ve a Administración de Partidos para crear encuentros.
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {jornadas.map(([numJornada, partidosJornada]) => (
              <Card key={numJornada}>
                <CardHeader>
                  <CardTitle className="text-foreground">Jornada {numJornada}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {partidosJornada.map((partido) => (
                      <Card key={partido.id} className="border-2">
                        <CardContent className="p-4">
                          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                            {/* Información de fecha y hora */}
                            <div className="flex flex-col gap-1 md:w-32">
                              <div className="text-sm font-semibold text-primary">
                                {partido.fecha
                                  ? new Date(partido.fecha + "T00:00:00").toLocaleDateString("es-ES", {
                                      day: "2-digit",
                                      month: "short",
                                    })
                                  : "Sin fecha"}
                              </div>
                              <div className="text-xs text-muted-foreground">{partido.hora || "--:--"}</div>
                            </div>

                            {/* Equipos y resultado */}
                            <div className="flex flex-1 items-center justify-between gap-4">
                              <div className="flex-1 text-right">
                                <div className="font-semibold text-foreground">{partido.local}</div>
                              </div>

                              <div className="flex items-center gap-3">
                                {partido.jugado ? (
                                  <>
                                    <div className="flex h-10 w-10 items-center justify-center rounded bg-primary/10 text-lg font-bold text-primary">
                                      {partido.golesLocal}
                                    </div>
                                    <span className="text-muted-foreground">-</span>
                                    <div className="flex h-10 w-10 items-center justify-center rounded bg-primary/10 text-lg font-bold text-primary">
                                      {partido.golesVisitante}
                                    </div>
                                  </>
                                ) : (
                                  <div className="rounded bg-muted px-4 py-2 text-sm font-medium text-muted-foreground">
                                    VS
                                  </div>
                                )}
                              </div>

                              <div className="flex-1 text-left">
                                <div className="font-semibold text-foreground">{partido.visitante}</div>
                              </div>
                            </div>

                            {/* Estado */}
                            <div className="md:w-24 text-right">
                              <span
                                className={`inline-block rounded px-3 py-1 text-xs font-semibold ${
                                  partido.jugado ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                                }`}
                              >
                                {partido.jugado ? "Finalizado" : "Por jugar"}
                              </span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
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
