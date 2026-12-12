import { createServer } from "./src/app.mjs";
import { PORT } from "./src/config.mjs";

createServer().listen(PORT, () => {
  console.log(`NEXORA phase 1 http://127.0.0.1:${PORT}`);
});
