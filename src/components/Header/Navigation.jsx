export default function Navigation() {
    const navItems = [
        { id: 1, label: "Dashboard"},
        { id: 2, label: "Home" },
        { id: 3, label: "Support" },
        { id: 4, label: "About" },
        { id: 5, label: "News" }
    ];

    return (
        <nav className="flex items-center gap-5">
            {navItems.map((item) => (
                <button
                    key={item.id}
                    className={`text-sm font-medium text-[#606B80] hover:text-gray-900 cursor-pointer`}
                >
                    {item.label}
                </button>
            ))}
        </nav>
    );
}