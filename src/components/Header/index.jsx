import Logo from "./Logo";
import Navigation from "./Navigation";
import SearchBar from "./SearchBar";
import HeaderActions from "./HeaderActions";

export default function Header() {
    return (
        <header className="h-16 bg-[#F7F8FA] border-b border-[#DADEE6] flex items-center px-6">
            <div className="flex items-center gap-8">
                <Logo />
                <Navigation />
            </div>

            <div className="flex-1 flex justify-center">
                <SearchBar />
            </div>

            <HeaderActions />
        </header>
    );
}