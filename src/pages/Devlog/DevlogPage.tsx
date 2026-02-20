import { useState } from "react";
import { DevlogEntry } from "../../components/DevlogEntry";
import { devlogEntries } from "../../pages/Devlog/DevlogData";
import { useEffect } from "react";
import { eventBus } from "../../utils/eventBus";

export default function DevlogPage() {

    const [filter, setFilter] = useState<string | null>(null);

    // get only unique tags
    const allTags = Array.from(
        new Set(
            devlogEntries.flatMap((entry) => entry.tags)
        )
    );

    const filteredEntries = filter
        ? devlogEntries.filter((entry) => entry.tags.includes(filter)) // filter by tag
        : devlogEntries; // if no filter, show all entries




    // event listener for tag presses in devlog posts
    const TagListener = () => {
        useEffect(() => {
            const handleTagPressed = (tag: string) => {
                setFilter(tag);
            };

            eventBus.on("tag_pressed", handleTagPressed);

            return () => {
                eventBus.off("tag_pressed");
            };
        },
        []);

        return null
    };


    return (
        <div>
            <h1 className="text-4xl font-bold mb-8">Devlog</h1>

            {/* filter buttons */}
            <div className="flex flex-wrap gap-2 mb-8">

                {/* show all button */}
                <button
                    className={`px-4 py-2 rounded-lg ${
                        filter === null ? "bg-gray-700" : "bg-gray-800"
                    }`}
                    onClick={() => setFilter(null)}
                >
                    All
                </button>

                {/* filter buttons */}
                {allTags.map((tag) => (
                    <button
                        key={tag}
                        className={`px-4 py-2 rounded-lg ${
                            filter === tag ? "bg-gray-700" : "bg-gray-800"
                        }`}
                        onClick={() => setFilter(tag)}
                    >
                        {tag}
                    </button>
                ))}
            </div>


            {/* entries */}
            {filteredEntries.map((entry) => (
                <DevlogEntry key={entry.id} entry={entry} />
            ))}

            {/* event listener */}
            <TagListener />
            
        </div>
    );
}