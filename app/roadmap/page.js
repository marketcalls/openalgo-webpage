"use client"

import { Button } from "@/components/ui/button"
import { useI18n } from "@/components/i18n/LanguageProvider"
import {
  Network, Globe, Sliders, FlaskConical, Users, MousePointerClick, Bot,
  Workflow, Store, Blocks, TrendingDown, Microscope, Code2, ChartCandlestick, Monitor, SquareTerminal, Gauge, GitPullRequest, ScanSearch
} from "lucide-react"

// title/description/category hold i18n keys resolved via t() at render time.
// Fresh roadmap (Dec 2026): 3 retained items followed by 16 new items.
const features = [
  { title: 'road.f14t', description: 'road.f14d', icon: Globe, category: 'road.catGlobal' },
  { title: 'road.f15t', description: 'road.f15d', icon: Sliders, category: 'road.catTrading' },
  { title: 'road.f6t', description: 'road.f6d', icon: Network, category: 'road.catIntegration' },
  { title: 'road.f19t', description: 'road.f19d', icon: FlaskConical, category: 'road.catDevex', inProgress: true },
  { title: 'road.f20t', description: 'road.f20d', icon: Users, category: 'road.catCommunity' },
  { title: 'road.f21t', description: 'road.f21d', icon: MousePointerClick, category: 'road.catAi' },
  { title: 'road.f22t', description: 'road.f22d', icon: Bot, category: 'road.catAi' },
  { title: 'road.f23t', description: 'road.f23d', icon: Workflow, category: 'road.catAi' },
  { title: 'road.f24t', description: 'road.f24d', icon: Store, category: 'road.catIntegration' },
  { title: 'road.f25t', description: 'road.f25d', icon: Blocks, category: 'road.catAi' },
  { title: 'road.f26t', description: 'road.f26d', icon: TrendingDown, category: 'road.catTrading' },
  { title: 'road.f27t', description: 'road.f27d', icon: Microscope, category: 'road.catPlatform' },
  { title: 'road.f28t', description: 'road.f28d', icon: Code2, category: 'road.catDevex' },
  { title: 'road.f29t', description: 'road.f29d', icon: ChartCandlestick, category: 'road.catPlatform' },
  { title: 'road.f30t', description: 'road.f30d', icon: Monitor, category: 'road.catPlatform' },
  { title: 'road.f31t', description: 'road.f31d', icon: SquareTerminal, category: 'road.catDevex' },
  { title: 'road.f32t', description: 'road.f32d', icon: Gauge, category: 'road.catPerformance' },
  { title: 'road.f33t', description: 'road.f33d', icon: GitPullRequest, category: 'road.catDevex' },
  { title: 'road.f34t', description: 'road.f34d', icon: ScanSearch, category: 'road.catTrading' }
]

const categories = [
  { name: 'road.catPlatform', color: "text-secondary bg-secondary/10" },
  { name: 'road.catGlobal', color: "text-tertiary bg-tertiary/10" },
  { name: 'road.catTrading', color: "text-primary bg-primary/10" },
  { name: 'road.catIntegration', color: "text-secondary bg-secondary/10" },
  { name: 'road.catDevex', color: "text-primary bg-primary/10" },
  { name: 'road.catPerformance', color: "text-tertiary bg-tertiary/10" },
  { name: 'road.catAi', color: "text-secondary bg-secondary/10" },
  { name: 'road.catCommunity', color: "text-tertiary bg-tertiary/10" }
]

export default function RoadmapPage() {
  const { t } = useI18n()

  return (
    <div className="container max-w-7xl py-16">
      <div className="space-y-10">
        {/* Header */}
        <div className="space-y-4 text-center">
          <h1 className="text-display-md text-on-surface">{t('road.title')}</h1>
          <p className="text-lg text-on-surface-variant max-w-3xl mx-auto leading-relaxed">
            {t('road.desc')}
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <span
              key={category.name}
              className={`px-3 py-1.5 rounded-full font-label text-label-md ${category.color}`}
            >
              {t(category.name)}
            </span>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon
            const category = categories.find(c => c.name === feature.category)
            return (
              <div
                key={index}
                className="relative group obsidian-card rounded-xl p-6 hover-lift ghost-border"
              >
                <div className={`inline-flex p-2.5 rounded-lg ${category.color} mb-4`}>
                  <Icon className="h-5 w-5" />
                </div>
                {feature.shipped && (
                  <span className="inline-block mb-2 font-label text-label-sm px-2.5 py-1 rounded-full text-tertiary bg-tertiary/10">
                    {t('road.shipped')}
                  </span>
                )}
                {feature.inProgress && (
                  <span className="inline-block mb-2 font-label text-label-sm px-2.5 py-1 rounded-full text-primary bg-primary/10">
                    {t('road.inProgress')}
                  </span>
                )}
                <h3 className="text-base font-semibold mb-2 text-on-surface">{t(feature.title)}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">{t(feature.description)}</p>
                <div className="absolute top-5 right-5">
                  <span className={`font-label text-label-sm px-2.5 py-1 rounded-full ${category.color}`}>
                    {t(feature.category)}
                  </span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Product roadmaps: each library has its own plan, with contributor tasks */}
        <div className="space-y-4">
          <h2 className="text-center text-headline-sm text-on-surface">{t('road.products')}</h2>
          <div className="grid gap-4 md:grid-cols-2 max-w-3xl mx-auto">
            {[
              { href: "/charts/roadmap", name: "OpenAlgo Charts" },
              { href: "/script/roadmap", name: "OpenScript" },
            ].map((p) => (
              <a
                key={p.href}
                href={p.href}
                className="obsidian-card rounded-xl p-6 hover-lift ghost-border text-center"
              >
                <span className="block text-base font-semibold text-on-surface">{p.name}</span>
                <span className="block text-sm text-on-surface-variant">{t('nav.roadmap')}</span>
              </a>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center space-y-5">
          <p className="text-on-surface-variant">
            {t('road.cta')}
          </p>
          <div className="flex justify-center gap-4">
            <Button asChild>
              <a href="/discord" target="_blank" rel="noopener noreferrer">
                {t('road.ctaDiscord')}
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href="https://github.com/marketcalls/openalgo" target="_blank" rel="noopener noreferrer">
                {t('road.ctaGithub')}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
