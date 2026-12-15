"use client";

import {
  BookOpenIcon,
  ChevronRightIcon,
  FolderIcon,
  HomeIcon,
  InboxIcon,
  LifeBuoyIcon,
  MoreHorizontalIcon,
  SettingsIcon,
  UsersIcon,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/ui/accordion";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/registry/ui/breadcrumb";
import { Button } from "@/registry/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/registry/ui/collapsible";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/registry/ui/navigation-menu";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/registry/ui/pagination";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/registry/ui/resizable";
import { ScrollArea, ScrollBar } from "@/registry/ui/scroll-area";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/registry/ui/sidebar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/ui/tabs";
import { TooltipProvider } from "@/registry/ui/tooltip";

const cards = [
  {
    title: "Stitched cover",
    description: "A flat container with an 8px seam and 16px of room inside it.",
  },
  {
    title: "Tool roll",
    description: "Cards share the container dialogue for every inset groove.",
  },
];

export function NavigationDemo() {
  return (
    <TooltipProvider>
      <SidebarProvider className="relative flex h-[40rem] min-h-0 w-full overflow-hidden rounded-xl border border-(--surface-container-edge)">
        <Sidebar collapsible="icon" variant="inset" className="absolute h-full">
          <SidebarHeader>
            <div className="flex items-center gap-2 px-2 py-1 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
              <span className="flex size-8 items-center justify-center rounded-lg bg-(--surface-control-bg) shadow-(--surface-shadow-raised) group-data-[collapsible=icon]:size-6">
                <FolderIcon className="size-4" />
              </span>
              <div className="flex min-w-0 flex-col group-data-[collapsible=icon]:hidden">
                <span className="truncate text-sm font-medium">Workshop</span>
                <span className="truncate text-xs text-(--surface-container-fg-muted)">
                  Leather studio
                </span>
              </div>
            </div>
            <SidebarInput
              aria-label="Search the workshop"
              placeholder="Search"
              className="group-data-[collapsible=icon]:hidden"
            />
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Workspace</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton isActive tooltip="Overview">
                      <HomeIcon />
                      <span>Overview</span>
                    </SidebarMenuButton>
                    <SidebarMenuAction aria-label="Archive overview">
                      <MoreHorizontalIcon />
                    </SidebarMenuAction>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton tooltip="Inbox">
                      <InboxIcon />
                      <span>Inbox</span>
                      <SidebarMenuBadge>4</SidebarMenuBadge>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton tooltip="Projects">
                      <FolderIcon />
                      <span>Projects</span>
                    </SidebarMenuButton>
                    <SidebarMenuSub>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton href="#" isActive>
                          <FolderIcon />
                          <span>Stitched covers</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton href="#">
                          <span>Tool rolls</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    </SidebarMenuSub>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton tooltip="Members">
                      <UsersIcon />
                      <span>Members</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            <SidebarGroup>
              <SidebarGroupLabel>Loading</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuSkeleton
                      showIcon
                      className="group-data-[collapsible=icon]:hidden"
                    />
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Settings">
                  <SettingsIcon />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="min-h-0 overflow-y-auto">
          <header className="flex flex-wrap items-center gap-3">
            <SidebarTrigger />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">Workshop</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Overview</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <NavigationMenu className="ml-auto">
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Materials</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-64 gap-1">
                      <li>
                        <NavigationMenuLink href="#">
                          <BookOpenIcon />
                          <span>Leather guide</span>
                        </NavigationMenuLink>
                      </li>
                      <li>
                        <NavigationMenuLink href="#">
                          <LifeBuoyIcon />
                          <span>Care and repair</span>
                        </NavigationMenuLink>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </header>

          <div className="flex flex-1 flex-col gap-5 pt-4">
            <Tabs defaultValue="overview">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="activity">Activity</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>
              <TabsContent value="overview" className="flex flex-col gap-4 pt-2">
                <div className="grid gap-4 md:grid-cols-2">
                  {cards.map((card) => (
                    <Card key={card.title}>
                      <CardHeader>
                        <CardTitle>{card.title}</CardTitle>
                        <CardDescription>{card.description}</CardDescription>
                        <CardAction>
                          <Button size="sm" variant="outline">
                            Open
                          </Button>
                        </CardAction>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-(--surface-container-fg-muted)">
                          Every surface inside the card clears the stitched seam.
                        </p>
                      </CardContent>
                      <CardFooter>
                        <span className="text-xs text-(--surface-container-fg-muted)">
                          Updated just now
                        </span>
                      </CardFooter>
                    </Card>
                  ))}
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <Accordion multiple defaultValue={["seam"]}>
                    <AccordionItem value="seam">
                      <AccordionTrigger>How is the seam drawn?</AccordionTrigger>
                      <AccordionContent>
                        A dashed border two pixels inside every surface, following its radius.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="cards">
                      <AccordionTrigger>What role do cards use?</AccordionTrigger>
                      <AccordionContent>
                        The flat container role, so large areas stay calm and cheap to paint.
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>

                  <div className="flex flex-col gap-3">
                    <Collapsible defaultOpen>
                      <CollapsibleTrigger
                        render={<Button variant="outline">Toggle notes</Button>}
                      />
                      <CollapsibleContent className="pt-3 text-sm text-(--surface-container-fg-muted)">
                        Collapsible carries no surface of its own; it lets consumers style the
                        content.
                      </CollapsibleContent>
                    </Collapsible>
                    <ResizablePanelGroup className="h-28 overflow-hidden rounded-lg border border-(--surface-container-edge)">
                      <ResizablePanel defaultSize={50}>
                        <div className="flex h-full items-center justify-center text-sm">
                          Canvas panel
                        </div>
                      </ResizablePanel>
                      <ResizableHandle withHandle />
                      <ResizablePanel defaultSize={50}>
                        <div className="flex h-full items-center justify-center text-sm">
                          Notes panel
                        </div>
                      </ResizablePanel>
                    </ResizablePanelGroup>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="activity" className="pt-2">
                <ScrollArea className="h-40 rounded-lg border border-(--surface-container-edge)">
                  <div className="flex flex-col gap-2 p-4">
                    {[
                      "Cut pattern one",
                      "Cut pattern two",
                      "Cut pattern three",
                      "Cut pattern four",
                      "Cut pattern five",
                      "Cut pattern six",
                      "Cut pattern seven",
                      "Cut pattern eight",
                      "Cut pattern nine",
                      "Cut pattern ten",
                      "Cut pattern eleven",
                      "Cut pattern twelve",
                    ].map((pattern) => (
                      <p className="text-sm" key={pattern}>
                        {pattern} — stitch count recorded
                      </p>
                    ))}
                  </div>
                  <ScrollBar orientation="horizontal" />
                </ScrollArea>
              </TabsContent>
              <TabsContent value="settings" className="pt-2 text-sm">
                Settings stay readable on the flat container leather.
              </TabsContent>
            </Tabs>

            <Tabs defaultValue="line">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <TabsList variant="line">
                  <TabsTrigger value="line">Recent</TabsTrigger>
                  <TabsTrigger value="archive">Archive</TabsTrigger>
                </TabsList>
                <Pagination className="mx-0 w-auto">
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious href="#" />
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationLink href="#" isActive>
                        1
                      </PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationLink href="#">2</PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationEllipsis />
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationNext href="#" />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
              <TabsContent value="line" className="pt-3 text-sm">
                Line tabs keep an underline; default tabs sit in an inset trough.
              </TabsContent>
              <TabsContent value="archive" className="pt-3 text-sm">
                Archived patterns remain searchable.
              </TabsContent>
            </Tabs>
            <div className="flex items-center gap-2 text-sm text-(--surface-container-fg-muted)">
              <ChevronRightIcon className="size-4" />
              Drag the handle or use the arrow keys to resize.
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
