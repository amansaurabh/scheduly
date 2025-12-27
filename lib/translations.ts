import en from "@/translations/en.json"

type TranslationValue = string | string[] | Record<string, unknown>

function getNestedValue(
  obj: Record<string, unknown>,
  path: string
): TranslationValue | undefined {
  const keys = path.split(".")
  let current: unknown = obj

  for (const key of keys) {
    if (
      current &&
      typeof current === "object" &&
      key in current &&
      current !== null
    ) {
      current = (current as Record<string, unknown>)[key]
    } else {
      return undefined
    }
  }

  return current as TranslationValue | undefined
}

export function t(key: string): string | string[] {
  const value = getNestedValue(en, key)
  if (typeof value === "string") {
    return value
  }
  if (Array.isArray(value)) {
    return value
  }
  console.warn(`Translation key not found: ${key}`)
  return key
}

