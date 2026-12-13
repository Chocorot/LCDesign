import { memo, useEffect, useRef, useState } from "react"
import type { ReactElement } from "react"
import {
  Alert,
  Breadcrumb,
  Button,
  ButtonGroup,
  Card,
  CardBody,
  CodeBlock,
  Collapse,
  Heading,
  Input,
  LCDScreen,
  List,
  ListItem,
  Separator,
  Table,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tag,
  Text,
} from "@chocorot/lcdesign"
import { docPages, groupOrder } from "../catalog"
import type { DocPage } from "../catalog"
import type { ComponentApi } from "../api"
import { exampleApi, exampleComponent, loadExampleSource } from "../examples"
import { docsHref } from "../routes"
import type { SiteLook } from "../settings"
import { navigate } from "../use-route"

function go(id: string): void {
  navigate(docsHref(id))
}

function matchesSearch(page: DocPage, query: string): boolean {
  const needle = query.trim().toLowerCase()
  if (!needle) return true
  return `${page.title} ${page.group} ${page.tags.join(" ")}`.toLowerCase().includes(needle)
}

function Sidebar({ current }: { current: DocPage }): ReactElement {
  const [query, setQuery] = useState<string>("")
  const visiblePages = docPages.filter((page) => matchesSearch(page, query))
  return (
    <aside className="site-docs__side" aria-label="Components">
      <Input type="search" className="site-docs__search" placeholder="Search_" aria-label="Search components" value={query} onChange={(event) => setQuery(event.target.value)} />
      {groupOrder.map((group) => {
        const pages = visiblePages.filter((page) => page.group === group)
        if (pages.length === 0) return null
        return (
          <div key={group}>
            <div className="site-docs__group">{group}</div>
            <List aria-label={group}>
              {pages.map((page) => (
                <ListItem key={page.id} isCurrent={page.id === current.id} onClick={() => go(page.id)}>
                  {page.title}
                </ListItem>
              ))}
            </List>
          </div>
        )
      })}
      {visiblePages.length === 0 && <span className="lcd-muted">No match.</span>}
    </aside>
  )
}

/** Phones: every docs page in a list that opens under the breadcrumb (the sidebar is hidden there). */
function PhoneContents({ current }: { current: DocPage }): ReactElement {
  const detailsRef = useRef<HTMLDetailsElement>(null)
  // Picking a page closes the list (one element, so no remount on navigation).
  useEffect(() => {
    if (detailsRef.current) detailsRef.current.open = false
  }, [current.id])
  return (
    <Collapse ref={detailsRef} className="site-docs__contents" title={`Contents: ${current.title}`}>
      {groupOrder.map((group) => (
        <div key={group}>
          <div className="site-docs__group">{group}</div>
          <List aria-label={group}>
            {docPages
              .filter((page) => page.group === group)
              .map((page) => (
                <ListItem key={page.id} isCurrent={page.id === current.id} onClick={() => go(page.id)}>
                  {page.title}
                </ListItem>
              ))}
          </List>
        </div>
      ))}
    </Collapse>
  )
}

/** The example's source, fetched when the Code tab first opens. */
function ExampleSource({ id }: { id: string }): ReactElement {
  const [source, setSource] = useState<string | null>(null)
  useEffect(() => {
    let isCurrent = true
    loadExampleSource(id).then((text) => {
      if (isCurrent) setSource(text)
    })
    return () => {
      isCurrent = false
    }
  }, [id])
  return <CodeBlock code={source ?? "Loading_"} title={`examples/${id}.tsx`} maxHeight={240} className="site-frame__code" />
}

/** The example, live, in a screen or standalone, with its source on the Code tab. */
function ExampleFrame({ page, siteLook }: { page: DocPage; siteLook: SiteLook }): ReactElement {
  // Starts in the site's look; the switch only changes this example.
  const [isInScreen, setIsInScreen] = useState<boolean>(siteLook === "screen")
  // Phone = the preview at a phone's width in LCD pixels (390 CSS px at 2 px per LCD pixel).
  const [isPhoneWidth, setIsPhoneWidth] = useState<boolean>(false)
  const Component = exampleComponent(page.id)
  const preview = <Component />
  return (
    <Tabs defaultValue="preview" className="site-frame" id="example">
      <div className="site-frame__toolbar">
        {page.showCode ? (
          <TabsList aria-label="Example" className="site-frame__tabs">
            <TabsTrigger value="preview">Preview</TabsTrigger>
            <TabsTrigger value="code">Code</TabsTrigger>
          </TabsList>
        ) : (
          <span>Example</span>
        )}
        <div className="site-row site-row-tight">
          <ButtonGroup label="Preview width" className="site-desktop-only">
            <Button square size="sm" aria-pressed={!isPhoneWidth} onClick={() => setIsPhoneWidth(false)}>
              Desktop
            </Button>
            <Button square size="sm" aria-pressed={isPhoneWidth} onClick={() => setIsPhoneWidth(true)}>
              Phone
            </Button>
          </ButtonGroup>
          <ButtonGroup label="Show the example">
            <Button square size="sm" aria-pressed={isInScreen} onClick={() => setIsInScreen(true)}>
              In screen
            </Button>
            <Button square size="sm" aria-pressed={!isInScreen} onClick={() => setIsInScreen(false)}>
              Standalone
            </Button>
          </ButtonGroup>
        </div>
      </div>
      <TabsContent value="preview">
        <div className="site-frame__viewport" data-device={isPhoneWidth ? "phone" : "desktop"}>
          {isInScreen ? (
            <LCDScreen size="flow" grid="on" contentClassName="site-frame__stage" label="Example in a screen">
              {preview}
            </LCDScreen>
          ) : (
            <div className="site-frame__stage">{preview}</div>
          )}
        </div>
      </TabsContent>
      {page.showCode && (
        <TabsContent value="code">
          <ExampleSource id={page.id} />
        </TabsContent>
      )}
    </Tabs>
  )
}

function ApiTable({ api }: { api: ComponentApi }): ReactElement {
  return (
    <div className="site-stack site-stack-tight">
      <Heading level={3}>{api.component}</Heading>
      <Table className="site-api">
        <thead>
          <tr>
            <th>Prop</th>
            <th>Type</th>
            <th>Default</th>
            <th>What it does</th>
          </tr>
        </thead>
        <tbody>
          {api.props.map((prop) => (
            <tr key={prop.name}>
              <td data-label="Prop">{prop.name}</td>
              <td data-label="Type">{prop.type}</td>
              <td data-label="Default">{prop.defaultValue}</td>
              <td data-label="What it does">{prop.description}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  )
}

function Pager({ page }: { page: DocPage }): ReactElement {
  const index = docPages.indexOf(page)
  const previous = docPages[index - 1]
  const next = docPages[index + 1]
  return (
    <nav className="site-pager" aria-label="Previous and next page">
      {previous ? (
        <Card asChild interactive>
          <a href={docsHref(previous.id)}>
            <CardBody>
              <span className="lcd-muted">&lt; Previous</span>
              <span>{previous.title}</span>
            </CardBody>
          </a>
        </Card>
      ) : (
        <span />
      )}
      {next && (
        <Card asChild interactive>
          <a href={docsHref(next.id)} className="site-pager__next">
            <CardBody>
              <span className="lcd-muted">Next &gt;</span>
              <span>{next.title}</span>
            </CardBody>
          </a>
        </Card>
      )}
    </nav>
  )
}

interface RailSection {
  id: string
  label: string
}

/** Buttons, not #anchors: the hash is the router. */
function Rail({ sections }: { sections: readonly RailSection[] }): ReactElement {
  return (
    <aside className="site-docs__rail" aria-label="On this page">
      <span className="lcd-muted">On this page</span>
      {sections.map((section) => (
        <button key={section.id} type="button" className="site-rail-link" onClick={() => document.getElementById(section.id)?.scrollIntoView({ behavior: "smooth" })}>
          {section.label}
        </button>
      ))}
    </aside>
  )
}

interface DocsPageProps {
  page: DocPage
  siteLook: SiteLook
}

/** Memoised: a theme change re-renders only the nav; CSS repaints the rest. */
export const DocsPage = memo(function DocsPage({ page, siteLook }: DocsPageProps): ReactElement {
  const api = exampleApi(page.id)
  const sections: RailSection[] = [{ id: "example", label: "Example" }]
  if (api.length > 0) sections.push({ id: "props", label: "Props" })
  if (page.note) sections.push({ id: "notes", label: "Notes" })

  return (
    <div className="site-docs">
      <Sidebar current={page} />
      <main className="site-docs__main">
        <Breadcrumb items={[{ label: "Docs", href: docsHref(docPages[0].id) }, { label: page.group }, { label: page.title }]} />
        <PhoneContents current={page} />
        <div className="site-stack site-stack-tight">
          <h1 className="site-big">{page.title}</h1>
          <Text className="site-lead">{page.description}</Text>
          {page.tags.length > 0 && (
            <div className="site-row site-row-tight">
              {page.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          )}
        </div>
        {/* key: a new page starts on the Preview tab, in the site's look */}
        <ExampleFrame key={page.id} page={page} siteLook={siteLook} />
        {api.length > 0 && (
          <section id="props" className="site-stack">
            <Heading level={2}>Props</Heading>
            {api.map((componentApi) => (
              <ApiTable key={componentApi.component} api={componentApi} />
            ))}
          </section>
        )}
        {page.note && (
          <section id="notes" className="site-stack">
            <Heading level={2}>Notes</Heading>
            <Alert title="Accessibility">{page.note}</Alert>
          </section>
        )}
        <Separator variant="dither" />
        <Pager page={page} />
      </main>
      <Rail sections={sections} />
    </div>
  )
})
