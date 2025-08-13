import * as bcrypt from 'bcryptjs';

export async function transformPassword(admin: { password?: string }): Promise<void> {
    if (admin.password) {
        admin.password = await bcrypt.hash(admin.password, 10);
    }
    return Promise.resolve();
}

export async function bcryptedPassword(password: string): Promise<string> {
    if (password) {
        return await bcrypt.hash(password, 10);
    }
}
