/* ============================================================
   NỘI DUNG BÀI 15: LỰC TỪ TÁC DỤNG LÊN DÂY DẪN MANG DÒNG ĐIỆN. CẢM ỨNG TỪ · VẬT LÍ 12
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL12-B15",
  "title": "Bài 15: Lực từ tác dụng lên dây dẫn mang dòng điện. Cảm ứng từ",
  "grade": "Chương 3. Từ trường",
  "yccd": [
    "Định nghĩa được cảm ứng từ B, đơn vị cảm ứng từ.",
    "Nếu được đơn vị cơ bản, đơn vị dẫn xuất để đo các đại lượng từ.",
    "Thực hiện thí nghiệm để mô tả được hướng của lực từ tác dụng lên đoạn dây dẫn mang dòng điện đặt trong từ trường.",
    "Xác định được hướng của lực từ tác dụng lên đoạn dây dẫn mang dòng điện đặt trong từ trường.",
    "Vận dụng được biểu thức tính lực từ F = BILsin và thực hành đo cảm ứng từ.",
    "Nêu được quy tắc bàn tay trái để xác định chiều phương và chiều của lực từ."
  ],
  "cond": "Từ trường đều B hướng sang phải (từ cực N bên trái sang cực S bên phải); đoạn dây nằm trong mặt phẳng trang. θ là góc đo ngược chiều kim đồng hồ từ hướng B tới chiều dòng điện; α là góc giữa chiều dòng điện và B (α = θ nếu θ ≤ 180°, α = 360° − θ nếu θ > 180°). Trục z hướng ra khỏi trang (⊙), vẽ chéo xuống bên trái. F = I l × B, F = BIl sinα, l đổi ra mét. Bỏ qua trọng lực.",
  "closer": "Lực từ rất “khó tính”: chỉ chịu vuông góc với cả dòng điện lẫn từ trường, không bao giờ chịu đi cùng đường với ai.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Dự đoán: đoạn dây thẳng mang dòng điện đặt trong từ trường đều. Giữ nguyên B, I và chiều dài l, chỉ quay đoạn dây (trong mặt phẳng chứa B) từ vị trí vuông góc với B sang vị trí song song với B. Độ lớn lực từ tác dụng lên dây sẽ thế nào?",
      "o": [
        "Tăng dần từ 0 tới giá trị cực đại, vì dây lại gần đường sức hơn",
        "Không đổi, vì B, I và l đều được giữ nguyên trong suốt quá trình",
        "Giảm dần xuống 0, vì dây song song với đường sức thì không chịu lực",
        "Đổi chiều liên tục nhưng giữ nguyên độ lớn như lúc đầu đã có"
      ],
      "c": 2,
      "h": "Thử kéo thanh góc θ ở nhiệm vụ 1: khi θ tiến về 0° thì F ra sao?",
      "e": "F = BIl sinα với α là góc giữa dòng điện và B. Từ α = 90° về α = 0° thì sinα giảm từ 1 về 0, nên F giảm về 0.",
      "r": {
        "t": "Vì sao dây song song với đường sức từ thì không chịu lực từ?",
        "o": [
          "Vì khi đó dòng điện trong dây bị từ trường triệt tiêu hoàn toàn",
          "Vì lực từ chỉ phụ thuộc chiều dài dây trong từ trường, không phụ thuộc hướng",
          "Vì thành phần của B vuông góc với dây (B sinα) bằng 0 nên không có lực",
          "Vì thành phần của B dọc theo dây mới sinh lực và nó đang giảm về 0"
        ],
        "c": 2
      }
    },
    {
      "t": "Đoạn dây dài 20 cm mang dòng điện 5,0 A đặt vuông góc với các đường sức của từ trường đều, chịu lực từ có độ lớn 0,30 N. Cảm ứng từ của từ trường đó là:",
      "o": [
        "0,060 T",
        "0,012 T",
        "3,0×10^{-3} T",
        "0,30 T"
      ],
      "c": 3,
      "h": "Với dây vuông góc đường sức: B = F/(Il). Nhớ đổi l ra mét.",
      "e": "B = F/(Il) = 0,30/(5,0 × 0,20) = 0,30 T. Quên đổi cm ra m cho 3,0×10^{-3} T; quên nhân l cho 0,060 T; nhân với l rồi chia cho I (thay vì chia cho cả I và l) cho 0,012 T."
    },
    {
      "t": "Đơn vị cảm ứng từ tesla được định nghĩa qua 1 T = 1 N/(A·m). Biểu diễn qua các đơn vị cơ bản của SI (kg, m, s, A), 1 T bằng:",
      "o": [
        "1 kg·A·s^{-2}",
        "1 kg·A^{-1}·s^{-2}",
        "1 kg·m·A^{-1}·s^{-2}",
        "1 kg·A^{-1}·s^{-1}"
      ],
      "c": 1,
      "h": "Viết 1 N = 1 kg·m/s² rồi chia cho A·m.",
      "e": "1 T = 1 N/(A·m) = 1 (kg·m·s^{-2})/(A·m) = 1 kg·A^{-1}·s^{-2}. Tesla là đơn vị dẫn xuất, 1 N/(A·m) là một cách viết khác."
    },
    {
      "t": "Từ trường đều hướng sang phải trong mặt phẳng trang. Một đoạn dây nằm trong mặt phẳng trang có dòng điện chạy thẳng lên phía trên của trang. Lực từ tác dụng lên dây hướng:",
      "o": [
        "sang trái, ngược chiều với từ trường",
        "lên trên, cùng chiều với dòng điện",
        "vào trang, ra xa người xem (⊗)",
        "ra khỏi trang, về phía người xem (⊙)"
      ],
      "c": 2,
      "h": "Tính F = I l × B: l hướng lên, B hướng sang phải. Hoặc dùng quy tắc bàn tay trái: B hướng vào lòng bàn tay, chiều từ cổ tay đến ngón tay là chiều dòng điện.",
      "e": "Lấy x sang phải, y lên, z ra khỏi trang: l = ŷ, B = x̂ nên l × B = ŷ × x̂ = −ẑ, tức lực hướng vào trang. Lực luôn vuông góc với cả dòng điện lẫn từ trường."
    }
  ],
  "MS": [
    {
      "t": "Nhiệm vụ 1: Từ trường hướng sang phải. Kéo thanh góc θ để lực từ có độ lớn lớn nhất có thể (với B, I, l đang đặt) và hướng RA XA người xem (vào trang).",
      "h": "Lực lớn nhất khi sinα = 1, tức dòng điện vuông góc với B. Có hai vị trí vuông góc (θ = 90° và 270°); chọn vị trí cho lực chéo lên bên phải.",
      "d": "Dòng điện hướng lên (θ = 90°): lực vuông góc với trang, hướng vào trang và có độ lớn cực đại BIl.",
      "k": "Lực từ vuông góc với cả B lẫn dòng điện; chiều xác định bằng quy tắc bàn tay trái (hay F = I l × B). Độ lớn cực đại khi dây vuông góc với đường sức."
    },
    {
      "t": "Nhiệm vụ 2: Với dòng điện hợp với B góc α = 30° hoặc α = 150°, hãy chọn B, I, l (và θ) để lực từ có độ lớn khoảng 0,20 N (từ 0,19 N đến 0,21 N). Hãy tính trước F = BIl sinα rồi mới kéo.",
      "h": "sinα = 0,5 nên cần BIl = 0,40 N. Ví dụ B = 0,40 T, I = 2,0 A, l = 50 cm cho BIl = 0,40 N.",
      "d": "F = BIl sinα với sinα = 0,5.",
      "k": "F = BIl sinα, l tính bằng mét. Cùng B, I, l mà đổi góc α thì F đổi theo sinα: α = 30° chỉ cho một nửa lực cực đại."
    },
    {
      "t": "Nhiệm vụ 3: Đặt dòng điện mạnh (từ 3 A trở lên), từ trường mạnh (từ 0,30 T trở lên), đoạn dây dài (từ 30 cm trở lên) nhưng lực từ vẫn bằng 0. Kéo thanh góc để làm được điều đó.",
      "h": "Lực từ chỉ bằng 0 khi sinα = 0: dây song song với đường sức từ.",
      "d": "Dây song song với B (θ = 0° hoặc 180°): sinα = 0 nên F = 0 dù B, I, l đều lớn.",
      "k": "Dòng điện và từ trường lớn chưa chắc có lực: nếu chiều dòng điện song song (hoặc ngược chiều) với B thì F = BIl sinα = 0."
    }
  ],
  "TF": [
    {
      "t": "Câu 1. Về cảm ứng từ và lực từ:",
      "s": [
        {
          "t": "Cảm ứng từ B là đại lượng vectơ đặc trưng cho từ trường về phương diện tác dụng lực; đơn vị của B là tesla (T).",
          "v": true,
          "e": "Ý này đúng: B có hướng và độ lớn, đo bằng tesla; 1 T = 1 N/(A·m)."
        },
        {
          "t": "Lực từ tác dụng lên đoạn dây có dòng điện luôn cùng phương với đường sức từ.",
          "v": false,
          "e": "Sai: lực từ vuông góc với đường sức từ và vuông góc với dây."
        },
        {
          "t": "Lực từ có độ lớn cực đại khi dây vuông góc với đường sức từ và bằng không khi dây song song với đường sức từ.",
          "v": true,
          "e": "Ý này đúng: F = BIl sinα, sinα = 1 khi α = 90° và sinα = 0 khi α = 0° hoặc 180°."
        },
        {
          "t": "Đảo chiều dòng điện (giữ nguyên B) thì độ lớn lực từ đổi còn chiều lực vẫn như cũ.",
          "v": false,
          "e": "Sai: đảo chiều dòng điện thì lực từ đổi chiều, độ lớn không đổi (vì sinα không đổi)."
        }
      ]
    },
    {
      "t": "Câu 2. Đoạn dây dài 20 cm có dòng điện 5,0 A, đặt trong từ trường đều B = 0,40 T:",
      "s": [
        {
          "t": "Khi dây vuông góc với đường sức từ, lực từ có độ lớn 0,40 N.",
          "v": true,
          "e": "Ý này đúng: F = 0,40 × 5,0 × 0,20 × sin90° = 0,40 N."
        },
        {
          "t": "Khi dây hợp với đường sức từ góc 30°, lực từ có độ lớn khoảng 0,35 N.",
          "v": false,
          "e": "Sai: F = BIl sin30° = 0,20 N. Giá trị 0,35 N có được do nhầm dùng cos30°."
        },
        {
          "t": "Khi dây hợp với đường sức từ góc 30°, nếu tăng gấp đôi cường độ dòng điện thì lực từ tăng gấp đôi.",
          "v": true,
          "e": "Ý này đúng: F tỉ lệ thuận với I (B, l, α giữ nguyên)."
        },
        {
          "t": "Khi dây song song với đường sức từ, lực từ vẫn có độ lớn 0,40 N vì B, I, l không đổi.",
          "v": false,
          "e": "Sai: sinα = 0 nên F = 0."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Bẫy 1: “Lực từ tác dụng lên dây cùng phương với đường sức từ.”",
      "w": "Nhầm với lực điện, vốn cùng phương với điện trường.",
      "f": "Lực từ vuông góc với cả đường sức từ lẫn chiều dòng điện, tức là vuông góc với mặt phẳng chứa chúng."
    },
    {
      "t": "Bẫy 2: “Dây song song với đường sức thì lực từ lớn nhất.”",
      "w": "Nghĩ dây “nằm dọc theo” từ trường thì chịu tác dụng nhiều nhất.",
      "f": "F = BIl sinα: song song (α = 0° hoặc 180°) thì F = 0; lực lớn nhất khi dây vuông góc đường sức (α = 90°)."
    },
    {
      "t": "Bẫy 3: “Có thể thay l = 20 cm thẳng vào công thức, kết quả vẫn ra niutơn.”",
      "w": "Quên rằng 1 T = 1 N/(A·m) dùng mét.",
      "f": "Phải đổi l ra mét (20 cm = 0,20 m) thì F mới tính bằng N; để nguyên cm sẽ sai 100 lần."
    },
    {
      "t": "Bẫy 4: “Góc α trong F = BIl sinα là góc giữa lực từ và từ trường.”",
      "w": "Thấy ba vectơ cùng xuất hiện nên chọn nhầm cặp.",
      "f": "α là góc giữa chiều dòng điện (chiều đoạn dây) và vectơ cảm ứng từ B. Lực từ luôn vuông góc với cả hai."
    }
  ],
  "MORE": [
    "Cảm ứng từ cỡ 5×10^{-5} T ở mặt đất (từ trường Trái Đất); nam châm tủ lạnh cỡ vài mT; nam châm thường dùng trong phòng thí nghiệm cỡ 0,01 T đến 1 T; máy chụp cộng hưởng từ (MRI) cỡ 1,5 T đến 3 T.",
    "Một đơn vị cũ còn gặp là gauss: 1 G = 10^{-4} T. Từ trường Trái Đất khoảng 0,5 G.",
    "Động cơ điện hoạt động nhờ lực từ tác dụng lên các khung dây có dòng điện đặt trong từ trường của nam châm."
  ]
};
