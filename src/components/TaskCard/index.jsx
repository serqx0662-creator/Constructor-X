import {Clock, Paperclip, List, X, Flag, AlarmClock} from "lucide-react";

export default function TaskCard({ task }) {
    return (
        <div className="bg-white border border-[#DADEE6] rounded-xl overflow-hidden">

            {task.image && (
                <img
                    src={task.image}
                    alt=""
                    className="w-full h-50 object-cover"
                />
            )}

            <div className="p-4">

                <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-400">{task.space}</span>

                    <div className="flex -space-x-2">
                        {task.assignees?.map((a, i) => (
                            <img
                                key={i}
                                src={a.avatar}
                                className="w-6 h-6 rounded-full"
                            />
                        ))}
                    </div>
                </div>

                <h4 className="flex font-medium mb-3 gap-2">
                    {task.close && (
                        <div className="flex items-center gap-1 text-gray-500 text-sm">
                            <X size={16} />

                            {!task.close && typeof task.days === "number" && (
                                <span>{task.days} Days Left</span>
                            )}
                        </div>

                    )}
                    {task.title}
                </h4>

                <div className="flex items-center gap-4 text-sm text-gray-500">
                    {task.actions && (
                        <div className="flex items-center gap-1">
                            <List size={14} />
                            {task.actions}
                        </div>
                    )}

                    {task.flag && (
                        <div className="flex items-center gap-1">
                            <Flag size={16} />
                            {task.flag}
                        </div>
                    )}

                    {task.files && (
                        <div className="flex items-center gap-1">
                            <Paperclip size={15} />
                            {task.files}
                        </div>
                    )}

                    {task.days && (
                        <div className="flex items-center gap-1 ">
                            <span
                                className={`flex items-center gap-1 ${
                                    task.daysColor ? task.daysColor : "text-gray-500"
                                }`}
                            >
                                <AlarmClock size={16} />
                                {task.days} Days Left
                            </span>
                        </div>
                    )}
                    {task.clock && (
                        <div className="flex items-center gap-1">
                            <Clock size={16} />
                            {task.clock}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
