'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Box, MonitorSmartphone, Settings } from 'lucide-react'
import { Badge } from '@/components/primitives/Badge'
import { Button } from '@/components/primitives/Button'
import { useTheme } from '@/contexts/ThemeContext'

export function ConfiguratorPageClient() {
  const { theme } = useTheme()
  const heroContentRef = useRef<HTMLDivElement>(null)
  const heroVisualRef = useRef<HTMLDivElement>(null)

  const stats = [
    { label: '다양한 실시간 옵션', value: 'Option', icon: Settings },
    { label: '지원 환경', value: 'Web', icon: MonitorSmartphone },
    { label: '렌더링 품질', value: 'HD', icon: Box },
  ]
  const heroBackground = '/3dconfigurator/interior-thumb.png'
  const isLight = theme === 'light'
  const heroOverlay =
    theme === 'light'
      ? 'linear-gradient(120deg, rgba(255,255,255,0.82), rgba(255,255,255,0.62))'
      : theme === 'brand'
        ? 'linear-gradient(120deg, rgba(17,30,24,0.70), rgba(17,30,24,0.52))'
        : 'linear-gradient(120deg, rgba(0,0,0,0.72), rgba(0,0,0,0.55))'

  const embeds = [
    {
      id: 'vectary-fifth',
      title: '인테리어(주방) 컨피규레이터',
      description: '주방 레이아웃과 마감재를 바꿔보며 분위기를 비교합니다.',
      url: 'https://app.vectary.com/p/0pEB4nAnj1QcqSbuEvyI8A',
    },
    {
      id: 'vectary-sixth',
      title: '익스테리어 컨피규레이터',
      description: '건물 외관과 내부 요소를 3D로 보는 익스테리어 데모입니다.',
      url: 'https://app.vectary.com/p/4w2oHriArWF8lmC5Ms0VHI',
    },
    {
      id: 'vectary-primary',
      title: '자동차 컨피규레이터',
      description: '차량 외관을 3D로 확인하며 사양을 조합합니다.',
      url: 'https://app.vectary.com/p/4nlgrTCjC2b9tpICQEbiQJ',
    },
    {
      id: 'vectary-fourth',
      title: '수거함 컨피규레이터',
      description: '도시 환경에 배치된 스마트 수거함을 3D로 검토합니다.',
      url: 'https://app.vectary.com/p/1d5hKiJtXS871ZkXh39eZq',
    },
    {
      id: 'vectary-third',
      title: '드론 컨피규레이터',
      description: '프로펠러·바디 컬러 등 드론 커스터마이징을 확인합니다.',
      url: 'https://app.vectary.com/p/26WgaEueBjZXc60d3KWqwP',
    },
    {
      id: 'vectary-secondary',
      title: '안경 컨피규레이터',
      description: '프레임과 렌즈 스타일을 실시간으로 확인합니다.',
      url: 'https://app.vectary.com/p/5VCh4vMyto9c8aETFEjqI2',
    },
  ]
  const [activeIndex, setActiveIndex] = useState(0)
  const activeEmbed = embeds[activeIndex]

  const goTo = (index: number) => {
    if (index < 0) {
      setActiveIndex(embeds.length - 1)
    } else if (index >= embeds.length) {
      setActiveIndex(0)
    } else {
      setActiveIndex(index)
    }
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    )

    const elements = [
      heroContentRef.current,
      heroVisualRef.current,
    ].filter(Boolean)

    elements.forEach((element) => {
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToEmbed = () => {
    const embedSection = document.querySelector('[data-configurator-embed]')
    if (embedSection) {
      embedSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <main className={
      theme === 'light' ? 'min-h-screen bg-white' :
      theme === 'dark' ? 'min-h-screen bg-slate-900' :
      theme === 'brand' ? 'min-h-screen bg-custom-bg-100' :
      'min-h-screen bg-white'
    }>
      {/* Hero Section */}
      <section
        className="relative min-h-screen md:h-[90vh] lg:h-[85vh] flex items-center justify-center overflow-hidden md:pt-0"
        style={{
          backgroundImage: `${heroOverlay}, url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className={`absolute inset-0 pointer-events-none bg-gradient-to-r ${
          isLight
            ? 'from-white/30 via-white/20 to-white/10'
            : 'from-black/30 via-black/20 to-black/10'
        }`} />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 lg:px-8 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            {/* 텍스트 콘텐츠 */}
            <div ref={heroContentRef} className="lg:col-span-7 text-center lg:text-left animate-hero-content py-8 lg:py-0">
              {/* 배지 */}
              <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium mb-8 ${
                theme === 'light' ? 'bg-gray-200 text-gray-800' :
                theme === 'dark' ? 'bg-slate-700 text-slate-200' :
                theme === 'brand' ? 'bg-primary-100/10 text-primary-200' :
                'bg-gray-200 text-gray-800'
              }`}>
                <Settings className="w-4 h-4 mr-2" />
                3D 컨피규레이터
              </div>

              {/* 메인 헤드라인 */}
              <h1 className={`text-4xl lg:text-6xl xl:text-6xl font-bold mb-8 leading-tight ${
                theme === 'light' ? 'text-gray-900' :
                theme === 'dark' ? 'text-slate-100' :
                theme === 'brand' ? 'text-custom-text-100' :
                'text-gray-900'
              }`}>
                제품을 직접 구성하고
                <br />
                <span className={`text-transparent bg-clip-text bg-gradient-to-r ${
                  theme === 'light' ? 'from-green-600 to-teal-600' :
                  theme === 'dark' ? 'from-slate-300 to-slate-400' :
                  theme === 'brand' ? 'from-primary-100 to-accent-100' :
                  'from-green-600 to-teal-600'
                }`}>
                  실감나는 3D로 확인하세요
                </span>
              </h1>

              {/* 서브헤드라인 */}
              <p className={`text-xl lg:text-2xl mb-12 max-w-2xl mx-auto lg:mx-0 leading-relaxed ${
                theme === 'light' ? 'text-gray-600' :
                theme === 'dark' ? 'text-slate-300' :
                theme === 'brand' ? 'text-custom-text-200' :
                'text-gray-600'
              }`}>
                Uable의 3D Configurator로 다양한 옵션을 조합하고 결과를 바로 경험하세요.
                실시간 3D 뷰어에서 즉시 확인할 수 있습니다.
              </p>

              {/* CTA 버튼들 */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
                <Button
                  size="lg"
                  onClick={scrollToEmbed}
                  className={`text-lg px-16 py-4 shadow-lg hover:shadow-xl transition-all duration-300 ${
                    theme === 'light' ? 'bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white shadow-green-500/25 hover:shadow-green-500/30' :
                    theme === 'dark' ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-blue-500/25 hover:shadow-blue-500/30' :
                    theme === 'brand' ? 'bg-gradient-to-r from-primary-100 to-accent-200 hover:from-accent-200 hover:to-primary-100 text-custom-text-100 shadow-primary-100/25 hover:shadow-primary-100/30' :
                    'bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white shadow-green-500/25 hover:shadow-green-500/30'
                  }`}
                >
                  3D 컨피규레이터 실행
                </Button>

                <Link href="/portfolio">
                  <Button variant="outline" size="lg" className={`text-lg px-12 py-4 ${
                    theme === 'light' ? 'border-gray-300 text-gray-700 hover:bg-gray-100' :
                    theme === 'dark' ? 'border-slate-600 text-slate-200 hover:bg-slate-700' :
                    theme === 'brand' ? 'border-primary-100/30 text-custom-text-100 hover:bg-custom-bg-300' :
                    'border-gray-300 text-gray-700 hover:bg-gray-100'
                  }`}>
                    포트폴리오 보기
                  </Button>
                </Link>
              </div>

              {/* 통계 */}
              <div className={`grid grid-cols-3 gap-8 pt-8 border-t ${
                theme === 'light' ? 'border-gray-200' :
                theme === 'dark' ? 'border-slate-700' :
                theme === 'brand' ? 'border-primary-100/20' :
                'border-gray-200'
              }`}>
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <stat.icon className={`w-6 h-6 mr-2 ${
                        theme === 'light' ? 'text-gray-600' :
                        theme === 'dark' ? 'text-slate-300' :
                        theme === 'brand' ? 'text-custom-text-200' :
                        'text-gray-600'
                      }`} />
                      <span className={`text-3xl lg:text-4xl font-bold ${
                        theme === 'light' ? 'text-gray-900' :
                        theme === 'dark' ? 'text-slate-100' :
                        theme === 'brand' ? 'text-custom-text-100' :
                        'text-gray-900'
                      }`}>
                        {stat.value}
                      </span>
                    </div>
                    <p className={`text-sm font-medium ${
                      theme === 'light' ? 'text-gray-600' :
                      theme === 'dark' ? 'text-slate-300' :
                      theme === 'brand' ? 'text-custom-text-200' :
                      'text-gray-600'
                    }`}>{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 시각적 요소 */}
            <div ref={heroVisualRef} className="lg:col-span-5 relative animate-hero-visual py-8 lg:py-0 min-h-[200px] lg:min-h-auto">
              <div className="h-full flex items-center justify-center lg:justify-end">
                <div className="backdrop-blur-md bg-black/30 border border-white/10 rounded-2xl p-6 shadow-2xl max-w-md w-full lg:-mr-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white">
                      <Settings className="w-6 h-6" />
                    </span>
                    <div>
                      <p className="text-sm text-gray-200">Live 3D Configurator</p>
                      <p className="text-lg font-semibold text-white">즉시 확인, 바로 전환</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-200 leading-relaxed">
                    실시간 3D 프리뷰로 색상·재질을 즉시 비교하고,
                    다양한 제품 구성을 끊김 없이 확인하세요.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 임베드 섹션 */}
      <section className={`py-32 ${
        theme === 'light' ? 'bg-white' :
        theme === 'dark' ? 'bg-slate-800' :
        theme === 'brand' ? 'bg-gradient-to-r from-custom-bg-100 via-custom-bg-100 to-custom-bg-200' :
        'bg-gray-50'
      }`}>
        <div className="w-full max-w-6xl mx-auto px-4 lg:px-8 xl:px-12" data-configurator-embed>
          <div className="text-center mb-10">
            <Badge className={`mb-4 ${
              theme === 'light' ? 'bg-green-600 text-white' :
              theme === 'dark' ? 'bg-blue-500 text-white' :
              theme === 'brand' ? 'bg-primary-100 text-custom-text-100' :
              'bg-green-600 text-white'
            }`}>
              Live Embed
            </Badge>
            <h2 className={`text-3xl lg:text-4xl font-bold mb-4 ${
              theme === 'light' ? 'text-gray-900' :
              theme === 'dark' ? 'text-slate-100' :
              theme === 'brand' ? 'text-custom-text-100' :
              'text-gray-900'
            }`}>
              3D Configurator 실시간 체험
            </h2>
            <p className={`text-lg ${
              theme === 'light' ? 'text-gray-600' :
              theme === 'dark' ? 'text-slate-300' :
              theme === 'brand' ? 'text-custom-text-200' :
              'text-gray-600'
            }`}>
              3D 뷰어에서 바로 구성하고 결과를 확인하세요. 새 창에서 열고 싶다면 버튼을 사용하세요.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="text-left">
                <div className="flex items-center gap-2">
                  <Badge className={`${
                    theme === 'light' ? 'bg-green-600 text-white' :
                    theme === 'dark' ? 'bg-blue-500 text-white' :
                    theme === 'brand' ? 'bg-primary-100 text-custom-text-100' :
                    'bg-green-600 text-white'
                  }`}>
                    Live
                  </Badge>
                </div>
                <h3 className={`text-2xl font-semibold mt-2 ${
                  theme === 'light' ? 'text-gray-900' :
                  theme === 'dark' ? 'text-slate-100' :
                  theme === 'brand' ? 'text-custom-text-100' :
                  'text-gray-900'
                }`}>
                  {activeEmbed.title}
                </h3>
                <p className={`text-base ${
                  theme === 'light' ? 'text-gray-600' :
                  theme === 'dark' ? 'text-slate-300' :
                  theme === 'brand' ? 'text-custom-text-200' :
                  'text-gray-600'
                }`}>
                  {activeEmbed.description}
                </p>
              </div>
              <Button asChild size="lg" className={`px-8 ${
                theme === 'light' ? 'bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white' :
                theme === 'dark' ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white' :
                theme === 'brand' ? 'bg-gradient-to-r from-primary-100 to-accent-200 hover:from-accent-200 hover:to-primary-100 text-custom-text-100' :
                'bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white'
              }`}>
                <a href={activeEmbed.url} target="_blank" rel="noreferrer">
                  새 창에서 열기
                </a>
              </Button>
            </div>

            <div className={`relative w-full aspect-[4/3] lg:aspect-[16/9] min-h-[420px] lg:min-h-[520px] rounded-2xl overflow-hidden shadow-2xl border ${
              theme === 'light' ? 'border-gray-200' :
              theme === 'dark' ? 'border-slate-700' :
              theme === 'brand' ? 'border-primary-100/20' :
              'border-gray-200'
            }`}>
              <iframe
                key={activeEmbed.id}
                src={activeEmbed.url}
                title={activeEmbed.title}
                allow="fullscreen; xr-spatial-tracking; accelerometer; gyroscope"
                className="absolute inset-0 h-full w-full"
              />
            </div>

            {/* 페이지 네이션 */}
            <div className="flex flex-col gap-4 items-center">
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => goTo(activeIndex - 1)}
                  className={`px-4 ${
                    theme === 'light' ? 'border-gray-300 text-gray-700' :
                    theme === 'dark' ? 'border-slate-600 text-slate-200' :
                    theme === 'brand' ? 'border-primary-100/30 text-custom-text-100' :
                    'border-gray-300 text-gray-700'
                  }`}
                >
                  이전
                </Button>
                <span className={`text-sm font-medium ${
                  theme === 'light' ? 'text-gray-700' :
                  theme === 'dark' ? 'text-slate-200' :
                  theme === 'brand' ? 'text-custom-text-100' :
                  'text-gray-700'
                }`}>
                  {activeIndex + 1} / {embeds.length}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => goTo(activeIndex + 1)}
                  className={`px-4 ${
                    theme === 'light' ? 'border-gray-300 text-gray-700' :
                    theme === 'dark' ? 'border-slate-600 text-slate-200' :
                    theme === 'brand' ? 'border-primary-100/30 text-custom-text-100' :
                    'border-gray-300 text-gray-700'
                  }`}
                >
                  다음
                </Button>
              </div>
              <div className="flex gap-2 flex-wrap justify-center">
                {embeds.map((embed, idx) => (
                  <button
                    key={embed.id}
                    onClick={() => goTo(idx)}
                    className={`h-2.5 w-2.5 rounded-full transition-all ${
                      idx === activeIndex
                        ? theme === 'light'
                          ? 'bg-green-600 w-6'
                          : theme === 'dark'
                          ? 'bg-blue-500 w-6'
                          : 'bg-primary-100 w-6'
                        : theme === 'light'
                        ? 'bg-gray-300'
                        : theme === 'dark'
                        ? 'bg-slate-600'
                        : 'bg-primary-100/30'
                    }`}
                    aria-label={`${idx + 1}번 컨피규레이터로 이동`}
                  />
                ))}
              </div>
            </div>

            <div className="flex justify-center">
              <Button variant="outline" asChild size="lg" className={`px-8 ${
                theme === 'light' ? 'border-gray-300 text-gray-700 hover:bg-gray-100' :
                theme === 'dark' ? 'border-slate-600 text-slate-200 hover:bg-slate-700' :
                theme === 'brand' ? 'border-primary-100/30 text-custom-text-100 hover:bg-custom-bg-300' :
                'border-gray-300 text-gray-700 hover:bg-gray-100'
              }`}>
                <a href="/contact">
                  커스텀 컨피규레이터 문의
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
