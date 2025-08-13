import { Like } from "typeorm";
import { appDataSource } from "../../orm.config";

export function sluger(text: string) {
    return text
        .toString() // Convert to string
        .toLowerCase() // Convert to lowercase
        .trim() // Trim whitespace from both sides of a string
        .normalize("NFD") // Change diacritics
        .replace(/\s+/g, "-") // Replace spaces with dashes
        .replace(/[^\w-]+/g, "") // Remove non-word characters (except dashes)
        .replace(/--+/g, "-") // Replace consecutive dashes with a single dash
        .replace(/^-+|-+$/g, ""); // Remove dashes from the beginning or end
}

export async function uniqueSlugPlugin(schema: any, ch: string, before_slug?: string, lang_key?: string): Promise<string> {
    const categoryRepository = appDataSource.getRepository(schema);
    let slug = before_slug ?? sluger(ch);
    const count = await categoryRepository.count({ where: { slug: Like(`%${slug}%`), lang_key: lang_key ?? 'en' } });
    if (count > 0) {
        slug = slug + '-' + count;
    }
    return slug;
}
