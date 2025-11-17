import type { TaskParams } from "~/types";

export const TaskItem = ({ task }: { task: TaskParams }) => {
  const handleEdit = () => {
    alert("Mode édition activé !");
  };

  return (
    <div className="max-w-md bg-white shadow-md rounded-2xl p-4 border">
      <h3 className="text-lg font-bold mb-1">📌 {task.title}</h3>
      <p className="text-gray-600 mb-2">{task.description}</p>
      <p className="text-sm mb-3">
        <span className="font-semibold">Status :</span> {task.status}
      </p>
      <p className="text-sm mb-3">
        <span className="font-semibold">Échéance :</span>{" "}
        {new Date(task.dueDate).toLocaleDateString()}
      </p>

      <div className="flex gap-3">
        <button
          onClick={handleEdit}
          className="px-3 py-1 rounded-xl bg-green-500 text-white hover:bg-green-600 transition"
        >
          Modifier
        </button>
      </div>
    </div>
  );
};
