import { OpenAPIRegistry, OpenApiGeneratorV3 } from "@asteasolutions/zod-to-openapi";

import { checkInRegistry } from "@/api/checkIn/checkInRouter";
import { healthCheckRegistry } from "@/api/healthCheck/healthCheckRouter";
import { memberRegistry } from "@/api/member/memberRouter";
import { membershipRegistry } from "@/api/membership/membershipRouter";
import { planRegistry } from "@/api/plan/planRouter";
import { userRegistry } from "@/api/user/userRouter";

export type OpenAPIDocument = ReturnType<OpenApiGeneratorV3["generateDocument"]>;

export function generateOpenAPIDocument(): OpenAPIDocument {
	const registry = new OpenAPIRegistry([checkInRegistry, healthCheckRegistry, memberRegistry, membershipRegistry, planRegistry, userRegistry]);
	const generator = new OpenApiGeneratorV3(registry.definitions);

	return generator.generateDocument({
		openapi: "3.0.0",
		info: {
			version: "1.0.0",
			title: "Swagger API",
		},
		externalDocs: {
			description: "View the raw OpenAPI Specification in JSON format",
			url: "/swagger.json",
		},
	});
}
