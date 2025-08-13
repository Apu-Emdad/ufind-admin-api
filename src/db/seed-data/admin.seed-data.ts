export interface IAdmin {
    id: number;
    username: string;
    password: string;
    password_reset_at?: number;
    first_name?: string;
    last_name?: string;
    email?: string;
    role_id?: number;
    created_at: string;
    updated_at?: string;
    created_by?: number | null;
    updated_by?: number | null;
    image_url?: string | null;
    refresh_token?: string;
    is_active?: number;
    is_deleted?: number;
}

const date = new Date();

export const adminsSeedData: IAdmin[] = [
    {
        id: 1,
        created_at: "2024-06-02T03:45:47.700Z",
        updated_at: "2024-06-26T02:46:13.000Z",
        updated_by: null,
        created_by: null,
        username: "admin",
        first_name: "Md",
        last_name: "Mamun",
        email: "mamunmo21.095@gmail.com",
        password: "$2a$10$6R4RIJiNaMD4HuQx5Gg4L.8JFU7kYcT44/Vcf4t.OSc0BtZnn4fzK",
        password_reset_at: 1719975285046,
        image_url: null,
        role_id: 1,
        refresh_token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxLCJ1c2VyX25hbWUiOiJhZG1pbiIsImVtYWlsIjoibWFtdW5tbzIxLjA5NUBnbWFpbC5jb20iLCJyb2xlX2lkIjoxLCJpYXQiOjE3MTkzNjk5NzMsImV4cCI6MTcxOTM3NDE3M30.CzCRaZgm2pKeHO48fIQfHo7xCH6uVR54iPKhBK5D1C4",
        is_active: 1,
        is_deleted: 0
    },
    {
        id: 3,
        created_at: "2024-06-06T06:27:11.263Z",
        updated_at: "2024-06-06T06:27:37.000Z",
        updated_by: 1,
        created_by: 1,
        username: "test",
        first_name: "Md",
        last_name: "Mamun 1",
        email: "md.mamun@savethechildren.org",
        password: "$2a$10$amSL/BXdY6W1cGogoESmWe0eO7sDtPfiGBZvVds1EAyMFjBqc5.BC",
        password_reset_at: null,
        image_url: "http://my-image-url",
        role_id: 1,
        refresh_token: null,
        is_active: 1,
        is_deleted: 1
    },
    {
        id: 6,
        created_at: "2024-06-06T06:35:25.868Z",
        updated_at: "2024-06-08T06:58:44.000Z",
        updated_by: 1,
        created_by: 1,
        username: "test_admin",
        first_name: "Apu",
        last_name: "Emdad",
        email: "emdadul.apu@savethechildren.org",
        password: "$2a$10$xZdGehEdBvw1/iAKz.DF1OP9Swq5PHUBBQVVOuWkCUvs5A8g5YLjS",
        password_reset_at: null,
        image_url: "",
        role_id: 8,
        refresh_token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjo2LCJ1c2VyX25hbWUiOiJ0ZXN0X2FkbWluIiwiZW1haWwiOiJlbWRhZHVsLmFwdUBzYXZldGhlY2hpbGRyZW4ub3JnIiwicm9sZV9pZCI6MSwiaWF0IjoxNzE3ODI5OTI0LCJleHAiOjE3MTc4MzQxMjR9.5VgTFRzxsuuMDAgfgjaYM0U0GVVPYMOL9KblNz3mXSo",
        is_active: 1,
        is_deleted: 0
    },
    {
        id: 7,
        created_at: "2024-06-08T06:58:35.172Z",
        updated_at: "2024-07-15T09:23:00.000Z",
        updated_by: 7,
        created_by: 7,
        username: "tonmoy",
        first_name: "Tonmoy",
        last_name: "Chiran",
        email: "tonmoychiran@savethechildren.org",
        password: "$2a$10$NndVvMlsMLjBxa9T72yPVeAucJDLaexqX7da0T4cw8kAVH1mN62be",
        password_reset_at: null,
        image_url: "",
        role_id: 9,
        refresh_token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjo3LCJ1c2VyX25hbWUiOiJ0b25tb3kiLCJlbWFpbCI6InRvbm1veWNoaXJhbkBzYXZldGhlY2hpbGRyZW4ub3JnIiwicm9sZV9pZCI6MSwiaWF0IjoxNzIxMDM1MzgwLCJleHAiOjE3MjEwMzk1ODB9.Bc5okToCAAOOtaiBUMEqgn-pS1XGt4mYgIGsRZFa2Cc",
        is_active: 1,
        is_deleted: 0
    },
    {
        id: 11,
        created_at: "2024-06-10T04:00:02.836Z",
        updated_at: "2024-06-10T04:05:33.000Z",
        updated_by: 7,
        created_by: 7,
        username: "root_dev",
        first_name: "Tonmoy",
        last_name: "Chiran",
        email: "tonmoychiran449@gmail.com",
        password: "$2a$10$P/lEl8FQwewqQeU7eQ3r/ejcoY.bvLjTy2WAn7aNpGeG9j1KrQNeS",
        password_reset_at: null,
        image_url: "",
        role_id: 10,
        refresh_token: null,
        is_active: 1,
        is_deleted: 0
    },
    {
        id: 12,
        created_at: "2024-07-11T09:58:38.552Z",
        updated_at: "2024-07-14T08:48:54.000Z",
        updated_by: 7,
        created_by: 7,
        username: "test_user",
        first_name: "Test",
        last_name: "user",
        email: "test_merchant@gmail.com",
        password: "$2a$10$.9n4vcnByBhLzixVvOInWOa35aipX2iUBdAuy3jMjnBteh8SC5zFq",
        password_reset_at: null,
        image_url: "",
        role_id: 11,
        refresh_token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxMiwidXNlcl9uYW1lIjoidGVzdF91c2VyIiwiZW1haWwiOiJ0ZXN0X21lcmNoYW50QGdtYWlsLmNvbSIsInJvbGVfaWQiOjEsImlhdCI6MTcyMDk0NTE5MywiZXhwIjoxNzIwOTQ5MzkzfQ.f8ixcZeoAVBcYjvI7wxXgYcF7JwWJPGfiymfPfdW3PQ",
        is_active: 1,
        is_deleted: 0
    },
    {
        id: 13,
        created_at: "2024-07-14T08:50:03.970Z",
        updated_at: "2024-07-14T09:55:52.000Z",
        updated_by: 7,
        created_by: 7,
        username: "u-find-test",
        first_name: "U Find",
        last_name: "Test",
        email: "u_find_test@gmail.com",
        password: "$2a$10$sIxcZW1AUSLzpkZkct9BLe8tvTH37dUbvQELgEVy3EFq6qdU998xq",
        password_reset_at: null,
        image_url: "",
        role_id: 11,
        refresh_token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxMywidXNlcl9uYW1lIjoidS1maW5kLXRlc3QiLCJlbWFpbCI6InVfZmluZF90ZXN0QGdtYWlsLmNvbSIsInJvbGVfaWQiOjEsImlhdCI6MTcyMDk1MDk1MiwiZXhwIjoxNzIwOTU1MTUyfQ.T2HmucRFGYlwV9jurW91rcc2J_EbOa5HvgcoADUdeMI",
        is_active: 1,
        is_deleted: 0
    },
    {
        id: 14,
        created_at: "2024-07-14T09:03:20.726Z",
        updated_at: "2024-07-18T08:42:10.000Z",
        updated_by: 7,
        created_by: 7,
        username: "ufind",
        first_name: "U find",
        last_name: "User",
        email: "ufind@gmail.com",
        password: "$2a$10$VKufo/ORrLItt2FfN2oCSuhxVDzGqkrZVIp8yYfSFhefoAAfc.wWW",
        password_reset_at: null,
        image_url: "",
        role_id: 9,
        refresh_token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxNCwidXNlcl9uYW1lIjoidWZpbmQiLCJlbWFpbCI6InVmaW5kQGdtYWlsLmNvbSIsInJvbGVfaWQiOjEsImlhdCI6MTcyMTI5MjEzMCwiZXhwIjoxNzIxMjk2MzMwfQ.r_b4bHcH4b4L1zj1z8iuQ1d7VJZFHiy0lAl8PS3sFiI",
        is_active: 1,
        is_deleted: 0
    }
];
