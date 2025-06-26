// Router faz como o proprio nomes diz "rotas"
// Router does as the name says "router"
const express = require("express");

const router = express.Router();

const tasksController = require("./controllers/tasksController");
const tasksMiddleware = require("./middlewares/tasksMiddleware");

router.get("/tasks", tasksController.getAll);
router.post(
  "/tasks",
  tasksMiddleware.validateTitle,
  tasksController.createTask
);
router.delete("/tasks/:id", tasksController.deleteTask);
router.put(
  "/tasks/:id",
  tasksMiddleware.validateTitle,
  tasksMiddleware.validateFieldStatus,
  tasksController.updateTask
);

module.exports = router;
