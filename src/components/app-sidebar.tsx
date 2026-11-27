"use client";

import * as React from "react"
import {
  IconActivity,
  IconBook2,
  IconBox,
  IconDatabase,
  IconFileAnalytics,
  IconHelp,
  IconHexagons,
  IconLayoutDashboard,
  IconRoute,
  IconSearch,
  IconSettings,
  IconTestPipe,
} from "@tabler/icons-react"

import { AnthillLogo } from "@/components/brand/anthill-logo"
import { NavDocuments } from "@/components/nav-documents"
import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import Link from "next/link"

const data = {
  navMain: [
    { title: "Overview", url: "#", icon: IconLayoutDashboard },
    { title: "Missions", url: "#", icon: IconRoute },
    { title: "Agents", url: "#", icon: IconHexagons },
    { title: "Telemetry", url: "#", icon: IconActivity },
    { title: "Simulations", url: "#", icon: IconTestPipe },
  ],
  navSecondary: [
    { title: "Settings", url: "#", icon: IconSettings },
    { title: "Docs", url: "/docs", icon: IconBook2 },
    { title: "Get help", url: "#", icon: IconHelp },
    { title: "Search", url: "#", icon: IconSearch },
  ],
  documents: [
    { name: "Datasets", url: "#", icon: IconDatabase },
    { name: "Mission reports", url: "#", icon: IconFileAnalytics },
    { name: "Hardware registry", url: "#", icon: IconBox },
  ],
}

export function AppSidebar({
  user,
  onLogout,
  ...props
}: React.ComponentProps<typeof Sidebar> & {
  user: { name: string; email: string; avatar?: string }
  onLogout?: () => void
}) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="hover:bg-transparent data-[slot=sidebar-menu-button]:p-1.5!"
            >
              <Link href="/">
                <AnthillLogo
                  className="text-lg [--logo-eyes:var(--sidebar)]"
                  markClassName="size-6!"
                />
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavDocuments items={data.documents} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <div className="flex items-center gap-2 px-2 py-1 font-mono text-[10px] text-sidebar-foreground/70 uppercase">
          <span className="size-2 bg-brand-lime shadow-[0_0_8px_var(--brand-lime)]" />
          Colony connected
        </div>
        <NavUser user={{ avatar: "", ...user }} onLogout={onLogout} />
      </SidebarFooter>
    </Sidebar>
  )
}
