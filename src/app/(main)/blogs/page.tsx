'use client'

import React, { useState, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Search, Calendar, Tag, FileText, Clock, Image as ImageIcon, User, Eye, MessageCircle, ArrowRight, X, Filter, AlertCircle, RefreshCw } from 'lucide-react'
import { useBlogs } from '@/hooks/useBlogs'

interface Blog {
  _id: string
  title: string
  slug: string
  category: string
  tags: string[]
  content: string
  image?: string
  author?: string
  published_at?: string
  read_time?: number
  views?: number
  comments?: number
  related_exams: string[]
  is_active: boolean
  createdAt: string
  updatedAt: string
}

export default function BlogsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  // Use TanStack Query for blogs data
  const { 
    data: blogs = [], 
    isLoading, 
    error, 
    refetch 
  } = useBlogs()

  // Filter blogs based on search and category
  const filteredBlogs = useMemo(() => {
    let filtered = blogs

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(blog => blog.category === selectedCategory)
    }

    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase()
      filtered = filtered.filter(blog => 
        blog.title.toLowerCase().includes(searchLower) ||
        blog.content.toLowerCase().includes(searchLower) ||
        blog.tags.some(tag => tag.toLowerCase().includes(searchLower))
      )
    }

    return filtered
  }, [blogs, searchTerm, selectedCategory])

  // Extract unique categories
  const categories = useMemo(() => 
    [...new Set(blogs.map(blog => blog.category))], 
    [blogs]
  )

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Loading Articles...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Failed to Load Articles</h2>
          <p className="text-slate-500 mb-6">
            {error instanceof Error ? error.message : 'An unexpected error occurred'}
          </p>
          <Button 
            onClick={() => refetch()}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">

  {/* ===== HEADER ===== */}
  <div className="bg-white border-b border-slate-200">
    <div className="max-w-7xl mx-auto px-6 py-14">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">

        <div>
          <Badge className="mb-4 bg-white border border-slate-300 text-blue-600 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">
            Educational Insights
          </Badge>

          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
            Latest <span className="text-blue-600">Articles</span>
          </h1>

          <p className="text-slate-500 mt-3 max-w-md font-medium">
            Practical guidance, study tips and expert advice for students.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-white border border-slate-300 rounded-2xl px-6 py-4">
          <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center">
            <FileText size={22} />
          </div>
          <div>
            <p className="text-2xl font-black text-slate-900">{filteredBlogs.length}</p>
            <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">
              Total Articles
            </p>
          </div>
        </div>

      </div>
    </div>
  </div>

  {/* ===== FILTERS ===== */}
  <div className="max-w-7xl mx-auto px-6 mt-10">
    <div className="bg-white border border-slate-300 rounded-3xl p-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
          <Input
            placeholder="Search articles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-11 h-12 rounded-xl bg-slate-50 border border-slate-300 font-medium focus:ring-0 focus:border-blue-600"
          />
        </div>

        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="h-12 rounded-xl bg-slate-50 border border-slate-300 font-medium">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>{cat}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button
          variant="ghost"
          onClick={() => { setSearchTerm(""); setSelectedCategory("all"); }}
          className="h-12 rounded-xl font-bold text-slate-500 hover:text-red-600 hover:bg-red-50"
        >
          <X size={16} className="mr-2" /> Reset
        </Button>

        <div className="flex items-center gap-2 text-slate-400 text-sm">
          <Filter size={16} />
          {filteredBlogs.length} Results
        </div>

      </div>
    </div>
  </div>

  {/* ===== BLOG GRID ===== */}
  <div className="max-w-7xl mx-auto px-6 py-14">
    {filteredBlogs.length === 0 ? (
      <div className="bg-white border-2 border-dashed border-slate-300 rounded-3xl py-20 text-center">
        <ImageIcon size={40} className="mx-auto text-slate-300 mb-4" />
        <h3 className="text-xl font-black text-slate-900">No Articles Found</h3>
        <p className="text-slate-500">Try a different keyword or category.</p>
      </div>
    ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredBlogs.map((blog) => (
          <Card
            key={blog._id}
            className="group bg-white border-2 border-slate-300 rounded-3xl overflow-hidden hover:border-blue-600 transition-all duration-300 flex flex-col"
          >

            {/* Image */}
            <div className="relative h-52 overflow-hidden">
              <img
                src={blog.image || `https://picsum.photos/seed/${blog.slug}/600/400`}
                alt={blog.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />

              <div className="absolute top-4 left-4">
                <Badge className="bg-white border border-slate-300 text-blue-600 text-[10px] font-black uppercase rounded-full px-3 py-1">
                  {blog.category}
                </Badge>
              </div>
            </div>

            {/* Content */}
            <CardContent className="p-6 flex flex-col flex-grow">

              <h3 className="text-xl font-black text-slate-900 mb-2 line-clamp-2 group-hover:text-blue-600">
                {blog.title}
              </h3>

              <div className="flex justify-between text-xs text-slate-500 mb-4">
                <span className="flex items-center gap-1">
                  <User size={12} /> {blog.author || "Team"}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={12} />
                  {new Date(blog.createdAt).toLocaleDateString()}
                </span>
              </div>

              <p className="text-sm text-slate-500 leading-relaxed line-clamp-3 mb-5">
                {blog.content}
              </p>

              {blog.tags?.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {blog.tags.slice(0, 3).map((tag, i) => (
                    <span
                      key={i}
                      className="text-[10px] font-bold px-3 py-1 rounded-lg border border-slate-300 bg-slate-50"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-auto">
                <Link href={`/blogs/${blog.slug}`}>
                  <Button className="w-full h-12 rounded-xl font-black bg-slate-900 hover:bg-blue-600 transition-all">
                    Read Article
                    <ArrowRight size={16} className="ml-2" />
                  </Button>
                </Link>
              </div>

            </CardContent>
          </Card>
        ))}
      </div>
    )}
  </div>

</div>

  )
}
