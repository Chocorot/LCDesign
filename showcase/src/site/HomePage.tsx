import type { ReactElement, ReactNode } from "react"
import {
  Alert,
  Badge,
  Button,
  ButtonGroup,
  Card,
  Checkbox,
  CodeBlock,
  LCDScreen,
  List,
  ListItem,
  Progress,
  Separator,
  Slider,
  Switch,
  TitleBar,
  Window,
  lcdThemes,
} from "@chocorot/lcdesign"
import { docsHref, githubHref, npmHref, packageVersion } from "../routes"
import type { SiteSettings } from "../settings"

const quickStart = `import { LCDProvider, LCDScreen, Button } from "@chocorot/lcdesign"
import "@chocorot/lcdesign/lcd.css"

export function App() {
  return (
    <LCDProvider theme="green" mode="system">
      <LCDScreen size="flow" pixelSize={3}>
        <Button isDefault>Start</Button>
      </LCDScreen>
    </LCDProvider>
  )
}`

function SectionHead({ kicker, title, children }: { kicker: string; title: string; children?: ReactNode }): ReactElement {
  return (
    <div className="site-section-head">
      <div className="site-stack site-stack-tight">
        <span className="lcd-muted">{kicker}</span>
        <h2 className="site-h2">{title}</h2>
      </div>
      {children}
    </div>
  )
}

/** A generic handheld: the screen uses the page's own pixel size. */
function Device({ settings }: { settings: SiteSettings }): ReactElement {
  const themeLabel = lcdThemes.find((theme) => theme.id === settings.theme)?.label ?? settings.theme
  return (
    <div className="site-device" aria-label="Example handheld screen" role="group">
      <div className="site-device__label">
        <span>LCD-160</span>
        <span className="site-row site-row-tight">
          <span className="site-device__led" /> POWER
        </span>
      </div>
      <LCDScreen width={160} height={144} grid="on" label="160 by 144 screen">
        <div className="site-device__screen">
          <Window title="Settings" onClose={() => undefined}>
            <List aria-label="Settings">
              <ListItem isCurrent>Display</ListItem>
              <ListItem>Sound</ListItem>
            </List>
            <Checkbox label="Dot grid" defaultChecked />
            <Slider aria-label="Contrast" defaultValue={7} max={10} />
            <div className="site-row site-end">
              <Button isDefault>Save</Button>
            </div>
          </Window>
        </div>
      </LCDScreen>
      <div className="site-device__label">
        <span>
          {themeLabel} · {settings.isDark ? "dark" : "light"}
        </span>
        <span>160x144</span>
      </div>
    </div>
  )
}

function Hero({ settings }: { settings: SiteSettings }): ReactElement {
  return (
    <section className="site-hero">
      <div className="site-hero__copy site-stack">
        <span className="lcd-muted">v{packageVersion} · React 19 · two colours · zero blur</span>
        <h1 className="site-big">A UI kit that looks like an LCD.</h1>
        <p className="site-lead">
          STN panels, handheld screens and the 1-bit Mac, as React components. Pick two colours, drop in a screen, every
          button lands on the pixel grid.
        </p>
        <div className="site-row">
          <Button asChild isDefault size="lg">
            <a href={docsHref("install")}>Get started</a>
          </Button>
          <Button asChild size="lg">
            <a href={docsHref("buttons")}>Browse components</a>
          </Button>
        </div>
        <CodeBlock code="npm i @chocorot/lcdesign radix-ui" title="terminal" showLineNumbers={false} className="site-install" />
      </div>
      <Device settings={settings} />
    </section>
  )
}

function ThemeCards({ settings }: { settings: SiteSettings }): ReactElement {
  return (
    <section className="site-section">
      <SectionHead kicker="01 / THEMES" title="Two colours. Swap for dark.">
        <ButtonGroup label="Mode">
          <Button square aria-pressed={!settings.isDark} onClick={() => settings.setMode("light")}>
            Light
          </Button>
          <Button square aria-pressed={settings.isDark} onClick={() => settings.setMode("dark")}>
            Dark
          </Button>
        </ButtonGroup>
      </SectionHead>
      <div className="site-grid site-grid-5">
        {lcdThemes.map((theme) => {
          const isActive = theme.id === settings.theme
          return (
            <Card key={theme.id} asChild interactive>
              <button type="button" className="site-theme-card" aria-pressed={isActive} onClick={() => settings.setTheme(theme.id)}>
                <span className="site-theme-card__screen">
                  <LCDScreen size="fill" theme={theme.id} mode={settings.isDark ? "dark" : "light"} grid="on">
                    <span className="site-theme-card__inner">
                      <span className="site-spread">
                        {theme.label}
                        {isActive && <Badge>ON</Badge>}
                      </span>
                      <span className="lcd-btn lcd-corners" data-size="sm">
                        Button
                      </span>
                    </span>
                  </LCDScreen>
                </span>
                <span className="site-theme-card__foot">
                  <span>{theme.panel}</span>
                  <span>{theme.ink}</span>
                </span>
              </button>
            </Card>
          )
        })}
      </div>
    </section>
  )
}

const reasons: readonly { title: string; text: string }[] = [
  { title: "Pixel grid", text: "Every size is whole LCD pixels. Borders are one pixel, shadows are hard, nothing blurs." },
  { title: "Any screen", text: "A fixed 160x144 handheld, or an auto screen whose resolution follows the device. Pure CSS." },
  { title: "Slow pixels", text: "Dot grid, unlit ghost pixels, and the stepped response of a real STN panel." },
  { title: "Accessible", text: "Native inputs and Radix menus. Keyboard, focus rings, screen readers, reduced motion." },
]

function Reasons(): ReactElement {
  return (
    <section className="site-section">
      <SectionHead kicker="02 / WHY" title="Built on a real pixel grid." />
      <div className="site-grid site-grid-4">
        {reasons.map((reason) => (
          <Window key={reason.title} title={reason.title}>
            {reason.text}
          </Window>
        ))}
      </div>
    </section>
  )
}

interface GalleryItem {
  id: string
  name: string
  detail: string
  preview: ReactNode
}

const gallery: readonly GalleryItem[] = [
  {
    id: "buttons",
    name: "Button",
    detail: "6 variants",
    preview: (
      <div className="site-row">
        <span className="lcd-btn" data-default="true">OK</span>
        <span className="lcd-btn lcd-corners">Cancel</span>
      </div>
    ),
  },
  {
    id: "toggles",
    name: "Toggles",
    detail: "3 kinds",
    preview: (
      <div className="site-stack site-stack-tight">
        <Switch label="Backlight" defaultChecked tabIndex={-1} />
        <Checkbox label="Sound" defaultChecked tabIndex={-1} />
      </div>
    ),
  },
  {
    id: "slider",
    name: "Slider & progress",
    detail: "segmented",
    preview: (
      <div className="site-stack site-stack-tight site-full">
        <Slider aria-label="Volume" defaultValue={60} tabIndex={-1} />
        <Progress label="Upload" value={3} max={5} segments={5} />
      </div>
    ),
  },
  {
    id: "dropdown",
    name: "Menus",
    detail: "dropdown, menubar",
    preview: (
      <div className="lcd-menu site-static-menu">
        <div className="lcd-menu__item">Start</div>
        <div className="lcd-menu__item" data-highlighted="">
          Restart
        </div>
        <div className="lcd-menu__sep" />
        <div className="lcd-menu__item">Stop</div>
      </div>
    ),
  },
  {
    id: "tabs",
    name: "Tabs",
    detail: "keyboard",
    preview: (
      <div className="lcd-tabs site-full">
        <div className="lcd-tabs__list">
          <span className="lcd-tab" data-state="active">Status</span>
          <span className="lcd-tab">Log</span>
        </div>
        <span>12/20 online</span>
      </div>
    ),
  },
  {
    id: "dialog",
    name: "Dialog",
    detail: "modal window",
    preview: (
      <Card className="site-full">
        <TitleBar title="Confirm" />
        <div className="lcd-window__body">Stop mc-01?</div>
      </Card>
    ),
  },
  {
    id: "feedback",
    name: "Feedback",
    detail: "alert, toast",
    preview: (
      <Alert variant="warning" className="site-full">
        Disk 91% full
      </Alert>
    ),
  },
  {
    id: "code",
    name: "Code block",
    detail: "copy, highlight",
    preview: <CodeBlock code={"<Button />\n<LCDScreen />"} highlightLines={[2]} copyable={false} className="site-full" />,
  },
]

function Gallery(): ReactElement {
  return (
    <section className="site-section">
      <SectionHead kicker="03 / COMPONENTS" title="35+ parts, one look.">
        <Button asChild>
          <a href={docsHref("buttons")}>All components &gt;</a>
        </Button>
      </SectionHead>
      <div className="site-grid site-grid-4">
        {gallery.map((item) => (
          <Card key={item.id} asChild interactive>
            <a href={docsHref(item.id)} className="site-gallery-card">
              <span className="site-gallery-card__stage" inert>
                <LCDScreen size="flow" grid="on">
                  <span className="site-gallery-card__inner">{item.preview}</span>
                </LCDScreen>
              </span>
              <span className="site-gallery-card__name">
                <span>{item.name}</span>
                <span className="lcd-muted">{item.detail}</span>
              </span>
            </a>
          </Card>
        ))}
      </div>
    </section>
  )
}

export function HomePage({ settings }: { settings: SiteSettings }): ReactElement {
  return (
    <>
      <div className="site-wrap">
        <Hero settings={settings} />
      </div>
      <Separator variant="dither" />
      <div className="site-wrap">
        <ThemeCards settings={settings} />
        <Reasons />
        <Gallery />
        <section className="site-section">
          <SectionHead kicker="04 / START" title="Ten lines to a screen." />
          <CodeBlock code={quickStart} title="app.tsx" highlightLines={[7, 8, 9]} />
        </section>
      </div>
      <Separator variant="dither" />
      <footer className="site-wrap site-foot">
        <div className="site-spread">
          <span className="lcd-menubar__brand">
            <span className="site-logo" aria-hidden="true" />
            LCDesign
          </span>
          <span className="site-row">
            <a href={docsHref("install")}>Docs</a>
            <a href={githubHref}>GitHub</a>
            <a href={npmHref}>npm</a>
            <a href="https://www.chocorot.net">chocorot.net</a>
          </span>
        </div>
        <span className="lcd-muted">Made by Chocorot. Code: MIT. Type: Monocraft (OFL 1.1).</span>
      </footer>
    </>
  )
}
