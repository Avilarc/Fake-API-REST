import { Request, Response } from 'express';
import prisma from '../config/db';

export const getAllProducts = async (req: Request, res: Response): Promise<any> => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const skip = (page - 1) * limit;

  try {
    const products = await prisma.product.findMany({
      skip,
      take: limit,
    });
    const total = await prisma.product.count();

    return res.json({
      data: products,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    return res.status(500).json({ message: 'Error fetching products', error });
  }
};

export const getProductById = async (req: Request, res: Response): Promise<any> => {
  const { id } = req.params;
  try {
    const product = await prisma.product.findUnique({ where: { id: parseInt(id as string) } });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    return res.json(product);
  } catch (error) {
    return res.status(500).json({ message: 'Error fetching product', error });
  }
};

export const createProduct = async (req: Request, res: Response): Promise<any> => {
  const { name, description, price, stock } = req.body;
  try {
    const product = await prisma.product.create({
      data: { name, description, price, stock },
    });
    return res.status(201).json(product);
  } catch (error) {
    return res.status(500).json({ message: 'Error creating product', error });
  }
};

export const updateProduct = async (req: Request, res: Response): Promise<any> => {
  const { id } = req.params;
  const { name, description, price, stock } = req.body;
  try {
    const product = await prisma.product.update({
      where: { id: parseInt(id as string) },
      data: { name, description, price, stock },
    });
    return res.json(product);
  } catch (error) {
    return res.status(500).json({ message: 'Error updating product', error });
  }
};

export const deleteProduct = async (req: Request, res: Response): Promise<any> => {
  const { id } = req.params;
  try {
    await prisma.product.delete({ where: { id: parseInt(id as string) } });
    return res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Error deleting product', error });
  }
};
