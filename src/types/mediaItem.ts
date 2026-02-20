export type MediaItem = {
    type: 'image' | 'gif';
    title: string;
    url: string;
    description?: string;
    caption?: string;
};