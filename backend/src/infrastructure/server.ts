import express from "express";
import cors from "cors";
import routeAPI from "../adapters/inbound/http/routes";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (_, res) => res.send("FuelEU Maritime Backend Running ✅"));
app.use("/routes", routeAPI);

app.listen(4000, () => console.log("🚀 Backend running on http://localhost:4000"));
