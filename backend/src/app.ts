import cors from "cors"
import swaggerUi from "swagger-ui-express"
import express, { Express,  } from "express"
import { logger } from "./utils/config/logger.config";
import { router as routerUser} from "./module/user/router";
import { router as routerAuth } from "./module/auth/router";
import { router as routerLeave } from "./module/leave/router";
import { router as routerMessage } from "./module/message/router";
import { swaggerUiApp } from "./utils/config/swagger.config";
import {  rateLimit } from "./utils/config/rate-limiter.config";
import { router as routerOrganization} from "./module/organization/router";
import { validateJwt } from "./middleware/validate-jwt";

const app: Express = express()

app.use(cors( ))
app.use(express.json({ strict: false,limit:"10kb" }));
app.use(logger);
app.use(rateLimit);

////  Swagger for API docs
app.use("/docs", swaggerUi.serve, swaggerUiApp);

// Routers
app.use("/api/auth",routerAuth);
app.use("/api/user",validateJwt, routerUser);
app.use("/api/leave",validateJwt, routerLeave);
app.use("/api/messages",validateJwt, routerMessage);
app.use("/api/organization",validateJwt, routerOrganization);


app.get("/", (req, res) => {
    res.send({ message: "🟩 Server is up and running" })
})

export default app  