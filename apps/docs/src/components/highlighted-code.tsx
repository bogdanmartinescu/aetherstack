import { Fragment } from "react"
import { Highlight, Prism } from "prism-react-renderer"

// The bundled grammars cover TSX, JSON and CSS. Shell examples in the guides
// are short install commands, so only classify their common parts.
Prism.languages["aether-cli"] = {
  comment: /(^|\s)#.*/,
  string: /"[^"\n]*"|'[^'\n]*'/,
  keyword: /\b(?:npx|npm|pnpm|yarn|bun|git|curl|cd|install|add|init|generate|diff)\b/,
  function: /@[\w-]+\/[\w.-]+/,
  property: /--?[\w-]+/,
}

export function codeLanguage(lang?: string, filename?: string) {
  const hint =
    lang ?? (filename === "terminal" ? "bash" : filename?.match(/\.([\w]+)(?:\s|$)/)?.[1])
  return hint?.toLowerCase() ?? "text"
}

export function HighlightedCode({
  source,
  language,
  numbered,
}: {
  source: string
  language: string
  numbered: boolean
}) {
  const grammar = ["sh", "shell", "bash"].includes(language) ? "aether-cli" : language
  if (!Object.hasOwn(Prism.languages, grammar) || typeof Prism.languages[grammar] !== "object")
    return <>{source}</>
  return (
    <Highlight language={grammar} code={source}>
      {({ tokens }) => (
        <>
          {tokens.map((line, i) => (
            <Fragment key={i}>
              {i > 0 && "\n"}
              {numbered && <span aria-hidden className="code-gutter" data-line={i + 1} />}
              {line.map(({ content, types, empty }, j) =>
                empty ? null : types.length === 1 && types[0] === "plain" ? (
                  content
                ) : (
                  <span key={j} className={types.join(" ")}>
                    {content}
                  </span>
                ),
              )}
            </Fragment>
          ))}
        </>
      )}
    </Highlight>
  )
}
