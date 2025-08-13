export interface IPageCategory {
    id: number;
    name: string;
    slug: string;
    sub_title: string;
    description: string;
    lang_Key: string;
}

export const pageCategorySeedData: IPageCategory[] = [
    {
        id: 1,
        name: 'Test Category',
        slug: 'test-component',
        sub_title: 'Sub Test Category',
        description: 'Description Test Category',
        lang_Key: 'en',
    },
    {
        id: 2,
        name: 'Test Category 2',
        slug: 'test-component-2',
        sub_title: 'Sub Test Category 2',
        description: 'Description Test Category 2',
        lang_Key: 'en',
    }
];
