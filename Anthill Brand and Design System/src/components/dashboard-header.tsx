import { IconPlayerPlay } from "@tabler/icons-react"

import { ThemeToggle } from "@/components/theme-toggle"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"

export function SiteHeader({ title = "Overview", demo = false }: { title?: string; demo?: boolean }) {
  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-4"
        />
        <h1 className="text-base font-medium">{title}</h1>
        {demo && (
          <Badge className="eyebrow ml-2 bg-warning text-[10px] text-warning-foreground">
            Demo mode
          </Badge>
        )}
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <Button size="sm" className="eyebrow hidden sm:flex">
            <IconPlayerPlay /> New mission
          </Button>
        </div>
      </div>
    </header>
  )
}
