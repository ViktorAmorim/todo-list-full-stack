// Funções que vão dentro das rotas ou seja  o "router" vai executar uma função que irá chamar tasksController e taskController irá chamar uma função de tasksModel que irá entrar em ação fazendo oque desejar.

// function that go inside the routes that is the "router" will execute a function that will call tasksController and taskController will call a tasksModel function that will go into action doing what you want.

const tasksModel = require("../models/tasksModel");

const getAll = async (req, res) => {
  const tasks = await tasksModel.getAll();
  return res.status(200).json(tasks);
};

const createTask = async (req, res) => {
  const createdTask = await tasksModel.createTask(req.body);

  return res.status(201).json(createdTask);
};

const deleteTask = async (req, res) => {
  const { id } = req.params;

  await tasksModel.deleteTask(id);

  return res.status(204).json();
};

const updateTask = async (req, res) => {
  const { id } = req.params;

  await tasksModel.updateTask(id, req.body);
  return res.status(204).json();
};

module.exports = {
  getAll,
  createTask,
  deleteTask,
  updateTask,
};
