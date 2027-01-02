import test, { describe } from "node:test"
import assert from "node:assert"
import { render } from "preact-render-to-string"
import { BookShelf, findBooks } from "./BookShelf"

const note = (slug: string, tags: string[], created: string, extra = {}) => ({
  slug,
  dates: { created: new Date(created) },
  frontmatter: { title: slug, tags, ...extra },
})

const shelf = (allFiles: unknown[], serve = false) =>
  render(
    BookShelf({
      allFiles,
      fileData: { slug: "bookshelf" },
      ctx: { argv: { serve } },
    } as never),
  )

describe("BookShelf", () => {
  test("lists only notes tagged book, newest first", () => {
    const files = [
      note("old", ["book"], "2025-01-01"),
      note("article", ["ai"], "2026-02-01"),
      note("new", ["book", "ai"], "2026-01-01"),
    ]
    assert.deepStrictEqual(
      findBooks(files as never).map((b) => b.slug),
      ["new", "old"],
    )
  })

  test("links a cover to its review and shows author and takeaway", () => {
    const html = shelf([
      note("books/range", ["book"], "2026-01-01", { author: ["A", "B"], description: "Short." }),
    ])
    assert.match(html, /href="\.\/books\/range"/)
    assert.match(html, /A, B/)
    assert.match(html, /Short\./)
  })

  test("shows the cover image when a note has one, else a drawn cover", () => {
    const html = shelf([
      note("a", ["book"], "2026-01-01", { author: "B", "book-cover": "images/books/a.jpg" }),
      note("c", ["book"], "2025-01-01"),
    ])
    assert.match(html, /<img src="\.\/images\/books\/a\.jpg" alt="a by B"/)
    assert.strictEqual(html.match(/<img/g)?.length, 1)
    assert.match(html, /class="book-title">c</)
  })

  test("keeps a book's color when a newer one is added", () => {
    const old = note("old", ["book"], "2025-01-01")
    const color = (html: string) => html.match(/data-color="(\d)" href="\.\/old"/)?.[1]
    const before = color(shelf([old]))
    assert.ok(before)
    assert.strictEqual(color(shelf([old, note("new", ["book"], "2026-01-01")])), before)
  })

  test("puts books marked as reading in their own section on top, without a link", () => {
    const html = shelf([
      note("done", ["book"], "2026-01-01"),
      note("now", ["book"], "2025-01-01", { status: "reading" }),
    ])
    const [current, read] = html.split("<h2>Read</h2>")
    assert.match(current, /Currently reading.*>now</)
    assert.doesNotMatch(current, /href/)
    assert.match(read, /href="\.\/done"/)
    assert.doesNotMatch(read, />now</)
  })

  test("lists a book marked as read with the reviews, without a link", () => {
    const html = shelf([note("done", ["book"], "2026-01-01", { status: "read" })])
    assert.match(html, />done</)
    assert.doesNotMatch(html, /href|Currently reading/)
  })

  test("leaves out the reading section when no book is marked as reading", () => {
    assert.doesNotMatch(shelf([note("done", ["book"], "2026-01-01")]), /<h2>/)
  })

  test("shows sample books only in the local preview, until a review exists", () => {
    assert.match(shelf([], true), /Sample books/)
    assert.doesNotMatch(shelf([]), /Thinking in Systems/)
    assert.doesNotMatch(shelf([note("a", ["book"], "2026-01-01")], true), /Sample books/)
  })
})
