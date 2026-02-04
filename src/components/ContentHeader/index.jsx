import { useState } from "react";
import { Search, List, Layout, Calendar, TextAlignJustify, Activity } from "lucide-react";

export default function ContentHeader() {
    const [activeTab, setActiveTab] = useState("boards");

    const tabs = [
        { id: "list", label: "List Tasks", icon: <List size={18} /> },
        { id: "boards", label: "Boards", icon: <Layout size={18} /> },
        { id: "calendar", label: "Calendar", icon: <Calendar size={18} /> },
        { id: "timeline", label: "TimeLine", icon: <TextAlignJustify size={18} /> },
        { id: "activity", label: "Activity", icon: <Activity size={18} /> }
    ];

    const handleTabClick = (tabId) => {
        setActiveTab(tabId);
    };

    return (
        <div className="h-16 bg-[#F7F8FA] border-b border-[#DADEE6] px-6 flex items-center justify-between">
            <div className="flex items-center gap-1">
                {tabs.map(tab => (
                    <button
                        onClick={() => handleTabClick(tab.id)}
                        key={tab.id}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                            activeTab === tab.id
                                ? 'border border-blue-500 bg-white text-blue-600 shadow-sm'
                                : 'border border-transparent text-gray-600 hover:bg-white hover:text-gray-800 hover:border-gray-200'
                        }`}
                    >
                        <span className={activeTab === tab.id ? 'text-blue-600' : 'text-gray-500'}>
                            {tab.icon}
                        </span>
                        <span className="text-sm font-medium">{tab.label}</span>
                    </button>
                ))}
            </div>

            <div className="flex items-center gap-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search Tasks"
                        className="pl-10 pr-4 py-2 bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
                    />
                </div>
            </div>
        </div>
    );
}