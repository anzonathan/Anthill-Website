import { useEffect, useState, type CSSProperties } from "react"
import { IconX } from "@tabler/icons-react"

import data from "@/app/dashboard/data.json"
import { AppSidebar } from "@/components/app-sidebar"
import { ChartAreaInteractive } from "@/components/chart-area-interactive"
import { SiteHeader } from "@/components/dashboard-header"
import { DataTable } from "@/components/data-table"
import { SectionCards } from "@/components/section-cards"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { endDemoSession, getDemoSession } from "@/lib/demo-session"
import { navigate, useDocumentTitle } from "@/lib/router"

/** shadcn dashboard-01 block in Anthill brand, gated by the demo session. */
export default function DemoDashboard() {
  useDocumentTitle("Overview — Anthill demo")
  const [user] = useState(getDemoSession)
  const [bannerOpen, setBannerOpen] = useState(true)

  useEffect(() => {
    if (!user) navigate("/login", { replace: true })
  }, [user])

  if (!user) return null

  const logout = () => {
    endDemoSession()
    navigate("/")
  }

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as CSSProperties
      }
    >
      <AppSidebar variant="inset" user={user} onLogout={logout} />
      <SidebarInset>
        {bannerOpen && (
          <div className="flex items-center gap-3 bg-brand-ink px-4 py-2 font-mono text-[11px] text-brand-cream uppercase lg:px-6">
            <span className="size-2 bg-brand-amber" aria-hidden />
            <span className="flex-1">
              Demo mode — simulated colony data. Nothing you change is saved.
            </span>
            <button onClick={logout} className="underline underline-offset-2 hover:text-brand-orange">
              Exit demo
            </button>
            <button onClick={() => setBannerOpen(false)} aria-label="Dismiss demo banner" className="hover:text-brand-orange">
              <IconX className="size-4" />
            </button>
          </div>
        )}
        <SiteHeader title="Overview" demo />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <SectionCards />
              <div className="px-4 lg:px-6">
                <ChartAreaInteractive />
              </div>
              <DataTable data={data} />
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
