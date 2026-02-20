import type { MediaItem } from  "../../types/mediaItem";
import { getAssetUrl } from "../../utils/assetImporter";

export type DevlogEntry = {
    id: string;
    date: string;
    title: string;
    content: string[];
    media?: MediaItem[];
    tags: string[];
};


export const devlogEntries: DevlogEntry[] = [

    // _______
    {
        id: "3",
        date: "2025-06-16",
        title: "Placeholder title 3",
        content: [
            "This is the third test Devlog entry.",
            "It should have a date, title, content and tags.",
            "It also might have media."
        ],
        tags: ["combat", "ai"]
    },
    // _______
    {
        id: "2",
        date: "2025-06-07",
        title: "Placeholder title 2",
        content: [
            "This is the second test Devlog entry.",
            "thus should be bellow first.",
            "It also should have images."
        ],
        media: [
            {
                type: "image",
                title: "Placeholder image 1",
                url: getAssetUrl('world_map.png'),
            },
            {
                type: "image",
                title: "Placeholder image 2",
                url: getAssetUrl('dungeon.png'),
            }
        ],
        tags: ["ai", "spells"]
    },
    // _______
    {
        id: "1",
        date: "2025-05-01",
        title: "Placeholder title 1",
        content: [
            "This is the first test Devlog entry.",
            "It should have a date, title, content and tags.",
            "It also might have media."
        ],
        tags: ["combat", "inventory"]
    },
    // _______

];