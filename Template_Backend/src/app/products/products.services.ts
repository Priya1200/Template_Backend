import { db } from '../../configs/db.config';
import { products } from './products.schema';
import { CreateProductInput, UpdateProductInput } from './dto/create-products.dto';
import { eq } from 'drizzle-orm';
import { logger } from '../../logger/logger';

export const createProductService = async (data: CreateProductInput) => {
  logger.info('createProductService called');
  const result = await db.insert(products).values(data).returning();
  return result[0];
};

export const getAllProductsService = async () => {
  logger.info('getAllProductsService called');
  return await db.select().from(products);
};

export const getProductByIdService = async (id: number) => {
  logger.info(`getProductByIdService called with id: ${id}`);
  const result = await db.select().from(products).where(eq(products.id, id));
  return result[0];
};

export const updateProductService = async (id: number, data: UpdateProductInput) => {
  logger.info(`updateProductService called with id: ${id}`);
  const result = await db.update(products).set(data).where(eq(products.id, id)).returning();
  return result[0];
};

export const deleteProductService = async (id: number) => {
  logger.info(`deleteProductService called with id: ${id}`);
  const result = await db.delete(products).where(eq(products.id, id)).returning();
  return result[0];
};
