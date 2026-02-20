import { useRef } from 'react';

export default function GamePlayer() {
    const iframeRef = useRef<HTMLIFrameElement>(null);

    return (
        <div className="w-full max-w-4xl mx-auto">

            {/* game container, where game window is */}
            <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden border-2 border-gray-700">
                <iframe
                    ref={iframeRef}
                    src="/game/basic_rogue.html"
                    className="absolute inset-0 w-full h-full"
                    title="Game Demo"
                    allow="autoplay; fullscreen"
                />
            </div>

            {/* Controls */}
            <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
                <button
                    onClick={() => iframeRef.current?.requestFullscreen()}
                    className="bg-game-primary hover:bg-game-primary-dark text-white px-6 py-3 rounded-lg font-bold transition-colors shadow-lg"
                >
                    Fullscreen Mode
                </button>
                
                <button
                    onClick={() => window.location.reload()}
                    className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-bold transition-colors shadow-lg"
                >
                    Restart Game
                </button>
            </div>
        </div>
    );
}