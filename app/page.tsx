"use client"

import { useState } from "react"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Home() {
  const [date, setDate] = useState<Date | undefined>(new Date())

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background to-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Calendar</CardTitle>
          <CardDescription>Select a date from the calendar below</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            disabled={(date) => date > new Date() || date < new Date("1900-01-01")}
          />
        </CardContent>
      </Card>
    </main>
  )
}
