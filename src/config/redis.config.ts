import Redis from 'ioredis';

const redisUrl = process.env.REDIS_URL;

if (!redisUrl) {
    console.error('REDIS_URL not loading from environment variables');
}

const RedisConstructor = (
    typeof Redis === 'function' ? Redis : (Redis as any).default
) as any;

const redisClient = new RedisConstructor(redisUrl || '', {
    lazyConnect: true,
    maxRetriesPerRequest: null,
    enableAutoPipelining: true,
    showFriendlyErrorStack: true,
    retryStrategy: (times: number) => {
        const delay = Math.min(times * 50, 2000);
        console.log(`Retrying connection in ${delay}ms (attempt ${times})`);
        return delay;
    },
});

redisClient.on('connecting', () => {
    console.log('Redis: Connecting...');
});

redisClient.on('connect', () => {
    console.log('Connected to Redis Cloud successfully');
});

redisClient.on('ready', () => {
    console.log('Redis client is ready to use');
});

redisClient.on('close', () => {
    console.log('Redis: Connection closed');
});

redisClient.on('reconnecting', (err: any) => {
    console.log('Redis: Reconnecting...', err);
});

redisClient.on('error', (err: any) => {
    console.error('Redis Error:', err.message);
});

export const connect = () => {
    return new Promise<void>((resolve, reject) => {
        redisClient.connect().catch(reject);

        redisClient.once('ready', () => {
            resolve();
        });

        redisClient.once('error', (err: any) => {
            reject(err);
        });
    });
};

setInterval(async () => {
    if (redisClient.status === 'ready') {
        const res = await redisClient.ping();
        console.log(
            `Redis ping: ${res === 'PONG' ? 'connected' : 'not connected'}`
        );
    }
}, 1000 * 60 * 4);

export default redisClient;
