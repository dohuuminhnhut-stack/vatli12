/* ============================================================
   NỘI DUNG BÀI 2: NỘI NĂNG. ĐỊNH LUẬT I CỦA NHIỆT ĐỘNG LỰC HỌC · VẬT LÍ 12
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL12-B02",
  "title": "Bài 2: Nội năng. Định luật I của nhiệt động lực học",
  "grade": "Vật lí 12 · Chương 1. Vật lí nhiệt",
  "yccd": [
    "Thực hiện thí nghiệm, nêu được: mối liên hệ nội năng của vật với năng lượng của các phân tử tạo nên vật, định luật I của nhiệt động lực học.",
    "Vận dụng được định luật I của nhiệt động lực học trong một số trường hợp đơn giản."
  ],
  "cond": "Khí lí tưởng trong xi-lanh có pít-tông. Quy ước: Q > 0 khí nhận nhiệt, Q < 0 khí tỏa nhiệt; A > 0 khí nhận công (bị nén), A < 0 khí sinh công (dãn nở). Nội năng khí lí tưởng chỉ phụ thuộc nhiệt độ; lấy nội năng ban đầu U_{0} = 1000 J để so sánh. Vị trí pít-tông chỉ minh hoạ chiều của công.",
  "closer": "Năng lượng giống tiền trong sổ sách: chuyển chỗ, đổi dạng thì được, nhưng tổng thì luôn khớp.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Dự đoán: ấn thật nhanh pít-tông của một bơm xe đạp để nén khí trong ống bơm. Coi như khí chưa kịp truyền nhiệt ra ngoài. Nhiệt độ của khí trong ống bơm sẽ thế nào?",
      "o": [
        "Nhiệt độ khí tăng lên",
        "Nhiệt độ khí giảm xuống",
        "Nhiệt độ khí không thay đổi",
        "Nhiệt độ khí dao động quanh giá trị cũ"
      ],
      "c": 0,
      "h": "Bơm xe đạp dùng nhiều thì ống bơm nóng lên. Hãy nhìn nhiệm vụ 1 trong phòng thí nghiệm.",
      "e": "Khí nhận công (A > 0) mà không truyền nhiệt (Q = 0) nên ΔU = A > 0: nội năng tăng, nhiệt độ khí tăng.",
      "r": {
        "t": "Vì sao khí nóng lên dù không nhận nhiệt lượng từ nguồn nóng nào?",
        "o": [
          "Vì nhiệt lượng tự sinh ra khi thể tích khí giảm đi",
          "Vì khí nhận công từ bên ngoài, công này làm tăng nội năng của khí",
          "Vì khối lượng khí trong ống bơm tăng lên khi bị nén",
          "Vì từng phân tử khí tự nóng lên khi bị đẩy lại gần nhau"
        ],
        "c": 1
      }
    },
    {
      "t": "Khí trong xi-lanh nhận nhiệt lượng 100 J và đồng thời sinh công 40 J. Theo định luật I (ΔU = A + Q, A > 0 khi khí nhận công), độ biến thiên nội năng của khí là:",
      "o": [
        "ΔU = +60 J",
        "ΔU = +140 J",
        "ΔU = -60 J",
        "ΔU = -140 J"
      ],
      "c": 0,
      "h": "Khí nhận nhiệt thì Q dương; khí sinh công thì A âm.",
      "e": "Q = +100 J, A = -40 J nên ΔU = A + Q = -40 + 100 = +60 J: nội năng tăng 60 J."
    },
    {
      "t": "Hệ thức ΔU = A + Q với A < 0 và Q < 0 diễn tả quá trình nào của khí?",
      "o": [
        "Khí sinh công và tỏa nhiệt",
        "Khí sinh công và nhận nhiệt",
        "Khí nhận công và tỏa nhiệt",
        "Khí nhận công và nhận nhiệt"
      ],
      "c": 0,
      "h": "Theo quy ước: A < 0 là khí sinh công; Q < 0 là khí tỏa nhiệt.",
      "e": "A < 0: khí sinh công; Q < 0: khí tỏa nhiệt. Cả hai đều làm nội năng giảm (ΔU < 0)."
    },
    {
      "t": "Nội năng của một vật được định nghĩa là:",
      "o": [
        "Tổng động năng và thế năng của các phân tử cấu tạo nên vật",
        "Động năng và thế năng của vật khi chuyển động trong trọng trường",
        "Nhiệt lượng mà vật nhận được từ các vật xung quanh",
        "Tổng động năng chuyển động nhiệt của các phân tử, không kể thế năng"
      ],
      "c": 0,
      "h": "Nội năng nói về năng lượng của các phân tử, không phải của cả vật.",
      "e": "Nội năng là tổng động năng và thế năng của các phân tử cấu tạo nên vật; nó khác cơ năng của cả vật và khác nhiệt lượng."
    }
  ],
  "MS": [
    {
      "t": "Nhiệm vụ 1: Thanh trượt xuất phát ở Q = +60 J, A = 0. Hãy làm nội năng của khí tăng mà KHÔNG truyền nhiệt (Q = 0), chỉ nhờ công: ΔU ≥ +50 J.",
      "h": "Đưa Q về 0, sau đó tăng A: A > 0 nghĩa là khí nhận công (bị nén).",
      "d": "Không có nhiệt truyền vào mà khí vẫn nóng lên.",
      "k": "Có hai cách làm thay đổi nội năng: thực hiện công và truyền nhiệt. Khi nén khí mà không truyền nhiệt (Q = 0) thì ΔU = A > 0: nội năng và nhiệt độ khí tăng."
    },
    {
      "t": "Nhiệm vụ 2: Thanh trượt xuất phát ở Q = +100 J, A = 0. Hãy làm khí nhận nhiệt (Q ≥ +60 J) và đồng thời sinh công, sao cho nhiệt độ của khí không đổi (ΔU = 0).",
      "h": "Muốn ΔU = 0 thì A và Q phải trái dấu và có độ lớn bằng nhau.",
      "d": "Khí vẫn nhận nhiệt nhưng nhiệt độ không đổi.",
      "k": "ΔU = 0 khi công khí sinh ra đúng bằng nhiệt lượng khí nhận (A = -Q): toàn bộ nhiệt lượng chuyển thành công, nội năng và nhiệt độ khí không đổi (đẳng nhiệt với khí lí tưởng)."
    },
    {
      "t": "Nhiệm vụ 3: Thanh trượt xuất phát ở Q = +100 J, A = 0. Hãy làm khí vẫn NHẬN nhiệt (Q ≥ +50 J) nhưng nhiệt độ của khí giảm (ΔU ≤ -50 J).",
      "h": "Cho khí sinh công nhiều hơn nhiệt lượng nhận vào: A âm và có độ lớn lớn hơn Q.",
      "d": "Nhận nhiệt mà vẫn lạnh đi.",
      "k": "Nhận nhiệt không có nghĩa là nóng lên. Nếu khí sinh công lớn hơn nhiệt lượng nhận (|A| > Q) thì ΔU = A + Q < 0: nội năng và nhiệt độ khí giảm."
    }
  ],
  "TF": [
    {
      "t": "Câu 1. Nói về nội năng của một vật:",
      "s": [
        {
          "t": "Nội năng của vật là tổng động năng và thế năng của các phân tử cấu tạo nên vật.",
          "v": true,
          "e": "Đúng: đây là định nghĩa nội năng."
        },
        {
          "t": "Nâng một khối sắt lên cao hơn thì nội năng của khối sắt tăng vì thế năng trọng trường tăng.",
          "v": false,
          "e": "Sai: thế năng trọng trường của cả khối sắt thuộc cơ năng. Nội năng chỉ tính năng lượng của các phân tử, và không đổi khi nhiệt độ, thể tích không đổi."
        },
        {
          "t": "Đóng búa liên tục lên thanh sắt có thể làm tăng nội năng của thanh sắt dù không cấp nhiệt cho nó.",
          "v": true,
          "e": "Đúng: búa thực hiện công lên thanh sắt nên nội năng tăng (A > 0, Q ≈ 0)."
        },
        {
          "t": "Nội năng của một vật chỉ có thể thay đổi bằng cách truyền nhiệt.",
          "v": false,
          "e": "Sai: nội năng còn thay đổi nhờ thực hiện công."
        }
      ]
    },
    {
      "t": "Câu 2. Xét khí trong xi-lanh với hệ thức ΔU = A + Q (A > 0: khí nhận công; Q > 0: khí nhận nhiệt):",
      "s": [
        {
          "t": "Khí nhận nhiệt lượng 50 J và sinh công 20 J thì nội năng của khí tăng 30 J.",
          "v": true,
          "e": "Đúng: Q = +50 J, A = -20 J nên ΔU = +30 J."
        },
        {
          "t": "Khí tỏa nhiệt lượng 30 J và nhận công 30 J thì nội năng của khí không đổi.",
          "v": true,
          "e": "Đúng: Q = -30 J, A = +30 J nên ΔU = 0."
        },
        {
          "t": "Khí đã nhận nhiệt thì nhiệt độ của khí chắc chắn tăng.",
          "v": false,
          "e": "Sai: nếu khí sinh công lớn hơn nhiệt lượng nhận thì ΔU < 0, nhiệt độ khí giảm."
        },
        {
          "t": "Nén khí trong xi-lanh cách nhiệt (Q = 0) thì ΔU = A > 0 nên nhiệt độ khí giảm.",
          "v": false,
          "e": "Sai: ΔU > 0 thì nội năng tăng, nhiệt độ khí tăng chứ không giảm."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Bẫy 1: “Vật nóng hơn thì chứa nhiều nhiệt lượng hơn.”",
      "w": "Quen nói “vật này có nhiều nhiệt”, nên tưởng nhiệt lượng là thứ vật chứa bên trong.",
      "f": "Vật chứa nội năng, còn nhiệt lượng là phần năng lượng được truyền từ vật này sang vật khác trong quá trình truyền nhiệt. Không có “nhiệt lượng của vật” nằm sẵn bên trong."
    },
    {
      "t": "Bẫy 2: “Nội năng của vật là động năng cộng thế năng của vật.”",
      "w": "Gặp từ “động năng, thế năng” là nghĩ ngay tới cơ năng của cả vật.",
      "f": "Nội năng là tổng động năng và thế năng của các phân tử cấu tạo nên vật. Nâng một vật lên cao hay ném nó đi thì cơ năng đổi, nhưng nội năng không đổi nếu nhiệt độ và thể tích không đổi."
    },
    {
      "t": "Bẫy 3: “Nhiệt độ tăng nghĩa là vật đã nhận nhiệt.”",
      "w": "Chỉ nghĩ tới việc đun nóng bằng lửa.",
      "f": "Nội năng còn tăng nhờ nhận công: nén khí nhanh, cọ xát, đóng búa. Ngược lại, khí nhận nhiệt mà sinh công đủ lớn vẫn có thể lạnh đi."
    },
    {
      "t": "Bẫy 4: “Nhận nhiệt thì Q âm” hoặc “nhận công thì A âm”.",
      "w": "Nhầm chiều quy ước, nhất là khi trong bài Cơ học “công của lực” lại tính theo cách khác.",
      "f": "Trong ΔU = A + Q, dấu được tính theo khối khí: nhận năng lượng thì dương (Q > 0, A > 0), mất năng lượng thì âm (Q < 0 khi tỏa nhiệt, A < 0 khi sinh công). Luôn đổi đề bài thành số có dấu trước khi cộng."
    }
  ],
  "MORE": [
    "Với khí lí tưởng, bỏ qua lực tương tác giữa các phân tử nên nội năng chỉ gồm tổng động năng của các phân tử và chỉ phụ thuộc nhiệt độ. Với chất lỏng, chất rắn và khí thực, nội năng còn gồm thế năng tương tác nên phụ thuộc cả nhiệt độ lẫn thể tích.",
    "Định luật I là dạng của định luật bảo toàn năng lượng cho các quá trình nhiệt: năng lượng không tự sinh ra hay mất đi mà chỉ truyền đi hoặc chuyển hoá. Vì vậy không thể chế tạo máy cứ chạy mãi mà không nhận năng lượng từ bên ngoài (động cơ vĩnh cửu loại một).",
    "Khi khí dãn đều ở áp suất p không đổi và thể tích tăng ΔV thì khí sinh công p·ΔV, tức A = -pΔV theo quy ước trong bài này."
  ]
};
