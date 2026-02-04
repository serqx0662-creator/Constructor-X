import Column from "../Column";

export default function Board({ tasks, onAdd, onSelect }) {
    const columns = [
        { title: "To Do", name: "todo", color: "bg-[#06B6D4] border-[#0891B2]" },
        { title: "InWork", name: "inWork", color: "bg-[#EAB308] border-[#CA8A04]" },
        { title: "Review", name: "review", color: "bg-[#6366F1] border-[#4F46E5]" },
        { title: "Done", name: "done", color: "bg-[#22C55E] border-[#16A34A]" },
    ];

    return (
        <div className="flex gap-6">
            {columns.map(col => (
                <Column
                    key={col.name}
                    color={col.color}
                    title={col.title}
                    name={col.name}
                    tasks={tasks.filter(t => t.status === col.name)}
                    onAdd={onAdd}
                />
            ))}
        </div>
    );
}