import { customAlphabet } from 'nanoid';

const alphabet =
    '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const idLength = 6;
const nanoid = customAlphabet(alphabet, idLength);

export function generateId(): string {
    return nanoid();
}
