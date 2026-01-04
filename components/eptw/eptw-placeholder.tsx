"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

type EptwPlaceholderProps = {
  title: string
  description: string
}

export function EptwPlaceholder({ title, description }: EptwPlaceholderProps) {
  return (
    <div className="space-y-6 pt-8">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-balance">{title}</h1>
        <p className="text-muted-foreground mt-1">{description}</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
          <CardDescription>This section is planned for the next implementation increment.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-muted-foreground">Work in progress.</div>
        </CardContent>
      </Card>
    </div>
  )
}
