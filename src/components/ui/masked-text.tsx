/** Word masks wrap naturally, retaining the original text and reading order. */
export function MaskedText({ text }: { text: string }) {
  return text.split(/(\s+)/).map((word, index) => /\s/.test(word)
    ? word
    : <span className="motion-mask" key={index}><span className="motion-word">{word}</span></span>);
}
