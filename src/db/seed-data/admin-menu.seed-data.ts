export interface IpermissionType {
    name: string;
    key: string;
}

export interface IAdminMenu {
    id?: number;
    name?: string;
    icon?: string | null;
    nav_type?: string;
    end_point?: string;
    router_link?: string;
    permissions?: IpermissionType[] | null;
    parent_id?: number | null;
    position?: number;
    can_view?: boolean;
    can_add?: boolean;
    can_edit?: boolean;
    can_delete?: boolean;
    can_change_password?: boolean;
    can_approve?: boolean;
    can_reject?: boolean;
    can_publish?: boolean;
    is_menu?: boolean;
    is_active?: boolean;
    is_deleted?: boolean;
    translate_name?: string;
    children?: any;
}

export const adminMenusSeedData: IAdminMenu[] = [
    {
      id: 1,
      name: "Common Resource",
      nav_type: "main",
      translate_name: null,
      icon: null,
      end_point: "",
      router_link: "",
      permissions: [],
      parent_id: null,
      position: 1,
      is_menu: false,
      is_active: true,
      is_deleted: false,
      children: []
    },
    {
      id: 2,
      name: "Admin Resource",
      nav_type: "main",
      translate_name: null,
      icon: "icon-home",
      end_point: "/admin/api/v1/user-management/admins/*",
      router_link: "/admin/user-management/admins",
      permissions: [
        {
          key: "can_view",
          name: "view"
        },
        {
          key: "can_edit",
          name: "edit"
        },
        {
          key: "can_add",
          name: "add"
        },
        {
          key: "can_delete",
          name: "delete"
        }
      ],
      parent_id: 19,
      position: 1,
      is_menu: true,
      is_active: true,
      is_deleted: false,
      children: []
    },
    {
      id: 3,
      name: "Admin Menu",
      nav_type: "main",
      translate_name: null,
      icon: null,
      end_point: "/admin/api/v1/user-management/menus/*",
      router_link: "/admin/user-management/menus/",
      permissions: [
        {
          key: "can_view",
          name: "view"
        },
        {
          key: "can_edit",
          name: "edit"
        },
        {
          key: "can_add",
          name: "add"
        },
        {
          key: "can_delete",
          name: "delete"
        }
      ],
      parent_id: 19,
      position: 1,
      is_menu: true,
      is_active: true,
      is_deleted: false,
      children: []
    },
    {
      id: 5,
      name: "Admin Roles",
      nav_type: "main",
      translate_name: "global.menu.role",
      icon: "",
      end_point: "/admin/api/v1/user-management/roles/*",
      router_link: "/admin/user-management/roles",
      permissions: [
        {
          key: "can_view",
          name: "view"
        },
        {
          key: "can_edit",
          name: "edit"
        },
        {
          key: "can_add",
          name: "add"
        },
        {
          key: "can_delete",
          name: "delete"
        }
      ],
      parent_id: 19,
      position: 0,
      is_menu: true,
      is_active: true,
      is_deleted: false,
      children: []
    },
    {
      id: 6,
      name: "Permission Types",
      nav_type: "main",
      translate_name: null,
      icon: null,
      end_point: "/admin/api/v1/user-management/permission-types/*",
      router_link: "/admin/user-management/permission-types",
      permissions: [
        {
          key: "can_view",
          name: "view"
        },
        {
          key: "can_edit",
          name: "edit"
        },
        {
          key: "can_add",
          name: "add"
        },
        {
          key: "can_delete",
          name: "delete"
        }
      ],
      parent_id: 19,
      position: 1,
      is_menu: true,
      is_active: true,
      is_deleted: false,
      children: []
    },
    {
      id: 11,
      name: "Page Component",
      nav_type: "main",
      translate_name: null,
      icon: "icon-home",
      end_point: "/admin/api/v1/cms/page-component/*",
      router_link: "/admin/cms/page-component",
      permissions: [
        {
          key: "can_view",
          name: "view"
        },
        {
          key: "can_edit",
          name: "edit"
        },
        {
          key: "can_add",
          name: "add"
        },
        {
          key: "can_delete",
          name: "delete"
        }
      ],
      parent_id: 20,
      position: 10,
      is_menu: true,
      is_active: true,
      is_deleted: false,
      children: []
    },
    {
      id: 12,
      name: "Page Category",
      nav_type: "main",
      translate_name: null,
      icon: "icon-menu",
      end_point: "/admin/api/v1/cms/page-category/*",
      router_link: "/admin/cms/page-category",
      permissions: [
        {
          key: "can_view",
          name: "view"
        },
        {
          key: "can_edit",
          name: "edit"
        },
        {
          key: "can_add",
          name: "add"
        },
        {
          key: "can_delete",
          name: "delete"
        }
      ],
      parent_id: 20,
      position: 30,
      is_menu: true,
      is_active: true,
      is_deleted: false,
      children: []
    },
    {
      id: 13,
      name: "Page",
      nav_type: "main",
      translate_name: null,
      icon: "icon-home",
      end_point: "/admin/api/v1/cms/page/*",
      router_link: "/admin/cms/page",
      permissions: [
        {
          key: "can_view",
          name: "view"
        },
        {
          key: "can_edit",
          name: "edit"
        },
        {
          key: "can_add",
          name: "add"
        },
        {
          key: "can_delete",
          name: "delete"
        }
      ],
      parent_id: 20,
      position: 66,
      is_menu: true,
      is_active: true,
      is_deleted: false,
      children: []
    },
    {
      id: 14,
      name: "Languages",
      nav_type: "main",
      translate_name: null,
      icon: "icon-home",
      end_point: "/admin/api/v1/languages/*",
      router_link: "",
      permissions: [
        {
          key: "can_view",
          name: "view"
        }
      ],
      parent_id: null,
      position: 99,
      is_menu: false,
      is_active: true,
      is_deleted: false,
      children: []
    },
    {
      id: 15,
      name: "Locale",
      nav_type: "main",
      translate_name: null,
      icon: "icon-home",
      end_point: "/admin/api/v1/i18n-locale/*",
      router_link: "",
      permissions: [
        {
          key: "can_view",
          name: "view"
        },
        {
          key: "can_edit",
          name: "edit"
        },
        {
          key: "can_add",
          name: "add"
        },
        {
          key: "can_delete",
          name: "delete"
        }
      ],
      parent_id: null,
      position: 100,
      is_menu: false,
      is_active: true,
      is_deleted: false,
      children: []
    },
    {
      id: 16,
      name: "I18n Locale Option",
      nav_type: "main",
      translate_name: null,
      icon: "",
      end_point: "/admin/api/v1/settings/i18n-locale-option/*",
      router_link: "/admin/settings/i18n-locale-option",
      permissions: [
        {
          key: "can_view",
          name: "view"
        },
        {
          key: "can_edit",
          name: "edit"
        },
        {
          key: "can_add",
          name: "add"
        },
        {
          key: "can_delete",
          name: "delete"
        }
      ],
      parent_id: 21,
      position: 999,
      is_menu: false,
      is_active: true,
      is_deleted: false,
      children: []
    },
    {
      id: 17,
      name: "Page Menus",
      nav_type: "main",
      translate_name: null,
      icon: "icon-home",
      end_point: "/admin/api/v1/cms/page-menus/*",
      router_link: "/admin/cms/page-menus",
      permissions: [
        {
          key: "can_view",
          name: "view"
        },
        {
          key: "can_edit",
          name: "edit"
        },
        {
          key: "can_add",
          name: "add"
        },
        {
          key: "can_delete",
          name: "delete"
        }
      ],
      parent_id: 20,
      position: 666,
      is_menu: false,
      is_active: true,
      is_deleted: false,
      children: []
    },
    {
      id: 18,
      name: "Merchant User",
      nav_type: "main",
      translate_name: null,
      icon: "icon-menu",
      end_point: "/admin/api/v1/user-management/merchant-user/*",
      router_link: "/admin/user-management/merchant-user",
      permissions: [
        {
          key: "can_view",
          name: "view"
        },
        {
          key: "can_edit",
          name: "edit"
        },
        {
          key: "can_add",
          name: "add"
        },
        {
          key: "can_delete",
          name: "delete"
        }
      ],
      parent_id: 19,
      position: 333,
      is_menu: true,
      is_active: true,
      is_deleted: false,
      children: []
    },
    {
      id: 19,
      name: "User Management",
      nav_type: "main",
      translate_name: null,
      icon: "",
      end_point: "",
      router_link: "/admin/user-management",
      permissions: [
        {
          key: "can_view",
          name: "view"
        }
      ],
      parent_id: null,
      position: 1,
      is_menu: true,
      is_active: true,
      is_deleted: false,
      children: []
    },
    {
      id: 20,
      name: "CMS",
      nav_type: "main",
      translate_name: null,
      icon: "",
      end_point: "",
      router_link: "/admin/cms",
      permissions: [
        {
          key: "can_view",
          name: "view"
        }
      ],
      parent_id: null,
      position: 100,
      is_menu: true,
      is_active: true,
      is_deleted: false,
      children: []
    },
    {
      id: 21,
      name: "Settings",
      nav_type: "main",
      translate_name: null,
      icon: "icon-home",
      end_point: "",
      router_link: "/admin/setting",
      permissions: [
        {
          key: "can_view",
          name: "view"
        },
        {
          key: "can_edit",
          name: "edit"
        },
        {
          key: "can_add",
          name: "add"
        },
        {
          key: "can_delete",
          name: "delete"
        }
      ],
      parent_id: null,
      position: 12,
      is_menu: true,
      is_active: true,
      is_deleted: false,
      children: []
    },
    {
      id: 22,
      name: "Province",
      nav_type: "main",
      translate_name: null,
      icon: "icon-menu",
      end_point: "/admin/api/v1/settings/geo-province/*",
      router_link: "/admin/settings/geo-province",
      permissions: [
        {
          key: "can_view",
          name: "view"
        },
        {
          key: "can_edit",
          name: "edit"
        },
        {
          key: "can_add",
          name: "add"
        },
        {
          key: "can_delete",
          name: "delete"
        }
      ],
      parent_id: 21,
      position: 1,
      is_menu: true,
      is_active: true,
      is_deleted: false,
      children: []
    },
    {
      id: 23,
      name: "I8n Locale",
      nav_type: "main",
      translate_name: null,
      icon: "",
      end_point: "/admin/api/v1/settings/i18n-locale/*",
      router_link: "/admin/settings/i18n-locale",
      permissions: [
        {
          key: "can_view",
          name: "view"
        },
        {
          key: "can_edit",
          name: "edit"
        },
        {
          key: "can_add",
          name: "add"
        },
        {
          key: "can_delete",
          name: "delete"
        }
      ],
      parent_id: 21,
      position: 2,
      is_menu: false,
      is_active: true,
      is_deleted: false,
      children: []
    },
    {
      id: 24,
      name: "District",
      nav_type: "main",
      translate_name: null,
      icon: "icon-menu",
      end_point: "/admin/api/v1/settings/geo-district/*",
      router_link: "/admin/settings/geo-district",
      permissions: [
        {
          key: "can_view",
          name: "view"
        },
        {
          key: "can_edit",
          name: "edit"
        },
        {
          key: "can_add",
          name: "add"
        },
        {
          key: "can_delete",
          name: "delete"
        }
      ],
      parent_id: 21,
      position: 2,
      is_menu: true,
      is_active: true,
      is_deleted: false,
      children: []
    },
    {
      id: 25,
      name: "Nav Menu",
      nav_type: "main",
      translate_name: null,
      icon: "icon-menu",
      end_point: "/admin/api/v1/common/menu/*",
      router_link: "",
      permissions: [
        {
          key: "can_view",
          name: "view"
        }
      ],
      parent_id: 1,
      position: 1,
      is_menu: false,
      is_active: true,
      is_deleted: false,
      children: []
    },
    {
      id: 26,
      name: "Province",
      nav_type: "main",
      translate_name: null,
      icon: "icon-menu",
      end_point: "/admin/api/v1/common/geo-province/*",
      router_link: "",
      permissions: [
        {
          key: "can_view",
          name: "view"
        }
      ],
      parent_id: 1,
      position: 2,
      is_menu: false,
      is_active: true,
      is_deleted: false,
      children: []
    },
    {
      id: 27,
      name: "District",
      nav_type: "main",
      translate_name: null,
      icon: "icon-menu",
      end_point: "/admin/api/v1/common/geo-district/*",
      router_link: "",
      permissions: [
        {
          key: "can_view",
          name: "view"
        }
      ],
      parent_id: 1,
      position: 3,
      is_menu: false,
      is_active: true,
      is_deleted: false,
      children: []
    },
    {
      id: 28,
      name: "Ds Division",
      nav_type: "main",
      translate_name: null,
      icon: "icon-menu",
      end_point: "/admin/api/v1/settings/geo-ds-division/*",
      router_link: "/admin/settings/geo-ds-division",
      permissions: [
        {
          key: "can_view",
          name: "view"
        },
        {
          key: "can_edit",
          name: "edit"
        },
        {
          key: "can_add",
          name: "add"
        },
        {
          key: "can_delete",
          name: "delete"
        }
      ],
      parent_id: 21,
      position: 4,
      is_menu: true,
      is_active: true,
      is_deleted: false,
      children: []
    },
    {
      id: 29,
      name: "Grama",
      nav_type: "main",
      translate_name: null,
      icon: "icon-menu",
      end_point: "/admin/api/v1/settings/geo-grama/*",
      router_link: "/admin/settings/geo-grama",
      permissions: [
        {
          key: "can_view",
          name: "view"
        },
        {
          key: "can_edit",
          name: "edit"
        },
        {
          key: "can_add",
          name: "add"
        },
        {
          key: "can_delete",
          name: "delete"
        }
      ],
      parent_id: 21,
      position: 5,
      is_menu: true,
      is_active: true,
      is_deleted: false,
      children: []
    },
    {
      id: 30,
      name: "Ds Division",
      nav_type: "main",
      translate_name: null,
      icon: "icon-menu",
      end_point: "/admin/api/v1/common/geo-ds-division/*",
      router_link: "",
      permissions: [
        {
          key: "can_view",
          name: "view"
        }
      ],
      parent_id: 1,
      position: 1,
      is_menu: false,
      is_active: true,
      is_deleted: false,
      children: []
    },
    {
      id: 31,
      name: "User",
      nav_type: "main",
      translate_name: null,
      icon: "",
      end_point: "/admin/api/v1/user-management/user/*",
      router_link: "/admin/user-management/data-collector",
      permissions: [
        {
          key: "can_delete",
          name: "delete"
        },
        {
          key: "can_add",
          name: "add"
        },
        {
          key: "can_edit",
          name: "edit"
        },
        {
          key: "can_view",
          name: "view"
        }
      ],
      parent_id: 19,
      position: 998,
      is_menu: false,
      is_active: true,
      is_deleted: false,
      children: []
    },
    {
      id: 32,
      name: "User Apply",
      nav_type: "main",
      translate_name: null,
      icon: "",
      end_point: "/admin/api/v1/user-management/user-applay/*",
      router_link: "/admin/user-management/user-apply",
      permissions: [
        {
          key: "can_add",
          name: "add"
        },
        {
          key: "can_view",
          name: "view"
        }
      ],
      parent_id: 19,
      position: 999,
      is_menu: false,
      is_active: true,
      is_deleted: false,
      children: []
    }
  ];
