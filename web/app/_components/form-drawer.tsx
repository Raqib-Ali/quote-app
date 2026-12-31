"use client";

import { useState } from "react";
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { RequestForm } from "./request-form";

export function FormDrawer() {
  const [open, setOpen] = useState(false);

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger className="fixed inset-x-4 bottom-4 z-10 min-h-12 rounded-lg bg-foreground font-medium text-background shadow-lg md:hidden">
        New request
      </DrawerTrigger>
      <DrawerContent aria-describedby={undefined}>
        <DrawerTitle className="sr-only">New request</DrawerTitle>
        <div className="overflow-y-auto p-4">
          <RequestForm onSaved={() => setOpen(false)} />
        </div>
      </DrawerContent>
    </Drawer>
  );
}
