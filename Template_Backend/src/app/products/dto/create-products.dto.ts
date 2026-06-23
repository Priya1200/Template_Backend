import { z } from 'zod';

export const createProductSchema = z.object({
  body: z.object({
    name: z.string(),
    description: z.string().optional(),
    price: z.number(),
  })
});

export type CreateProductInput = z.infer<typeof createProductSchema>['body'];

export const updateProductSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    description: z.string().optional(),
    price: z.number().optional(),
  })
});

export type UpdateProductInput = z.infer<typeof updateProductSchema>['body'];
