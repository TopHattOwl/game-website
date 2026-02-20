const assetImports = import.meta.glob(
    '/src/assets/img/*.{png,jpg,jpeg,gif,webp}',
    { eager: true, as: 'url' }
);

export function getAssetUrl(path: string): string {
    const key = `/src/assets/img/${path.split('/').pop()}`;
    return assetImports[key] as string;
}