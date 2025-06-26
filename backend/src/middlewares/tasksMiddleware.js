// Funções para checagem se todos os campos necessarios são validos.
// Function with checking if all fields necessary are valid

const validateTitle = (req, res, next) => {
  const { body } = req;

  if (body.title == undefined) {
    return res.status(400).json({ message: "The field 'title' is required" });
  }

  if (body.title == "") {
    return res.status(400).json({ message: "title cannot be empty " });
  }

  next();
};

const validateFieldStatus = (req, res, next) => {
  const { body } = req;

  if (body.status == undefined) {
    return res.status(400).json({ message: "The field 'status' is required" });
  }

  if (body.status == "") {
    return res.status(400).json({ message: "status cannot be empty " });
  }

  next();
};

module.exports = {
  validateTitle,
  validateFieldStatus,
};
