import { camelCaseToWords } from "../ui/camelCaseToWords";

export function enumToRecord<T>(t: Record<string | number, string | number>) {
    return Object.fromEntries(
        Object.entries(t)
            .filter(([key, v]) => typeof key === "string")
            .map(([key, v]) => [camelCaseToWords(key.toLowerCase()), v as number])
    )
}