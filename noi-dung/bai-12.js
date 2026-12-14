/* ============================================================
   NỘI DUNG BÀI 12: ÁP SUẤT KHÍ THEO MÔ HÌNH ĐỘNG HỌC PHÂN TỬ. QUAN HỆ GIỮA ĐỘNG NĂNG PHÂN TỬ VÀ NHIỆT ĐỘ · VẬT LÍ 12
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL12-B12",
  "title": "Bài 12: Áp suất khí theo mô hình động học phân tử. Quan hệ giữa động năng phân tử và nhiệt độ",
  "grade": "Vật lí 12 · Chương 2. Khí lí tưởng",
  "yccd": [
    "Viết được biểu thức áp suất theo mô hình động học phân tử.",
    "Thiết lập và viết được biểu thức động năng phụ thuộc nhiệt độ.",
    "Nêu được áp suất phân tử lên thành bình tỉ lệ thuận với khối lượng phân tử, mật độ phân tử, trung bình của bình phương tốc độ phân tử.",
    "Vận dụng được công thức áp suất theo mô hình động học phân từ và công thức động năng trung bình của phân tử phụ thuộc nhiệt độ, giải thích được biểu thức liên hệ các thông số trạng thái của quá trình đẳng nhiệt và đẳng tích."
  ],
  "cond": "Lượng khí cố định 0,050 mol (N = 3,01×10^{22} phân tử; trong hình chỉ vẽ 18 hạt đại diện). k = 1,38×10^{-23} J/K, N_{A} = 6,02×10^{23} mol^{-1}, T = t + 273. Khối lượng phân tử m = M/N_{A}. Bỏ qua kích thước phân tử và lực tương tác. Vạch nét đứt: N₂ ở 300 K, V = 2,5 L.",
  "closer": "Nóng lên thì phân tử không “giận dữ” hơn từng con, mà cả bầy chạy nhanh hơn trung bình.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Một bình kín chứa khí lí tưởng, số phân tử và thể tích không đổi. Tăng nhiệt độ tuyệt đối của khí lên gấp bốn lần. Tốc độ căn quân phương √(v̄²) của phân tử khí sẽ:",
      "o": [
        "Tăng gấp mười sáu lần",
        "Tăng gấp bốn lần",
        "Không đổi",
        "Tăng gấp hai lần"
      ],
      "c": 3,
      "h": "Nhiệm vụ 1: động năng trung bình tỉ lệ với T, mà động năng gắn với v̄², không phải v.",
      "e": "(1/2)m·v̄² = (3/2)kT nên v̄² tỉ lệ với T, do đó √(v̄²) tỉ lệ với √T. T gấp 4 thì √(v̄²) chỉ gấp 2.",
      "r": {
        "t": "Vì sao em chọn như vậy?",
        "o": [
          "Vì v tỉ lệ thuận với T nên T tăng bốn lần thì v cũng tăng bốn lần",
          "Vì khối lượng phân tử giảm khi khí nóng lên nên tốc độ tăng nhiều hơn",
          "Vì nhiệt độ chỉ làm tăng số va chạm chứ không làm đổi tốc độ phân tử",
          "Vì E_{đ} tỉ lệ với T mà E_{đ} tỉ lệ với v̄², nên v tỉ lệ với căn của T"
        ],
        "c": 3
      }
    },
    {
      "t": "Lấy k = 1,38×10^{-23} J/K. Động năng tịnh tiến trung bình của một phân tử khí lí tưởng ở 27 °C là:",
      "o": [
        "4,14×10^{-21} J",
        "6,21×10^{-21} J",
        "5,59×10^{-22} J",
        "1,24×10^{-20} J"
      ],
      "c": 1,
      "h": "Dùng E_{đ} = (3/2)kT với T tính bằng kelvin.",
      "e": "T = 27 + 273 = 300 K. E_{đ} = (3/2)kT = 1,5·1,38×10^{-23}·300 ≈ 6,21×10^{-21} J."
    },
    {
      "t": "Khí nitơ có mật độ phân tử μ = 2,5×10^{25} m^{-3}, khối lượng một phân tử m = 4,65×10^{-26} kg, tốc độ căn quân phương √(v̄²) = 500 m/s. Áp suất khí lên thành bình xấp xỉ:",
      "o": [
        "1,94×10^{2} Pa",
        "2,91×10^{5} Pa",
        "1,45×10^{5} Pa",
        "9,69×10^{4} Pa"
      ],
      "c": 3,
      "h": "p = (1/3)μ m v̄² và v̄² là bình phương của √(v̄²).",
      "e": "v̄² = 500² = 2,5×10^{5} m²/s². p = (1/3)·2,5×10^{25}·4,65×10^{-26}·2,5×10^{5} ≈ 9,69×10^{4} Pa."
    },
    {
      "t": "Nung nóng khí trong bình kín (thể tích và số phân tử không đổi) thì áp suất khí tăng. Theo mô hình động học phân tử, nguyên nhân chính là:",
      "o": [
        "Mỗi phân tử khí nặng thêm nên xung lượng truyền cho thành bình lớn hơn nhiều",
        "Phân tử khí chuyển động nhanh hơn nên va chạm với thành bình mạnh và dồn dập hơn",
        "Số phân tử khí trong bình tăng lên nên va chạm với thành bình nhiều hơn hẳn",
        "Thể tích bình tăng lên nên các phân tử khí có thêm chỗ để chuyển động mạnh"
      ],
      "c": 1,
      "h": "p = (1/3)μ m v̄²: đại lượng nào trong công thức thay đổi khi chỉ tăng nhiệt độ?",
      "e": "Nhiệt độ tăng thì v̄² tăng; μ và m không đổi nên p tăng (p tỉ lệ với T khi V không đổi, đúng với quá trình đẳng tích)."
    }
  ],
  "MS": [
    {
      "t": "Nhiệm vụ 1: Chọn khí cacbonic (CO₂, phân tử nặng). Kéo nhiệt độ để động năng trung bình E_{đ} của phân tử gấp đôi giá trị ở 300 K (xem thanh E_{đ}). Rồi đổi sang khí khác xem E_{đ} có đổi không.",
      "h": "E_{đ} = (3/2)kT: muốn E_{đ} gấp đôi thì T (kelvin) phải gấp đôi.",
      "d": "Động năng trung bình chỉ phụ thuộc nhiệt độ tuyệt đối, không phụ thuộc loại khí.",
      "k": "E_{đ} = (3/2)kT: động năng tịnh tiến trung bình của phân tử chỉ phụ thuộc T, không phụ thuộc loại khí; T gấp đôi (kelvin) thì E_{đ} gấp đôi."
    },
    {
      "t": "Nhiệm vụ 2: Giữ nhiệt độ khoảng 300 K (280–320 K). Chọn loại khí để tốc độ căn quân phương √(v̄²) nằm trong khoảng 450–560 m/s.",
      "h": "Cùng nhiệt độ thì phân tử nhẹ chạy nhanh hơn: √(v̄²) = √(3kT/m). Thử lần lượt các khí.",
      "d": "Cùng nhiệt độ, tốc độ căn quân phương tỉ lệ nghịch với căn khối lượng phân tử.",
      "k": "Cùng T thì E_{đ} bằng nhau, nên phân tử nhẹ có tốc độ lớn hơn: √(v̄²) = √(3kT/m) tỉ lệ với 1/√m. Ở khoảng 300 K, nitơ có √(v̄²) ≈ 517 m/s, hiđrô ≈ 1930 m/s."
    },
    {
      "t": "Nhiệm vụ 3: Giữ nhiệt độ khoảng 300 K (280–320 K). Nén khí từ V = 2,5 L để mật độ phân tử μ tăng ít nhất 1,8 lần. Quan sát v̄² và áp suất p.",
      "h": "μ = N/V: muốn μ tăng 1,8 lần thì V phải giảm còn khoảng 2,5/1,8 L hoặc nhỏ hơn.",
      "d": "Nén ở nhiệt độ gần không đổi: v̄² giữ nguyên, μ tăng nên p tăng.",
      "k": "p = (1/3)μ m v̄². Đẳng nhiệt thì v̄² không đổi; V giảm làm μ = N/V tăng nên p tăng tỉ lệ nghịch với V (định luật Boyle)."
    }
  ],
  "TF": [
    {
      "t": "Câu 1. Về áp suất khí theo mô hình động học phân tử, p = (1/3)μ m v̄²:",
      "s": [
        {
          "t": "Áp suất khí tỉ lệ thuận với mật độ phân tử, khối lượng một phân tử và trung bình bình phương tốc độ.",
          "v": true,
          "e": "Đúng: ba đại lượng μ, m, v̄² đều nằm ở tử số của công thức."
        },
        {
          "t": "Áp suất khí lên thành bình chủ yếu do trọng lượng các phân tử khí đè xuống đáy bình.",
          "v": false,
          "e": "Sai: áp suất khí do các phân tử va chạm vào thành bình, theo mọi phương như nhau."
        },
        {
          "t": "Nếu giữ nguyên μ và m, v̄² tăng gấp đôi thì áp suất tăng gấp đôi.",
          "v": true,
          "e": "Đúng: p tỉ lệ thuận với v̄²."
        },
        {
          "t": "Nếu giữ nguyên μ và m, tốc độ của mỗi phân tử tăng gấp đôi thì áp suất cũng chỉ tăng gấp đôi.",
          "v": false,
          "e": "Sai: v̄² tăng gấp bốn nên áp suất tăng gấp bốn."
        }
      ]
    },
    {
      "t": "Câu 2. Về quan hệ giữa động năng phân tử và nhiệt độ:",
      "s": [
        {
          "t": "Ở cùng nhiệt độ, động năng tịnh tiến trung bình của phân tử hêli và phân tử nitơ bằng nhau.",
          "v": true,
          "e": "Đúng: E_{đ} = (3/2)kT chỉ phụ thuộc T."
        },
        {
          "t": "Ở cùng nhiệt độ, tốc độ căn quân phương của phân tử hêli và phân tử nitơ bằng nhau.",
          "v": false,
          "e": "Sai: hêli nhẹ hơn nên √(v̄²) = √(3kT/m) lớn hơn."
        },
        {
          "t": "Nhiệt độ tuyệt đối của khí tỉ lệ thuận với động năng tịnh tiến trung bình của phân tử.",
          "v": true,
          "e": "Đúng: E_{đ} = (3/2)kT."
        },
        {
          "t": "Khi nhiệt độ khí tăng từ 27 °C lên 54 °C thì động năng trung bình của phân tử tăng gấp đôi.",
          "v": false,
          "e": "Sai: phải dùng kelvin, 300 K lên 327 K nên chỉ tăng khoảng 9%."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Bẫy 1: “v̄² là bình phương của tốc độ trung bình.”",
      "w": "Thấy ký hiệu có dấu gạch ngang trên đầu nên tưởng đó là (v̄)².",
      "f": "v̄² là trung bình của v² (trung bình của các bình phương). Công thức p = (1/3)μ m v̄² dùng đại lượng này; √(v̄²) là tốc độ căn quân phương."
    },
    {
      "t": "Bẫy 2: “Nhiệt độ gấp đôi thì tốc độ phân tử gấp đôi.”",
      "w": "Thấy “nóng gấp đôi” nên nghĩ “chạy nhanh gấp đôi”.",
      "f": "E_{đ} = (3/2)kT tỉ lệ với T, mà E_{đ} gắn với v̄². Nên T gấp đôi (kelvin) thì √(v̄²) chỉ gấp √2 lần."
    },
    {
      "t": "Bẫy 3: “Cùng nhiệt độ thì phân tử nào cũng chạy nhanh như nhau.”",
      "w": "Nhớ E_{đ} chỉ phụ thuộc T rồi suy ra tốc độ cũng thế.",
      "f": "Cùng T thì động năng trung bình bằng nhau, nhưng tốc độ thì khác: phân tử nhẹ (hiđrô) nhanh hơn phân tử nặng (cacbonic)."
    },
    {
      "t": "Bẫy 4: “Áp suất khí lên thành bình là do trọng lượng của các phân tử.”",
      "w": "Quen với áp suất chất lỏng do trọng lượng cột nước.",
      "f": "Áp suất chất khí trong bình chủ yếu do các phân tử va chạm vào thành bình; trọng lượng của chúng trong bình nhỏ là không đáng kể."
    }
  ],
  "MORE": [
    "Công thức p = (1/3)μ m v̄² kết hợp với E_{đ} = (1/2)m v̄² = (3/2)kT cho p = μkT = NkT/V, tức pV = NkT. Vì k = R/N_{A} nên pV = nRT: đây chính là phương trình Claperon của Bài 11.",
    "Ở khoảng 300 K, √(v̄²) của phân tử nitơ cỡ 517 m/s và của hiđrô cỡ 1930 m/s, đều lớn hơn tốc độ âm trong không khí (khoảng 340 m/s).",
    "Hằng số k = R/N_{A} = 8,31/6,02×10^{23} ≈ 1,38×10^{-23} J/K."
  ]
};
