
import { mediaItems, ScreenshotsPragraph } from '../../components/ScreenshotsPragraph';


export default function ScreenshotsPage() {

    return (
        <>
            <h1 className="text-4xl font-bold mb-8 text-center">Screenshots</h1>
            {mediaItems.map((_item, index) => (
                <ScreenshotsPragraph key={index} index={index} />
            ))}
        </>
    );
}