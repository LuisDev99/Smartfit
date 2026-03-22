import { OpenAPIRegistry } from "@asteasolutions/zod-to-openapi";
import express, { type Router } from "express";

import { AssignMembershipSchema, CancelMembershipSchema, MembershipSchema } from "@/api/membership/membershipModel";
import { createApiResponse } from "@/api-docs/openAPIResponseBuilders";
import { validateRequest } from "@/common/utils/httpHandlers";

import { membershipController } from "./membershipController";

export const membershipRegistry = new OpenAPIRegistry();
export const membershipRouter: Router = express.Router();

membershipRegistry.register("Membership", MembershipSchema);

membershipRegistry.registerPath({
	method: "post",
	path: "/memberships",
	tags: ["Membership"],
	request: {
		body: { content: { "application/json": { schema: AssignMembershipSchema.shape.body } } },
	},
	responses: createApiResponse(MembershipSchema, "Created"),
});

membershipRouter.post("/", validateRequest(AssignMembershipSchema), membershipController.assign);

membershipRegistry.registerPath({
	method: "delete",
	path: "/memberships/{id}",
	tags: ["Membership"],
	request: { params: CancelMembershipSchema.shape.params },
	responses: createApiResponse(MembershipSchema, "Success"),
});

membershipRouter.delete("/:id", validateRequest(CancelMembershipSchema), membershipController.cancel);
