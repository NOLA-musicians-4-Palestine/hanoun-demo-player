// Everything under public/ must be referenced through this. A bare "/img/x"
// resolves against the domain root, which is wrong when the site is served
// from a repo subpath. BASE_URL always ends in "/".
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`
