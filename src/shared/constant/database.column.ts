

export const BIGINT = process.env.DATABASE_TYPE === 'oracle' ? {
    type: 'number',
    precision: 25,
    scale: 0,
} : { type: 'bigint' };

export const LONGTEXT = process.env.DATABASE_TYPE === 'oracle' ? {
    type: 'clob'
} : { type: 'longtext' };

