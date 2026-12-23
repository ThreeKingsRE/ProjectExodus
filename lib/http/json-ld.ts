/**
 * JSON for an inline <script type="application/ld+json">. JSON.stringify leaves "<" alone, so a value
 * holding "</script>" would close the tag and run whatever follows. Escaping <, >, & and the two
 * JavaScript line separators keeps the JSON identical for parsers and inert for the HTML parser.
 */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029')
}
