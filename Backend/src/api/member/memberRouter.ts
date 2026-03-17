import { OpenAPIRegistry } from "@asteasolutions/zod-to-openapi";
import express, { type Router } from "express";
import { z } from "zod";
import { CreateMemberSchema, GetMemberSchema, MemberSchema, MemberSummarySchema } from "@/api/member/memberModel";
import { createApiResponse } from "@/api-docs/openAPIResponseBuilders";
import { validateRequest } from "@/common/utils/httpHandlers";
import { memberController } from "./memberController";

export const memberRegistry = new OpenAPIRegistry();
export const memberRouter: Router = express.Router();

memberRegistry.register("Member", MemberSchema);
memberRegistry.register("MemberSummary", MemberSummarySchema);

memberRegistry.registerPath({
	method: "post",
	path: "/members",
	tags: ["Member"],
	request: {
		body: { content: { "application/json": { schema: CreateMemberSchema.shape.body } } },
	},
	responses: createApiResponse(MemberSchema, "Created"),
});

memberRouter.post("/", validateRequest(CreateMemberSchema), memberController.create);

memberRegistry.registerPath({
	method: "get",
	path: "/members",
	tags: ["Member"],
	request: {
		query: z.object({ q: z.string().optional() }),
	},
	responses: createApiResponse(z.array(MemberSchema), "Success"),
});

memberRouter.get("/", memberController.list);

memberRegistry.registerPath({
	method: "get",
	path: "/members/{id}",
	tags: ["Member"],
	request: { params: GetMemberSchema.shape.params },
	responses: createApiResponse(MemberSummarySchema, "Success"),
});

memberRouter.get("/:id", validateRequest(GetMemberSchema), memberController.get);
