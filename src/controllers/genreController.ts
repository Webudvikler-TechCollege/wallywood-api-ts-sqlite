import { Request, Response } from 'express';
import { prisma } from '../prisma.js';

/**
 * Method Get Records
 * @param req 
 * @param res 
 * @returns Array
 */
export const getRecords = async (req: Request, res: Response) => {
  try {
    const data = await prisma.genre.findMany({
      select: {
        id: true,
        title: true,
        slug: true
      },
      orderBy: [{ title: 'asc' }]
    });
    return res.status(200).json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch genrelist' });
  }
};