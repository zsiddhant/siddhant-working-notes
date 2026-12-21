import { pathToRoot } from "../../util/path"
import { PageFrame } from "./types"

export const DefaultFrame: PageFrame = {
  name: "default",
  render({ componentData, pageBody: Content, header, beforeBody, afterBody, footer }) {
    const slug = componentData.fileData.slug!
    const home = slug === "index"
    const root = pathToRoot(slug) + "/"

    return (
      <main class={home ? "journal-home" : "journal-note"}>
        <header class="journal-header">
          <a href={root}>{componentData.cfg.pageTitle}</a>
          <nav aria-label="Journal">
            <a href={root + "#featured-notes"}>Notes</a>
            <a href={root + "tags/"}>Topics</a>
            <a href="https://www.linkedin.com/in/siddhant-zawar-9b1a6627/">LinkedIn</a>
          </nav>
        </header>
        <div class="journal-content" id={home ? "intro" : undefined}>
          {!home && [...header, ...beforeBody].map((Component) => <Component {...componentData} />)}
          <Content {...componentData} />
          {!home && [...afterBody, ...footer].map((Component) => <Component {...componentData} />)}
        </div>
      </main>
    )
  },
}
