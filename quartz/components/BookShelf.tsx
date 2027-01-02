import { QuartzPluginData } from "../plugins/vfile"
import { FullSlug, joinSegments, pathToRoot, resolveRelative } from "../util/path"
import { QuartzComponentProps } from "./types"

const BOOK_TAG = "book"
const COVER_COLORS = 6

interface Book {
  title: string
  author?: string
  takeaway?: string
  /** Cover image path inside the content folder; books without one get a drawn cover */
  image?: string
  slug?: FullSlug
  /** `reading` or `read` while the note has no review to link to; left out once it has one */
  status?: string
}

/** Shown only in the local preview, and only until the first note tagged `book` exists. */
const SAMPLE_BOOKS: Book[] = [
  { title: "Thinking in Systems", author: "Donella H. Meadows" },
  { title: "Designing Data-Intensive Applications", author: "Martin Kleppmann" },
  { title: "The Mythical Man-Month", author: "Frederick P. Brooks Jr." },
  { title: "Deep Work", author: "Cal Newport" },
  { title: "A Philosophy of Software Design", author: "John Ousterhout" },
  { title: "How to Take Smart Notes", author: "Sönke Ahrens" },
].map((book) => ({ ...book, takeaway: "Your one-line takeaway goes here." }))

function toText(value: unknown): string | undefined {
  if (Array.isArray(value)) return value.join(", ") || undefined
  return typeof value === "string" && value.trim() ? value : undefined
}

/** Notes tagged `book`, newest first. */
export function findBooks(allFiles: QuartzPluginData[]): Book[] {
  const created = (file: QuartzPluginData) => file.dates?.created?.getTime() ?? 0
  return allFiles
    .filter((file) => file.slug && file.frontmatter?.tags?.includes(BOOK_TAG))
    .sort((a, b) => created(b) - created(a) || a.slug!.localeCompare(b.slug!))
    .map((file) => ({
      title: file.frontmatter!.title,
      author: toText(file.frontmatter!.author),
      takeaway: toText(file.frontmatter!.description),
      image: toText(file.frontmatter!["book-cover"]),
      slug: file.slug!,
      status: toText(file.frontmatter!.status)?.trim().toLowerCase(),
    }))
}

function BookGrid({ books, pageSlug }: { books: Book[]; pageSlug: FullSlug }) {
  return (
    <ul class="book-grid">
      {books.map(({ title, author, takeaway, image, slug, status }, i) => {
        // Count from the oldest book, so adding a review doesn't recolour the others
        const color = (books.length - 1 - i) % COVER_COLORS
        const cover = image ? (
          <img
            src={joinSegments(pathToRoot(pageSlug), image)}
            alt={author ? `${title} by ${author}` : title}
          />
        ) : (
          <>
            <span class="book-title">{title}</span>
            {author && <span class="book-author">{author}</span>}
          </>
        )
        return (
          <li>
            {slug && status !== "reading" && status !== "read" ? (
              <a class="book-cover" data-color={color} href={resolveRelative(pageSlug, slug)}>
                {cover}
              </a>
            ) : (
              <div class="book-cover" data-color={color}>
                {cover}
              </div>
            )}
            {takeaway && <p class="book-takeaway">{takeaway}</p>}
          </li>
        )
      })}
    </ul>
  )
}

export function BookShelf({ allFiles, fileData, ctx }: QuartzComponentProps) {
  const found = findBooks(allFiles)
  const reading = found.filter((book) => book.status === "reading")
  const read = found.filter((book) => book.status !== "reading")
  const showSamples = found.length === 0 && ctx.argv.serve
  const books = showSamples ? SAMPLE_BOOKS : read
  const pageSlug = fileData.slug!

  return (
    <>
      {reading.length > 0 && (
        <section class="book-section">
          <h2>Currently reading</h2>
          <BookGrid books={reading} pageSlug={pageSlug} />
        </section>
      )}
      <section class="book-section">
        {reading.length > 0 && <h2>Read</h2>}
        {showSamples && (
          <p class="book-note">
            Sample books, shown only in the local preview. Tag a note “{BOOK_TAG}” to replace them.
          </p>
        )}
        {books.length > 0 ? (
          <BookGrid books={books} pageSlug={pageSlug} />
        ) : (
          <p class="book-note">No books here yet.</p>
        )}
      </section>
    </>
  )
}
