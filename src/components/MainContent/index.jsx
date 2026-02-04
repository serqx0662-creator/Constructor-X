import ContentHeader from "../ContentHeader";
import Board from "../Board";

export default function MainContent({ tasks, onAdd, onSelect }) {
    return (
        <div className="flex-1 flex bg-[#F7F8FA]  flex-col overflow-hidden">
            <ContentHeader />
            <div className="flex-1 overflow-auto p-6">
                <Board
                    tasks={tasks}
                    onAdd={onAdd}
                    onSelect={onSelect}
                />
            </div>
        </div>
    );
}