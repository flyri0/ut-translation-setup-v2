import { useEffect, useRef, useState } from "react"
import { FaCircleCheck, FaCircleXmark } from "react-icons/fa6"
import { useLocation } from "wouter"

import { Item, ItemContent, ItemMedia, ItemTitle } from "@/components/ui/item"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Spinner } from "@/components/ui/spinner"

import { EventsOn, EventsOff, Quit } from "../../wailsjs/runtime"
import { RunInstallation } from "../../wailsjs/go/main/PckExplorerService"

export default function InstallPage() {
  const MAX_LOGS = 25
  const [, navigate] = useLocation()
  const [step, setStep] = useState("Preparando instalação...")
  const [logs, setLogs] = useState<string[]>([])
  const [status, setStatus] = useState<"installing" | "success" | "error">(
    "installing"
  )
  const scrollViewportRef = useRef<HTMLDivElement>(null)

  const appendLog = (message: string) => {
    setLogs((prev) => {
      const newLogs = [...prev, message]
      return newLogs.length > MAX_LOGS ? newLogs.slice(-MAX_LOGS) : newLogs
    })
  }

  useEffect(() => {
    RunInstallation().catch((err) => {
      setStatus("error")
      setStep("Falha crítica ao iniciar.")
      appendLog(`[SISTEMA] Erro ao invocar backend: ${err}`)
    })

    EventsOn("install_step", (currentStep: string) => {
      setStep(currentStep)
    })

    EventsOn("install_log", (msg: string) => {
      appendLog(msg)
    })

    EventsOn("install_error", (err: string) => {
      setStatus("error")
      setStep("Erro durante a instalação.")
      appendLog(`[ERRO] ${err}`)
    })

    EventsOn("install_success", (msg: string) => {
      setStatus("success")
      setStep(msg)
      appendLog("[SISTEMA] Processo finalizado com sucesso!")
    })

    return () => {
      EventsOff("install_step")
      EventsOff("install_log")
      EventsOff("install_error")
      EventsOff("install_success")
    }
  }, [])

  useEffect(() => {
    const viewport = scrollViewportRef.current?.querySelector(
      '[data-slot="scroll-area-viewport"]'
    )
    if (viewport) {
      viewport.scrollTop = viewport.scrollHeight
    }
  }, [logs])

  return (
    <div className="mx-10 flex h-screen flex-col items-center justify-center gap-5">
      <Item className="rounded transition-all duration-300" variant="muted">
        <ItemMedia>
          {status === "installing" && <Spinner />}
          {status === "success" && <FaCircleCheck className="text-green-500" />}
          {status === "error" && <FaCircleXmark className="text-red-500" />}
        </ItemMedia>
        <ItemContent>
          <ItemTitle className={status === "error" ? "text-red-500" : ""}>
            {step}
          </ItemTitle>
        </ItemContent>
      </Item>

      <ScrollArea
        ref={scrollViewportRef}
        className="h-1/3 w-full rounded border p-3 font-mono text-xs text-muted-foreground"
      >
        <div className="flex flex-col gap-1">
          {logs.length === 0 ? (
            <span className="italic opacity-50">Aguardando logs...</span>
          ) : (
            logs.map((log, index) => (
              <div
                key={index}
                className={log.startsWith("[ERRO]") ? "text-red-500" : ""}
              >
                {log}
              </div>
            ))
          )}
        </div>
      </ScrollArea>

      <button
        disabled={status === "installing"}
        className={`mt-4 rounded bg-primary px-6 py-2 text-primary-foreground transition-opacity hover:cursor-pointer ${
          status === "installing" ? "invisible pointer-events-none" : ""
        }`}
        onClick={() => {
          if (status === "success") {
            navigate("/finished")
            return
          }

          Quit()
        }}
      >
        {status === "error" ? "Fechar Instalador" : "Concluir"}
      </button>
    </div>
  )
}
