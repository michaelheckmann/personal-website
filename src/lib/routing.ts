import { locales } from "@/i18n/i18n-util";
import { $lang } from "@/i18n/translation";

type Href = "" | "privacy" | "blog" | `blog/${string}`;

/**
 * Adds a trailing slash to a route while preserving its query string or hash.
 * Asset URLs with a file extension are left unchanged.
 *
 * @example
 * ensureTrailingSlash('/about') // returns '/about/'
 * ensureTrailingSlash('/about?query=1') // returns '/about/?query=1'
 */
export const ensureTrailingSlash = (value: string) => {
  const suffixIndex = value.search(/[?#]/);
  const pathname = suffixIndex === -1 ? value : value.slice(0, suffixIndex);
  const suffix = suffixIndex === -1 ? "" : value.slice(suffixIndex);

  if (
    pathname.endsWith("/") ||
    pathname === "" ||
    /\/[^/]+\.[^/]+$/.test(pathname)
  ) {
    return value;
  }

  return `${pathname}/${suffix}`;
};

/**
 * Prepends the current locale to a given href path.
 * @param href - The href path starting with a forward slash
 * @returns A new href path with the current locale prepended
 * @example
 * // if current locale is 'en'
 * getLocalHref('/about') // returns '/en/about'
 */
export const getLocalHref = (href: `/${Href}`) => {
  const locale = $lang.get();
  return ensureTrailingSlash(`/${locale}${href}`);
};

/**
 * Removes the locale prefix from a given path string.
 *
 * @param path - The URL path string that may contain a locale prefix
 * @returns The path string with the locale prefix removed
 *
 * @example
 * ```typescript
 * removeLocaleFromPath('/en/about') // returns '/about'
 * removeLocaleFromPath('/de/contact') // returns '/contact'
 * removeLocaleFromPath('/blog') // returns '/blog'
 * removeLocaleFromPath('de/about') // returns 'about'
 * ```
 */
export const removeLocaleFromPath = (path: string) => {
  // If the path starts with a forward slash, remove the locale prefix
  // /de/about -> /about
  if (path.startsWith("/")) {
    const localesRegex = new RegExp(`^/(${locales.join("|")})`);
    return path.replace(localesRegex, "");
  }

  // If the path does not start with a forward slash, remove the locale prefix
  // Examples: de/about -> about
  const localesRegex = new RegExp(`^(${locales.join("|")})/`);
  return path.replace(localesRegex, "");
};
