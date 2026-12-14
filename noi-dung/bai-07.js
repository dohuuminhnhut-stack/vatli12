/* ============================================================
   NỘI DUNG BÀI 7: BÀI TẬP VỀ VẬT LÍ NHIỆT · VẬT LÍ 12
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL12-B07",
  "title": "Bài 7: Bài tập về vật lí nhiệt",
  "grade": "Vật lí 12 · Chương 1. Vật lí nhiệt",
  "yccd": [
    "Trình bày được những kiến thức cơ bản đã học trong Chương I Vật lí nhiệt.",
    "Biết cách giải bài tập định tính, định lượng có liên quan đến các kiến thức của chương."
  ],
  "cond": "Nước tinh khiết, áp suất khí quyển chuẩn, bỏ qua hao phí. Hằng số: c nước = 4200 J/(kg·K), c nước đá = 2100 J/(kg·K), λ nước đá = 3,34×10^{5} J/kg, L nước = 2,26×10^{6} J/kg; T(K) = t(°C) + 273. Định luật 1 nhiệt động lực học: ΔU = A + Q (A > 0 khi hệ nhận công, Q > 0 khi hệ nhận nhiệt). Đồ thị vẽ đúng tỉ lệ nhiệt lượng.",
  "closer": "Muốn biến đá thành hơi, em phải trả “phí” bốn lần: ba lần nhỏ và một lần rất to ở khâu cuối.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Dự đoán: 1 kg nước đá ở −20 °C được cấp nhiệt liên tục cho tới khi toàn bộ biến thành hơi nước ở 100 °C (áp suất khí quyển chuẩn). Giai đoạn nào cần nhiều nhiệt lượng nhất?",
      "o": [
        "Đá nóng lên từ −20 °C đến 0 °C",
        "Đá tan thành nước ở 0 °C",
        "Nước nóng lên từ 0 °C đến 100 °C",
        "Nước hóa hơi ở 100 °C"
      ],
      "c": 3,
      "h": "Ước lượng từng giai đoạn: mcΔt, λm, mcΔt, Lm. Số nào lớn nhất?",
      "e": "Với 1 kg: đá nóng lên 2100×20 = 4,2×10^{4} J; đá tan 3,34×10^{5} J; nước nóng lên 4200×100 = 4,2×10^{5} J; hóa hơi 2,26×10^{6} J. Hóa hơi lớn nhất, chiếm khoảng 74% tổng nhiệt lượng.",
      "r": {
        "t": "Vì sao giai đoạn hóa hơi cần nhiều nhiệt nhất?",
        "o": [
          "Vì L = 2,26×10^{6} J/kg lớn hơn nhiều so với λ và so với mcΔt trên mỗi kilôgam",
          "Vì trong giai đoạn đó nhiệt độ của chất tăng nhanh nhất",
          "Vì hơi nước có nhiệt dung riêng lớn hơn nước đá và nước",
          "Vì giai đoạn đó kéo dài đúng bằng các giai đoạn còn lại cộng lại"
        ],
        "c": 0
      }
    },
    {
      "t": "Khối nước 2,0 kg ở 27 °C nhận nhiệt lượng 168 kJ (c = 4200 J/(kg·K), bỏ qua hao phí, không có chuyển thể). Nhiệt độ cuối của nước theo thang Kelvin là:",
      "o": [
        "47 K",
        "320 K",
        "293 K",
        "347 K"
      ],
      "c": 1,
      "h": "Tính Δt (cũng bằng ΔT) từ Q = mcΔt, rồi đổi sang Kelvin bằng T = t + 273.",
      "e": "Δt = Q/(mc) = 168000/(2×4200) = 20 K. Nhiệt độ cuối t = 27 + 20 = 47 °C, nên T = 47 + 273 = 320 K. (27 °C = 300 K, cộng thêm 20 K cũng được 320 K.)"
    },
    {
      "t": "Thả 0,10 kg nước đá ở 0 °C vào 0,30 kg nước ở 40 °C trong bình cách nhiệt (bỏ qua hao phí và nhiệt dung của bình). Cho c = 4200 J/(kg·K), λ = 3,34×10^{5} J/kg. Nhiệt độ cân bằng xấp xỉ:",
      "o": [
        "10 °C",
        "30 °C",
        "20 °C",
        "0 °C, đá chưa tan hết"
      ],
      "c": 0,
      "h": "So nhiệt lượng nước toả khi hạ về 0 °C với nhiệt lượng cần để tan hết đá, rồi viết phương trình cân bằng nhiệt.",
      "e": "Nước toả tối đa 0,30×4200×40 = 50400 J, lớn hơn nhiệt cần để tan hết đá (0,10×3,34×10^{5} = 33400 J), nên đá tan hết. Cân bằng: 0,30×4200×(40 − t) = 33400 + 0,10×4200×t, suy ra t = 17000/1680 ≈ 10 °C."
    },
    {
      "t": "Một hệ nhận nhiệt lượng 500 J và đồng thời thực hiện công 200 J lên môi trường. Theo định luật 1 của nhiệt động lực học, độ biến thiên nội năng của hệ là:",
      "o": [
        "+700 J",
        "+300 J",
        "−300 J",
        "−700 J"
      ],
      "c": 1,
      "h": "ΔU = A + Q với A > 0 khi hệ nhận công. Hệ sinh công thì A mang dấu gì?",
      "e": "Q = +500 J (nhận nhiệt), A = −200 J (hệ sinh công). ΔU = A + Q = −200 + 500 = +300 J, nội năng tăng 300 J."
    }
  ],
  "MS": [
    {
      "t": "Nhiệm vụ 1: Nước đá 1,0 kg. Kéo Q để khối chất đang ở giai đoạn tan: còn cả đá lẫn nước, nhiệt độ đúng 0 °C. Xem công thức nào đang được dùng.",
      "h": "Đoạn nằm ngang thấp trên đồ thị (thanh ② đang được tô đậm).",
      "d": "Giai đoạn đang tan dùng Q = λm.",
      "k": "Đang tan: nhiệt độ giữ 0 °C và dùng Q = λm. Đoạn nào nhiệt độ thay đổi thì dùng Q = mcΔt; đoạn nằm ngang thì dùng λm (nóng chảy) hoặc Lm (hóa hơi)."
    },
    {
      "t": "Nhiệm vụ 2: Nước đá 1,0 kg (nhiệt độ ban đầu tùy chọn). Kéo Q để nước vừa sôi (t = 100 °C, lượng hơi chưa tới 15% khối lượng). Em cần cộng nhiệt lượng của mấy giai đoạn?",
      "h": "Phải đi qua ba thanh ①②③ (đều đầy) rồi mới tới thanh ④.",
      "d": "Nhiệt lượng là tổng ba giai đoạn đầu.",
      "k": "Muốn nước đá thành nước sôi phải cộng ba phần: Q_{1} + Q_{2} + Q_{3}. Quên phần nóng chảy (λm) là sai lầm hay gặp."
    },
    {
      "t": "Nhiệm vụ 3: Kéo Q để khối chất là nước lỏng có nhiệt độ từ 300 K đến 340 K. Nhìn cả hai nhiệt độ t (°C) và T (K) ở đồ thị.",
      "h": "T = t + 273, nên 300 K ứng với 27 °C và 340 K ứng với 67 °C. Đoạn nước nóng lên là thanh ③.",
      "d": "Đổi giữa Celsius và Kelvin: T = t + 273.",
      "k": "Thang Kelvin: T = t + 273; độ chênh lệch nhiệt độ ΔT (K) = Δt (°C) nên trong Q = mcΔt không cần đổi sang Kelvin."
    }
  ],
  "TF": [
    {
      "t": "Câu 1. Về các kiến thức cơ bản của Chương 1 Vật lí nhiệt:",
      "s": [
        {
          "t": "Nhiệt độ 27 °C ứng với 300 K trong thang Kelvin.",
          "v": true,
          "e": "Đúng: T = t + 273 = 27 + 273 = 300 K."
        },
        {
          "t": "Khi nước đá đang tan ở 0 °C, nhiệt lượng cấp vào làm tăng động năng trung bình của các phân tử.",
          "v": false,
          "e": "Sai: nhiệt độ giữ 0 °C nên động năng trung bình không đổi; nhiệt lượng làm tăng thế năng tương tác (phá vỡ cấu trúc tinh thể)."
        },
        {
          "t": "Độ tăng nhiệt độ 20 K bằng độ tăng nhiệt độ 20 °C.",
          "v": true,
          "e": "Đúng: hiệu nhiệt độ trong thang Kelvin và Celsius bằng nhau."
        },
        {
          "t": "Hệ nhận công và toả nhiệt thì nội năng của hệ chắc chắn tăng.",
          "v": false,
          "e": "Sai: ΔU = A + Q với A > 0 và Q < 0, kết quả có thể dương, âm hoặc bằng 0 tùy độ lớn của A và Q."
        }
      ]
    },
    {
      "t": "Câu 2. Cho c nước = 4200 J/(kg·K), λ = 3,34×10^{5} J/kg, L = 2,26×10^{6} J/kg. Biến 1,0 kg nước đá ở 0 °C thành hơi nước ở 100 °C, bỏ qua hao phí:",
      "s": [
        {
          "t": "Để nước đá tan hết thành nước ở 0 °C cần nhiệt lượng 3,34×10^{5} J.",
          "v": true,
          "e": "Đúng: Q = λm = 3,34×10^{5} × 1,0 J."
        },
        {
          "t": "Để nước từ 0 °C nóng lên đến 100 °C cần nhiệt lượng 4,2×10^{5} J.",
          "v": true,
          "e": "Đúng: Q = mcΔt = 1,0 × 4200 × 100 = 4,2×10^{5} J."
        },
        {
          "t": "Tổng nhiệt lượng cần thiết là 3,34×10^{5} + 2,26×10^{6} = 2,594×10^{6} J.",
          "v": false,
          "e": "Sai: thiếu giai đoạn nước nóng lên từ 0 °C đến 100 °C. Tổng đúng là 3,34×10^{5} + 4,2×10^{5} + 2,26×10^{6} = 3,014×10^{6} J."
        },
        {
          "t": "Giai đoạn hóa hơi chiếm khoảng một nửa tổng nhiệt lượng.",
          "v": false,
          "e": "Sai: 2,26×10^{6}/3,014×10^{6} ≈ 75%, nên hóa hơi chiếm khoảng ba phần tư."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Bẫy 1: “Đá −20 °C thành nước 40 °C chỉ cần Q = mcΔt với Δt = 60 °C.”",
      "w": "Coi cả quá trình là một lần đun nóng liên tục.",
      "f": "Phải chia giai đoạn: đá nóng lên (c nước đá), tan (λm), nước nóng lên (c nước). Mỗi giai đoạn một công thức rồi cộng lại."
    },
    {
      "t": "Bẫy 2: “Trộn đá 0 °C với nước nóng thì nhiệt độ cân bằng luôn là trung bình cộng.”",
      "w": "Quên đá thu nhiệt để tan (λm) và quên kiểm tra đá có tan hết không.",
      "f": "Phải so nhiệt toả tối đa của nước khi xuống 0 °C với λm. Nếu đủ thì đá tan hết rồi mới có phương trình cân bằng đầy đủ; nếu không đủ, nhiệt độ cân bằng là 0 °C, còn đá."
    },
    {
      "t": "Bẫy 3: “Trong Q = mcΔt, phải đổi nhiệt độ sang Kelvin.”",
      "w": "Học thang Kelvin xong nên đổi mọi thứ sang K.",
      "f": "Hiệu nhiệt độ ΔT (K) bằng Δt (°C) nên dùng độ nào cũng được. Chỉ khi cần nhiệt độ tuyệt đối T mới dùng T = t + 273."
    },
    {
      "t": "Bẫy 4: “Hệ sinh công thì ΔU = Q + A với A lấy giá trị dương.”",
      "w": "Lấy độ lớn của công mà quên dấu.",
      "f": "Quy ước: A > 0 khi hệ nhận công, A < 0 khi hệ sinh công; Q > 0 khi hệ nhận nhiệt, Q < 0 khi toả nhiệt. Rồi mới dùng ΔU = A + Q."
    }
  ],
  "MORE": [
    "Khi giải bài toán trộn các chất, luôn kiểm tra trước xem có chuyển thể hay không: so nhiệt lượng có thể toả ra với nhiệt lượng cần để đổi thể (λm hoặc Lm).",
    "Với 1 kg nước đá ở −20 °C, nhiệt lượng để biến thành hơi nước ở 100 °C là khoảng 3,06×10^{6} J, trong đó riêng hóa hơi chiếm khoảng 74%.",
    "Nhiệt độ không tuyệt đối 0 K tương ứng khoảng −273 °C; theo thang Kelvin, nhiệt độ không thể âm.",
    "Giá trị 273 trong T = t + 273 là giá trị làm tròn của 273,15; hai giá trị cho cùng kết quả ở mức chính xác của bài tập phổ thông."
  ]
};
