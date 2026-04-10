const { app } = require("./app");
const { PORT } = require("./utils/constant");

app.listen(8000, () => {
  console.log(`Server is running on http://localhost:${PORT}/`);
});
