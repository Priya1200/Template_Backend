import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { ApiSuccessResponse } from '../../utils/ApiSuccessResponse';
import { logger } from '../../logger/logger';
import * as productsService from './products.services';

export const createProduct = asyncHandler(async (req: Request, res: Response) => {
  logger.info('createProduct controller entered');
  const payload = req.body;
  const newProduct = await productsService.createProductService(payload);
  res.status(201).json(new ApiSuccessResponse('Product created successfully', newProduct));
});

export const getProducts = asyncHandler(async (req: Request, res: Response) => {
  logger.info('getProducts controller entered');
  const allProducts = await productsService.getAllProductsService();
  res.status(200).json(new ApiSuccessResponse('Products fetched successfully', allProducts));
});

export const getProductById = asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string, 10);
  logger.info(`getProductById controller entered with id: ${id}`);
  const product = await productsService.getProductByIdService(id);
  if (!product) {
    res.status(404).json(new ApiSuccessResponse('Product not found', null));
    return;
  }
  res.status(200).json(new ApiSuccessResponse('Product fetched successfully', product));
});

export const updateProduct = asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string, 10);
  logger.info(`updateProduct controller entered with id: ${id}`);
  const payload = req.body;
  const updatedProduct = await productsService.updateProductService(id, payload);
  if (!updatedProduct) {
    res.status(404).json(new ApiSuccessResponse('Product not found', null));
    return;
  }
  res.status(200).json(new ApiSuccessResponse('Product updated successfully', updatedProduct));
});

export const deleteProduct = asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string, 10);
  logger.info(`deleteProduct controller entered with id: ${id}`);
  const deletedProduct = await productsService.deleteProductService(id);
  if (!deletedProduct) {
    res.status(404).json(new ApiSuccessResponse('Product not found', null));
    return;
  }
  res.status(200).json(new ApiSuccessResponse('Product deleted successfully', deletedProduct));
});
