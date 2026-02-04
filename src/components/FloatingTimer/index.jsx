import { useEffect, useState } from "react";
import {
    Play,
    Pause,
    X,
    Flag,
    MessageSquare,
    Cloud,
    Link2,
    CircleCheck
} from "lucide-react";

export default function FloatingTimer() {
    const [open, setOpen] = useState(false);
    const [running, setRunning] = useState(false);
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        if (!running) return;

        const interval = setInterval(() => {
            setSeconds(prev => prev + 1);
        }, 1000);

        return () => clearInterval(interval);
    }, [running]);

    const formatTime = (sec) => {
        const m = String(Math.floor(sec / 60)).padStart(2, "0");
        const s = String(sec % 60).padStart(2, "0");
        return `${m}:${s}`;
    };

    return (
        <>
            {/* Floating Button */}
            {!open && (
                <button
                    onClick={() => setOpen(true)}
                    className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg hover:bg-blue-700"
                >
                    <Play size={22} />
                </button>
            )}

            {open && (
                <div className="fixed bottom-6 right-6 w-[360px] bg-white rounded-xl shadow-xl border border-gray-200">

                    <div className="flex items-center justify-between px-5 py-4">
                        <div className="flex items-center gap-3">
                            <span className="w-2 h-2 bg-orange-500 rounded-full" />
                            <span className="font-medium text-gray-800">
                                Development Apps
                            </span>
                            <Link2 size={16} className="text-[#98A1B3] flex mt-[4px] items-center"/>
                        </div>
                        <button onClick={() => setOpen(false)}>
                            <X size={18} className="text-gray-400 hover:text-gray-600" />
                        </button>
                    </div>


                    <div className="px-5 mb-[16px] space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                            <div className="flex items-center gap-2 font-medium text-[#606B80]">
                                <CircleCheck size={16} />
                                <span>4 Subtasks</span>
                            </div>
                            <div className="flex items-center gap-2 font-medium text-[#606B80]">
                                <Flag size={16} />
                                <span>Priority Enabled</span>
                            </div>
                            <div className="flex items-center gap-2 font-medium text-[#606B80]">
                                <Cloud size={16} />
                                <span>3 Files</span>
                            </div>
                            <div className="flex items-center gap-2 font-medium text-[#606B80]">
                                <MessageSquare size={16} />
                                <span>7 Comments</span>
                            </div>
                        </div>


                        <div className="flex items-center gap-3">
                            <img
                                src="/image/avatar8.jpg"
                                alt="avatar"
                                className="w-8 h-8 rounded-full object-cover"
                            />
                            <span className="text-sm font-medium text-[#606B80]">
                                Tyler Norman
                            </span>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between px-5 py-4 border-t border-[#DADEE6]">
                        {/* Dates */}
                        <div className="flex gap-[16px] text-xs text-gray-500">
                            <div>
                                <span className="uppercase font-medium text-gray-400">
                                    Start Date
                                </span>
                                <div className="text-[#475166] text-[12px] mt-[6px] font-bold">
                                    Sep 3, 9:00 pm
                                </div>
                            </div>
                            <div className="">
                                <span className="uppercase font-semibold mb-[10px] text-gray-400">
                                    Due Date
                                </span>
                                <div className="text-[#475166] text-[12px] mt-[6px] font-bold">
                                    Sep 4, 9:00 pm
                                </div>
                            </div>
                        </div>


                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setRunning(!running)}
                                className="w-[38px] h-[38px] rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700"
                            >
                                {running ? <Pause size={20} /> : <Play size={20} />}
                            </button>
                            <span className="font-medium text-gray-700">
                                {formatTime(seconds)}
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
