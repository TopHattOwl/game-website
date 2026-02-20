import { eventBus } from "../utils/eventBus";
import type { DevlogEntry } from "../pages/Devlog/DevlogData";

export function DevlogEntry({ entry }: { entry: DevlogEntry }) {

    return (
        <article className="bg-gray-800/50 rounded-xl p-6 md:p-8 mb-12 shadow-lg border border-gray-700">
            {/* header */}
            <header className="mb-6">
                <h2 className = "text-2xl font-bold mb-2">
                    {entry.title}
                </h2>
                <time className="block text-sm text-gray-400 italic">
                    {entry.date}
                </time>
            </header>


            {/* tags */}
            <div>
                {entry.tags.map((tag) => (
                    <span 
                        key={tag}
                        className="bg-gray-700 inline-block px-3 py-1 rounded font-mono mr-2 mb-2"
                        onClick={() => eventBus.emit('tag_pressed', tag)}
                        role="button"
                        tabIndex={0}
                    >
                        {tag}
                    </span>
                ))}
            </div>
            

            {/* content & media */}
            <div className="mt-6 grid grid-cols-2">
            
                {/* content */}
                <div className="mt-6 justify-self-start">
                    {entry.content.map((paragraph, index) => (
                        <p key={index} className="mb-4">
                            {paragraph}
                        </p>
                    ))}
                </div>

                
                {/* media if not empty */}
                {entry.media && entry.media.length > 0 && (
                    <div className="mt-6 justify-self-end max-w-2xl">
                        {entry.media.map((mediaItem, index) => (
                            <div key={index} className="mb-4">

                                {mediaItem.type === 'image' ? (
                                    <img src={mediaItem.url} alt={mediaItem.title} className="w-full h-auto" />
                                ) : (
                                    <video autoPlay loop muted className="w-full">
                                        <source src={mediaItem.url} type="video/mp4" />
                                    </video>
                                )}

                            </div>
                        ))}
                    </div>
                )}
            </div>
        </article>
    );
}