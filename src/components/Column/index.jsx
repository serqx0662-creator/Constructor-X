import { MoreHorizontal, Plus } from "lucide-react";
import TaskCard from "../TaskCard";

export default function Column({ title, name, tasks, color, onAdd }) {
    return (
        <div className="w-[280px] flex-shrink-0">
            {/* HEADER */}
            <div className="bg-white rounded-lg px-3 py-2 flex items-center justify-between border border-[#DADEE6]">
                <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded border ${color}`} />
                    <span className="font-semibold text-[12px] text-[#606B80]">{title}</span>
                    <span className="text-xs border border-[#DADEE6] px-1.5 py-0.5 rounded-full">
            {tasks.length}
          </span>
                </div>

                <div className="flex items-center gap-2 text-[#606B80]">
                    <MoreHorizontal size={16} />
                    <Plus size={16} onClick={() => onAdd(name)} className="cursor-pointer" />
                </div>
            </div>

            {/* TASKS */}
            <div className="mt-3 space-y-3">
                {tasks.map(task => (
                    <TaskCard key={task.id} task={task} />
                ))}
            </div>
        </div>
    );
}
