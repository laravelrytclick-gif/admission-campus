'use client'

import React, { useState, useMemo } from 'react'
import Link from 'next/link'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Search, Globe, MapPin, GraduationCap, ArrowUpRight, Compass, Info, X, AlertCircle, RefreshCw } from 'lucide-react'
import { useCountries } from '@/hooks/useCountries'

interface Country {
  _id: string
  name: string
  slug: string
  flag: string
  description: string
  is_active: boolean
}

export default function CountriesPage() {
  const [searchTerm, setSearchTerm] = useState('')

  // Use TanStack Query for countries data
  const { 
    data: countries = [], 
    isLoading, 
    error, 
    refetch 
  } = useCountries()

  // Filter countries based on search
  const filteredCountries = useMemo(() => {
    if (!searchTerm) return countries
    
    const searchLower = searchTerm.toLowerCase()
    return countries.filter(country => 
      country.name.toLowerCase().includes(searchLower) ||
      (country.description && country.description.toLowerCase().includes(searchLower))
    )
  }, [countries, searchTerm])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-900 font-black uppercase tracking-widest text-xs">Mapping Destinations...</p>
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
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Failed to Load Destinations</h2>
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
    <div className="min-h-screen bg-white pt-28 pb-24">

  {/* ===== HEADER ===== */}
  <div className="max-w-7xl mx-auto px-6 mb-20">
    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">

      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white border border-slate-300 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
          <Globe size={12} /> Global Study Hubs
        </div>

        <h1 className="text-5xl md:text-7xl font-black text-slate-950 tracking-tight leading-[0.95] mb-6">
          WORLD’S TOP <br />
          <span className="text-blue-600">DESTINATIONS</span>
        </h1>

        <p className="text-lg text-slate-500 font-medium max-w-md">
          Compare global education systems, living costs and post-study opportunities.
        </p>
      </div>

      {/* Search */}
      <div className="relative w-full md:w-[420px]">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <Input
          placeholder="Search country or region..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-14 pr-14 py-7 rounded-3xl bg-slate-50 border border-slate-300 text-slate-900 font-bold placeholder:text-slate-400 focus:ring-0 focus:border-blue-600"
        />
        {searchTerm && (
          <button
            onClick={() => setSearchTerm("")}
            className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-900"
          >
            <X size={18} />
          </button>
        )}
      </div>

    </div>
  </div>

  {/* ===== GRID ===== */}
  <div className="max-w-7xl mx-auto px-6">
    {filteredCountries.length === 0 ? (
      <div className="text-center py-24 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-300">
        <Compass size={48} className="mx-auto text-slate-300 mb-4" />
        <h3 className="text-xl font-black text-slate-900">No destinations found</h3>
        <p className="text-slate-500 font-medium">
          Try searching another country or continent.
        </p>
      </div>
    ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">

        {filteredCountries.map((country) => (
          <Link key={country._id} href={`/countries/${country.slug}`} className="group block">
            <div className="relative h-full bg-white rounded-[2.8rem] border-2 border-slate-300 hover:border-blue-600 transition-all duration-300 flex flex-col overflow-hidden hover:-translate-y-2 shadow-sm hover:shadow-xl">

              {/* Top */}
              <div className="p-8 pb-0 flex items-start justify-between">
                <div className="relative">
                  <div className="w-20 h-20 rounded-3xl bg-slate-50 border border-slate-300 flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-300">
                    {country.flag}
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white p-2 rounded-xl shadow-md">
                    <GraduationCap size={14} />
                  </div>
                </div>

                <span className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 group-hover:text-blue-600">
                  Explore
                </span>
              </div>

              {/* Content */}
              <div className="p-8 pt-6 flex-grow">
                <h2 className="text-3xl font-black text-slate-950 mb-3 group-hover:text-blue-600 transition-colors">
                  {country.name}
                </h2>

                <p className="text-slate-500 text-sm font-medium leading-relaxed line-clamp-3 mb-6">
                  {country.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1.5 bg-slate-50 rounded-xl border border-slate-300 text-[10px] font-black text-slate-600 uppercase flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                    Top Universities
                  </span>
                  <span className="px-3 py-1.5 bg-slate-50 rounded-xl border border-slate-300 text-[10px] font-black text-slate-600 uppercase flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                    PR Pathways
                  </span>
                </div>
              </div>

              {/* Footer */}
              <div className="px-8 py-6 bg-slate-50 mt-auto flex items-center justify-between border-t border-slate-200">
                <span className="text-xs font-black uppercase tracking-widest text-slate-900 group-hover:text-blue-600">
                  Learn More
                </span>
                <div className="w-11 h-11 bg-white border border-slate-300 rounded-full flex items-center justify-center text-slate-900 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <ArrowUpRight size={20} />
                </div>
              </div>

            </div>
          </Link>
        ))}

      </div>
    )}
  </div>
</div>

  )
}