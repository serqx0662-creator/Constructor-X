import { useState } from "react";
import {
    ChevronUp,
    ChevronDown,
    Home,
    Folder,
    FileText,
    Paperclip,
    MessageSquare,
    Users,
    Calendar,
    Book,
    Briefcase,
    Smartphone,
    Settings,
    Globe,
    Moon,
    Sun,
    GraduationCap,
    HelpCircle,
    Headphones,
    Phone,
    Mail,
    Instagram,
    Send,
    Youtube,
} from "lucide-react";

export default function Sidebar({darkMode, setDarkMode}) {
    const [collapsedSections, setCollapsedSections] = useState({
        Navigate: false,
        More: false,
        Links: false
    });
    const [activeItem, setActiveItem] = useState("Dashboard");
    const [nightMode, setNightMode] = useState(false);

    const navigateItems = [
        { name: "Dashboard", icon: <Home size={16} /> },
        { name: "Projects", icon: <Folder size={16} /> },
        { name: "Notes", icon: <FileText size={16} /> },
        { name: "Files", icon: <Paperclip size={16} /> },
        { name: "Chats", icon: <MessageSquare size={16} /> },
        { name: "Mail", icon: <Mail size={16} /> },
        { name: "Users", icon: <Users size={16} /> },
        { name: "Calendar", icon: <Calendar size={16} /> },
        { name: "Knowledge Base", icon: <Book size={16} /> },
        { name: "Clients", icon: <Briefcase size={16} /> },
        { name: "Messenger", icon: <Smartphone size={16} /> }
    ];

    const moreItems = [
        { name: "Settings", icon: <Settings size={16} /> },
        { name: "Language", icon: <Globe size={16} /> },
        { name: "Night Mode", icon: darkMode ? <Sun size={16} /> : <Moon size={16} /> },
        { name: "Learn", icon: <GraduationCap size={16} /> },
        { name: "Help Center", icon: <HelpCircle size={16} /> },
        { name: "Support", icon: <Headphones size={16} /> }
    ];

    const socialIcons = [
        { icon: <Phone size={16} />, label: "Facebook", color: "hover:bg-blue-100" },
        { icon: <Mail size={16} />, label: "Twitter", color: "hover:bg-sky-100" },
        { icon: <Instagram size={16} />, label: "Instagram", color: "hover:bg-pink-100" },
        { icon: <Send size={16} />, label: "LinkedIn", color: "hover:bg-blue-100" },
        { icon: <Youtube size={16} />, label: "YouTube", color: "hover:bg-red-100" }
    ];

    const toggleSection = (section) => {
        setCollapsedSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    };

    return (
        <aside className="w-[300px] p-[16px] bg-[#F7F8FA]  border-r border-[#DADEE6] flex flex-col h-full">

            <div className="flex p-[8px] border justify-between border-[#DADEE6] rounded-lg">
                <div className="flex items-center gap-3 ">
                    <div className="flex items-center justify-center">
                        <img src="/public/image/avatar.jpg" alt="avatar" className="w-10 h-10 rounded-lg onError={(e) => {
                                e.target.style.display = 'none';
                            }}" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-800">John Smith</h3>
                        <p className="text-sm text-gray-500">johnsmith@gmail.com</p>
                    </div>
                </div>
                <button className="ww-full transition-all flex cursor-pointer rounded-full items-center px-3 py-3 hover:bg-gray-50">
                    <ChevronDown size={16} className="text-gray-400" />
                </button>
            </div>

            {/* Navigation Sections */}
            <div className="flex-1 overflow-y-auto px-[6px] py-4
            [&::-webkit-scrollbar]:w-2
            [&::-webkit-scrollbar-track]:bg-transparent
            [&::-webkit-scrollbar-thumb]:bg-transparent
            [&::-webkit-scrollbar-thumb]:rounded-full
            hover:[&::-webkit-scrollbar-thumb]:bg-gray-300">
                {/* Navigate Section */}
                <div className="mb-6">
                    <button
                        onClick={() => toggleSection("Navigate")}
                        className="w-full transition-all flex items-center justify-between px-3 py-3 hover:bg-gray-50"
                    >
                        <span className="text-sm font-semibold text-gray-700">Navigate</span>
                        {collapsedSections.Navigate ?
                            <ChevronDown size={16} className="text-gray-400" /> :
                            <ChevronUp size={16} className="text-gray-400" />
                        }
                    </button>

                    {!collapsedSections.Navigate && (
                        <nav className="space-y-1 mt-1">
                            {navigateItems.map((item) => (
                                <button
                                    key={item.name}
                                    onClick={() => setActiveItem(item.name)}
                                    className={`w-full transition-all flex items-center gap-3 px-3 py-2 text-left rounded-lg ${activeItem === item.name ? 'bg-[#2563EB] text-white [&>svg]:text-white' : 'text-gray-700 hover:bg-white'}`}
                                >
                                    <span className={`${activeItem === item.name ? 'text-white' : 'text-gray-500'}`}>
                                        {item.icon}
                                    </span>
                                    <span className="text-sm flex-1">{item.name}</span>
                                    <ChevronUp size={12} className="text-gray-400 rotate-90" />
                                </button>
                            ))}
                        </nav>
                    )}
                </div>

                {/* More Section */}
                <div className="mb-6">
                    <button
                        onClick={() => toggleSection("More")}
                        className="w-full transition-all flex items-center justify-between px-3 py-3 hover:bg-gray-50"
                    >
                        <span className="text-sm font-semibold text-gray-700">More</span>
                        {collapsedSections.More ?
                            <ChevronDown size={16} className="text-gray-400" /> :
                            <ChevronUp size={16} className="text-gray-400" />
                        }
                    </button>

                    {!collapsedSections.More && (
                        <nav className="space-y-1 mt-1">
                            {moreItems.map((item) => (
                                <button
                                    key={item.name}
                                    onClick={() => {
                                        if (item.name === "Night Mode") {
                                            setNightMode(!nightMode);
                                        }
                                        setActiveItem(item.name);
                                    }}
                                    className={`w-full transition-all flex items-center gap-3 px-3 py-2 text-left rounded-lg ${activeItem === item.name ? 'bg-[#2563EB] text-white [&>svg]:text-white' : 'text-gray-700 hover:bg-white'}`}
                                >
                                   <span className={`${activeItem === item.name ? 'text-white' : 'text-gray-500'}`}>
                                        {item.icon}
                                    </span>
                                    <span className="text-sm flex-1">{item.name}</span>
                                    {item.name === "Night Mode" ? (
                                        <div
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setDarkMode(!darkMode);
                                            }}
                                            className={`w-8 h-4 rounded-full transition-all ${
                                                darkMode ? "bg-blue-500" : "bg-gray-300"
                                            }`}
                                        >
                                            <div
                                                className={`w-3 h-3 bg-white rounded-full transition-all transform mt-0.5 ${
                                                    darkMode ? "translate-x-4" : "translate-x-0.5"
                                                }`}
                                            />
                                        </div>
                                    ) : (
                                        <ChevronUp size={12} className="text-gray-400 rotate-90" />
                                    )}

                                </button>
                            ))}
                        </nav>
                    )}
                </div>

                {/* Links Section */}
                <div className="mb-6">
                    <button
                        onClick={() => toggleSection("Links")}
                        className="w-full transition-all flex items-center justify-between px-3 py-3 hover:bg-gray-50"
                    >
                        <span className="text-sm font-semibold text-gray-700">Links</span>
                        {collapsedSections.Links ?
                            <ChevronDown size={16} className="text-gray-400" /> :
                            <ChevronUp size={16} className="text-gray-400" />
                        }
                    </button>

                    {!collapsedSections.Links && (
                        <div className="space-y-2 px-3 mt-2">
                            <a href="#" className="block text-sm text-blue-600 hover:text-blue-800 hover:underline">
                                Dashboard
                            </a>
                            <a href="#" className="block text-sm text-blue-600 hover:text-blue-800 hover:underline">
                                Projects
                            </a>
                            <a href="#" className="block text-sm text-blue-600 hover:text-blue-800 hover:underline">
                                Documentation
                            </a>
                        </div>
                    )}
                </div>
            </div>

            {/* Feedback Section */}
            <div className="p-3">

                <div className="flex gap-3 border border-[#DADEE6] rounded-lg justify-center mb-4">
                    {socialIcons.map((social, index) => (
                        <a
                            key={index}
                            href="#"
                            className={`w-8 h-8 rounded-full flex items-center justify-center ${social.color} transition-colors text-gray-600`}
                            title={social.label}
                        >
                            {social.icon}
                        </a>
                    ))}
                </div>

            </div>
        </aside>
    );
}