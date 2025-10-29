"use client"

import { useEffect, useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getAnalytics } from "@/api/apiService"
import { Link2, ListIcon } from "lucide-react"
import LinksList from "./components/LinksList"
import ShortenForm from "./components/ShortenForm"

export default function App() {
  const [links, setLinks] = useState([])
  const [loading, setLoading] = useState(true)

  async function loadLinks() {
    try {
      setLoading(true)
      const res = await getAnalytics()
      const urls = res.urls || []
      setLinks(urls)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadLinks()
  }, [])

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">URL Shortener</h1>
          <p className="text-slate-600">Create, manage, and track your shortened links</p>
        </div>

        {/* Tabs Container */}
        <Card className="shadow-lg border-0">
          <Tabs defaultValue="create" className="w-full">
            <TabsList className="grid w-full grid-cols-2 rounded-t-lg rounded-b-none border-b">
              <TabsTrigger value="create" className="flex items-center gap-2">
                <Link2 className="w-4 h-4" />
                <span className="hidden sm:inline">Create Link</span>
                <span className="sm:hidden">Create</span>
              </TabsTrigger>
              <TabsTrigger value="links" className="flex items-center gap-2">
                <ListIcon className="w-4 h-4" />
                <span className="hidden sm:inline">My Links</span>
                <span className="sm:hidden">Links</span>
              </TabsTrigger>
            </TabsList>

            {/* Create Link Tab */}
            <TabsContent value="create" className="p-0">
              <CardHeader className="border-b">
                <CardTitle>Create a New Short Link</CardTitle>
                <CardDescription>
                  Paste your long URL below and we'll create a short, shareable link for you
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <ShortenForm onCreated={loadLinks} />
              </CardContent>
            </TabsContent>

            {/* Links List Tab */}
            <TabsContent value="links" className="p-0">
              <CardHeader className="border-b">
                <CardTitle>Your Shortened Links</CardTitle>
                <CardDescription>View all your created links and their analytics</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <LinksList links={links} onRefresh={loadLinks} loading={loading} />
              </CardContent>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </div>
  )
}
