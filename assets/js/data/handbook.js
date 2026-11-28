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
      id: 'chk-tank',
      title: 'Đậy kín bể nước, lu, xô chậu quanh nhà',
      desc: 'Trẻ nhỏ có thể gặp nguy hiểm chỉ với mực nước nông 5–10 cm nếu không có nắp đậy chắc chắn.'
    },
    {
      id: 'chk-pond',
      title: 'Rào chắn và đặt biển cảnh báo tại ao hồ tưới tiêu',
      desc: 'Đặc biệt với ao lót bạt nilon rất trơn trượt: nên làm hàng rào, bậc lên xuống hoặc treo sẵn dây thừng, can nhựa.'
    },
    {
      id: 'chk-watch',
      title: 'Luôn có người lớn biết bơi giám sát khi trẻ xuống nước',
      desc: 'Không giao trẻ nhỏ cho anh chị lớn trông thay ở sông, suối, hồ bơi công cộng.'
    },
    {
      id: 'chk-rain',
      title: 'Nhắc con tránh xa suối, đập tràn sau mưa lớn',
      desc: 'Nước lũ vùng cao nguyên lên rất nhanh, đục và chảy xiết, tuyệt đối không lội qua dù thấy nông.'
    },
    {
      id: 'chk-boat',
      title: 'Trang bị áo phao đúng kích cỡ khi đi thuyền, đò',
      desc: 'Kiểm tra khóa cài áo phao chắc chắn trước khi bước xuống phương tiện thủy.'
    },
    {
      id: 'chk-rule',
      title: 'Dặn con thuộc lòng quy tắc "Hô – Ném – Chìa"',
      desc: 'Tuyệt đối không nhảy xuống nước cứu bạn; chỉ hô to, ném vật nổi hoặc chìa gậy dài.'
    }
  ],

  parentTips: [
    {
      title: 'Nhận biết "Đuối nước thầm lặng"',
      text: 'Người bị đuối nước thực tế thường không thể la hét hay vẫy tay mạnh. Dấu hiệu thường là đầu ngửa ra sau, miệng mấp máy ngang mặt nước, mắt đờ đẫn và cố ngụp lên để thở.'
    },
    {
      title: 'Số khẩn cấp cần lưu trong gia đình',
      text: 'Ghi nhớ và dán ở nơi dễ thấy: 115 (Cấp cứu Y tế), 111 (Tổng đài Quốc gia Bảo vệ Trẻ em), 114 (Cứu nạn cứu hộ).'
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
      id: 'poster-rescue',
      variant: '',
      badge: 'Quy tắc vàng cứu đuối',
      title: 'GẶP NGƯỜI ĐUỐI NƯỚC: HÔ – NÉM – CHÌA',
      items: [
        '1. HÔ TO: Kêu gọi người lớn xung quanh đến ứng cứu ngay lập tức.',
        '2. NÉM PHAO: Ném phao tròn, can nhựa rỗng đậy kín nắp hoặc chai nhựa buộc dây cho nạn nhân bám.',
        '3. CHÌA GẬY: Đứng vững trên bờ, chìa cành cây, sào dài hoặc dây thừng để kéo vào nơi an toàn.',
        '4. KHÔNG NHẢY XUỐNG: Học sinh chưa qua huấn luyện cứu hộ tuyệt đối không tự ý nhảy xuống nước.'
      ],
      footerNote: 'SafeWater – Giáo dục phòng chống đuối nước',
      hotline: 'GỌI 115 · 111'
    },
    {
      id: 'poster-pond',
      variant: 'hb-poster--warn',
      badge: 'Cảnh báo địa bàn cao nguyên',
      title: 'CẨN TRỌNG AO LÓT BẠT & THÁC SUỐI MÙA MƯA',
      items: [
        'AO HỒ LÓT BẠT: Thành bạt nilon rất trơn và dốc, nếu trượt chân xuống sẽ không có điểm bám để tự leo lên.',
        'THÁC GHỀNH, ĐẬP TRÀN: Đá phủ rêu trơn trượt, dòng nước xoáy ngầm và dâng cao đột ngột sau mưa.',
        'PHÒNG NGỪA: Cần làm hàng rào bảo vệ quanh ao tưới tiêu và treo sẵn sào dài, can nhựa nổi tại bờ ao.',
        'KHI GẶP SỰ CỐ: Bình tĩnh ngửa mặt thả nổi, giữ hơi thở đều và hô cứu hộ.'
      ],
      footerNote: 'Dán tại lớp học & khu vực gần ao hồ',
      hotline: 'CỨU NẠN 114 · 115'
    },
    {
      id: 'poster-family',
      variant: 'hb-poster--check',
      badge: 'Cẩm nang gia đình',
      title: '5 VIỆC CHA MẸ LÀM NGAY ĐỂ BẢO VỆ CON',
      items: [
        '1. Đậy kín mọi bể chứa nước, xô chậu, hố ga trong khuôn viên nhà.',
        '2. Không để trẻ tự ý đi tắm sông, suối, hồ hoặc chơi gần ao tưới tiêu.',
        '3. Luôn mặc áo phao đúng chuẩn khi di chuyển bằng thuyền, đò.',
        '4. Cho trẻ học bơi an toàn và kỹ năng tự nổi, xử lý chuột rút.',
        '5. Nhắc trẻ nhớ quy tắc Hô – Ném – Chìa và số cấp cứu 115.'
      ],
      footerNote: 'Phụ huynh & Nhà trường chung tay vì trẻ em',
      hotline: 'KHẨN CẤP 115'
    }
  ]
};
