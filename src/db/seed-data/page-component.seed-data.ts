export interface IPageComponent {
    id: number;
    name: string;
    slug: string;
    attributes: string;
    description: string;
    lang_Key: string;
}

export const pageComponentSeedData: IPageComponent[] = [
    {
        id: 1,
        name: 'Test Component',
        slug: 'test-component',
        attributes: '',
        description: 'Description Test Component',
        lang_Key: 'en',
    },
    {
        id: 2,
        name: 'Test Component 2',
        slug: 'test-component-2',
        description: 'Description Test Component 2',
        attributes: '',
        lang_Key: 'en',
    }
];
