import { useState } from "react";
import {Search} from "lucide-react";

export default function SearchBar() {
    const [search, setSearch] = useState("");

    return (
        <div className="relative w-full max-w-[350px]">
            <div className="absolute left-3 top-[15px] w-[12px] h-[12px] transform -translate-y-1/2 text-gray-400">
                <Search/>
            </div>
            <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-4 py-2 pl-10 rounded-lg bg-white border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Search"
            />
        </div>
    );
}