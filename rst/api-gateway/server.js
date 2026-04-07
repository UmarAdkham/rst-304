import express from "express";
import cors from "cors";
import { createProxyMiddleware } from "http-proxy-middleware";
const app = express();

app.use(cors());

app.use(
  "/food",
  createProxyMiddleware({ target: "http://localhost:3001", changeOrigin: true }),
);

app.use(
	"/orders",
	createProxyMiddleware({ target: "http://localhost:3002", changeOrigin: true }),
);

app.use(
	"/users",
	createProxyMiddleware({ target: "http://localhost:3003", changeOrigin: true }),
);


const PORT = 3000;

app.listen(PORT, () => {
  console.log(`API Gateway is running on port ${PORT}`);
});
