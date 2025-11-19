import { SortableContext, useSortable } from "@dnd-kit/sortable";
import type { Column, Task } from "../type/types";
import { MdOutlineDeleteOutline } from "react-icons/md";
import { CSS } from "@dnd-kit/utilities";
import { useMemo, useState } from "react";
import { PiPlusCircle } from "react-icons/pi";
import TaskCard from "./TaskCard";
interface Props {
  column: Column;
  deleteColumn: (id: string | number) => void;
  updateColumn: (id: string | number, title: string) => void;
  createTask: (columnId: string | number) => void;
  tasks: Task[];
  deleteTask: (id: string | number) => void;
  updateTask: (id: string | number, content: string) => void;
}

const ColumnContainer = ({
  column,
  deleteColumn,
  updateColumn,
  createTask,
  tasks,
  deleteTask,
  updateTask,
}: Props) => {
  const [editMode, setEditMode] = useState(false);
  const tasksIds = useMemo(() => {
    return tasks.map((task) => task.id);
  }, [tasks]);
  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: column.id,
    data: { type: "Column", column },
    disabled: editMode,
  });
  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };
  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="bg-column w-sm h-[500px] max-h-[500px] rounded-md flex flex-col opacity-60 border-rose-500 border-2"
      ></div>
    );
  }
  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-column w-xs h-[400px] md:w-sm md:h-[500px] max-h-[500px] rounded-md flex flex-col"
    >
      <div
        {...attributes}
        {...listeners}
        onClick={() => {
          setEditMode(true);
        }}
        className="bg-main text-lg h-15 cursor-grab rounded-md rounded-b-none p-3 font-bold border-column border-4 flex justify-between items-center"
      >
        <div className="flex gap-2">
          <span className=" bg-column px-2 py-1 text-sm">0</span>
          {!editMode && column.title}
          {editMode && (
            <input
              className="bg-black focus:border-rose-500 border rounded outline-none px-2"
              value={column.title}
              onChange={(e) => updateColumn(column.id, e.target.value)}
              autoFocus
              onBlur={() => setEditMode(false)}
              onKeyDown={(e) => {
                if (e.key !== "Enter") return;
                setEditMode(false);
              }}
            />
          )}
        </div>
        <button
          onClick={() => {
            deleteColumn(column.id);
          }}
          className="text-gray-500 hover:text-white hover:bg-column px-1 py-2 rounded cursor-pointer"
        >
          <MdOutlineDeleteOutline className="h-5 w-5" />
        </button>
      </div>
      <div className="flex flex-grow flex-col gap-4 p-2 overflow-x-hidden overflow-y-auto">
        <SortableContext items={tasksIds}>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              deleteTask={deleteTask}
              updateTask={updateTask}
            />
          ))}
        </SortableContext>
      </div>
      <button
        onClick={() => {
          createTask(column.id);
        }}
        className=" flex gap-2 items-center border-column border-2 rounded-md p-4 border-x-column hover:bg-main hover:text-rose-500 active:bg-black"
      >
        <PiPlusCircle /> Add task
      </button>
    </div>
  );
};

export default ColumnContainer;
