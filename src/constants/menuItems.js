const menuItems = [
  {
    id: 0,
    name: 'Demos',
    isSelect: true,
    subMenus: [],
  },

  {
    id: 1,
    name: 'Post',
    isSelect: true,
    subItems: [
      {
        id: 0,
        name: 'Post Header',
        disabled: false,
      },
      {
        id: 1,
        name: 'Post Layout',
        disabled: false,
      },
      {
        id: 2,
        name: 'Share Buttons',
        disabled: true,
      },
      {
        id: 3,
        name: 'Gallery Post',
        disabled: false,
      },
      {
        id: 4,
        name: 'Video Post',
        disabled: false,
      },
    ],
  },

  {
    id: 2,
    name: 'Features',
    isSelect: true,
    subMenus: [],
  },
  {
    id: 3,
    name: 'Categories',
    isSelect: true,
    subMenus: [],
  },
  {
    id: 4,
    name: 'Shop',
    isSelect: true,
    subMenus: [],
  },
  {
    id: 5,
    name: 'Buy Now',
    isSelect: false,
    subMenus: [],
  },
];

export default menuItems;
