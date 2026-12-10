import type { FaqItem } from "@/shared/seo/jsonLd";

const isFaqItem = (value: unknown): value is FaqItem =>
    typeof value === "object" &&
    value !== null &&
    typeof (value as Record<string, unknown>).question === "string" &&
    typeof (value as Record<string, unknown>).answer === "string";

/**
 * `t('faq.items', { returnObjects: true })` devuelve `unknown` para TypeScript:
 * se valida aquí para que la UI y el JSON-LD reciban siempre `FaqItem[]`.
 */
export const toFaqItems = (value: unknown): FaqItem[] =>
    Array.isArray(value) ? value.filter(isFaqItem) : [];
