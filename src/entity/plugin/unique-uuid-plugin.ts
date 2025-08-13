import { v4 as uuidv4 } from 'uuid';

export function uniqueUUIDPlugin(uuid?: string) {
    return uuid ? uuid : uuidv4();
}
