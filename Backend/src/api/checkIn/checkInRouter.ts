import { OpenAPIRegistry } from "@asteasolutions/zod-to-openapi";
import express, { type Router } from "express";

import { CheckInSchema, CreateCheckInSchema } from "@/api/checkIn/checkInModel";
import { createApiResponse } from "@/api-docs/openAPIResponseBuilders";
import { validateRequest } from "@/common/utils/httpHandlers";

import { checkInController } from "./checkInController";

export const checkInRegistry = new OpenAPIRegistry();
export const checkInRouter: Router = express.Router();

checkInRegistry.register("CheckIn", CheckInSchema);

checkInRegistry.registerPath({
	method: "post",
	path: "/check-ins",
	tags: ["CheckIn"],
	request: {
		body: { content: { "application/json": { schema: CreateCheckInSchema.shape.body } } },
	},
	responses: createApiResponse(CheckInSchema, "Created"),
});

checkInRouter.post("/", validateRequest(CreateCheckInSchema), checkInController.create);
