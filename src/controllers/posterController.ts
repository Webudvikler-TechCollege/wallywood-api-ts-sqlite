import { Request, Response } from 'express';
import { prisma } from '../prisma.js';

/**
 * Method Get Records
 * @param req 
 * @param res 
 * @returns Array
 */
export const getRecords = async (req: Request, res: Response) => {
  const { genreSlug = undefined, limit = 0, random = 0 } = req.query
  const genre = typeof genreSlug === 'string' ? genreSlug : undefined;

  try {
    const data = await prisma.poster.findMany({
      where: genre
        ? { genres: { some: { slug: genre } } }
        : undefined,
      select: {
        id: true,
        name: true,
        slug: true,
        image: true,
        description: true,
        price: true,
        stock: true,
        genres: {
          select: {
            title: true,
            slug: true
          }
        }
      }
    });

    let result = data;

    if (random) {
      result = result.sort(() => Math.random() - 0.5)
    }

    if (limit) {
      result = result.slice(0, Number(limit))
    }

    return res.status(200).json(result);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch posterlist' });
  }
};

/**
 * Method Get Record By Slug
 * @param req 
 * @param res 
 * @returns Object
 */
export const getRecordBySlug = async (req: Request, res: Response) => {
  const { slug } = req.params;

  if (typeof slug !== 'string' || !slug.trim()) {
    return res.status(400).json({ error: 'Slug is missing or invalid' });
  }

  try {
    const data = await prisma.poster.findFirst({
      where: { slug: slug },
      include: { genres: true }
    })

    return res.status(200).json(data)
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch poster' });
  }
}

/**
 * Method Get Record By Id
 * @param req 
 * @param res 
 * @returns Object
 */
export const getRecordById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const posterId = typeof id === 'string' ? Number(id) : NaN;

  if (!Number.isSafeInteger(posterId) || posterId <= 0) {
    return res.status(400).json({ error: 'Id is missing or invalid' });
  }

  try {
    const data = await prisma.poster.findFirst({
      where: { id: posterId },
      include: { genres: true }
    })

    return res.status(200).json(data)
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch poster' });
  }
}