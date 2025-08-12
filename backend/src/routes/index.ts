import { Router, Response, Request } from 'express'
import routesUser from './routesUser';

const indexRoute = Router();

// indexRoute.use("/user", routesUser)
indexRoute.use("/user", routesUser);

export default indexRoute;
