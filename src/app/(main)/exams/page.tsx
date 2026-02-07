'use client'

import React, { useState, useMemo, useCallback } from 'react'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  Search,
  Calendar,
  Building,
  FileText,
  ArrowRight,
  X,
  LayoutGrid,
  AlertCircle,
  RefreshCw
} from 'lucide-react'
import FAQ from '@/app/Components/FAQ'
import { useExams } from '@/hooks/useExams'

export default function ExamsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedMode, setSelectedMode] = useState('all')

  const { data: exams = [], isLoading, error, refetch } = useExams()

  const filteredExams = useMemo(() => {
    let filtered = exams
    if (selectedType !== 'all') filtered = filtered.filter(e => e.exam_type === selectedType)
    if (selectedMode !== 'all') filtered = filtered.filter(e => e.exam_mode === selectedMode)
    if (searchTerm) {
      const s = searchTerm.toLowerCase()
      filtered = filtered.filter(e =>
        e.name.toLowerCase().includes(s) ||
        e.short_name.toLowerCase().includes(s) ||
        e.conducting_body.toLowerCase().includes(s)
      )
    }
    return filtered
  }, [exams, searchTerm, selectedType, selectedMode])

  const examTypes = [...new Set(exams.map(e => e.exam_type))]
  const examModes = [...new Set(exams.map(e => e.exam_mode))]

  const resetFilters = useCallback(() => {
    setSearchTerm('')
    setSelectedType('all')
    setSelectedMode('all')
  }, [])

  /* ================= LOADING ================= */
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-xs font-black tracking-widest text-slate-500 uppercase">
            Loading Exams
          </p>
        </div>
      </div>
    )
  }

  /* ================= ERROR ================= */
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="bg-white rounded-[2.5rem] p-10 shadow-2xl text-center max-w-md">
          <AlertCircle className="w-10 h-10 text-red-600 mx-auto mb-4" />
          <h2 className="text-2xl font-black mb-2">Failed to Load Exams</h2>
          <p className="text-slate-500 mb-6">
            {error instanceof Error ? error.message : 'Unexpected error'}
          </p>
          <Button onClick={() => refetch()} className="bg-blue-600 hover:bg-blue-700">
            <RefreshCw className="w-4 h-4 mr-2" /> Try Again
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,transparent_65%)]" />
        <div className="relative max-w-7xl mx-auto px-6 py-24">
          <Badge className="bg-blue-100 text-blue-700 font-black tracking-widest border-none mb-6">
            EXAM DIRECTORY
          </Badge>

          <h1 className="text-5xl md:text-6xl font-black tracking-tight text-slate-900">
            Discover <span className="text-blue-600">Entrance Exams</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-slate-500 font-medium">
            Explore national and international entrance examinations with complete syllabus,
            eligibility, and preparation insights.
          </p>

          <div className="mt-10 inline-flex items-center gap-5 bg-white/80 backdrop-blur border rounded-3xl px-8 py-5 shadow-xl">
            <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center">
              <FileText />
            </div>
            <div>
              <p className="text-3xl font-black">{filteredExams.length}</p>
              <p className="text-xs uppercase font-bold tracking-widest text-slate-400">
                Total Exams
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FILTER BAR ================= */}
      <section className="max-w-7xl mx-auto px-6 -mt-12 relative z-20">
        <div className="bg-white/90 backdrop-blur-xl rounded-[2.5rem] shadow-2xl border p-6 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search exams, body, short name..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="pl-11 h-12 rounded-xl bg-slate-50 border-none"
            />
          </div>

          <Select value={selectedType} onValueChange={setSelectedType}>
            <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-none">
              <SelectValue placeholder="Exam Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              {examTypes.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
            </SelectContent>
          </Select>

          <Select value={selectedMode} onValueChange={setSelectedMode}>
            <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-none">
              <SelectValue placeholder="Exam Mode" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Modes</SelectItem>
              {examModes.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
            </SelectContent>
          </Select>

          <Button
            variant="ghost"
            onClick={resetFilters}
            className="h-12 rounded-xl font-black text-slate-500 hover:text-red-600 hover:bg-red-50"
          >
            <X className="w-4 h-4 mr-2" /> Reset
          </Button>
        </div>
      </section>

      {/* ================= EXAMS GRID ================= */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        {filteredExams.length === 0 ? (
          <div className="text-center py-28 border-2 border-dashed rounded-[3rem] bg-white">
            <LayoutGrid className="mx-auto mb-6 text-slate-300" size={48} />
            <h3 className="text-2xl font-black">No Exams Found</h3>
            <p className="text-slate-500">Try changing filters or search keywords</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {filteredExams.map(exam => (
              <Card
                key={exam._id}
                className="group relative rounded-[2.8rem] bg-white border border-slate-100 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden"
              >
                {/* Glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-gradient-to-br from-blue-100/40 to-transparent" />

                {exam.hero_section?.image && (
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={exam.hero_section.image}
                      alt={exam.name}
                      className="h-full w-full object-cover group-hover:scale-110 transition duration-700"
                    />
                  </div>
                )}

                <CardContent className="relative p-8 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                      <FileText />
                    </div>
                    <Badge className="bg-slate-900 text-white font-black">
                      {exam.short_name}
                    </Badge>
                  </div>

                  <h3 className="text-2xl font-black group-hover:text-blue-600 transition">
                    {exam.name}
                  </h3>

                  <p className="mt-4 text-slate-500 text-sm leading-relaxed line-clamp-3">
                    {exam.description}
                  </p>

                  <div className="mt-6 space-y-3 text-sm font-bold text-slate-600">
                    <div className="flex gap-2 items-center">
                      <Building className="w-4 h-4 text-blue-600" />
                      {exam.conducting_body}
                    </div>
                    <div className="flex gap-2 items-center">
                      <Calendar className="w-4 h-4 text-blue-600" />
                      {exam.frequency}
                    </div>
                  </div>

                  <div className="mt-auto pt-8">
                    <Link href={`/exams/${exam.slug}`}>
                      <Button className="w-full h-14 rounded-2xl bg-slate-900 hover:bg-blue-600 font-black tracking-wide">
                        View Full Syllabus
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      <FAQ />
    </div>
  )
}
