import { useEffect, useState } from "react";
import { ThemeProvider } from "./components/ThemeContext";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import MainContent from "./components/MainContent";
import FloatingTimer from "./components/FloatingTimer";
import { initialTasks } from "./data/tasks";

export default function App() {
    const [tasks, setTasks] = useState(initialTasks);
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        const root = document.documentElement;
        if (darkMode) {
            root.classList.add("dark");
        } else {
            root.classList.remove("dark");
        }
    }, [darkMode]);

    const addTask = (column) => {
        setTasks(prev => ({
            ...prev,
            [column]: [
                ...prev[column],
                {
                    id: Date.now(),
                    title: "New Task",
                    space: "Space Tasks 2",
                    assignees: []
                }
            ]
        }));
    };

    return (
        <ThemeProvider>
            <div className="h-screen bg-white flex flex-col dark:bg-slate-900 transition-colors duration-200">
                <Header className="bg-white " />

                <div className="flex bg-white  flex-1 overflow-hidden transition-colors duration-200">
                    <Sidebar
                        darkMode={darkMode}
                        setDarkMode={setDarkMode}
                    />

                    <MainContent
                        tasks={tasks}
                        onAdd={addTask}
                    />
                    <div className="h-screen bg-gray-50 ">
                        <FloatingTimer />
                    </div>
                </div>
            </div>
        </ThemeProvider>
    );
}