"use client";

import { usePathname } from "next/navigation";
import { localeOf, type Locale } from "./i18n";

/** Мова поточної сторінки для клієнтських компонентів. */
export const useLocale = (): Locale => localeOf(usePathname());
