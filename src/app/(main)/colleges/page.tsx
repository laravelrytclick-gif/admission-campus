'use client'

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import Image from 'next/image'
import { getCountrySlug } from "@/lib/normalize"
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { getCountryName } from "@/lib/normalize"
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Search, MapPin, DollarSign, Clock, GraduationCap, Building, Filter, X, ArrowRight, Loader2, AlertCircle, RefreshCw } from 'lucide-react'
import { useInfiniteColleges } from '@/hooks/useColleges'

interface College {
  _id: string
  name: string
  slug: string
  country_ref: any
  exams: string[]
  fees: number
  duration: string
  establishment_year?: string
  ranking?: string
  banner_url?: string
  about_content: string
  is_active: boolean
  createdAt: string
  updatedAt: string
}

export default function CollegesPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCountry, setSelectedCountry] = useState<string>('all')
  const [selectedExam, setSelectedExam] = useState<string>('all')
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('')
  
  const observer = useRef<IntersectionObserver | null>(null)
  
  // Use TanStack Query for infinite scroll
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error,
    refetch
  } = useInfiniteColleges(debouncedSearchTerm, selectedCountry, selectedExam)
  
  // Flatten all pages for rendering
  const colleges = useMemo(() => 
    data?.pages.flatMap(page => page.colleges) || [], [data]
  )
  
  const totalCount = data?.pages[0]?.total || 0

  // Debounce search term (wait 500ms after user stops typing)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm)
    }, 500)

    return () => clearTimeout(timer)
  }, [searchTerm])

  // Setup intersection observer for infinite scroll
  const lastCollegeRef = useCallback((node: HTMLDivElement | null) => {
    if (isFetchingNextPage) return
    if (observer.current) observer.current.disconnect()
    
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasNextPage) {
        fetchNextPage()
      }
    }, {
      rootMargin: '100px',
      threshold: 0.1
    })
    
    if (node) observer.current.observe(node)
  }, [isFetchingNextPage, hasNextPage, fetchNextPage])

  // Extract unique countries and exams from colleges for filters
  const { countries, exams } = useMemo(() => {
    const countrySet = new Set(
      colleges
        .map(college => {
          const c = college.country_ref
          if (!c) return null
          if (typeof c === "string") return c
          if (typeof c === "object") return c.name ?? null
          return null
        })
        .filter(Boolean)
    )
    
    const examSet = new Set(colleges.flatMap(college => college.exams))
    
    return {
      countries: Array.from(countrySet),
      exams: Array.from(examSet)
    }
  }, [colleges])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Loading Excellence...</p>
        </div>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Failed to Load Colleges</h2>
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
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
  {/* ===== HERO HEADER ===== */}
  <div className="relative overflow-hidden bg-white border-b border-slate-100">
    <div className="absolute -top-24 -right-24 w-72 h-72 bg-blue-200/40 rounded-full blur-3xl" />
    <div className="absolute top-32 -left-24 w-72 h-72 bg-indigo-200/30 rounded-full blur-3xl" />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
      <div className="flex flex-col lg:flex-row justify-between gap-10 items-start lg:items-end">
        <div>
          <Badge className="mb-5 bg-blue-100 text-blue-700 border-none px-5 py-1.5 rounded-full text-xs font-black tracking-widest">
            STUDY ABROAD
          </Badge>

          <h1 className="text-5xl md:text-6xl font-black tracking-tight text-slate-900 leading-tight">
            Find Your <br />
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Dream University
            </span>
          </h1>

          <p className="mt-4 text-slate-500 max-w-lg font-medium text-lg">
            Discover globally ranked universities, entrance exams, fees &
            admission guidance — all in one place.
          </p>
        </div>

        <div className="bg-white/70 backdrop-blur-xl border border-slate-100 shadow-lg rounded-3xl px-6 py-5 flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg">
            <GraduationCap size={26} />
          </div>
          <div>
            <p className="text-3xl font-black text-slate-900">{totalCount}</p>
            <p className="text-[11px] uppercase tracking-widest text-slate-400 font-bold">
              Total Colleges
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/* ===== FILTER BAR ===== */}
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
    <div className="rounded-[2.5rem] bg-white/80 backdrop-blur-xl border border-slate-100 shadow-[0_25px_60px_rgba(0,0,0,0.06)] p-7">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-600" />
          <Input
            placeholder="Search college name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-11 h-12 rounded-xl bg-slate-50 border-none font-medium focus-visible:ring-2 focus-visible:ring-blue-500"
          />
        </div>

        <Select value={selectedCountry} onValueChange={setSelectedCountry}>
          <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-none font-medium focus:ring-2 focus:ring-blue-500">
            <SelectValue placeholder="Select Country" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Countries</SelectItem>
            {countries.map((c) => (
              <SelectItem key={c} value={c.toLowerCase()}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={selectedExam} onValueChange={setSelectedExam}>
          <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-none font-medium focus:ring-2 focus:ring-blue-500">
            <SelectValue placeholder="Entrance Exam" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Exams</SelectItem>
            {exams.map((exam) => (
              <SelectItem key={exam} value={exam}>
                {exam}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button
          onClick={() => {
            setSearchTerm('');
            setSelectedCountry('all');
            setSelectedExam('all');
          }}
          className="h-12 rounded-xl bg-slate-100 hover:bg-red-50 text-slate-600 hover:text-red-500 font-bold flex gap-2"
        >
          <X size={16} /> Reset Filters
        </Button>
      </div>
    </div>
  </div>

  {/* ===== COLLEGE GRID ===== */}
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {colleges.map((college, index) => (
        <Card
          key={college._id}
          ref={index === colleges.length - 1 ? lastCollegeRef : null}
          className="group rounded-[2.8rem] overflow-hidden bg-white border border-slate-100 shadow-[0_12px_40px_rgba(0,0,0,0.06)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.12)] transition-all duration-500"
        >
          {/* Image */}
          <div className="relative h-56 overflow-hidden">
            <img
              src={college.banner_url || `https://picsum.photos/seed/${college.slug}/600/400`}
              alt={college.name}
              className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

            <div className="absolute top-4 left-4">
              <Badge className="bg-white/90 backdrop-blur-md text-blue-700 border-none px-3 py-1 text-[10px] font-black rounded-full">
                {getCountryName(college.country_ref)}
              </Badge>
            </div>

            <div className="absolute bottom-4 left-4 right-4 text-white">
              <h3 className="text-lg font-black leading-tight line-clamp-2 group-hover:text-blue-300">
                {college.name}
              </h3>
            </div>
          </div>

          {/* Content */}
          <CardContent className="p-6 flex flex-col h-full">
            <p className="text-sm text-slate-500 italic line-clamp-2 mb-6">
              “{college.about_content}”
            </p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-[10px] uppercase tracking-widest font-black text-slate-400">
                  Fees / Year
                </p>
                <p className="text-blue-600 font-black text-lg">
                  ${college.fees?.toLocaleString() || 'N/A'}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest font-black text-slate-400">
                  Duration
                </p>
                <p className="text-slate-700 font-black text-lg">
                  {college.duration} yrs
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {college.exams.slice(0, 3).map((exam) => (
                <span
                  key={exam}
                  className="px-3 py-1 text-[10px] rounded-lg bg-slate-100 text-slate-600 font-bold"
                >
                  {exam}
                </span>
              ))}
            </div>

            <Link href={`/colleges/${college.slug}`} className="mt-auto">
              <Button className="w-full h-14 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-90 text-white font-black flex gap-2">
                View Details
                <ArrowRight size={18} />
              </Button>
            </Link>
          </CardContent>
        </Card>
      ))}
    </div>
  </div>
</div>

  )
}