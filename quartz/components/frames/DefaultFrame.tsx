import { pathToRoot } from "../../util/path"
import { BookShelf } from "../BookShelf"
import { PageFrame } from "./types"

export const DefaultFrame: PageFrame = {
  name: "default",
  render({ componentData, pageBody: Content, header, beforeBody, afterBody, footer }) {
    const slug = componentData.fileData.slug!
    const home = slug === "index"
    const bookshelf = slug === "bookshelf"
    const standalone = home || bookshelf
    const root = pathToRoot(slug) + "/"

    return (
      <main class={home ? "journal-home" : bookshelf ? "journal-bookshelf" : "journal-note"}>
        <header class="journal-header">
          <a href={root}>{componentData.cfg.pageTitle}</a>
          <nav aria-label="Journal">
            <a href={root + "#featured-notes"}>Notes</a>
            <a href={root + "tags/"}>Topics</a>
            <a href={root + "bookshelf"} aria-current={bookshelf ? "page" : undefined}>
              BookShelf
            </a>
            <a href="https://www.linkedin.com/in/siddhant-zawar-9b1a6627/">LinkedIn</a>
          </nav>
        </header>
        <div class="journal-content" id={home ? "intro" : undefined}>
          {!standalone &&
            [...header, ...beforeBody].map((Component) => <Component {...componentData} />)}
          <Content {...componentData} />
          {bookshelf && <BookShelf {...componentData} />}
          {!standalone &&
            [...afterBody, ...footer].map((Component) => <Component {...componentData} />)}
        </div>
      </main>
    )
  },
}
