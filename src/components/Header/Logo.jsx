export default function Logo() {
    return (
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">CX</span>
            </div>
            <span className="text-xl font-bold hidden md:block">Constructor X</span>
        </div>
    );
}