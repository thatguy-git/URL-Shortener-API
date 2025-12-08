import redisClient from '../config/redis.config.js';
import { generateId } from '../utilities/id.generator.js';
import type { UrlData } from '../models/url.model.js';
import type { Request, Response } from 'express';
import { error } from 'console';

const BASE_URL = process.env.BASE_URL;

export class UrlController {
    public async createShortUrl(req: Request, res: Response): Promise<void> {
        const { url } = req.body;
        if (!url) {
            res.status(400).json([error, 'please provide a url']);
            return;
        }
        try {
            const id = generateId();
            const shortUrl = `${BASE_URL}/${id}`;

            const urlData: UrlData = {
                originalUrl: url,
                shortUrl: shortUrl,
                clicks: 0,
                createdAt: new Date().toISOString(),
            };

            await redisClient.hset(
                id,
                urlData as unknown as Record<string, string | number>
            );

            console.log('Link created successfully:', urlData.shortUrl);
            res.status(201).json({ urlData });
        } catch (error) {
            console.error('Error saving to Redis:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }

    public getStats = async (req: Request, res: Response): Promise<void> => {
        const { id } = req.params;

        try {
            const data = await redisClient.hgetall(id);

            if (!data || Object.keys(data).length === 0) {
                res.status(404).json({ error: 'Short URL not found' });
                return;
            }

            const formattedData: UrlData = {
                originalUrl: data.originalUrl,
                shortUrl: data.shortUrl,
                clicks: parseInt(data.clicks, 10),
                createdAt: data.createdAt,
            };

            res.json(formattedData);
        } catch (error) {
            console.error('Error fetching stats:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    };

    public redirectUrl = async (req: Request, res: Response): Promise<void> => {
        const { id } = req.params;

        try {
            const originalUrl = await redisClient.hget(id, 'originalUrl');

            if (!originalUrl) {
                res.status(404).json({ error: 'Short URL not found' });
                return;
            }
            console.log(`Found URL for ${id}: "${originalUrl}"`);

            let finalUrl = originalUrl;
            if (
                !finalUrl.startsWith('http://') &&
                !finalUrl.startsWith('https://')
            ) {
                console.log('URL missing protocol, Adding https://');
                finalUrl = `https://${originalUrl}`;
            }

            redisClient
                .hincrby(id, 'clicks', 1)
                .catch((err: any) =>
                    console.error('Error tracking click:', err)
                );

            res.redirect(finalUrl);
        } catch (error) {
            console.error('Error fetching from Redis:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    };
}
