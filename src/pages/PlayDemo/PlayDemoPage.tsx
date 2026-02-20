import GamePlayer from '../../components/GamePlayer';

export default function PlayDemoPage() {

    const controls = [
        ['Numpad', 'Movement'],
        ['Tab', 'Inventory'],
        ['-', 'Enter/exit world map'],
        ['Shift', 'Stance change'],
        ['1', "Test spell casting"]
    ];

    return (
        <div className="container mx-auto px-4 py-8">

            {/* header */}
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold mb-2">Play Game Demo</h1>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    Play the game directly in your browser
                </p>
            </div>
          
            <GamePlayer />
          
            {/* controls guide */}
            <div className="mt-12 max-w-3xl mx-auto">
                <h2 className="text-2xl font-bold mb-4">Controls Guide</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {controls.map(([key, action]) => (
                        <div key={key} className="bg-gray-800 p-4 rounded-lg text-center">
                            <div className="bg-gray-700 inline-block px-3 py-1 font-mono mb-2">
                                {key}
                            </div>
                            <p>
                                {action}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}