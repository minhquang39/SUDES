/**
 * Dữ liệu danh mục sản phẩm tĩnh dùng cho NavBarMobile.
 * Tách ra khỏi component để tái sử dụng và giảm bundle size của component.
 *
 * TODO: Thay thế bằng API call thực tế khi backend hỗ trợ trả về cây danh mục.
 */
export const categories = [
  // Danh mục cha: Tổ yến
  {
    _id: '1',
    category_name: 'Tổ yến',
    category_slug: 'to-yen',
    parentId: null,
    image: '/images/header/navbar/1.webp',
    children: [
      {
        _id: '2',
        category_name: 'Tổ yến thô',
        category_slug: 'to-yen-tho',
        parentId: '1',
        children: [
          { _id: '3', category_name: 'Tổ yến thô loại 1', category_slug: 'to-yen-tho-loai-1', parentId: '2' },
          { _id: '4', category_name: 'Tổ yến thô loại 2', category_slug: 'to-yen-tho-loai-2', parentId: '2' },
          { _id: '5', category_name: 'Tổ yến thô loại 3', category_slug: 'to-yen-tho-loai-3', parentId: '2' },
        ],
      },
      {
        _id: '6',
        category_name: 'Tổ yến làm sạch',
        category_slug: 'to-yen-lam-sach',
        parentId: '1',
        children: [
          { _id: '7', category_name: 'Tổ yến làm sạch thường', category_slug: 'to-yen-lam-sach-thuong', parentId: '6' },
          { _id: '8', category_name: 'Tổ yến làm sạch cao cấp', category_slug: 'to-yen-lam-sach-cao-cap', parentId: '6' },
          { _id: '9', category_name: 'Tổ yến làm sạch đặc biệt', category_slug: 'to-yen-lam-sach-dac-biet', parentId: '6' },
        ],
      },
      {
        _id: '10',
        category_name: 'Tổ yến tinh chế',
        category_slug: 'to-yen-tinh-che',
        parentId: '1',
        children: [
          { _id: '11', category_name: 'Tổ yến tinh chế loại 1', category_slug: 'to-yen-tinh-che-loai-1', parentId: '10' },
          { _id: '12', category_name: 'Tổ yến tinh chế loại 2', category_slug: 'to-yen-tinh-che-loai-2', parentId: '10' },
          { _id: '13', category_name: 'Tổ yến tinh chế cao cấp', category_slug: 'to-yen-tinh-che-cao-cap', parentId: '10' },
        ],
      },
      {
        _id: '14',
        category_name: 'Tổ yến cao cấp',
        category_slug: 'to-yen-cao-cap',
        parentId: '1',
        children: [
          { _id: '15', category_name: 'Tổ yến cao cấp có đường', category_slug: 'to-yen-cao-cap-co-duong', parentId: '14' },
          { _id: '16', category_name: 'Tổ yến cao cấp ít đường', category_slug: 'to-yen-cao-cap-it-duong', parentId: '14' },
          { _id: '17', category_name: 'Tổ yến cao cấp không đường', category_slug: 'to-yen-cao-cap-khong-duong', parentId: '14' },
        ],
      },
      {
        _id: '18',
        category_name: 'Tổ yến rút lông',
        category_slug: 'to-yen-rut-long',
        parentId: '1',
        children: [
          { _id: '19', category_name: 'Chân yến rút lông', category_slug: 'chan-yen-rut-long', parentId: '18' },
          { _id: '20', category_name: 'Hồng yến rút lông', category_slug: 'hong-yen-rut-long', parentId: '18' },
          { _id: '21', category_name: 'Yến huyết rút lông', category_slug: 'yen-huyet-rut-long', parentId: '18' },
        ],
      },
      {
        _id: '22',
        category_name: 'Yến vụn',
        category_slug: 'yen-vun',
        parentId: '1',
        children: [
          { _id: '23', category_name: 'Yến vụn baby', category_slug: 'yen-vun-baby', parentId: '22' },
          { _id: '24', category_name: 'Yến vụn tinh chế', category_slug: 'yen-vun-tinh-che', parentId: '22' },
        ],
      },
    ],
  },

  // Danh mục cha: Yến chưng tươi
  {
    _id: '25',
    category_name: 'Yến chưng tươi',
    category_slug: 'yen-chung-tuoi',
    parentId: null,
    image: '/images/header/navbar/2.webp',
    children: [
      { _id: '26', category_name: 'Yến chưng dinh dưỡng', category_slug: 'yen-chung-dinh-duong', parentId: '25' },
      { _id: '27', category_name: 'Yến hũ chưng sẵn cho bé', category_slug: 'yen-hu-chung-san-cho-be', parentId: '25' },
      { _id: '28', category_name: 'Yến hũ chưng không đường', category_slug: 'yen-hu-chung-khong-duong', parentId: '25' },
      { _id: '29', category_name: 'Yến hũ chưng ít đường', category_slug: 'yen-hu-chung-it-duong', parentId: '25' },
      { _id: '30', category_name: 'Yến chưng hạt sen', category_slug: 'yen-chung-hat-sen', parentId: '25' },
    ],
  },

  // Danh mục cha: Yến nước
  {
    _id: '31',
    category_name: 'Yến nước',
    category_slug: 'yen-nuoc',
    parentId: null,
    image: '/images/header/navbar/3.webp',
    children: [
      { _id: '32', category_name: 'Yến nước chưng đường phèn', category_slug: 'yen-nuoc-chung-duong-phen', parentId: '31' },
      { _id: '33', category_name: 'Yến nước kỳ tử', category_slug: 'yen-nuoc-ky-tu', parentId: '31' },
      { _id: '34', category_name: 'Yến nước đường ăn kiêng', category_slug: 'yen-nuoc-duong-an-kieng', parentId: '31' },
      { _id: '35', category_name: 'Yến nước nha đam hạt chia', category_slug: 'yen-nuoc-nha-dam-hat-chia', parentId: '31' },
    ],
  },

  // Danh mục cha: Đông trùng hạ thảo
  {
    _id: '36',
    category_name: 'Đông trùng hạ thảo',
    category_slug: 'dong-trung-ha-thao',
    parentId: null,
    image: '/images/header/navbar/4.png',
    children: [
      { _id: '37', category_name: 'Nấm đông trùng hạ thảo tươi', category_slug: 'nam-dong-trung-ha-thao-tuoi', parentId: '36' },
      { _id: '38', category_name: 'Nấm đông trùng hạ thảo khô', category_slug: 'nam-dong-trung-ha-thao-kho', parentId: '36' },
      { _id: '39', category_name: 'Viên đông trùng hạ thảo', category_slug: 'vien-dong-trung-ha-thao', parentId: '36' },
    ],
  },

  // Danh mục cha: Sâm Hàn Quốc
  {
    _id: '40',
    category_name: 'Sâm Hàn Quốc',
    category_slug: 'sam-han-quoc',
    parentId: null,
    image: '/images/header/navbar/5.png',
    children: [
      {
        _id: '41',
        category_name: 'Hồng sâm',
        category_slug: 'hong-sam',
        parentId: '40',
        children: [
          { _id: '42', category_name: 'Kẹo hồng sâm', category_slug: 'keo-hong-sam', parentId: '41' },
          { _id: '43', category_name: 'Trà hồng sâm', category_slug: 'tra-hong-sam', parentId: '41' },
          { _id: '44', category_name: 'Cao hồng sâm', category_slug: 'cao-hong-sam', parentId: '41' },
        ],
      },
      {
        _id: '45',
        category_name: 'Thiên sâm',
        category_slug: 'thien-sam',
        parentId: '40',
        children: [
          { _id: '46', category_name: 'Thiên sâm premium', category_slug: 'thien-sam-premium', parentId: '45' },
          { _id: '47', category_name: 'Thiên sâm đông trùng', category_slug: 'thien-sam-dong-trung', parentId: '45' },
        ],
      },
      {
        _id: '48',
        category_name: 'Hắc sâm',
        category_slug: 'hack-sam',
        parentId: '40',
        children: [
          { _id: '49', category_name: 'Kẹo hắc sâm', category_slug: 'keo-hack-sam', parentId: '48' },
          { _id: '50', category_name: 'Nước hắc sâm', category_slug: 'nuoc-hack-sam', parentId: '48' },
          { _id: '51', category_name: 'Cao hắc sâm', category_slug: 'cao-hack-sam', parentId: '48' },
        ],
      },
      {
        _id: '52',
        category_name: 'Sâm tươi',
        category_slug: 'sam-tuoi',
        parentId: '40',
        children: [
          { _id: '53', category_name: 'Sâm củ tươi', category_slug: 'sam-cu-tuoi', parentId: '52' },
          { _id: '54', category_name: 'Bình sâm tươi ngâm sẵn', category_slug: 'binh-sam-tuoi-ngam-san', parentId: '52' },
        ],
      },
    ],
  },

  // Danh mục cha: Saffron
  {
    _id: '55',
    category_name: 'Saffron',
    category_slug: 'saffron',
    parentId: null,
    image: '/images/header/navbar/6.webp',
    children: [
      { _id: '56', category_name: 'Saffron Tây Á', category_slug: 'saffron-tay-a', parentId: '55' },
      { _id: '57', category_name: 'Set quà tặng Saffron', category_slug: 'set-qua-tang-saffron', parentId: '55' },
      { _id: '58', category_name: 'Mật ong Saffron', category_slug: 'mat-ong-saffron', parentId: '55' },
      { _id: '59', category_name: 'Mỹ phẩm Saffron', category_slug: 'my-pham-saffron', parentId: '55' },
    ],
  },

  // Danh mục cha: Soup
  {
    _id: '60',
    category_name: 'Soup',
    category_slug: 'soup',
    parentId: null,
    image: '/images/header/navbar/7.webp',
    children: [
      { _id: '61', category_name: 'Soup Vi cá - bào ngư - tổ yến', category_slug: 'soup-vi-ca-bao-ngu-to-yen', parentId: '60' },
      { _id: '62', category_name: 'Soup Vi cá - bào ngư', category_slug: 'soup-vi-ca-bao-ngu', parentId: '60' },
      { _id: '63', category_name: 'Bát Trân Ngư Xí Ngự Thiện', category_slug: 'bat-tran-ngu-xi-ngu-thien', parentId: '60' },
      { _id: '64', category_name: 'Bát Trân Uy Uy Ngự Thiện', category_slug: 'bat-tran-uy-uy-ngu-thien', parentId: '60' },
    ],
  },

  // Danh mục cha: Quà biếu cao cấp
  {
    _id: '65',
    category_name: 'Quà biếu cao cấp',
    category_slug: 'qua-bieu-cao-cap',
    parentId: null,
    image: '/images/header/navbar/8.png',
  },
]
