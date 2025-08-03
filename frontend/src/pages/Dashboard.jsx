import React, { useState, useEffect } from "react";
import "../style/style.css";
import { toast } from "react-toastify";
import axios from "axios";

const Dashboard = () => {
  const [taskInput, setTaskInput] = useState("");
  const [allTask, setAllTask] = useState([]);
  const [activeTask, setActiveTask] = useState([]);
  const [completeTask, setCompleteTask] = useState([]);
  const [view, setView] = useState("All");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  const [mode, setMode] = useState("Low");
  const [filterPriority, setFilterPriority] = useState("All");

  const token = localStorage.getItem("token");

  const changeHandler = (e) => {
    setTaskInput(e.target.value);
  };

  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/todos/mytodos", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setAllTask(res.data);
      setActiveTask(res.data.filter((task) => !task.completed));
      setCompleteTask(res.data.filter((task) => task.completed));
    } catch (err) {
      console.error("Error fetching tasks:", err);
      toast.error("❌ Failed to load tasks");
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!taskInput.trim()) {
      toast("❌ Empty task not valid!");
      return;
    }

    const newTask = {
      title: taskInput,
      completed: false,
      mode: mode,
    };

    try {
      await axios.post("http://localhost:5000/api/todos/create", newTask, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("✅ Task added");
      setTaskInput("");
      fetchTasks();
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to add task");
    }
  };

  const updateTask = async (taskId, updatedFields) => {
    try {
      await axios.put(
        `http://localhost:5000/api/todos/update/${taskId}`,
        updatedFields,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      fetchTasks();
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to update task");
    }
  };

  const deleteTask = async (taskId) => {
    try {
      await axios.delete(`http://localhost:5000/api/todos/delete/${taskId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchTasks();
      toast.success("🗑 Task deleted");
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to delete task");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const filteredTasks = (view === "All" ? allTask : view === "Active" ? activeTask : completeTask).filter(
    (task) => filterPriority === "All" || task.mode === filterPriority
  );

  return (
    <div id="container" className="flex items-end justify-center">
      <div className="flex flex-col bg-white rounded-2xl" id="content-box">
        <div id="header" className="text-white rounded-2xl">
          <h1 id="header-name" className="text-4xl font-bold">
            ✨Stellar Tasks
          </h1>
          <p id="header-para">Organize your day with style</p>
        </div>

        <form
          onSubmit={submitHandler}
          className="flex items-center justify-between border-0 rounded-2xl m-3 p-3"
        >
          <input
            type="text"
            className="w-[60%] p-3 border-0 outline-0"
            name="task"
            onChange={changeHandler}
            value={taskInput}
            placeholder="What needs to be done?"
          />
          <div
            className={`p-2 rounded text-white text-sm mx-2 ${
              mode === "Low"
                ? "bg-red-500"
                : mode === "Medium"
                ? "bg-violet-500"
                : "bg-green-500"
            }`}
          >
            {mode} Priority
          </div>
          <button id="add-btn" className="px-3 py-2 text-white rounded-2xl">
            Add Task
          </button>
        </form>

        <div className="flex items-center justify-center gap-3 mb-4">
          <p className="px-3 py-1 cursor-pointer" onClick={() => setView("All")}>All</p>
          <p className="px-3 py-1 cursor-pointer" onClick={() => setView("Active")}>Active</p>
          <p className="px-3 py-1 cursor-pointer" onClick={() => setView("Completed")}>Completed</p>

          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="ml-3 p-2 rounded border text-sm"
          >
            <option value="All">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="Strong">Strong</option>
          </select>
        </div>

        <div id="item-show" className="flex flex-col items-center justify-between mx-3 rounded-2xl">
          {filteredTasks.map((task) => (
            <div
              key={task._id}
              className="flex items-start justify-between p-3 my-2 bg-gray-50 rounded-lg w-full shadow-sm"
            >
              <div className="flex items-start gap-3 w-full">
                <input
                  type="checkbox"
                  className="w-6 h-6 mt-1 text-indigo-600"
                  checked={task.completed}
                  onChange={() => updateTask(task._id, { completed: !task.completed })}
                />
                <div className="flex flex-col w-full">
                  {editId === task._id ? (
                    <>
                      <input
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        className="text-base p-1 border border-gray-300 rounded mb-1"
                      />
                    </>
                  ) : (
                    <>
                      <p className={`text-base ${task.completed ? "line-through text-gray-400" : "text-black"}`}>
                        {task.title}
                      </p>
                      <p className={`text-xs mt-1 px-2 py-1 w-fit rounded text-white ${
                        task.mode === "Low"
                          ? "bg-red-500"
                          : task.mode === "Medium"
                          ? "bg-violet-500"
                          : "bg-green-500"
                      }`}>
                        {task.mode} Priority
                      </p>
                    </>
                  )}
                  <p className="text-sm text-gray-500 mt-1">
                    Created: {new Date(task.createdAt).toLocaleDateString()} {new Date(task.createdAt).toLocaleTimeString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 ml-3">
                {editId === task._id ? (
                  <>
                    <button
                      onClick={() => {
                        updateTask(task._id, { title: editText });
                        setEditId(null);
                      }}
                      className="text-green-600 px-2"
                    >
                      ✅
                    </button>
                    <button
                      onClick={() => setEditId(null)}
                      className="text-red-500 px-2"
                    >
                      ❌
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        setEditId(task._id);
                        setEditText(task.title);
                      }}
                      className="text-xl px-2"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => deleteTask(task._id)}
                      className="text-xl px-2"
                    >
                      🗑
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
