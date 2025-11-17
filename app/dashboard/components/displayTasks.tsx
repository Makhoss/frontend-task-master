import type { TaskParams, UserLogged } from "~/types";
import { TaskItem } from "./taskItem";
import { useEffect, useState } from "react";
import { baseUrl } from "~/utils/constante";
import { getTokenFromStorage } from "~/utils/getUserLogged";

export const DisplayTask = ({ user }: { user?: UserLogged | null }) => {
  const [tasks, setTasks] = useState<TaskParams[]>([]);

  useEffect(() => {
    if (!user) return;

    fetch(`${baseUrl}/tasks`, {
      headers: { Authorization: `Bearer ${getTokenFromStorage()}` },
    })
      .then((response) => response.json())
      .then((data) => setTasks(data))
      .catch((err) => console.error("Erreur récupération tâches :", err));
  }, [user]);

  return (
    <div className="bg-gray-100 p-10 h-full">
      <div className="bg-white p-8 rounded shadow-md w-full">
        <h1 className="text-xl my-10 text-center uppercase">Liste des tâches</h1>
        <div className="flex flex-wrap justify-center gap-4">
          {tasks.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </div>
      </div>
    </div>
  );
};
