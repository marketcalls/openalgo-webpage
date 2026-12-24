"use client"

import { Button } from "@/components/ui/button"
import { useI18n } from "@/components/i18n/LanguageProvider"
import { Download, Laptop, Monitor, Terminal, ExternalLink, Github, Package, Chrome, FileSpreadsheet, GitBranch, BookOpen, Brain, Code2, Hexagon, Coffee, Hash, Wind, Plug, History, Layers, Bot, Smartphone, Globe, Puzzle, Gauge, TrendingUp, Cog, Network, BarChart3, FlaskConical, LineChart, PieChart, LayoutGrid, Activity, Calculator, Sigma, ChartCandlestick, Crosshair, Tv, Radio, Server, Sparkles, PenTool } from "lucide-react"
import { useEffect, useState } from "react"

const iconAccents = [
  { tile: "bg-primary/10", glyph: "text-primary" },
  { tile: "bg-secondary/10", glyph: "text-secondary" },
  { tile: "bg-tertiary/10", glyph: "text-tertiary" },
]

function ProjectIcon({ icon: Icon, index = 0 }) {
  const accent = iconAccents[index % iconAccents.length]
  return (
    <div className={`inline-flex p-2 rounded-lg ${accent.tile}`}>
      <Icon className={`h-5 w-5 ${accent.glyph}`} />
    </div>
  )
}

export default function DownloadPage() {
  const { t } = useI18n()
  const [activePlatform, setActivePlatform] = useState("mac")
  const [desktopPlatform, setDesktopPlatform] = useState("windows")

  // Open the OpenAlgo Desktop tab of the visitor's own computer.
  useEffect(() => {
    const p = (navigator.userAgentData?.platform || navigator.userAgent || "").toLowerCase()
    if (p.includes("mac")) setDesktopPlatform("mac")
    else if (p.includes("linux") && !p.includes("android")) setDesktopPlatform("linux")
  }, [])

  // Kept in step with the same list on the home page. The two drifted once and
  // this page was the one left behind, still offering five SDKs and none of the
  // projects added since.
  const sdks = [
    { title: "Python", description: t('home.sdk.pythonDesc'), icon: Code2, url: "https://github.com/marketcalls/openalgo-python-library", docs: "https://docs.openalgo.in/trading-platform/python" },
    { title: "Node.js", description: t('home.sdk.nodeDesc'), icon: Hexagon, url: "https://github.com/marketcalls/openalgo-node", docs: "https://docs.openalgo.in/trading-platform/nodejs" },
    { title: "Java", description: t('home.sdk.javaDesc'), icon: Coffee, url: "https://github.com/marketcalls/openalgo-java", docs: "https://docs.openalgo.in/trading-platform/java" },
    { title: ".NET / C#", description: t('home.sdk.netDesc'), icon: Hash, url: "https://github.com/marketcalls/openalgo.NET", docs: "https://docs.openalgo.in/trading-platform/.net" },
    { title: "Go", description: t('home.sdk.goDesc'), icon: Wind, url: "https://github.com/marketcalls/openalgo-go", docs: "https://docs.openalgo.in/trading-platform/go" },
    { title: "Rust", description: t('home.sdk.rustDesc'), icon: Cog, url: "https://github.com/marketcalls/openalgo-rust", docs: "https://docs.openalgo.in/trading-platform/rust" },
    { title: "R", description: t('home.sdk.rDesc'), icon: BarChart3, url: "https://github.com/marketcalls/openalgo-R-library", docs: "https://docs.openalgo.in/trading-platform/r" },
    { title: "MATLAB", description: t('home.sdk.matlabDesc'), icon: Sigma, url: "https://github.com/marketcalls/openalgo-matlab-library", docs: "https://docs.openalgo.in/trading-platform/matlab" },
    { title: "MetaTrader 5", description: t('home.sdk.mt5Desc'), icon: ChartCandlestick, url: "https://github.com/marketcalls/openalgo-mt5-connector", docs: "https://docs.openalgo.in/trading-platform/metatrader-5" },
    { title: "NinjaTrader 8", description: t('home.sdk.nt8Desc'), icon: Crosshair, url: "https://github.com/marketcalls/openalgo-nt8-connector", docs: "https://docs.openalgo.in/trading-platform/ninjatrader-8" }
  ]

  // The same two builds as the home page's core cards, from the same strings.
  const coreProjects = [
    { title: "OpenAlgo Web", description: t('home.proj.coreDesc'), icon: Server, url: "https://github.com/marketcalls/openalgo" },
    { title: "OpenAlgo Desktop", description: t('home.proj.desktopDesc'), icon: Monitor, url: "https://github.com/marketcalls/openalgo-desktop" },
  ]

  const integrations = [
    { title: "Excel Add-in", description: t('home.int.1Desc'), icon: FileSpreadsheet, url: "https://github.com/marketcalls/OpenAlgo-Excel", docs: "https://docs.openalgo.in/trading-platform/excel" },
    { title: "Amibroker Plugin", description: t('home.int.2Desc'), icon: Plug, url: "https://github.com/marketcalls/OpenAlgoPlugin", docs: "https://docs.openalgo.in/trading-platform/amibroker/amibroker-plugin" },
    { title: "Backtrader Integration", description: t('home.int.3Desc'), icon: History, url: "https://github.com/p2c2e/openalgo-backtrader" },
    { title: "AI Agents", description: t('home.int.4Desc'), icon: Bot, url: "https://github.com/marketcalls/TradingAgent" },
    { title: "MCP", description: t('home.int.6Desc'), icon: Network, url: "/mcp", docs: "https://docs.openalgo.in/mcp" },
    { title: "OpenAlgo Assist", description: t('asst.card'), icon: Sparkles, url: "/assist", docs: "https://docs.openalgo.in/mcp/openalgo-assist" },
    { title: "OpenAlgo CLI", description: t('home.int.7Desc'), icon: Terminal, url: "https://github.com/marketcalls/openalgo-cli", docs: "https://docs.openalgo.in/cli" },
    { title: "Indicator Skills", description: t('home.int.8Desc'), icon: BarChart3, url: "/skills" },
    { title: "Backtesting Skills", description: t('home.int.9Desc'), icon: FlaskConical, url: "/skills" },
    { title: "AlgoMirror", description: t('home.int.5Desc'), icon: Layers, url: "https://github.com/marketcalls/algomirror" },
    { title: "OpenAlgo Charts", description: t('home.int.14Desc'), icon: LineChart, url: "https://github.com/marketcalls/openalgo-charts", docs: "https://marketcalls.github.io/openalgo-charts" },
    { title: "OpenStatz", description: t('home.int.15Desc'), icon: PieChart, url: "https://github.com/marketcalls/openstatz" },
    { title: "OpenAlgo Heatmap", description: t('home.int.16Desc'), icon: LayoutGrid, url: "https://github.com/marketcalls/openalgo-heatmap" },
    { title: "OpenQuest", description: t('home.int.17Desc'), icon: Activity, url: "https://github.com/marketcalls/openquest" },
    { title: "tickpipe", description: t('home.int.24Desc'), icon: Radio, url: "https://github.com/marketcalls/tickpipe" },
    { title: "Marginism", description: t('home.int.18Desc'), icon: Calculator, url: "https://github.com/marketcalls/marginism" },
    { title: "OpenGreeks", description: t('home.int.20Desc'), icon: Sigma, url: "https://github.com/marketcalls/opengreeks" },
    { title: "OpenScript", description: t('home.int.19Desc'), icon: Code2, url: "https://github.com/marketcalls/openscript", docs: "/script" },
    { title: "OpenAlgo Mobile", description: t('home.int.10Desc'), icon: Smartphone, url: "https://github.com/marketcalls/openalgo-mobile" },
    { title: "OpenAlgo TV", description: t('home.int.23Desc'), icon: Tv, url: "https://github.com/marketcalls/openalgo-tv" },
    { title: "Web Portal", description: t('home.int.11Desc'), icon: Globe, url: "https://github.com/marketcalls/openalgo-webpage" },
    { title: "Chrome Plugin", description: t('home.int.12Desc'), icon: Puzzle, url: "https://github.com/marketcalls/openalgo-chrome" },
    { title: "Fast Scalper", description: t('home.int.13Desc'), icon: Gauge, url: "https://github.com/marketcalls/fastscalper-tauri" },
    { title: "OpenBull", description: t('home.int.21Desc'), icon: TrendingUp, url: "https://github.com/marketcalls/openbull" },
    { title: "OpenAlgo Wireframe", description: t('home.int.25Desc'), icon: PenTool, url: "https://github.com/marketcalls/openalgo-wireframe" }
  ]


  // The MetaTrader 5 and NinjaTrader 8 SDKs ship one source zip per release.
  const platformSdks = [
    {
      key: "mt5", title: "MetaTrader 5 SDK", icon: ChartCandlestick, version: "1.0.0",
      desc: t('dl.mt5Desc'), req: t('dl.mt5Req'),
      zip: "https://github.com/marketcalls/openalgo-mt5-connector/releases/download/v1.0.0/OpenAlgo-MQL5-v1.0.0.zip",
      repo: "https://github.com/marketcalls/openalgo-mt5-connector",
      docs: "https://docs.openalgo.in/trading-platform/metatrader-5",
    },
    {
      key: "nt8", title: "NinjaTrader 8 SDK", icon: Crosshair, version: "1.0.0",
      desc: t('dl.nt8Desc'), req: t('dl.nt8Req'),
      zip: "https://github.com/marketcalls/openalgo-nt8-connector/releases/download/v1.0.0/OpenAlgo-NT8-v1.0.0.zip",
      repo: "https://github.com/marketcalls/openalgo-nt8-connector",
      docs: "https://docs.openalgo.in/trading-platform/ninjatrader-8",
    },
  ]

  // OpenAlgo Desktop's installers carry the version in their file names, so a
  // new release changes only this constant.
  const desktopVersion = "1.0.15"
  const desktopRepo = "https://github.com/marketcalls/openalgo-desktop"
  const desktopFile = (suffix) => `${desktopRepo}/releases/download/v${desktopVersion}/OpenAlgo.Desktop_${desktopVersion}_${suffix}`

  const desktopTabs = [
    { id: "windows", label: "Windows", icon: Monitor },
    { id: "mac", label: "macOS", icon: Laptop },
    { id: "linux", label: "Linux", icon: Terminal },
  ]

  const desktopDownloads = {
    windows: [
      { platform: "Windows 10 / 11 (x64)", url: desktopFile("x64-setup.exe"), label: t('dl.downloadFmt').replace('{x}', "EXE") },
      { platform: "Windows 11 on ARM (ARM64)", url: desktopFile("arm64-setup.exe"), label: t('dl.downloadFmt').replace('{x}', "EXE") },
    ],
    mac: [
      { platform: "macOS 13.3+ (Apple Silicon)", url: desktopFile("aarch64.dmg"), label: t('dl.downloadFmt').replace('{x}', "DMG") },
      { platform: "macOS 13.3+ (Intel)", url: desktopFile("x64.dmg"), label: t('dl.downloadFmt').replace('{x}', "DMG") },
    ],
    linux: [
      { platform: `${t('dl.ubuntuDebian')} (x64)`, url: desktopFile("amd64.deb"), label: t('dl.downloadFmt').replace('{x}', "DEB") },
      { platform: `${t('dl.appImage')} (x64)`, url: desktopFile("amd64.AppImage"), label: t('dl.downloadFmt').replace('{x}', "AppImage") },
      { platform: `${t('dl.ubuntuDebian')} (ARM64)`, url: desktopFile("arm64.deb"), label: t('dl.downloadFmt').replace('{x}', "DEB") },
      { platform: `${t('dl.appImage')} (ARM64)`, url: desktopFile("aarch64.AppImage"), label: t('dl.downloadFmt').replace('{x}', "AppImage") },
    ],
  }

  const platformTabs = [
    { id: "mac", label: "macOS", icon: Laptop },
    { id: "linux", label: "Linux", icon: Terminal },
    { id: "windows", label: "Windows", icon: Monitor },
  ]

  const downloads = {
    mac: [
      { platform: t('dl.macUniversal'), version: "v0.1.0", url: "https://github.com/marketcalls/fastscalper-tauri/releases/download/v0.1.0/fastscalper_0.1.0_universal.dmg", label: t('dl.downloadFmt').replace('{x}', "DMG") },
      { platform: t('dl.macPortable'), version: "v0.1.0", url: "https://github.com/marketcalls/fastscalper-tauri/releases/download/v0.1.0/fastscalper_0.1.0_universal_mac.zip", label: t('dl.downloadFmt').replace('{x}', "ZIP") },
    ],
    linux: [
      { platform: t('dl.ubuntuDebian'), version: "v0.1.0", url: "https://github.com/marketcalls/fastscalper-tauri/releases/download/v0.1.0/fastscalper_0.1.0_amd64.deb", label: t('dl.downloadFmt').replace('{x}', "DEB") },
      { platform: t('dl.fedoraRedhat'), version: "v0.1.0", url: "https://github.com/marketcalls/fastscalper-tauri/releases/download/v0.1.0/fastscalper-0.1.0-1.x86_64.rpm", label: t('dl.downloadFmt').replace('{x}', "RPM") },
      { platform: t('dl.appImage'), version: "v0.1.0", url: "https://github.com/marketcalls/fastscalper-tauri/releases/download/v0.1.0/fastscalper_0.1.0_amd64.AppImage", label: t('dl.downloadFmt').replace('{x}', "AppImage") },
    ],
    windows: [
      { platform: t('dl.windowsMsi'), version: "v0.1.0", url: "https://github.com/marketcalls/fastscalper-tauri/releases/download/v0.1.0/fastscalper_0.1.0_x64_en-US.msi", label: t('dl.downloadFmt').replace('{x}', "MSI") },
      { platform: t('dl.windowsExe'), version: "v0.1.0", url: "https://github.com/marketcalls/fastscalper-tauri/releases/download/v0.1.0/fastscalper_0.1.0_x64-setup.exe", label: t('dl.downloadFmt').replace('{x}', "EXE") },
    ]
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-display-md text-center mb-14 text-on-surface">{t('dl.title')}</h1>

        {/* OpenAlgo Desktop Section */}
        <div className="mb-20">
          <h2 className="text-display-sm text-center mb-3 text-on-surface">
            OpenAlgo <span className="text-primary">{t('dl.fsDesktop')}</span>
          </h2>
          <p className="text-center text-on-surface-variant mb-10 max-w-3xl mx-auto">
            {t('dl.oadSub')}
          </p>

          <div className="rounded-xl surface-low p-8 ghost-border">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-headline-sm text-on-surface">{t('dl.fsAvailable')}</h3>
              <span className="font-label text-label-md px-3 py-1.5 rounded-full surface-container text-on-surface-variant">
                {t('dl.versionLabel').replace('{n}', desktopVersion)}
              </span>
            </div>

            {/* Platform Tabs */}
            <div className="flex gap-1 sm:gap-2 mb-8 surface-container p-1.5 rounded-xl w-full sm:w-fit">
              {desktopTabs.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  className={`flex flex-1 sm:flex-none items-center justify-center px-3 sm:px-5 py-2.5 rounded-lg font-label text-label-lg transition-all ${
                    desktopPlatform === id
                      ? "surface-high text-on-surface ambient-shadow"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                  onClick={() => setDesktopPlatform(id)}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {label}
                </button>
              ))}
            </div>

            {/* Download Items */}
            <div className="space-y-3">
              {desktopDownloads[desktopPlatform].map(({ platform, url, label }) => (
                <div key={platform} className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl surface-container">
                  <div className="flex items-center gap-4">
                    <span className="text-on-surface font-medium">{platform}</span>
                    <span className="font-label text-label-md text-on-surface-variant">v{desktopVersion}</span>
                  </div>
                  <Button size="sm" asChild>
                    <a href={url}>{label}</a>
                  </Button>
                </div>
              ))}
            </div>
            {desktopPlatform === "mac" && (
              <p className="mt-4 text-sm text-on-surface-variant">{t('dl.oadMacHint')}</p>
            )}
            {desktopPlatform === "windows" && (
              <p className="mt-4 text-sm text-on-surface-variant">{t('dl.oadWinHint')}</p>
            )}

            <div className="mt-6 p-4 rounded-xl surface-container text-sm text-on-surface-variant">
              {t('dl.oadUnsigned')}{" "}
              <a href={`${desktopRepo}#opening-the-app-the-first-time-unsigned-installers`} target="_blank" rel="noopener noreferrer"
                 className="text-primary hover:underline font-label">
                {t('dl.oadFirstOpen')} &rarr;
              </a>
            </div>
            <p className="mt-4 text-sm">
              <a href={`${desktopRepo}/releases/tag/v${desktopVersion}`} target="_blank" rel="noopener noreferrer"
                 className="text-primary hover:underline font-label">
                {t('dl.oadChecksums')} &rarr;
              </a>
            </p>
            <div className="mt-4 p-4 rounded-xl surface-container text-sm text-on-surface-variant">
              {t('dl.oadServer')}{" "}
              <a href="https://docs.openalgo.in/openalgo-desktop/openalgo-desktop/install-on-your-own-server" target="_blank" rel="noopener noreferrer"
                 className="text-primary hover:underline font-label">
                {t('dl.oadServerLink')} &rarr;
              </a>
            </div>
          </div>

          {/* OpenAlgo Desktop Features */}
          <div className="mt-12">
            <h3 className="text-headline-md mb-8 text-on-surface">{t('dl.oadFeatures')}</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: t('dl.oadF1t'), items: [t('dl.oadF1i1'), t('dl.oadF1i2'), t('dl.oadF1i3')] },
                { title: t('dl.oadF2t'), items: [t('dl.oadF2i1'), t('dl.oadF2i2'), t('dl.oadF2i3')] },
                { title: t('dl.oadF3t'), items: [t('dl.oadF3i1'), t('dl.oadF3i2'), t('dl.oadF3i3')] },
                { title: t('dl.oadF4t'), items: [t('dl.oadF4i1'), t('dl.oadF4i2'), t('dl.oadF4i3')] },
              ].map(({ title, items }) => (
                <div key={title} className="obsidian-card p-6 rounded-xl ghost-border">
                  <h4 className="text-lg font-semibold mb-4 text-on-surface">{title}</h4>
                  <ul className="space-y-2 text-on-surface-variant">
                    {items.map(item => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-tertiary mt-2 shrink-0" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Button size="lg" asChild>
                <a href={`${desktopRepo}/blob/master/docs/userguide/README.md`} target="_blank" rel="noopener noreferrer">
                  <BookOpen className="mr-2 h-4 w-4" />
                  {t('dl.oadGuide')}
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href={desktopRepo} target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-4 w-4" />
                  {t('dl.oadGithub')}
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Mini FOSS Universe Section */}
        <div className="mb-20">
          <h2 className="text-display-sm mb-3 text-center text-on-surface">{t('dl.fossTitle')}</h2>
          <p className="text-center text-on-surface-variant mb-6 max-w-3xl mx-auto">
            {t('dl.fossSub')}
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {[t('dl.tag1'), t('dl.tag2'), t('dl.tag3'), t('dl.tag4')].map(tag => (
              <span key={tag} className="px-4 py-1.5 surface-low rounded-full font-label text-label-md text-on-surface-variant">{tag}</span>
            ))}
          </div>

          {/* Core Project */}
          <div className="mb-12">
            <h3 className="text-lg font-semibold mb-5 flex items-center justify-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              <span className="font-label text-label-lg uppercase tracking-wider text-on-surface-variant">{t('dl.coreLabel')}</span>
            </h3>
            <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
              {coreProjects.map((project, index) => (
                <a key={project.title} href={project.url} target="_blank" rel="noopener noreferrer"
                   className="obsidian-card p-6 rounded-xl hover-lift group block ghost-border">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <ProjectIcon icon={project.icon} index={index} />
                      <h4 className="font-semibold text-on-surface">{project.title}</h4>
                    </div>
                    <ExternalLink className="h-4 w-4 text-on-surface-variant group-hover:text-primary transition-colors" />
                  </div>
                  <p className="text-sm text-on-surface-variant">{project.description}</p>
                </a>
              ))}
            </div>
            <p className="mx-auto mt-4 max-w-3xl text-center text-sm text-on-surface-variant">
              {t('foss.coreNote')}
            </p>
          </div>

          {/* SDKs */}
          <div className="mb-12">
            <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
              <Package className="h-5 w-5 text-primary" />
              <span className="font-label text-label-lg uppercase tracking-wider text-on-surface-variant">{t('dl.sdkLabel')}</span>
            </h3>
            <p className="text-sm text-on-surface-variant mb-5">
              {t('dl.sdkDescPre')} <strong className="text-on-surface">API v1</strong> {t('dl.sdkDescPost')}
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {sdks.map((sdk, index) => (
                <div key={index} className="obsidian-card p-5 rounded-xl hover-lift group ghost-border relative">
                  <a href={sdk.url} target="_blank" rel="noopener noreferrer"
                     className="absolute inset-0 rounded-xl" aria-label={sdk.title} />
                  <div className="flex items-start justify-between mb-3">
                    <ProjectIcon icon={sdk.icon} index={index} />
                    <ExternalLink className="h-4 w-4 text-on-surface-variant group-hover:text-primary transition-colors" />
                  </div>
                  <h4 className="font-semibold mb-1 text-on-surface">{sdk.title}</h4>
                  <p className="mb-2 text-sm leading-relaxed text-on-surface-variant">{sdk.description}</p>
                  {sdk.docs && (
                    <a href={sdk.docs} target="_blank" rel="noopener noreferrer"
                       className="relative z-10 text-xs text-primary hover:underline font-label">
                      {t('dl.viewDocs')} &rarr;
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Libraries */}
          <div className="mb-12">
            <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
              <GitBranch className="h-5 w-5 text-primary" />
              <span className="font-label text-label-lg uppercase tracking-wider text-on-surface-variant">{t('dl.intLabel')}</span>
            </h3>
            <p className="text-sm text-on-surface-variant mb-5">
              {t('dl.intDesc')}
            </p>
            <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
              {integrations.map((item, index) => (
                <div key={index} className="obsidian-card p-5 rounded-xl hover-lift group ghost-border relative">
                  <a href={item.url} target="_blank" rel="noopener noreferrer"
                     className="absolute inset-0 rounded-xl" aria-label={item.title} />
                  <div className="flex items-start justify-between mb-3">
                    <ProjectIcon icon={item.icon} index={index} />
                    <ExternalLink className="h-4 w-4 text-on-surface-variant group-hover:text-primary transition-colors" />
                  </div>
                  <h4 className="font-semibold text-sm mb-1 text-on-surface">{item.title}</h4>
                  <p className="mb-2 text-sm leading-relaxed text-on-surface-variant">{item.description}</p>
                  {item.docs && (
                    <a href={item.docs} target="_blank" rel="noopener noreferrer"
                       className="relative z-10 text-xs text-primary hover:underline font-label">
                      {t('dl.viewDocs')} &rarr;
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Documentation Links */}
          <div className="mb-12 p-8 rounded-xl surface-low ghost-border">
            <h3 className="text-lg font-semibold mb-5 flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              <span className="text-on-surface">{t('dl.docsTitle')}</span>
            </h3>
            <p className="text-sm text-on-surface-variant mb-5">
              {t('dl.docsDesc')}
            </p>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-5">
              {[
                { icon: Code2, name: "Python", url: "https://docs.openalgo.in/trading-platform/python" },
                { icon: Hexagon, name: "Node.js", url: "https://docs.openalgo.in/trading-platform/nodejs" },
                { icon: Coffee, name: "Java", url: "https://docs.openalgo.in/trading-platform/java" },
                { icon: Hash, name: ".NET", url: "https://docs.openalgo.in/trading-platform/.net" },
                { icon: Wind, name: "Go", url: "https://docs.openalgo.in/trading-platform/go" },
                { icon: FileSpreadsheet, name: "Excel", url: "https://docs.openalgo.in/trading-platform/excel" },
                { icon: Plug, name: "Amibroker", url: "https://docs.openalgo.in/trading-platform/amibroker/amibroker-plugin" },
                { icon: ChartCandlestick, name: "MetaTrader 5", url: "https://docs.openalgo.in/trading-platform/metatrader-5" },
                { icon: Crosshair, name: "NinjaTrader 8", url: "https://docs.openalgo.in/trading-platform/ninjatrader-8" },
                { icon: Bot, name: "MCP / AI", url: "https://docs.openalgo.in/mcp" },
              ].map(({ icon: Icon, name, url }) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline flex items-center gap-2 font-label">
                  <Icon className="h-4 w-4" /> {t('dl.docsLinkLabel').replace('{x}', name)}
                </a>
              ))}
            </div>
          </div>

          {/* Philosophy */}
          <div className="text-center p-8 rounded-xl surface-low ghost-border relative overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-r from-primary/5 via-secondary/5 to-tertiary/5" />
            <div className="relative z-10">
              <p className="text-on-surface-variant mb-5 max-w-2xl mx-auto">
                {t('dl.philLead')} <strong className="text-on-surface">{t('dl.philStrong')}</strong>
              </p>
              <Button variant="outline" size="lg" asChild>
                <a href="https://github.com/marketcalls" target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-4 w-4" />
                  {t('dl.exploreGithub')}
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Important Notice */}
        <div className="mb-16 p-8 rounded-xl surface-container ghost-border">
          <h3 className="text-lg font-semibold mb-3 flex items-center text-on-surface">
            <ExternalLink className="h-5 w-5 mr-2 text-primary" />
            {t('dl.reqTitle')}
          </h3>
          <p className="text-on-surface mb-4">
            <strong>{t('dl.reqLead')}</strong>
          </p>
          <ul className="space-y-2 text-on-surface-variant">
            {[
              t('dl.req1'),
              t('dl.req2'),
              t('dl.req3'),
              t('dl.req4')
            ].map(item => (
              <li key={item} className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-on-surface-variant">
            {t('dl.reqNote')}
          </p>
        </div>

        {/* FastScalper Section */}
        <div className="mb-16">
          <h2 className="text-display-sm text-center mb-10 text-on-surface">
            FastScalper <span className="text-primary">{t('dl.fsDesktop')}</span>
          </h2>

          <div className="rounded-xl surface-low p-8 ghost-border">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-headline-sm text-on-surface">{t('dl.fsAvailable')}</h3>
              <span className="font-label text-label-md px-3 py-1.5 rounded-full surface-container text-on-surface-variant">
                {t('dl.versionLabel').replace('{n}', "0.1.0")}
              </span>
            </div>

            {/* Platform Tabs */}
            <div className="flex gap-1 sm:gap-2 mb-8 surface-container p-1.5 rounded-xl w-full sm:w-fit">
              {platformTabs.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  className={`flex flex-1 sm:flex-none items-center justify-center px-3 sm:px-5 py-2.5 rounded-lg font-label text-label-lg transition-all ${
                    activePlatform === id
                      ? "surface-high text-on-surface ambient-shadow"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                  onClick={() => setActivePlatform(id)}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {label}
                </button>
              ))}
            </div>

            {/* Download Items */}
            <div className="space-y-3">
              {downloads[activePlatform].map(({ platform, version, url, label }) => (
                <div key={platform} className="flex items-center justify-between p-4 rounded-xl surface-container">
                  <div className="flex items-center gap-4">
                    <span className="text-on-surface font-medium">{platform}</span>
                    <span className="font-label text-label-md text-on-surface-variant">{version}</span>
                  </div>
                  <Button size="sm" asChild>
                    <a href={url}>{label}</a>
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* FastScalper Features */}
          <div className="mt-12">
            <h3 className="text-headline-md mb-8 text-on-surface">{t('dl.fsFeatures')}</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: t('dl.fsF1t'), items: [t('dl.fsF1i1'), t('dl.fsF1i2'), t('dl.fsF1i3')] },
                { title: t('dl.fsF2t'), items: [t('dl.fsF2i1'), t('dl.fsF2i2'), t('dl.fsF2i3')] },
                { title: t('dl.fsF3t'), items: [t('dl.fsF3i1'), t('dl.fsF3i2'), t('dl.fsF3i3')] },
                { title: t('dl.fsF4t'), items: [t('dl.fsF4i1'), t('dl.fsF4i2'), t('dl.fsF4i3')] },
              ].map(({ title, items }) => (
                <div key={title} className="obsidian-card p-6 rounded-xl ghost-border">
                  <h4 className="text-lg font-semibold mb-4 text-on-surface">{title}</h4>
                  <ul className="space-y-2 text-on-surface-variant">
                    {items.map(item => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-tertiary mt-2 shrink-0" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-10 text-center">
              <Button size="lg" asChild>
                <a href="/fastscalper">{t('dl.fsLearnMore')}</a>
              </Button>
            </div>
          </div>
        </div>

        {/* Chrome Plugin Section */}
        <div className="mb-16">
          <h2 className="text-display-sm text-center mb-10 text-on-surface">
            <Chrome className="inline h-8 w-8 mr-3 text-primary" />
            {t('dl.chromeTitle')}
          </h2>

          <div className="rounded-xl surface-low p-8 ghost-border">
            <div className="grid md:grid-cols-7 gap-10">
              <div className="md:col-span-4">
                <h3 className="text-lg font-semibold mb-4 text-on-surface">{t('dl.chromeAbout')}</h3>
                <p className="text-on-surface-variant mb-5 leading-relaxed">
                  {t('dl.chromeDesc')}
                </p>
                <ul className="space-y-2 text-on-surface-variant">
                  {[t('dl.chromeB1'), t('dl.chromeB2'), t('dl.chromeB3'), t('dl.chromeB4')].map(item => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-tertiary mt-2 shrink-0" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:col-span-3">
                <h3 className="text-lg font-semibold mb-4 text-on-surface">{t('dl.chromeDlTitle')}</h3>
                <div className="space-y-5">
                  <div className="p-5 rounded-xl surface-container">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-label text-label-lg text-on-surface">{t('dl.versionLabel').replace('{n}', "1.0")}</span>
                      <span className="font-label text-label-md text-tertiary">{t('dl.latest')}</span>
                    </div>
                    <Button className="w-full" asChild>
                      <a href="https://github.com/marketcalls/openalgo-chrome/releases/tag/v1.0" target="_blank" rel="noopener noreferrer">
                        <Download className="mr-2 h-4 w-4" />
                        {t('dl.chromeDlBtn')}
                      </a>
                    </Button>
                  </div>
                  <div className="text-sm text-on-surface-variant">
                    <p className="mb-2 font-label text-label-lg text-on-surface">{t('dl.chromeStepsTitle')}</p>
                    <ol className="list-decimal list-inside space-y-1.5">
                      <li>{t('dl.chromeS1')}</li>
                      <li>{t('dl.chromeS2')}</li>
                      <li>{t('dl.chromeS3')}</li>
                      <li>{t('dl.chromeS4')}</li>
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Excel Add-in Section */}
        <div className="mb-16">
          <h2 className="text-display-sm text-center mb-10 text-on-surface">
            <FileSpreadsheet className="inline h-8 w-8 mr-3 text-primary" />
            {t('dl.excelTitle')}
          </h2>

          <div className="rounded-xl surface-low p-8 ghost-border">
            <div className="grid md:grid-cols-7 gap-10">
              <div className="md:col-span-4">
                <h3 className="text-lg font-semibold mb-4 text-on-surface">{t('dl.excelAbout')}</h3>
                <p className="text-on-surface-variant mb-5 leading-relaxed">
                  {t('dl.excelDesc')}
                </p>
                <ul className="space-y-2 text-on-surface-variant">
                  {[t('dl.excelB1'), t('dl.excelB2'), t('dl.excelB3'), t('dl.excelB4'), t('dl.excelB5')].map(item => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-tertiary mt-2 shrink-0" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:col-span-3">
                <h3 className="text-lg font-semibold mb-4 text-on-surface">{t('dl.excelDlTitle')}</h3>
                <div className="space-y-5">
                  <div className="p-5 rounded-xl surface-container">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-label text-label-lg text-on-surface">{t('dl.versionLabel').replace('{n}', "1.0.7")}</span>
                      <span className="font-label text-label-md text-tertiary">{t('dl.latest')}</span>
                    </div>
                    <Button className="w-full" asChild>
                      <a href="https://github.com/marketcalls/OpenAlgo-Excel/releases/tag/v1.0.7" target="_blank" rel="noopener noreferrer">
                        <Download className="mr-2 h-4 w-4" />
                        {t('dl.excelDlBtn')}
                      </a>
                    </Button>
                  </div>
                  <div className="text-sm text-on-surface-variant">
                    <p className="mb-2 font-label text-label-lg text-on-surface">{t('dl.excelReqTitle')}</p>
                    <ul className="space-y-1.5">
                      {[t('dl.excelR1'), t('dl.excelR2'), t('dl.excelR3'), t('dl.excelR4')].map(item => (
                        <li key={item} className="flex items-start gap-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trading Platform SDKs Section */}
        <div>
          <h2 className="text-display-sm text-center mb-3 text-on-surface">{t('dl.tpTitle')}</h2>
          <p className="text-center text-on-surface-variant mb-10 max-w-3xl mx-auto">{t('dl.tpSub')}</p>

          <div className="grid gap-6 md:grid-cols-2">
            {platformSdks.map(({ key, title, icon: Icon, version, desc, req, zip, repo, docs }) => (
              <div key={key} className="rounded-xl surface-low p-8 ghost-border flex flex-col">
                <h3 className="text-headline-sm mb-4 flex items-center gap-3 text-on-surface">
                  <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-on-surface-variant mb-5">{desc}</p>
                <ul className="space-y-1.5 text-sm text-on-surface-variant mb-6">
                  {[req, t('dl.tpReq')].map(item => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto p-5 rounded-xl surface-container">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-label text-label-lg text-on-surface">{t('dl.versionLabel').replace('{n}', version)}</span>
                    <span className="font-label text-label-md text-tertiary">{t('dl.latest')}</span>
                  </div>
                  <Button className="w-full" asChild>
                    <a href={zip}>
                      <Download className="mr-2 h-4 w-4" />
                      {t('dl.downloadFmt').replace('{x}', "ZIP")}
                    </a>
                  </Button>
                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-label">
                    <a href={docs} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                      {t('dl.viewDocs')} &rarr;
                    </a>
                    <a href={repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-primary hover:underline">
                      <Github className="h-4 w-4" aria-hidden="true" /> GitHub
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
