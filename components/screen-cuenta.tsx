"use client"

import { useState } from "react"
import { ChevronLeft, Search, Send, HandCoins, MoreVertical } from "lucide-react"
import { StatusBar } from "./status-bar"
import { BancolombiaMark } from "./bancolombia-logo"

const tabs = ["Detalles", "Movimientos", "Plan"]

const movimientos = [

  { fecha: "08 DIC 2026", desc: "TRANSFERENCIAS A NEQUI", monto: "-$ 1.380.000", cents: ",00", ingreso: false },
  { fecha: "07 DIC 2026", desc: "TRANSFERENCIAS A NEQUI", monto: "-$ 400.000", cents: ",00", ingreso: false },
  { fecha: "07 DIC 2026", desc: "PAGO DE PROV SABANALAC SAS", monto: "+$ 3.815.432", cents: ",30", ingreso: true },
  { fecha: "07 DIC 2026", desc: "PAGO PSE ASOCIACION QUEBRADA", monto: "-$ 39.400", cents: ",00", ingreso: false },
  { fecha: "07 DIC 2026", desc: "TRANSFERENCIAS A NEQUI", monto: "-$ 19.000", cents: ",00", ingreso: false },
  { fecha: "07 DIC 2026", desc: "PAGO PSE RED VITAL PAIPA SA", monto: "-$ 30.900", cents: ",00", ingreso: false },
  { fecha: "07 DIC 2026", desc: "PAGO PSE ASOCIACION QUEBRADA", monto: "-$ 25.000", cents: ",00", ingreso: false },
  { fecha: "07 DIC 2026", desc: "TRANSFERENCIA A DIEGO ARMANDO", monto: "-$ 120.000", cents: ",00", ingreso: false },
  { fecha: "06 DIC 2026", desc: "COMPRA EN SUPERMERCADO", monto: "-$ 86.450", cents: ",00", ingreso: false },
  { fecha: "06 DIC 2026", desc: "TRANSFERENCIAS A NEQUI", monto: "-$ 45.000", cents: ",00", ingreso: false },
  { fecha: "06 DIC 2026", desc: "PAGO SERVICIO DE INTERNET", monto: "-$ 89.900", cents: ",00", ingreso: false },
  { fecha: "05 DIC 2026", desc: "RETIRO EN CAJERO", monto: "-$ 200.000", cents: ",00", ingreso: false },
  { fecha: "05 DIC 2026", desc: "TRANSFERENCIA RECIBIDA", monto: "+$ 250.000", cents: ",00", ingreso: true },
  { fecha: "04 DIC 2026", desc: "PAGO PSE SERVICIOS PUBLICOS", monto: "-$ 112.300", cents: ",00", ingreso: false },
  { fecha: "04 DIC 2026", desc: "TRANSFERENCIAS A NEQUI", monto: "-$ 32.000", cents: ",00", ingreso: false },
  { fecha: "03 DIC 2026", desc: "COMPRA EN FARMACIA", monto: "-$ 28.700", cents: ",00", ingreso: false },
  { fecha: "03 DIC 2026", desc: "TRANSFERENCIA A JUAN PEREZ", monto: "-$ 75.000", cents: ",00", ingreso: false },
  { fecha: "02 DIC 2026", desc: "PAGO DE PROV SABANALAC SAS", monto: "+$ 1.250.000", cents: ",00", ingreso: true },
  { fecha: "02 DIC 2026", desc: "PAGO PSE EDUCACION", monto: "-$ 320.000", cents: ",00", ingreso: false },
  { fecha: "01 DIC 2026", desc: "TRANSFERENCIAS A NEQUI", monto: "-$ 55.000", cents: ",00", ingreso: false },
  { fecha: "30 NOV 2026", desc: "COMPRA EN RESTAURANTE", monto: "-$ 64.800", cents: ",00", ingreso: false },
  { fecha: "29 NOV 2026", desc: "TRANSFERENCIA RECIBIDA", monto: "+$ 180.000", cents: ",00", ingreso: true },
  { fecha: "28 NOV 2026", desc: "PAGO PSE ASOCIACION QUEBRADA", monto: "-$ 25.000", cents: ",00", ingreso: false },
  { fecha: "27 NOV 2026", desc: "TRANSFERENCIAS A NEQUI", monto: "-$ 15.000", cents: ",00", ingreso: false },
  { fecha: "26 NOV 2026", desc: "COMPRA EN TIENDA", monto: "-$ 42.500", cents: ",00", ingreso: false },
  { fecha: "25 NOV 2026", desc: "PAGO DE PROV SABANALAC SAS", monto: "+$ 980.000", cents: ",00", ingreso: true },
  { fecha: "24 NOV 2026", desc: "PAGO PSE SERVICIO DE AGUA", monto: "-$ 48.600", cents: ",00", ingreso: false },
  { fecha: "23 NOV 2026", desc: "TRANSFERENCIA A MARIA GOMEZ", monto: "-$ 90.000", cents: ",00", ingreso: false },
  { fecha: "22 NOV 2026", desc: "TRANSFERENCIAS A NEQUI", monto: "-$ 23.000", cents: ",00", ingreso: false },
  { fecha: "21 NOV 2026", desc: "PAGO PSE ASOCIACION QUEBRADA", monto: "-$ 39.400", cents: ",00", ingreso: false },
  { fecha: "20 NOV 2026", desc: "COMPRA EN SUPERMERCADO", monto: "-$ 135.200", cents: ",00", ingreso: false },
  { fecha: "19 NOV 2026", desc: "TRANSFERENCIA RECIBIDA", monto: "+$ 320.000", cents: ",00", ingreso: true },
  { fecha: "18 NOV 2026", desc: "TRANSFERENCIAS A NEQUI", monto: "-$ 18.000", cents: ",00", ingreso: false },
  { fecha: "17 NOV 2026", desc: "PAGO PSE RED VITAL PAIPA SA", monto: "-$ 30.900", cents: ",00", ingreso: false },
  { fecha: "16 NOV 2026", desc: "PAGO DE PROV SABANALAC SAS", monto: "+$ 1.100.000", cents: ",00", ingreso: true },
  { fecha: "15 NOV 2026", desc: "RETIRO EN CAJERO", monto: "-$ 100.000", cents: ",00", ingreso: false },
  { fecha: "14 NOV 2026", desc: "PAGO PSE ASOCIACION QUEBRADA", monto: "-$ 25.000", cents: ",00", ingreso: false },
  { fecha: "13 NOV 2026", desc: "TRANSFERENCIA A DIEGO ARMANDO", monto: "-$ 60.000", cents: ",00", ingreso: false },
  { fecha: "12 NOV 2026", desc: "COMPRA EN FARMACIA", monto: "-$ 19.800", cents: ",00", ingreso: false },
  { fecha: "11 NOV 2026", desc: "TRANSFERENCIAS A NEQUI", monto: "-$ 27.000", cents: ",00", ingreso: false },

  { fecha: "05 OCT 2026", desc: "PAGO DE PROV SABANALAC SAS", monto: "+$ 3.684.700", cents: ",00", ingreso: true },

  { fecha: "05 OCT 2026", desc: "TRANSFERENCIA SUCURSAL BANCOLOMBIA", monto: "-$ 150.000", cents: ",00", ingreso: false },

  { fecha: "05 OCT 2026", desc: "TRANSFERENCIA SUCURSAL BANCOLOMBIA", monto: "-$ 150.000", cents: ",00", ingreso: false },

  { fecha: "05 OCT 2026", desc: "RETIRO EN CORRESPONSAL", monto: "-$ 200.000", cents: ",00", ingreso: false },

  { fecha: "05 OCT 2026", desc: "TRANSFERENCIA NEQUI", monto: "-$ 150.000", cents: ",00", ingreso: false },

  { fecha: "10 SEP 2026", desc: "PAGO ALIEXPRESS", monto: "-$ 15.000", cents: ",00", ingreso: false },

  { fecha: "10 SEP 2026", desc: "TRANSFERENCIA NEQUI", monto: "-$ 60.000", cents: ",00", ingreso: false },

  { fecha: "10 SEP2026", desc: "TRANSFERENCIA NEQUI", monto: "-$ 78.000", cents: ",00", ingreso: false },

  { fecha: "10 SEP 2026", desc: "TRANSFERENCIA NEQUI", monto: "-$ 3.500", cents: ",00", ingreso: false },

  { fecha: "10 SEP 2026", desc: "TRANSFERENCIA NEQUI", monto: "-$ 37.500", cents: ",00", ingreso: false },

  { fecha: "10 SEP 2026", desc: "TRANSFERENCIA NEQUI", monto: "-$ 40.000", cents: ",00", ingreso: false },

  { fecha: "09 SEP 2026", desc: "TRANSFERENCIA CTA SUC VIRTUAL", monto: "-$ 30.000", cents: ",00", ingreso: false },

  { fecha: "09 SEP 2026", desc: "TRANSFERENCIA NEQUI", monto: "-$ 4.000", cents: ",00", ingreso: false },

  { fecha: "08 SEP 2026", desc: "IMPTO 4x1000", monto: "-$ 6.800", cents: ",00", ingreso: false },

  { fecha: "08 SEP 2026", desc: "TRANSFERENCIA CTA SUC VIRTUAL", monto: "-$ 1.700.000", cents: ",00", ingreso: false },

  { fecha: "08 SEP2026", desc: "TRANSFERENCIA NEQUI", monto: "-$ 100.000", cents: ",00", ingreso: false },

  { fecha: "08 SEP 2026", desc: "PAGO AMAZON", monto: "-$ 198.000", cents: ",00", ingreso: false },

  { fecha: "07 SEP 2026", desc: "PAGO DE PROV SABANALAC SAS", monto: "+$ 3.037.000", cents: ",00", ingreso: true },


]

export function ScreenCuenta({ onBack }: { onBack: () => void }) {
  const [active, setActive] = useState("Movimientos")

  return (
    <div className="flex min-h-full flex-col">


      {/* header block */}
      <div className="bg-card/60">
        <div className="flex items-center justify-between px-5 pt-3">
          <button type="button" onClick={onBack} className="flex items-center gap-1 text-lg text-foreground">
            <ChevronLeft className="h-6 w-6" />
            Volver
          </button>
          <BancolombiaMark className="h-7 w-8" />
          <span className="w-16" />
        </div>

        <div className="px-6 pt-8">
          <p className="text-muted-foreground">Cuentas</p>
          <h1 className="text-4xl font-extrabold text-foreground">Cuenta de Ahorros</h1>

          <div className="mt-6 flex items-end justify-between">
            <div>
              <p className="text-lg text-foreground">Ahorros</p>
              <p className="text-lg text-foreground">912 - 846779 - 57</p>
            </div>
            <div className="text-right">
              <p className="text-muted-foreground">Saldo disponible</p>
              <p className="text-3xl font-light text-foreground">
                $ 1.470.000<span className="text-xl">,00</span>
              </p>
            </div>
          </div>
        </div>

        {/* tabs */}
        <div className="mt-6 flex px-2">
          {tabs.map((t) => {
            const isActive = t === active
            return (
              <button
                key={t}
                type="button"
                onClick={() => setActive(t)}
                className={`flex-1 border-b-2 pb-3 text-center text-lg transition-colors ${isActive ? "border-foreground font-bold text-foreground" : "border-transparent text-muted-foreground"
                  }`}
              >
                {t}
              </button>
            )
          })}
        </div>
      </div>

      {/* content */}
      <div className="relative flex-1 px-6 pt-4">
        <div className="flex justify-end">
          <button
            type="button"
            aria-label="Buscar movimientos"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary"
          >
            <Search className="h-5 w-5 text-foreground" />
          </button>
        </div>

        {active === "Movimientos" && (
          <ul className="mt-4">
            {movimientos.map((m, i) => (
              <li key={i} className="border-b border-border py-6">
                <p className="text-xl font-bold text-foreground">{m.fecha}</p>
                <p className="mt-1 text-lg text-foreground">{m.desc}</p>
                <p className="mt-4 text-right">
                  <span className={`text-sm font-bold ${m.ingreso ? "text-[#5fd6a8]" : "text-destructive"}`}>COP </span>
                  <span className={`text-2xl font-bold ${m.ingreso ? "text-[#5fd6a8]" : "text-destructive"}`}>
                    {m.monto}
                    <span className="text-lg">{m.cents}</span>
                  </span>
                </p>
              </li>
            ))}
          </ul>
        )}

        {active === "Detalles" && (
          <div className="mt-6 space-y-4 text-foreground">
            <Detail label="Tipo de cuenta" value="Cuenta de Ahorros" />
            <Detail label="Número de cuenta" value="912 - 846779 - 57" />
            <Detail label="Titular" value="Maradona" />
            <Detail label="Estado" value="Activa" />
            <Detail label="Saldo total" value="$ 1.470.000,00" />
          </div>
        )}

        {active === "Plan" && (
          <div className="mt-6 rounded-2xl bg-card p-6 text-foreground">
            <p className="text-lg font-bold">Plan actual: Cuenta de Ahorros Básica</p>
            <p className="mt-2 text-muted-foreground">
              Sin cuota de manejo. Retiros ilimitados en cajeros Bancolombia. Transferencias Bre-B sin costo.
            </p>
          </div>
        )}
      </div>

      {/* bottom actions */}
      <div className="p-4">
        <div className="flex items-center justify-around rounded-2xl bg-secondary/80 py-4">
          <button type="button" className="flex flex-col items-center gap-1 text-foreground">
            <Send className="h-6 w-6" strokeWidth={1.5} />
            <span className="text-sm">Transferir plata</span>
          </button>
          <button type="button" className="flex flex-col items-center gap-1 text-foreground">
            <HandCoins className="h-6 w-6" strokeWidth={1.5} />
            <span className="text-sm">Ir a Día a Día</span>
          </button>
          <button type="button" className="flex flex-col items-center gap-1 text-foreground">
            <MoreVertical className="h-6 w-6" strokeWidth={1.5} />
            <span className="text-sm">Más</span>
          </button>
        </div>
      </div>
    </div>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-border pb-3">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-bold">{value}</span>
    </div>
  )
}
