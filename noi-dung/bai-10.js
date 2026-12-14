/* ============================================================
   NỘI DUNG BÀI 10: ĐỊNH LUẬT CHARLES · VẬT LÍ 12
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL12-B10",
  "title": "Bài 10: Định luật Charles",
  "grade": "Vật lí 12 · Chương 2. Khí lí tưởng",
  "yccd": [
    "Định nghĩa được quá trình đẳng áp.",
    "Phát biểu được nội dung và viết được biểu thức định luật Charles.",
    "Nêu được ý nghĩa của độ không tuyệt đối.",
    "Vận dụng định luật Charles giải được một số bài tập đơn giản và giải thích được một số hiện tượng trong cuộc sống."
  ],
  "cond": "Một lượng khí heli xác định (n ≈ 2,4×10^{-3} mol, vẽ 20 hạt) trong xilanh có pít-tông tự do, áp suất giữ không đổi trong mỗi thí nghiệm. Heli gần đúng khí lí tưởng trong cả khoảng −150 °C đến 150 °C. T (K) = t (°C) + 273. Phần đường nét đứt trên đồ thị là ngoại suy, không đo được thật.",
  "closer": "Muốn thể tích về 0 thì phải xuống tận −273 °C: tới nơi đó, đến thước đo cũng lạnh cóng.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Dự đoán: một lượng khí xác định trong xilanh có pít-tông nhẹ, tự do (áp suất khí không đổi). Đun khí từ 27 °C lên 54 °C (số đo °C tăng gấp đôi). Thể tích khí sẽ thế nào?",
      "o": [
        "Tăng lên gấp đôi vì nhiệt độ của khí tăng gấp đôi",
        "Tăng lên nhưng chưa tới 1,1 lần thể tích ban đầu",
        "Vẫn giữ nguyên vì áp suất của khí không đổi",
        "Giảm đi vì khí nóng lên thì thưa phân tử hơn"
      ],
      "c": 1,
      "h": "Đổi sang kenvin trước: 27 °C và 54 °C ứng với bao nhiêu K? Thử kéo thanh nhiệt độ trong phòng thí nghiệm.",
      "e": "T_{1} = 300 K, T_{2} = 327 K; ở áp suất không đổi V tỉ lệ T nên V_{2}/V_{1} = 327/300 ≈ 1,09. Thể tích chỉ tăng khoảng 9%.",
      "r": {
        "t": "Vì sao thể tích không tăng gấp đôi khi số đo °C tăng gấp đôi?",
        "o": [
          "V tỉ lệ với nhiệt độ tuyệt đối T (K), mà T chỉ tăng từ 300 K lên 327 K",
          "V chỉ tăng gấp đôi khi áp suất của khí cũng được tăng gấp đôi theo",
          "V tỉ lệ với số đo °C nhưng khí nở ra không đều khi được đun nóng",
          "V không phụ thuộc nhiệt độ khi áp suất của lượng khí giữ không đổi"
        ],
        "c": 0
      }
    },
    {
      "t": "Kéo dài đường biểu diễn V theo t (°C) của một lượng khí xác định ở áp suất không đổi, nó cắt trục nhiệt độ tại điểm nào và điều đó cho biết gì?",
      "o": [
        "Tại −273 °C (0 K), độ không tuyệt đối: theo ngoại suy, khí lí tưởng khi đó có V = 0",
        "Tại 0 °C: ở nhiệt độ đó mọi chất khí hoá lỏng nên thể tích khí giảm xuống bằng không",
        "Tại −273 °C: khí chuyển sang thể lỏng nên thể tích khí bằng thể tích của chất lỏng đó",
        "Tại −100 °C: ở nhiệt độ đó mọi chất khí đều đã hoá rắn hoàn toàn và không co thêm"
      ],
      "c": 0,
      "h": "Nhìn đồ thị bên phải trong phòng thí nghiệm: phần nét đứt kéo dài về phía lạnh.",
      "e": "Ngoại suy đường thẳng V–t cho V = 0 tại −273 °C, tức 0 K (độ không tuyệt đối). Không có nhiệt độ nào thấp hơn; thực tế khí thật hoá lỏng trước khi tới đó."
    },
    {
      "t": "Quá trình biến đổi trạng thái của một lượng khí khi áp suất không đổi gọi là quá trình đẳng áp. Với quá trình này, biểu thức nào đúng (T là nhiệt độ tuyệt đối, t là nhiệt độ °C)?",
      "o": [
        "V_{1}/T_{1} = V_{2}/T_{2}",
        "V_{1}/t_{1} = V_{2}/t_{2} (t theo °C)",
        "V_{1}T_{1} = V_{2}T_{2} (T theo K)",
        "p_{1}V_{1} = p_{2}V_{2} (T không đổi)"
      ],
      "c": 0,
      "h": "Định luật Charles: V tỉ lệ thuận với đại lượng nào của nhiệt độ?",
      "e": "Định luật Charles: p và lượng khí không đổi thì V/T = hằng số, tức V_{1}/T_{1} = V_{2}/T_{2} với T tính bằng K. p_{1}V_{1} = p_{2}V_{2} là định luật Boyle."
    },
    {
      "t": "Quả bóng bàn bị móp nhẹ (khí bên trong vẫn kín) được nhúng vào nước nóng thì phồng trở lại. Giải thích gần đúng nào đúng?",
      "o": [
        "Khí nóng lên ở áp suất gần như không đổi nên thể tích tăng, đẩy chỗ móp phồng ra",
        "Lượng khí trong bóng tăng lên vì hơi nước nóng thấm qua vỏ bóng vào bên trong quả bóng",
        "Nhiệt độ tăng làm áp suất khí giảm nên khí bị hút ra ngoài, làm cho bóng phồng lên",
        "Vỏ bóng nóng lên và co lại nên ép chỗ móp trở về hình dạng ban đầu của nó"
      ],
      "c": 0,
      "h": "Khí trong bóng bị đun nóng, còn lượng khí và áp suất thì gần như không đổi: đại lượng nào phải tăng?",
      "e": "Khí kín, áp suất gần như không đổi nên V/T = hằng số: nhiệt độ tăng thì thể tích tăng, đẩy chỗ móp phồng lên."
    }
  ],
  "MS": [
    {
      "t": "Nhiệm vụ 1: Khí đang ở 27 °C. Nung nóng cho tới khi thể tích khí tăng thêm khoảng 20% so với lúc 27 °C (cùng áp suất). Đọc dòng \"so với khi 27 °C\" ở bảng số liệu.",
      "h": "V tỉ lệ với T (kenvin), không phải với số °C. Cần T = 1,2 × 300 K = 360 K, tức bao nhiêu °C?",
      "d": "V tăng 20% khi T tăng 20%: T = 360 K, tức t = 87 °C (chứ không phải 32,4 °C).",
      "k": "Ở áp suất không đổi, V/T = hằng số với T tính bằng kenvin: V tăng bao nhiêu lần thì T tăng bấy nhiêu lần. Đừng lấy tỉ số nhiệt độ °C."
    },
    {
      "t": "Nhiệm vụ 2: Kéo thanh nhiệt độ và để ý V/T. Sau đó chọn áp suất sao cho V/T bằng 0,125 cm³/K (nhiệt độ tuỳ ý).",
      "h": "V/T = 0,2/p (p tính bằng ×10⁵ Pa). Cần p bằng bao nhiêu để V/T = 0,125?",
      "d": "V/T = 0,2/1,6 = 0,125 cm³/K, và giá trị này không đổi dù nhiệt độ thay đổi.",
      "k": "Ở mỗi áp suất không đổi, V/T là một hằng số (đường V–T là đường thẳng qua gốc toạ độ). Áp suất khác thì hằng số khác (đường dốc hơn khi áp suất nhỏ hơn)."
    },
    {
      "t": "Nhiệm vụ 3: Làm lạnh khí từ 27 °C cho tới khi thể tích chỉ còn khoảng một nửa so với lúc 27 °C (cùng áp suất). Quan sát nhiệt kế và đường nét đứt.",
      "h": "Thể tích giảm một nửa khi T giảm một nửa, không phải khi số °C giảm một nửa. T cần đạt bao nhiêu kenvin?",
      "d": "T = 150 K, tức t ≈ −123 °C: rất lạnh, nhưng vẫn còn cách độ không tuyệt đối 150 K.",
      "k": "V tỉ lệ T nên V → 0 khi T → 0 K (−273 °C), độ không tuyệt đối. Thể tích không giảm một nửa ở khoảng 13,5 °C như tính nhầm theo °C."
    }
  ],
  "TF": [
    {
      "t": "Câu 1. Xét một lượng khí xác định được giữ ở áp suất không đổi:",
      "s": [
        {
          "t": "Quá trình biến đổi trạng thái của khối khí khi giữ áp suất không đổi gọi là quá trình đẳng áp.",
          "v": true,
          "e": "Đúng: đây là định nghĩa quá trình đẳng áp."
        },
        {
          "t": "Thể tích khí tỉ lệ thuận với nhiệt độ theo thang Celsius.",
          "v": false,
          "e": "Sai: thể tích tỉ lệ thuận với nhiệt độ tuyệt đối T (kenvin), không tỉ lệ với t (°C)."
        },
        {
          "t": "Đồ thị V theo T (K) là đường thẳng mà đường kéo dài đi qua gốc toạ độ.",
          "v": true,
          "e": "Đúng: V/T = hằng số nên V–T là đường thẳng đi qua gốc toạ độ."
        },
        {
          "t": "Đồ thị V theo t (°C), khi kéo dài, cắt trục nhiệt độ tại 0 °C.",
          "v": false,
          "e": "Sai: đường kéo dài cắt trục nhiệt độ tại −273 °C (ứng với 0 K)."
        }
      ]
    },
    {
      "t": "Câu 2. Khí trong xilanh có pít-tông tự do, ở 27 °C có thể tích 60 cm³. Đun nóng khí đến 87 °C (áp suất không đổi):",
      "s": [
        {
          "t": "Nhiệt độ tuyệt đối của khí tăng từ 300 K lên 360 K.",
          "v": true,
          "e": "Đúng: 27 + 273 = 300 K; 87 + 273 = 360 K."
        },
        {
          "t": "Thể tích khí lúc sau là 72 cm³.",
          "v": true,
          "e": "Đúng: V_{2} = 60 × 360/300 = 72 cm³."
        },
        {
          "t": "Thể tích khí lúc sau khoảng 193 cm³, vì 60 × 87/27 ≈ 193.",
          "v": false,
          "e": "Sai: đã lấy tỉ số nhiệt độ theo °C; phải dùng kenvin, V_{2} = 72 cm³."
        },
        {
          "t": "Nếu sau đó làm lạnh xuống 0 °C thì thể tích giảm còn 30 cm³ (một nửa).",
          "v": false,
          "e": "Sai: 0 °C là 273 K nên V = 60 × 273/300 = 54,6 cm³; thể tích chỉ giảm một nửa khi T giảm một nửa (150 K)."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Bẫy 1: “Nhiệt độ tăng gấp đôi (từ 20 °C lên 40 °C) thì thể tích khí cũng tăng gấp đôi.”",
      "w": "Quen lấy tỉ số các số đo theo °C.",
      "f": "Phải dùng kenvin: 293 K lên 313 K, thể tích chỉ tăng khoảng 7%. Thể tích gấp đôi khi nhiệt độ tuyệt đối gấp đôi (từ 293 K lên 586 K)."
    },
    {
      "t": "Bẫy 2: “Ở −273 °C khí thực sự có thể tích bằng 0.”",
      "w": "Đọc đồ thị nét đứt như số liệu đo được.",
      "f": "Đó là kết quả ngoại suy của khí lí tưởng. Khí thật hoá lỏng trước khi tới đó (heli hoá lỏng ở khoảng 4 K), và không thể làm lạnh tới đúng 0 K."
    },
    {
      "t": "Bẫy 3: “Định luật Charles đúng với mọi quá trình đun nóng khí.”",
      "w": "Quên điều kiện áp suất và lượng khí không đổi.",
      "f": "Chỉ đúng khi áp suất và lượng khí không đổi. Đun khí trong bình kín (thể tích không đổi) thì áp suất tăng chứ thể tích không tăng."
    },
    {
      "t": "Bẫy 4: “Đồ thị V theo t (°C) là đường thẳng đi qua gốc toạ độ.”",
      "w": "Nhầm với đồ thị V theo T (kenvin).",
      "f": "Đường V–T đi qua gốc toạ độ. Đường V–t là đường thẳng cắt trục V tại thể tích ở 0 °C và cắt trục t tại −273 °C, không đi qua gốc (0 °C, 0)."
    }
  ],
  "MORE": [
    "Jacques Charles phát hiện quan hệ này vào khoảng năm 1787 nhưng chưa công bố; Joseph Gay-Lussac công bố các phép đo chính xác vào năm 1802, nên ở một số nước còn gọi là định luật Charles – Gay-Lussac.",
    "Độ không tuyệt đối chính xác là 0 K = −273,15 °C; trong chương trình lấy gần đúng T (K) = t (°C) + 273. Trong phòng thí nghiệm, người ta làm lạnh tới rất gần 0 K (cỡ phần tỉ kenvin) nhưng chưa bao giờ đạt tới đúng 0 K.",
    "Khí cầu khí nóng bay được vì khi đun nóng ở áp suất khí quyển, không khí trong khí cầu nở ra, khối lượng riêng nhỏ hơn không khí lạnh xung quanh nên có lực đẩy Ác-si-mét thắng trọng lượng."
  ]
};
