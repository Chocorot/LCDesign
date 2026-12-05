import type { ComponentProps, ReactElement } from "react"
import { Tabs as TabsPrimitive } from "radix-ui"
import { cn } from "../lib/cn"

export function Tabs({ className, ...props }: ComponentProps<typeof TabsPrimitive.Root>): ReactElement {
  return <TabsPrimitive.Root className={cn("lcd-tabs", className)} {...props} />
}

export function TabsList({ className, ...props }: ComponentProps<typeof TabsPrimitive.List>): ReactElement {
  return <TabsPrimitive.List className={cn("lcd-tabs__list", className)} {...props} />
}

export function TabsTrigger({ className, ...props }: ComponentProps<typeof TabsPrimitive.Trigger>): ReactElement {
  return <TabsPrimitive.Trigger className={cn("lcd-tab", className)} {...props} />
}

export function TabsContent({ className, ...props }: ComponentProps<typeof TabsPrimitive.Content>): ReactElement {
  return <TabsPrimitive.Content className={className} {...props} />
}
