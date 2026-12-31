/** Colour maths for raw HSL token values such as "264 67% 50%". */

type Rgb = [number, number, number]

function toRgb(hsl: string): Rgb {
  const match = /^([\d.]+) ([\d.]+)% ([\d.]+)%$/.exec(hsl.trim())
  if (!match) throw new Error(`Expected an HSL token such as "264 67% 50%", got "${hsl}"`)
  const [h, s, l] = [Number(match[1]), Number(match[2]) / 100, Number(match[3]) / 100]
  const a = s * Math.min(l, 1 - l)
  const channel = (n: number) => {
    const k = (n + h / 30) % 12
    return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))
  }
  return [channel(0), channel(8), channel(4)]
}

function luminance(color: Rgb): number {
  const [r, g, b] = color.map((v) =>
    v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4,
  ) as Rgb
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const resolve = (color: string | Rgb): Rgb => (typeof color === "string" ? toRgb(color) : color)

/** WCAG contrast ratio, from 1 (identical) to 21 (black on white). */
export function contrastRatio(a: string | Rgb, b: string | Rgb): number {
  const [x, y] = [luminance(resolve(a)), luminance(resolve(b))]
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}

/** `color` drawn at `alpha` opacity over `backdrop`, as Tailwind's `/10` modifiers do. */
export function mix(color: string, backdrop: string, alpha: number): Rgb {
  const [top, bottom] = [toRgb(color), toRgb(backdrop)]
  return top.map((v, i) => v * alpha + bottom[i]! * (1 - alpha)) as Rgb
}
