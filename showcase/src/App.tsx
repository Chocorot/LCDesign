import { useState } from "react"
import type { ReactElement, ReactNode } from "react"
import {
  Badge,
  CodeBlock,
  Heading,
  LcdProvider,
  LcdScreen,
  List,
  ListItem,
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
  Text,
  Toaster,
  lcdThemes,
  useLcdResolution,
} from "@chocorot/lcdesign"
import type { LcdMode, LcdThemeId } from "@chocorot/lcdesign"
import { examples } from "./examples"
import { useHashRoute } from "./use-hash-route"

const modes: readonly LcdMode[] = ["light", "dark", "system"]
const pixelSizes: readonly number[] = [2, 3, 4]
const WIDE_SCREEN_MIN_WIDTH = 900

function initialPixelSize(): number {
  return window.innerWidth >= WIDE_SCREEN_MIN_WIDTH ? 3 : 2
}

/** Menu item with a ">" cursor on the current choice. */
function ChoiceItem({ isCurrent, onSelect, children }: { isCurrent: boolean; onSelect: () => void; children: ReactNode }): ReactElement {
  return (
    <MenubarItem onSelect={onSelect}>
      {isCurrent ? "> " : "  "}
      {children}
    </MenubarItem>
  )
}

function ResolutionBadge(): ReactElement | null {
  const resolution = useLcdResolution()
  if (!resolution) return null
  return (
    <Badge>
      {resolution.cols}x{resolution.rows}
    </Badge>
  )
}

interface SettingsProps {
  theme: LcdThemeId
  mode: LcdMode
  pixelSize: number
  isFullLcd: boolean
  onThemeChange: (theme: LcdThemeId) => void
  onModeChange: (mode: LcdMode) => void
  onPixelSizeChange: (pixelSize: number) => void
  onFullLcdChange: (isFullLcd: boolean) => void
}

function TopMenu(props: SettingsProps): ReactElement {
  return (
    <Menubar>
      <span className="showcase-brand">LCDesign</span>
      <MenubarMenu>
        <MenubarTrigger>Theme</MenubarTrigger>
        <MenubarContent>
          {lcdThemes.map((theme) => (
            <ChoiceItem key={theme.id} isCurrent={theme.id === props.theme} onSelect={() => props.onThemeChange(theme.id)}>
              {theme.label}
            </ChoiceItem>
          ))}
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Mode</MenubarTrigger>
        <MenubarContent>
          {modes.map((mode) => (
            <ChoiceItem key={mode} isCurrent={mode === props.mode} onSelect={() => props.onModeChange(mode)}>
              {mode}
            </ChoiceItem>
          ))}
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <ChoiceItem isCurrent={props.isFullLcd} onSelect={() => props.onFullLcdChange(true)}>
            Whole page in an LcdScreen
          </ChoiceItem>
          <ChoiceItem isCurrent={!props.isFullLcd} onSelect={() => props.onFullLcdChange(false)}>
            Standalone (no screen)
          </ChoiceItem>
          {pixelSizes.map((size) => (
            <ChoiceItem key={size} isCurrent={props.isFullLcd && size === props.pixelSize} onSelect={() => props.onPixelSizeChange(size)}>
              Pixel size {size}px
            </ChoiceItem>
          ))}
        </MenubarContent>
      </MenubarMenu>
      <span className="lcd-menubar__end">
        <ResolutionBadge />
      </span>
    </Menubar>
  )
}

function ExamplePage({ activeId }: { activeId: string }): ReactElement {
  const example = examples.find((entry) => entry.id === activeId) ?? examples[0]
  const { Component } = example
  return (
    <article className="showcase-article">
      <Heading level={1}>{example.title}</Heading>
      <Text>{example.description}</Text>
      <section className="showcase-demo" aria-label="Live demo">
        <Component />
      </section>
      <CodeBlock code={example.source} title={`examples/${example.id}.tsx`} maxHeight={220} />
    </article>
  )
}

function Page(props: SettingsProps & { activeId: string }): ReactElement {
  return (
    <div className="showcase-page">
      <TopMenu {...props} />
      <div className="showcase-body">
        <nav className="showcase-nav" aria-label="Components">
          <List>
            {examples.map((entry) => (
              <ListItem key={entry.id} isCurrent={entry.id === props.activeId} onClick={() => (window.location.hash = entry.id)}>
                {entry.title}
              </ListItem>
            ))}
          </List>
        </nav>
        <ExamplePage activeId={props.activeId} />
      </div>
      <Toaster />
    </div>
  )
}

export function App(): ReactElement {
  const [theme, setTheme] = useState<LcdThemeId>("green")
  const [mode, setMode] = useState<LcdMode>("system")
  const [pixelSize, setPixelSize] = useState<number>(initialPixelSize)
  const [isFullLcd, setIsFullLcd] = useState<boolean>(true)
  const hash = useHashRoute()
  const activeId = hash || examples[0].id

  const settings: SettingsProps = {
    theme,
    mode,
    pixelSize,
    isFullLcd,
    onThemeChange: setTheme,
    onModeChange: setMode,
    onPixelSizeChange: (size: number) => {
      setPixelSize(size)
      setIsFullLcd(true)
    },
    onFullLcdChange: setIsFullLcd,
  }

  const page = <Page {...settings} activeId={activeId} />

  return (
    <LcdProvider theme={theme} mode={mode} className="showcase-root">
      {isFullLcd ? (
        <LcdScreen size="flow" pixelSize={pixelSize} label="LCDesign showcase">
          {page}
        </LcdScreen>
      ) : (
        page
      )}
    </LcdProvider>
  )
}
