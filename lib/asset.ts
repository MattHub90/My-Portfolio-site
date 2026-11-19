/**
 * Turns a path to a file in /public (e.g. "/images/profile.jpg") into the
 * path the browser should load. Normally they're the same; in the static
 * WAMP build the site lives in a sub-folder, so it becomes "/portfolio/images/profile.jpg".
 *
 * Use it for images and file links. Links between pages (<Link href="/#about">)
 * don't need it — Next.js adds the sub-folder to those itself.
 */
export function asset(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
