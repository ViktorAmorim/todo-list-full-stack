// Configuração do server
// Settings of server

// Routes está sendo importado para dentro de app
// Routes is being imported from "app"

const app = require("./app");

require("dotenv").config();

const PORT = process.env.PORT || 3333;

app.listen(PORT, () => console.log(`Server running in ${PORT}`));
