/**
 * URL of a file in public/images. Uses the site's base path, so images load whether the site
 * runs at the root of a domain or in a sub-folder (like GitHub Pages: /julie-newpathcoaching/).
 */
export const img = (name: string) => `${import.meta.env.BASE_URL}images/${name}`;
