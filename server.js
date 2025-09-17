import app from "./app.js";
import { PORT } from "./src/config/env.js";
import connectToDBUSingMongoose from "./src/config/mongooseDb.js";
app.listen(PORT, () => {
  connectToDBUSingMongoose();
  console.log(`SERVER RUNNING AT HTTP://LOCALHOST:${PORT}`);
});
