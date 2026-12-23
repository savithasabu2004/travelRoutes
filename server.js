const express = require("express");
const travelRoutes = require("./routes/travelRoutes");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(travelRoutes);

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Travel API listening on port ${port}`);
  });
}

module.exports = app;
