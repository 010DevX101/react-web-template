import { z } from "zod";

export const addPoolSchema = z.object({
	uid: z.string()
});

export const poolDataSchema = z.object({
	poolId: z.int().min(1).default(1),
	status: z.string().default("Awaiting")
});

const currentListQueryTransform = z
	.string()
	.optional()
	.transform((value) => value !== undefined && Number(value) > 0 ? Number(value) : undefined)

export const getCurrentListSchema = z.object({
	page: currentListQueryTransform,
	limit: currentListQueryTransform
});

export const addPoolResponseSchema = z.object({
	error: z.string().optional()
});

export const getCurrentListResponseSchema = z.union([
	z.object({
		poolList: z.array(poolDataSchema),
		error: z.undefined()
	}),
	z.object({
		poolList: z.undefined(),
		error: z.string()
	})
]);

export type PoolData = z.infer<typeof poolDataSchema>;
