/* data/handbook.js – Dữ liệu Cẩm nang Phụ huynh, Giáo viên & Tài liệu In ấn */
window.SW = window.SW || {};
SW.data = SW.data || {};

SW.data.handbook = {
  tabs: [
    { id: 'sec-parent', label: '1. Dành cho Phụ huynh' },
    { id: 'sec-teacher', label: '2. Dành cho Giáo viên' },
    { id: 'sec-print', label: '3. Tài liệu In ấn (A4)' }
  ],

  parentChecklist: [
    {
      id: 'chk-1',
      title: 'Đậy kín, che chắn dụng cụ chứa nước',
      desc: 'Bể, giếng, lu, thùng, xô, chậu… cần có nắp đậy chắc chắn để trẻ nhỏ không bị ngã vào.'
    },
    {
      id: 'chk-2',
      title: 'Rào chắn, cảnh báo khu vực nước sâu',
      desc: 'Ao, hồ tưới tiêu, hồ lót bạt, kênh mương… cần làm hàng rào, biển cảnh báo và bố trí dây/sào thoát hiểm.'
    },
    {
      id: 'chk-3',
      title: 'Luôn giám sát trẻ khi ở gần hoặc xuống nước',
      desc: 'Khi trẻ tắm, bơi, vui chơi, đi thuyền, đò… phải có người lớn biết bơi theo sát.'
    },
    {
      id: 'chk-4',
      title: 'Không cho trẻ đến gần sông, suối, thác, đập tràn khi mưa lớn, nước chảy xiết',
      desc: 'Nước lũ vùng cao nguyên dâng nhanh và có dòng xoáy ngầm rất nguy hiểm.'
    },
    {
      id: 'chk-5',
      title: 'Trang bị và mặc áo phao đúng cách',
      desc: 'Luôn kiểm tra khóa cài áo phao khi đi thuyền hoặc tham gia hoạt động trên sông, hồ, biển.'
    },
    {
      id: 'chk-6',
      title: 'Cho trẻ học bơi và kỹ năng an toàn dưới nước',
      desc: 'Rèn kỹ năng thả nổi ngửa, giữ bình tĩnh khi gặp sự cố và cách gọi trợ giúp.'
    },
    {
      id: 'chk-7',
      title: 'Khi đi biển, chỉ tắm ở khu vực an toàn',
      desc: 'Chọn bãi tắm có lực lượng cứu hộ, tuân thủ cờ cảnh báo và hướng dẫn của lực lượng chức năng.'
    },
    {
      id: 'chk-8',
      title: 'Ghi nhớ và hướng dẫn trẻ gọi số khẩn cấp khi cần',
      desc: '114 (Cứu nạn, cứu hộ), 115 (Cấp cứu y tế) và 111 (Tổng đài bảo vệ trẻ em).'
    }
  ],

  parentPosters: [
    {
      id: 'mau-1',
      name: 'Mẫu 1 · Sổ tay ghim ảnh',
      image: '../assets/img/parent-checklist-1.jpg',
      alt: 'Bảng kiểm an toàn dành cho phụ huynh SafeWater – Mẫu 1',
      ticks: [
        { id: 'chk-1', left: '35.74219%', top: '29.50933%', label: 'Đậy kín, che chắn dụng cụ chứa nước' },
        { id: 'chk-2', left: '35.74219%', top: '36.97305%', label: 'Rào chắn, cảnh báo khu vực nước sâu' },
        { id: 'chk-3', left: '35.74219%', top: '44.50587%', label: 'Luôn giám sát trẻ khi ở gần hoặc xuống nước' },
        { id: 'chk-4', left: '35.74219%', top: '51.96959%', label: 'Không cho trẻ đến gần sông suối, thác, đập tràn khi mưa lớn' },
        { id: 'chk-5', left: '35.74219%', top: '58.88044%', label: 'Trang bị và mặc áo phao đúng cách' },
        { id: 'chk-6', left: '35.74219%', top: '65.99862%', label: 'Cho trẻ học bơi và kỹ năng an toàn dưới nước' },
        { id: 'chk-7', left: '35.74219%', top: '73.39323%', label: 'Khi đi biển, chỉ tắm ở khu vực an toàn' },
        { id: 'chk-8', left: '35.74219%', top: '81.06427%', label: 'Ghi nhớ và hướng dẫn trẻ gọi số khẩn cấp khi cần' }
      ]
    },
    {
      id: 'mau-2',
      name: 'Mẫu 2 · Bảng kiểm hiện đại',
      image: '../assets/img/parent-checklist-2.jpg',
      alt: 'Bảng kiểm an toàn dành cho phụ huynh SafeWater – Mẫu 2',
      ticks: [
        { id: 'chk-1', left: '8.00781%', top: '31.99724%', label: 'Đậy kín, che chắn dụng cụ chứa nước' },
        { id: 'chk-2', left: '8.00781%', top: '39.66828%', label: 'Rào chắn, cảnh báo khu vực nước sâu' },
        { id: 'chk-3', left: '8.00781%', top: '47.20111%', label: 'Luôn giám sát trẻ khi ở gần hoặc xuống nước' },
        { id: 'chk-4', left: '8.00781%', top: '55.28680%', label: 'Không cho trẻ đến gần sông suối, thác, đập tràn khi mưa lớn' },
        { id: 'chk-5', left: '8.00781%', top: '62.88874%', label: 'Trang bị và mặc áo phao đúng cách' },
        { id: 'chk-6', left: '8.00781%', top: '71.18176%', label: 'Cho trẻ học bơi và kỹ năng an toàn dưới nước' },
        { id: 'chk-7', left: '8.00781%', top: '78.50726%', label: 'Khi đi biển, chỉ tắm ở khu vực an toàn' },
        { id: 'chk-8', left: '8.00781%', top: '87.07671%', label: 'Ghi nhớ và hướng dẫn trẻ gọi số khẩn cấp khi cần' }
      ]
    },
    {
      id: 'mau-3',
      name: 'Mẫu 3 · Thẻ màu pastel',
      image: '../assets/img/parent-checklist-3.jpg',
      alt: 'Bảng kiểm an toàn dành cho phụ huynh SafeWater – Mẫu 3',
      ticks: [
        { id: 'chk-1', left: '36.42578%', top: '25.22460%', label: 'Đậy kín, che chắn dụng cụ chứa nước' },
        { id: 'chk-2', left: '36.32812%', top: '31.09883%', label: 'Rào chắn, cảnh báo khu vực nước sâu' },
        { id: 'chk-3', left: '36.23047%', top: '36.83483%', label: 'Luôn giám sát trẻ khi ở gần hoặc xuống nước' },
        { id: 'chk-4', left: '36.13281%', top: '42.84727%', label: 'Không cho trẻ đến gần sông suối, thác, đập tràn khi mưa lớn' },
        { id: 'chk-5', left: '35.93750%', top: '48.92882%', label: 'Trang bị và mặc áo phao đúng cách' },
        { id: 'chk-6', left: '35.93750%', top: '55.42502%', label: 'Cho trẻ học bơi và kỹ năng an toàn dưới nước' },
        { id: 'chk-7', left: '35.93750%', top: '61.99032%', label: 'Khi đi biển, chỉ tắm ở khu vực an toàn' },
        { id: 'chk-8', left: '36.03516%', top: '68.69385%', label: 'Ghi nhớ và hướng dẫn trẻ gọi số khẩn cấp khi cần' }
      ]
    }
  ],

  parentTips: [
    {
      title: 'Nhận biết "Đuối nước thầm lặng"',
      text: 'Người bị đuối nước thực tế thường không thể la hét hay vẫy tay mạnh. Dấu hiệu thường là đầu ngửa ra sau, miệng mấp máy ngang mặt nước, mắt đờ đẫn và cố ngụp lên để thở.'
    },
    {
      title: 'Số khẩn cấp cần lưu trong gia đình',
      text: '114: Cứu nạn, cứu hộ (ứng cứu dưới nước, mưa lũ) · 115: Cấp cứu Y tế (hướng dẫn sơ cứu, xe cứu thương) · 111: Tổng đài Quốc gia Bảo vệ Trẻ em.'
    }
  ],

  teacherSteps: [
    {
      time: 'Phút 1 – 3\nKhởi động',
      title: 'Đặt tình huống thực tế địa phương',
      points: [
        'Chiếu phần mở đầu Trang chủ SafeWater hoặc hỏi nhanh học sinh về các điểm nước sâu quanh trường, ao tưới tiêu gần nhà.',
        'Nhấn mạnh 2 sai lầm phổ biến: biết bơi vẫn có thể đuối nước và nhảy xuống cứu bạn trực tiếp rất nguy hiểm.'
      ]
    },
    {
      time: 'Phút 4 – 10\nThực hành',
      title: 'Tương tác Bài học & Trò chơi trên SafeWater',
      points: [
        'Mở mục Kiến thức để cả lớp cùng xem quy tắc Hô – Ném – Chìa và cách thả nổi ngửa khi bị chuột rút.',
        'Cho đại diện 2–3 nhóm học sinh thi thử trên trò chơi "Đội viên tuần tra an toàn" hoặc "Cuộc chiến cứu người".'
      ]
    },
    {
      time: 'Phút 11 – 15\nĐo lường',
      title: 'Kiểm tra nhanh & Thu thập Khảo sát NCKH',
      points: [
        'Hướng dẫn học sinh quét mã QR ở trang Giới thiệu để làm bài Kiểm tra 14 câu ghi danh Bảng Vàng.',
        'Cho học sinh điền Phiếu Khảo sát sau trải nghiệm để tổng hợp số liệu đánh giá hiệu quả giáo dục.'
      ]
    }
  ],

  posters: [
    {
      id: 'poster-ho-nem-chia',
      name: 'Quy tắc: Hô – Ném – Chìa',
      image: '../assets/img/poster-ho-nem-chia.jpg',
      alt: 'Áp phích Quy tắc vàng cứu đuối: Hô – Ném – Chìa SafeWater',
      downloadName: 'SafeWater-Poster-Ho-Nem-Chia.jpg'
    },
    {
      id: 'poster-ao-lot-bat',
      name: 'Cảnh báo: Ao lót bạt & Thác suối',
      image: '../assets/img/poster-ao-lot-bat.jpg',
      alt: 'Áp phích Cảnh báo Ao lót bạt và Thác suối mùa mưa SafeWater',
      downloadName: 'SafeWater-Poster-Ao-Lot-Bat.jpg'
    },
    {
      id: 'poster-5-viec-cha-me',
      name: 'Gia đình: 5 việc cha mẹ làm ngay',
      image: '../assets/img/poster-5-viec-cha-me.jpg',
      alt: 'Áp phích 5 việc cha mẹ làm ngay để bảo vệ con SafeWater',
      downloadName: 'SafeWater-Poster-5-Viec-Cha-Me.jpg'
    }
  ]
};
