export interface IPage {
    id: number;
    name: string;
    sub_title: string;
    description: string;
    category_id: number;
    lang_Key: string;
    page_builder: any[],
    attributes: object
}

export const pageSeedData: IPage[] = [
    {
        id: 1,
        name: 'Test Page',
        sub_title: 'Sub Test Page',
        description: 'Description Test Page',
        lang_Key: 'en',
        category_id: 1,
        page_builder: [
            {
                name: "page builder",
                input_key: "text",
                is_multi_row: true,
                page_id: 1,
                page_component_id: 1
            }
        ],
        attributes: {},
    },
    {
        id: 2,
        name: 'Test Page',
        sub_title: 'Sub Test Page',
        description: 'Description Test Page',
        lang_Key: 'en',
        category_id: 1,
        page_builder: [
            {
                name: "page builder 2",
                input_key: "text",
                is_multi_row: true,
                page_id: 1,
                page_component_id: 1
            }
        ],
        attributes: {},
    }
];
