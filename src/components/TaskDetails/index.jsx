import {
    X,
    Clock,
    Paperclip,
    MessageSquare,
    Flag,
    Save
} from "lucide-react";

export default function TaskDetails({ task, onClose }) {
    if (!task) return null;

    return (
        <div className="w-[380px] bg-white border-l border-gray-200 p-6 flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-800">
                    Task details
                </h3>
                <button
                    onClick={onClose}
                    className="p-1 rounded hover:bg-gray-100"
                >
                    <X size={20} className="text-gray-500" />
                </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
                {/* Title */}
                <h4 className="text-base font-medium text-gray-900 mb-3">
                    {task.title}
                </h4>

                {/* Space + days (optional) */}
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
                    <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs">
                        {task.space}
                    </span>

                    {task.days && (
                        <div className="flex items-center gap-1">
                            <Clock size={14} />
                            <span>{task.days} Days Left</span>
                        </div>
                    )}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 mb-8">
                    {task.subtasks && (
                        <div className="bg-gray-50 p-3 rounded-lg text-sm text-gray-600">
                            ✔ {task.subtasks} Subtasks
                        </div>
                    )}

                    {task.priority && (
                        <div className="bg-gray-50 p-3 rounded-lg flex items-center gap-2 text-sm text-gray-600">
                            <Flag size={14} className="text-red-500" />
                            High Priority
                        </div>
                    )}

                    {task.files && (
                        <div className="bg-gray-50 p-3 rounded-lg flex items-center gap-2 text-sm text-gray-600">
                            <Paperclip size={14} />
                            {task.files} Files
                        </div>
                    )}

                    {task.comments && (
                        <div className="bg-gray-50 p-3 rounded-lg flex items-center gap-2 text-sm text-gray-600">
                            <MessageSquare size={14} />
                            {task.comments} Comments
                        </div>
                    )}
                </div>

                {/* Assignees (AVATARS ONLY) */}
                {task.assignees?.length > 0 && (
                    <div className="mb-8">
                        <h5 className="text-sm font-medium text-gray-700 mb-3">
                            ASSIGNED TO
                        </h5>

                        <div className="flex items-center gap-2">
                            {task.assignees.map((user, index) => (
                                <img
                                    key={index}
                                    src={user.avatar}
                                    alt="avatar"
                                    className="w-9 h-9 rounded-full object-cover border border-gray-200"
                                />
                            ))}
                        </div>
                    </div>
                )}

                {/* Importance */}
                {task.priority && (
                    <div className="mb-6">
                        <h5 className="text-sm font-medium text-gray-700 mb-3">
                            IMPORTANCE
                        </h5>

                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center">
                                <Flag size={14} className="text-red-500" />
                            </div>
                            High Priority
                        </div>
                    </div>
                )}
            </div>

            {/* Save */}
            <button className="mt-6 w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center justify-center gap-2 font-medium">
                <Save size={18} />
                Save
            </button>
        </div>
    );
}
