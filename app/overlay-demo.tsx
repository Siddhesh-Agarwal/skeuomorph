"use client";

import { cn } from "@/lib/utils";
import { surface } from "@/registry/lib/surface";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/registry/ui/alert-dialog";
import { Button } from "@/registry/ui/button";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/registry/ui/context-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/registry/ui/dropdown-menu";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/registry/ui/hover-card";
import {
  Menubar,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarSeparator,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/registry/ui/menubar";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/ui/popover";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/registry/ui/sheet";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/registry/ui/tooltip";

export function OverlayDemo() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <p className="text-xs tracking-wider uppercase opacity-70">Modal panels</p>
        <div className="flex flex-wrap items-center gap-3">
          <Dialog>
            <DialogTrigger render={<Button variant="outline">Open dialog</Button>} />
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Stitch the cover</DialogTitle>
                <DialogDescription>
                  Modal panels use the deeper overlay leather, a 32px shadow and a stitched seam.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter showCloseButton>
                <Button>Save</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <AlertDialog>
            <AlertDialogTrigger render={<Button variant="outline">Open alert</Button>} />
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Discard changes?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. The oxblood patch carries the destructive signal.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction variant="destructive">Discard</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          <Sheet>
            <SheetTrigger render={<Button variant="outline">Open sheet</Button>} />
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Order details</SheetTitle>
                <SheetDescription>
                  A sheet slides in with the same overlay leather as a dialog.
                </SheetDescription>
              </SheetHeader>
              <div className="px-4 text-sm text-(--surface-overlay-fg-muted)">
                Cut, stitched and stamped on the workbench.
              </div>
              <SheetFooter>
                <Button>Confirm</Button>
              </SheetFooter>
            </SheetContent>
          </Sheet>

          <Drawer showSwipeHandle>
            <DrawerTrigger render={<Button variant="outline">Open drawer</Button>} />
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Quick actions</DrawerTitle>
                <DrawerDescription>
                  Drag the handle or press Escape to close the drawer.
                </DrawerDescription>
              </DrawerHeader>
              <div className="px-4 text-sm text-(--surface-overlay-fg-muted)">
                One drawer, one leather patch.
              </div>
              <DrawerFooter>
                <Button>Done</Button>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-xs tracking-wider uppercase opacity-70">Anchored popups</p>
        <div className="flex flex-wrap items-center gap-3">
          <Popover>
            <PopoverTrigger render={<Button variant="outline">Open popover</Button>} />
            <PopoverContent>
              <PopoverHeader>
                <PopoverTitle>Finish</PopoverTitle>
                <PopoverDescription>
                  A compact overlay with a 4px seam clears the leather edge.
                </PopoverDescription>
              </PopoverHeader>
              <Button size="sm">Apply wax</Button>
            </PopoverContent>
          </Popover>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger render={<Button variant="outline">Hover or focus</Button>} />
              <TooltipContent>Hand-stitched in leather</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <HoverCard>
            <HoverCardTrigger render={<Button variant="outline">Hover card</Button>} />
            <HoverCardContent>
              <p className="font-medium">Workshop</p>
              <p className="text-(--surface-overlay-fg-muted)">
                Preview cards share the overlay leather with popovers.
              </p>
            </HoverCardContent>
          </HoverCard>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-xs tracking-wider uppercase opacity-70">Menus</p>
        <div className="flex flex-wrap items-start gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline">Open menu</Button>} />
            <DropdownMenuContent align="start">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Order</DropdownMenuLabel>
                <DropdownMenuItem>Duplicate</DropdownMenuItem>
                <DropdownMenuItem>Archive</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive">Delete order</DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuCheckboxItem defaultChecked>Auto-save</DropdownMenuCheckboxItem>
                <DropdownMenuItem disabled>Locked row</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <ContextMenu>
            <ContextMenuTrigger
              className={cn(
                surface.inset,
                "flex h-20 w-52 items-center justify-center rounded-lg text-sm",
              )}
            >
              Right-click this ledger
            </ContextMenuTrigger>
            <ContextMenuContent>
              <ContextMenuGroup>
                <ContextMenuLabel>Ledger</ContextMenuLabel>
                <ContextMenuItem>Copy entry</ContextMenuItem>
                <ContextMenuItem>Paste entry</ContextMenuItem>
                <ContextMenuSeparator />
                <ContextMenuItem variant="destructive">Tear out page</ContextMenuItem>
              </ContextMenuGroup>
            </ContextMenuContent>
          </ContextMenu>

          <Menubar>
            <MenubarMenu>
              <MenubarTrigger>File</MenubarTrigger>
              <MenubarContent>
                <MenubarGroup>
                  <MenubarLabel>Workshop</MenubarLabel>
                  <MenubarItem>New order</MenubarItem>
                  <MenubarItem>Open ledger</MenubarItem>
                </MenubarGroup>
                <MenubarSeparator />
                <MenubarSub>
                  <MenubarSubTrigger>Share</MenubarSubTrigger>
                  <MenubarSubContent>
                    <MenubarItem>Copy link</MenubarItem>
                    <MenubarItem>Send by post</MenubarItem>
                  </MenubarSubContent>
                </MenubarSub>
              </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger>Edit</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>Undo</MenubarItem>
                <MenubarItem>Redo</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
        </div>
      </div>
    </div>
  );
}
