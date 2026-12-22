// Adds the site base path to an image path from the data files.
export const img = (path) => `${import.meta.env.BASE_URL}${path}`;
