import { useState } from "react";
import {Bell, CircleQuestionMark, LogOut, Settings, Settings2, Star, UserRound} from "lucide-react";

export default function HeaderActions() {
    const [notificationOpen, setNotificationOpen] = useState(false);
    const [avatarOpen, setAvatarOpen] = useState(false);
    const [hasNotifications, setHasNotifications] = useState(true);

    return (
        <div className="flex items-center  gap-4">
            <div className="relative">
                <button
                    onClick={() => setNotificationOpen(!notificationOpen)}
                    className="p-2 rounded-full transition-[0.3s] text-[#7A8499] hover:bg-gray-100 relative"
                    title="Notifications"
                >
                    <span className="text-xl"><Bell className="w-[20px] h-[20px]"/></span>
                    {hasNotifications && (
                        <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                    )}
                </button>

                {notificationOpen && (
                    <div className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-lg border border-[#DADEE6] w-64 py-2 z-10">
                        <div className="px-4 py-2 border-b border-[#DADEE6] flex justify-between">
                            <span className="font-medium">Notifications</span>
                            <button
                                className="cursor-pointer transition-[0.3s] text-blue-500 hover:text-blue-400 text-sm"
                                onClick={() => setHasNotifications(false)}
                            >
                                Mark all read
                            </button>
                        </div>
                        <div className="max-h-64 overflow-y-auto">
                            <div className="px-4 py-3 transition-[0.3s] hover:bg-gray-50 border-b border-[#DADEE6]">
                                <p className="text-sm">New task assigned to you</p>
                                <p className="text-xs text-gray-500">2 hours ago</p>
                            </div>
                            <div className="px-4 py-3 transition-[0.3s] hover:bg-gray-50 border-b border-[#DADEE6]">
                                <p className="text-sm">Project deadline approaching</p>
                                <p className="text-xs text-gray-500">1 day ago</p>
                            </div>
                            <div className="px-4 py-3 transition-[0.3s] hover:bg-gray-50">
                                <p className="text-sm">Team meeting in 30 minutes</p>
                                <p className="text-xs text-gray-500">Just now</p>
                            </div>
                        </div>
                        <button className="w-full cursor-pointer text-center border-t border-[#DADEE6] transition-[0.3s] text-blue-500 hover:text-blue-400 text-sm py-2">
                            View all
                        </button>
                    </div>
                )}
            </div>

            <button
                className="p-2 transition-[0.3s] rounded-full text-[#7A8499] hover:bg-gray-100"
                title="Support"
            >
                <span className="text-xl"> <CircleQuestionMark className="w-[20px] h-[20px]"/> </span>
            </button>

            <button
                className="p-2 rounded-full  text-[#7A8499] hover:bg-gray-100"
                title="Settings"
            >
                <span className="text-xl"><Settings className="w-[20px] h-[20px]"/></span>
            </button>

            <button
                className="flex gap-2 px-4 py-2 bg-[#2563EB] transition-[0.3s] text-white rounded-lg hover:opacity-90 font-medium text-sm"
            >
                <Star className="w-[20px] h-[20px]" />
                Upgrade
            </button>

            <div className="relative">
                <button
                    onClick={() => setAvatarOpen(!avatarOpen)}
                    className="flex items-center gap-2 rounded-lg p-1"
                >
                    <div className="w-[36px] h-[36px] transition-[0.3s] border border-blue-600/20 bg-blue-600/10 hover:bg-blue-600/20  rounded-full flex items-center justify-center">
                        <span className="text-blue-600 text-[12px] font-bold">MH</span>
                    </div>
                </button>

                {avatarOpen && (
                    <div className="absolute right-0 top-full mt-2 border border-[#DADEE6] bg-white rounded-lg shadow-lg  w-[250px] py-2 z-10">
                        <div className="px-4 py-2 border-b border-[#DADEE6]">
                            <p className="font-medium">Michal Hazard</p>
                            <p className="text-sm text-gray-500">michalhazard888@example.com</p>
                        </div>
                        <button className="flex transition-[0.3s] w-full text-left px-4 py-2 gap-2 hover:bg-gray-50">
                            <UserRound className="w-[18px] h-[18px] mt-[2px] text-gray-700 "/> Profile
                        </button>
                        <button className="flex transition-[0.3s] w-full text-left px-4 py-2 gap-2 hover:bg-gray-50">
                            <Settings className="w-[18px] h-[18px] mt-[2px] text-gray-700"/> Settings
                        </button>
                        <button className="flex transition-[0.3s] w-full text-left px-4 py-2 gap-2 hover:bg-gray-50">
                            <Settings2 className="w-[18px] h-[18px] mt-[2px] text-gray-700"/> Preferences
                        </button>
                        <button className="flex transition-[0.3s] w-full text-left px-4 py-2 gap-2 hover:bg-gray-50 text-red-500">
                            <LogOut className="w-[18px] h-[18px] mt-[2px] text-red-500"/> Logout
                        </button>
                    </div>
                )}
            </div>

        </div>
    );
}