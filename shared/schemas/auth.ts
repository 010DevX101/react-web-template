import { z } from "zod";

export const userSchema = z.object({
	email: z.email(),
	name: z.string(),
	lastName: z.string(),
	password: z.string().min(8).max(32)
});

export const registerResponseSchema = z.union([
	z.object({ error: z.string(), token: z.undefined() }),
	z.object({ token: z.string(), error: z.undefined() })
]);

export const roleSchema = z.union([
	z.literal("Parent"),
	z.literal("Reception"),
	z.literal("Public"),
	z.literal("Admin")
]);

export const detailedUserInfoSchema = z.object({
	poolId: z.number(),
	role: roleSchema
})

export const detailedUserInfoResponseSchema = z.union([
	detailedUserInfoSchema.extend({
		error: z.undefined()
	}),
	z.object({ poolId: z.undefined(), role: z.undefined(), error: z.string() })
]);

export type User = z.infer<typeof userSchema>;
export type DetailedUserInfo = z.infer<typeof detailedUserInfoSchema>;
