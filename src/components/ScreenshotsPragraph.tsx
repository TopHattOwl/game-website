import { getAssetUrl } from "../utils/assetImporter";

export type MediaItem = {
        type: 'image' | 'gif';
        title: string;
        url: string;
        description: string;
        caption?: string;
};

export const mediaItems: MediaItem[] = [
    {
        type: 'image',
        url: getAssetUrl('dungeon.png'),
        title: 'Placeholder 1',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean blandit, magna eget pellentesque aliquet, tortor nisl ornare nibh, ut dignissim justo eros eu elit. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Vestibulum ac odio felis. Aliquam ac blandit odio, ultrices efficitur odio. In non enim vitae nisl pellentesque fringilla sed nec mauris. Integer lobortis dolor in mi vestibulum congue. Nulla euismod ligula quis gravida elementum.',
        caption: 'Combat scene showing player character fighting a boss'
    },
    {
        type: 'image',
        url: getAssetUrl('placeholder1.png'),
        title: 'Placeholder 2',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean blandit, magna eget pellentesque aliquet, tortor nisl ornare nibh, ut dignissim justo eros eu elit. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Vestibulum ac odio felis. Aliquam ac blandit odio, ultrices efficitur odio. In non enim vitae nisl pellentesque fringilla sed nec mauris.',
        caption: 'Character exploring a forest environment'
    },
    {
        type: 'image',
        url: getAssetUrl('wilderness.png'),
        title: 'Placeholder 3',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean blandit, magna eget pellentesque aliquet, tortor nisl ornare nibh, ut dignissim justo eros eu elit. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Vestibulum ac odio felis. Aliquam ac blandit odio, ultrices efficitur odio. In non enim vitae nisl pellentesque fringilla sed nec mauris. Integer lobortis dolor in mi vestibulum congue. Nulla euismod ligula quis gravida elementum. ',
        caption: 'Character customization screen showing various options'
    },
]


interface ScreenshotsParagraphProps {
    index: number;
}


export function ScreenshotsPragraph({ index }: ScreenshotsParagraphProps) {

    const item = mediaItems[index];
    const isEven = index % 2 === 0;


    return (
        <div className={`py-12 ${index > 0 ? 'border-t border-gray-700' : ''}`}>
            <div className={`flex flex-col gap-8 md:gap-12 ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}>
    
                {/* Text Content */}
                <div className="md:w-1/2 flex flex-col justify-center">
                    <h2 className="text-2xl md:text-3xl font-bold text-game-accent mb-4">
                        {item.title}
                    </h2>
                    <p className="text-gray-300 text-lg leading-relaxed">
                        {item.description}
                    </p>
                    {item.caption && (
                        <p className="mt-4 text-gray-500 text-sm italic">
                            {item.caption}
                        </p>
                    )}
                </div>
        
                {/* Media Content */}
                <div className="md:w-1/2 flex justify-center">
                    <div className="rounded-xl overflow-hidden shadow-lg border-2 border-gray-700 bg-gray-900/50">
                        {item.type === 'gif' ? (
                            <video 
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-auto max-h-[400px] object-contain"
                            >
                                <source src={item.url} type="video/mp4" />
                                    Your browser does not support the video tag.
                            </video>
                        ) : (
                            <img
                                src={item.url}
                                alt={item.caption || item.title}
                                className="w-full h-auto max-h-[400px] object-contain"
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>
  );
}