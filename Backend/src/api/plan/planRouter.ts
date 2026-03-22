import { OpenAPIRegistry } from "@asteasolutions/zod-to-openapi";
import express, { type Router } from "express";
import { z } from "zod";

import { PlanSchema } from "@/api/plan/planModel";
import { createApiResponse } from "@/api-docs/openAPIResponseBuilders";

import { planController } from "./planController";

export const planRegistry = new OpenAPIRegistry();
export const planRouter: Router = express.Router();

planRegistry.register("Plan", PlanSchema);

planRegistry.registerPath({
	method: "get",
	path: "/plans",
	tags: ["Plan"],
	responses: createApiResponse(z.array(PlanSchema), "Success"),
});

planRouter.get("/", planController.list);
