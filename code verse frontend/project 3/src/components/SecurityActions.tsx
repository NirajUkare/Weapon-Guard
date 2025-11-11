"use client"
import React from "react"
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { ShieldAlert, BellRing, Search } from "lucide-react"

const SecurityActions: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Security Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button variant="destructive" className="flex items-center gap-2 w-full sm:w-auto">
            <ShieldAlert className="h-4 w-4" />
            Initiate Lockdown
          </Button>
          <Button variant="default" className="flex items-center gap-2 w-full sm:w-auto">
            <BellRing className="h-4 w-4" />
            Notify Authorities
          </Button>
          <Button variant="outline" className="flex items-center gap-2 w-full sm:w-auto">
            <Search className="h-4 w-4" />
            Investigate Feed
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default SecurityActions
