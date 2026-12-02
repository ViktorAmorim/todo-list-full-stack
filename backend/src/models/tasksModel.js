// Funções que interagem com o armazenamento de tarefas (MySQL ou memória para testes sem banco).
// Functions that interact with task storage (MySQL or in-memory for testing without a database).

require("dotenv").config();

const useInMemory =
  process.env.USE_IN_MEMORY === "true" ||
  process.argv.includes("--memory");

const connection = useInMemory ? null : require("./connection");

let nextMemoryId = 1;
const memoryTasks = [];

const getAll = async () => {
  if (useInMemory) {
    return memoryTasks.map((task) => ({ ...task }));
  }

  const tasks = await connection.execute("SELECT * FROM tasks");
  return tasks[0];
};

const createTask = async (task) => {
  const { title } = task;
  const dateUTC = new Date(Date.now()).toUTCString();

  if (useInMemory) {
    const newTask = {
      id: nextMemoryId++,
      title,
      status: "pendente",
      created_at: dateUTC,
    };
    memoryTasks.push(newTask);
    return { insertId: newTask.id };
  }

  const query = "INSERT INTO tasks(title, status, created_at) VALUES (?, ?, ?)";

  const [createdTask] = await connection.execute(query, [
    title,
    "pendente",
    dateUTC,
  ]);

  return { insertId: createdTask.insertId };
};

const deleteTask = async (id) => {
  if (useInMemory) {
    const taskId = Number(id);
    const index = memoryTasks.findIndex((task) => task.id === taskId);

    if (index !== -1) {
      memoryTasks.splice(index, 1);
    }

    return [{ affectedRows: index !== -1 ? 1 : 0 }];
  }

  const removedTask = await connection.execute(
    "DELETE FROM tasks WHERE id = ?",
    [id],
  );
  return removedTask;
};

const updateTask = async (id, task) => {
  const { title, status } = task;

  if (useInMemory) {
    const taskId = Number(id);
    const existingTask = memoryTasks.find((item) => item.id === taskId);

    if (existingTask) {
      existingTask.title = title;
      existingTask.status = status;
    }

    return { affectedRows: existingTask ? 1 : 0 };
  }

  const query = "UPDATE tasks SET title = ?, status = ? WHERE id = ?";

  const [updateTask] = await connection.execute(query, [title, status, id]);
  return updateTask;
};

module.exports = {
  useInMemory,
  getAll,
  createTask,
  deleteTask,
  updateTask,
};
