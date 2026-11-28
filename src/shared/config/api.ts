export type ImportSource = {
    id: string;
    title: string;
    url: string;
};

export const PHOTOS_SOURCE: ImportSource = {
    id: 'photos',
    title: 'jsonplaceholder.typicode.com/photos',
    url: 'https://jsonplaceholder.typicode.com/photos',
};
