/* ============================================================
   NỘI DUNG BÀI 16: TỪ THÔNG. HIỆN TƯỢNG CẢM ỨNG ĐIỆN TỪ · VẬT LÍ 12
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL12-B16",
  "title": "Bài 16: Từ thông. Hiện tượng cảm ứng điện từ",
  "grade": "Chương 3. Từ trường",
  "yccd": [
    "Định nghĩa được từ thông và đơn vị weber.",
    "Tiến hành các thí nghiệm đơn giản minh hoạ được hiện tượng cảm ứng điện từ.",
    "Phát biểu được nội dung định luật Lenz về chiều của dòng điện cảm ứng.",
    "Viết được công thức tính suất điện động cảm ứng xuất hiện trong mạch kín.",
    "Vận dụng được định luật Faraday và định luật Lenz về cảm ứng điện từ."
  ],
  "cond": "Từ trường đều B hướng ra khỏi trang (⊙, về phía người xem). Khung dây phẳng, diện tích S, quay quanh đường kính nằm ngang từ góc α_{1} đến α_{2} trong thời gian Δt; α là góc giữa vectơ pháp tuyến n của khung và B (từ 0° đến 90°). Φ = BS cosα (S đổi ra m²), ΔΦ = Φ_{2} − Φ_{1}, e_{c} = −ΔΦ/Δt. Chiều dương chọn theo quy tắc nắm tay phải ứng với n: nhìn từ phía mũi tên B tới, chiều dương là ngược chiều kim đồng hồ; e_{c} > 0 nghĩa là dòng cảm ứng theo chiều dương.",
  "closer": "Từ thông bị “gạt” đi đâu thì dòng điện cảm ứng cũng chống lại đó: tự nhiên ghét thay đổi đột ngột như giáo viên ghét học sinh đến lớp trễ.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Dự đoán: khung dây phẳng đặt trong từ trường đều, ban đầu mặt phẳng khung vuông góc với đường sức từ. Quay khung quanh một đường kính cho tới khi mặt phẳng khung song song với đường sức từ. Từ thông qua khung thay đổi thế nào?",
      "o": [
        "Tăng từ 0 tới giá trị cực đại, vì khung ngày càng “cắt” nhiều đường sức",
        "Không đổi, vì cảm ứng từ B và diện tích khung S đều không đổi",
        "Giảm dần từ giá trị cực đại xuống 0, vì ít đường sức xuyên qua khung dần",
        "Đổi dấu liên tục rồi trở về đúng giá trị cực đại như lúc đầu có"
      ],
      "c": 2,
      "h": "Kéo thanh α lúc sau ở nhiệm vụ 1: khi α tăng tới 90° thì Φ thế nào?",
      "e": "Φ = BS cosα, với α là góc giữa vectơ pháp tuyến n của khung và B. Khung vuông góc đường sức thì n song song B (α = 0°, Φ cực đại); khung song song đường sức thì n vuông góc B (α = 90°, Φ = 0).",
      "r": {
        "t": "Vì sao từ thông giảm về 0?",
        "o": [
          "Vì cảm ứng từ B giảm dần khi khung quay tới vị trí song song",
          "Vì diện tích khung nhỏ dần về 0 khi khung quay đi",
          "Vì không còn đường sức nào đi qua mặt phẳng khung nữa, mà cosα vẫn bằng 1",
          "Vì pháp tuyến n hợp với B góc α tăng từ 0° đến 90° nên cosα giảm từ 1 về 0"
        ],
        "c": 3
      }
    },
    {
      "t": "Đưa cực Bắc của một thanh nam châm lại gần một vòng dây kín, cực Bắc hướng vào vòng dây. Dòng điện cảm ứng sinh ra từ trường cảm ứng làm mặt vòng dây phía gần nam châm trở thành cực nào, và tác dụng lên nam châm ra sao?",
      "o": [
        "Cực Nam, hút nam châm lại gần để từ thông qua vòng dây tăng nhanh hơn",
        "Cực Nam, đẩy nam châm ra xa để chống lại sự tiến lại gần của nó",
        "Cực Bắc, đẩy nam châm ra xa để chống lại sự tiến lại gần của nó",
        "Không thành cực nào, vì dòng cảm ứng không sinh ra từ trường"
      ],
      "c": 2,
      "h": "Định luật Len-xơ: dòng cảm ứng có chiều sao cho từ trường cảm ứng chống lại nguyên nhân sinh ra nó.",
      "e": "Nam châm tiến lại gần làm từ thông (hướng ra khỏi cực Bắc) qua vòng dây tăng. Từ trường cảm ứng phải chống lại sự tăng đó nên ngược chiều từ trường nam châm: mặt gần là cực Bắc, hai cực cùng tên đẩy nhau."
    },
    {
      "t": "Khung dây phẳng có diện tích 200 cm² đặt trong từ trường đều B = 0,25 T. Vectơ pháp tuyến của khung hợp với B góc 60°. Từ thông qua khung là:",
      "o": [
        "4,3×10^{-3} Wb",
        "5,0×10^{-3} Wb",
        "2,5×10^{-3} Wb",
        "25 Wb"
      ],
      "c": 2,
      "h": "Φ = BS cosα, nhớ đổi S ra m² (1 cm² = 10^{-4} m²).",
      "e": "Φ = 0,25 × 0,0200 × cos60° = 2,5×10^{-3} Wb. Dùng sin60° cho 4,3×10^{-3} Wb; quên cosα cho 5,0×10^{-3} Wb; quên đổi cm² ra m² cho 25 Wb."
    },
    {
      "t": "Từ thông qua một mạch kín giảm đều từ 6,0×10^{-3} Wb xuống 2,0×10^{-3} Wb trong 0,020 s. Độ lớn suất điện động cảm ứng trong mạch là:",
      "o": [
        "0,40 V",
        "0,10 V",
        "0,20 V",
        "0,30 V"
      ],
      "c": 2,
      "h": "|e_{c}| = |ΔΦ|/Δt, với ΔΦ là độ biến thiên (hiệu hai giá trị).",
      "e": "|e_{c}| = |2,0×10^{-3} − 6,0×10^{-3}|/0,020 = 0,20 V. Lấy Φ_{1}/Δt cho 0,30 V; lấy Φ_{2}/Δt cho 0,10 V; cộng hai từ thông thay vì trừ cho 0,40 V."
    }
  ],
  "MS": [
    {
      "t": "Nhiệm vụ 1: Đặt khung sao cho từ thông qua khung lúc đầu bằng 0 dù từ trường mạnh (B từ 0,30 T trở lên) và khung rộng (S từ 200 cm² trở lên).",
      "h": "Từ thông bằng 0 khi cosα = 0, tức là vectơ pháp tuyến vuông góc với B (mặt phẳng khung song song với đường sức). Xem hình nhìn nghiêng ở góc trên bên phải.",
      "d": "α lúc đầu bằng 90°: mặt phẳng khung song song với đường sức, không có đường sức xuyên qua, Φ = 0 dù B và S lớn.",
      "k": "Φ = BS cosα, α là góc giữa vectơ pháp tuyến và B. Φ = 0 khi mặt phẳng khung song song với đường sức từ (α = 90°) và Φ cực đại khi mặt phẳng khung vuông góc với đường sức (α = 0°)."
    },
    {
      "t": "Nhiệm vụ 2: Làm cho dòng điện cảm ứng trong khung chạy NGƯỢC chiều kim đồng hồ (nhìn từ phía mũi tên B tới) với suất điện động cảm ứng có độ lớn từ 0,05 V trở lên.",
      "h": "Dòng cảm ứng ngược chiều kim đồng hồ sinh từ trường cảm ứng cùng chiều B, tức là phải chống lại sự giảm của từ thông.",
      "d": "Từ thông qua khung giảm (α tăng): từ trường cảm ứng cùng chiều B nên dòng cảm ứng ngược chiều kim đồng hồ.",
      "k": "Định luật Len-xơ: dòng cảm ứng có chiều sao cho từ trường cảm ứng chống lại sự biến thiên của từ thông. Từ thông giảm thì từ trường cảm ứng cùng chiều B; từ thông tăng thì ngược chiều B."
    },
    {
      "t": "Nhiệm vụ 3: Chọn các thông số để độ lớn suất điện động cảm ứng bằng khoảng 0,10 V (từ 0,09 V đến 0,11 V). Hãy tính trước |e_{c}| = |ΔΦ|/Δt rồi mới kéo.",
      "h": "Giảm Δt thì cùng một độ biến thiên từ thông cho e_{c} lớn hơn. Ví dụ: B = 0,45 T, S = 300 cm², α từ 50° về 0° trong Δt = 0,05 s cho |e_{c}| ≈ 0,096 V.",
      "d": "|e_{c}| = |ΔΦ|/Δt: phụ thuộc tốc độ biến thiên của từ thông.",
      "k": "Suất điện động cảm ứng tỉ lệ với tốc độ biến thiên từ thông: e_{c} = −ΔΦ/Δt. Quay nhanh hơn (Δt nhỏ hơn) với cùng ΔΦ thì |e_{c}| lớn hơn."
    }
  ],
  "TF": [
    {
      "t": "Câu 1. Về từ thông:",
      "s": [
        {
          "t": "Từ thông qua diện tích S đặt trong từ trường đều là Φ = BS cosα, với α là góc giữa vectơ pháp tuyến của S và vectơ cảm ứng từ B.",
          "v": true,
          "e": "Ý này đúng: đây là định nghĩa từ thông; α được đo từ vectơ pháp tuyến tới B."
        },
        {
          "t": "Đơn vị của từ thông là tesla (T).",
          "v": false,
          "e": "Sai: đơn vị của từ thông là weber (Wb), 1 Wb = 1 T·m²; tesla là đơn vị của cảm ứng từ."
        },
        {
          "t": "Khi mặt phẳng khung song song với đường sức từ, từ thông qua khung có giá trị cực đại.",
          "v": false,
          "e": "Sai: khi đó pháp tuyến vuông góc với B (α = 90°) nên Φ = 0."
        },
        {
          "t": "Chỉ quay khung, giữ nguyên B và S, vẫn có thể làm từ thông qua khung thay đổi.",
          "v": true,
          "e": "Ý này đúng: quay khung làm góc α thay đổi nên cosα thay đổi."
        }
      ]
    },
    {
      "t": "Câu 2. Hiện tượng cảm ứng điện từ:",
      "s": [
        {
          "t": "Khi từ thông qua một mạch kín biến thiên thì trong mạch xuất hiện dòng điện cảm ứng.",
          "v": true,
          "e": "Ý này đúng: đó là hiện tượng cảm ứng điện từ."
        },
        {
          "t": "Theo định luật Len-xơ, từ trường cảm ứng luôn ngược chiều với từ trường ngoài.",
          "v": false,
          "e": "Sai: từ trường cảm ứng chống lại sự biến thiên của từ thông; khi từ thông giảm thì nó cùng chiều với từ trường ngoài."
        },
        {
          "t": "Độ lớn của suất điện động cảm ứng trong mạch kín bằng độ lớn tốc độ biến thiên của từ thông: |e_{c}| = |ΔΦ|/Δt.",
          "v": true,
          "e": "Ý này đúng: đây là nội dung định luật Faraday."
        },
        {
          "t": "Mạch kín đặt trong từ trường rất mạnh thì luôn có dòng điện cảm ứng, kể cả khi từ thông không đổi.",
          "v": false,
          "e": "Sai: từ thông không đổi (ΔΦ = 0) thì không có suất điện động cảm ứng, dù từ trường mạnh."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Bẫy 1: “Từ trường càng mạnh thì từ thông qua khung càng lớn, dù khung đặt thế nào.”",
      "w": "Quên rằng từ thông còn phụ thuộc diện tích và cách đặt khung.",
      "f": "Φ = BS cosα: cùng B mà khung đặt song song với đường sức (α = 90°) thì Φ = 0."
    },
    {
      "t": "Bẫy 2: “α là góc giữa mặt phẳng khung và đường sức từ.”",
      "w": "Thấy khung nằm “nghiêng” so với đường sức nên lấy luôn góc nhìn thấy.",
      "f": "α là góc giữa vectơ pháp tuyến của khung và vectơ cảm ứng từ B. Mặt phẳng khung song song B thì α = 90° và Φ = 0; nếu dùng góc giữa mặt phẳng và B phải đổi sang sin."
    },
    {
      "t": "Bẫy 3: “Từ trường cảm ứng luôn ngược chiều với từ trường ngoài.”",
      "w": "Hiểu dấu trừ trong e_{c} = −ΔΦ/Δt thành “luôn ngược”.",
      "f": "Từ trường cảm ứng chống lại sự BIẾN THIÊN của từ thông: Φ tăng thì ngược chiều B, Φ giảm thì cùng chiều B."
    },
    {
      "t": "Bẫy 4: “Từ thông qua mạch càng lớn thì suất điện động cảm ứng càng lớn.”",
      "w": "Lẫn lộn giá trị của từ thông với độ biến thiên của nó.",
      "f": "|e_{c}| = |ΔΦ|/Δt phụ thuộc tốc độ biến thiên của từ thông. Từ thông rất lớn nhưng không đổi thì không có suất điện động cảm ứng."
    }
  ],
  "MORE": [
    "Đơn vị của từ thông là weber (Wb): 1 Wb = 1 T·m². Cũng có 1 Wb = 1 V·s, phù hợp với e_{c} = −ΔΦ/Δt (suất điện động tính bằng vôn).",
    "Hiện tượng cảm ứng điện từ do nhà vật lí người Anh Pha-ra-đây (M. Faraday) phát hiện năm 1831. Dấu trừ trong e_{c} = −ΔΦ/Δt thể hiện định luật Len-xơ, phù hợp với sự bảo toàn năng lượng.",
    "Cảm ứng điện từ được dùng trong máy phát điện, máy biến áp, bếp từ và đầu đọc thẻ từ."
  ]
};
