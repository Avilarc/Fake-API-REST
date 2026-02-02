import { Request, Response } from 'express';
import prisma from '../config/db';
import { AuthRequest } from '../middlewares/authMiddleware';

export const createOrder = async (req: AuthRequest, res: Response): Promise<any> => {
  const userId = req.user.id;
  const { items } = req.body; // items: [{ productId, quantity }]

  try {
    let total = 0;
    const orderItemsData: { productId: number; quantity: number; price: number }[] = [];

    // Calculate total and prepare order items
    for (const item of items) {
      const product = await prisma.product.findUnique({ where: { id: item.productId } });
      if (!product) {
        return res.status(404).json({ message: `Product with ID ${item.productId} not found` });
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({ message: `Insufficient stock for product ${product.name}` });
      }

      total += product.price * item.quantity;
      orderItemsData.push({
        productId: item.productId,
        quantity: item.quantity,
        price: product.price,
      });
    }

    // Transaction to create order and update stock
    const order = await prisma.$transaction(async (prisma) => {
      const newOrder = await prisma.order.create({
        data: {
          userId,
          total,
          items: {
            create: orderItemsData,
          },
        },
        include: { items: true },
      });

      // Update stock
      for (const item of items) {
        await prisma.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      return newOrder;
    });

    return res.status(201).json(order);
  } catch (error) {
    return res.status(500).json({ message: 'Error creating order', error });
  }
};

export const getMyOrders = async (req: AuthRequest, res: Response): Promise<any> => {
  const userId = req.user.id;
  try {
    const orders = await prisma.order.findMany({
      where: { userId },
      include: { items: { include: { product: true } } },
    });
    return res.json(orders);
  } catch (error) {
    return res.status(500).json({ message: 'Error fetching orders', error });
  }
};

export const getAllOrders = async (req: Request, res: Response): Promise<any> => {
  try {
    const orders = await prisma.order.findMany({
      include: { user: { select: { id: true, email: true, name: true } }, items: true },
    });
    return res.json(orders);
  } catch (error) {
    return res.status(500).json({ message: 'Error fetching all orders', error });
  }
};
