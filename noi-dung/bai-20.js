/* ============================================================
   NỘI DUNG BÀI 20: BÀI TẬP VỀ TỪ TRƯỜNG · VẬT LÍ 12
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL12-B20",
  "title": "Bài 20: Bài tập về từ trường",
  "grade": "Vật lí 12 · Chương 3. Từ trường",
  "yccd": [
    "Trình bày được nội dung kiến thức của phần Từ trường: Mô tả từ trường, lực từ tác dụng lên đoạn dây dẫn thẳng mang dòng điện; cảm ứng điện từ; dòng điện xoay chiều; sóng điện từ.",
    "Áp dụng các nội dung kiến thức để giải các bài tập ví dụ và bài tập."
  ],
  "cond": "Khung dây quay đều quanh trục vuông góc với B (S = 0,05 m², gốc thời gian lúc khung vuông góc với B), một cặp cực nên f = n. Máy biến áp lí tưởng; truyền tải công suất P = 20 kW qua đường dây có điện trở R = 5 Ω, hệ số công suất bằng 1; bỏ qua điện trở trong của máy phát.",
  "closer": "Cả chương gói gọn trong một chuỗi: từ trường, từ thông, suất điện động, máy phát, máy biến áp, đường dây. Mắt xích nào cũng là một công thức bạn vừa dùng.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Dự đoán: khung dây 100 vòng, diện tích 50 cm², đặt trong từ trường đều B = 0,2 T với mặt phẳng khung vuông góc với đường sức từ. Trong 0,1 s, quay khung đều đến khi mặt phẳng khung song song với đường sức từ. Độ lớn suất điện động cảm ứng trung bình trong khung là:",
      "o": [
        "1,0 V",
        "0 V",
        "0,010 V",
        "10 V"
      ],
      "c": 0,
      "h": "Tính từ thông lúc đầu và lúc cuối (nhớ đổi cm² ra m²), rồi dùng e = NΔΦ/Δt.",
      "e": "Φ đầu = BS = 0,2×0,005 = 1,0×10^{-3} Wb, Φ cuối = 0; |e| = N|ΔΦ|/Δt = 100×1,0×10^{-3}/0,1 = 1,0 V.",
      "r": {
        "t": "Vì sao suất điện động không bằng 0 dù từ thông lúc cuối bằng 0?",
        "o": [
          "Vì e tỉ lệ với độ biến thiên từ thông ΔΦ chia cho Δt, chứ không phải với giá trị từ thông ở một thời điểm",
          "Vì e phụ thuộc vào độ lớn của từ thông ở thời điểm cuối, và khung vẫn đang chuyển động",
          "Vì chiều dòng điện cảm ứng ngược chiều từ trường ngoài nên e không thể bằng 0",
          "Vì định luật Len-xơ cho e = BS/Δt với mọi vị trí của khung dây"
        ],
        "c": 0
      }
    },
    {
      "t": "Đoạn dây thẳng dài 40 cm mang dòng điện 5,0 A, đặt trong từ trường đều B = 0,050 T; dây hợp với các đường sức từ góc 30°. Độ lớn lực từ tác dụng lên đoạn dây là:",
      "o": [
        "0,087 N",
        "0,10 N",
        "0,050 N",
        "5,0 N"
      ],
      "c": 2,
      "h": "F = BIl sinθ với θ là góc giữa dây và đường sức từ; đổi cm ra m.",
      "e": "F = BIl sinθ = 0,050×5,0×0,40×sin30° = 0,050 N. (0,087 N là kết quả nếu dùng cos30°; 0,10 N nếu quên sinθ; 5,0 N nếu quên đổi cm ra m.)"
    },
    {
      "t": "Đặt điện áp u = 220√2 cos(100πt) (V) vào hai đầu điện trở R = 55 Ω. Công suất toả nhiệt trung bình trên điện trở là:",
      "o": [
        "1760 W",
        "880 W",
        "440 W",
        "1245 W"
      ],
      "c": 1,
      "h": "Công suất trung bình dùng giá trị hiệu dụng: P = U²/R.",
      "e": "U = U_{0}/√2 = 220 V; P = U²/R = 220²/55 = 880 W. (1760 W là kết quả nếu dùng giá trị cực đại U_{0}; 440 W nếu chia √2 hai lần.)"
    },
    {
      "t": "Một trạm rađa phát sóng điện từ tới Mặt Trăng, cách Trái Đất 3,84×10^{8} m, rồi thu sóng phản xạ trở lại. Lấy c = 3×10^{8} m/s. Thời gian từ lúc phát đến lúc thu là:",
      "o": [
        "1,28 s",
        "0,78 s",
        "1,56 s",
        "2,56 s"
      ],
      "c": 3,
      "h": "Sóng đi và về: quãng đường 2d; t = quãng đường chia cho tốc độ.",
      "e": "t = 2d/c = 2×3,84×10^{8}/(3×10^{8}) = 2,56 s. (1,28 s là thời gian một chiều.)"
    }
  ],
  "MS": [
    {
      "t": "Nhiệm vụ 1: Máy phát quay chậm, chỉ 20 vòng/s (tần số 20 Hz). Chọn số vòng N và cảm ứng từ B để suất điện động hiệu dụng E vẫn khoảng 220 V (sai lệch không quá 3%).",
      "h": "E = NBSω/√2 với S = 0,05 m², ω = 2π×20: cần tích NB khoảng 50.",
      "d": "Quay chậm thì phải tăng N hoặc B để giữ E.",
      "k": "Cảm ứng điện từ: e = −dΦ/dt nên E_{0} = NBSω. Giữ E ≈ 220 V ở n thấp thì tích NB phải lớn (N = 100 vòng, B = 0,5 T)."
    },
    {
      "t": "Nhiệm vụ 2: Đường dây truyền công suất 20 kW. Chọn các thông số để điện áp trên dây U = kE khoảng 20 kV, khi đó cường độ dòng điện trên dây chỉ còn khoảng 1 A (sai lệch không quá 5%).",
      "h": "I = P/U = 20 000/U. Muốn I = 1 A cần U = 20 kV; U = kE, thử k lớn và E gần 200 V.",
      "d": "Điện áp càng cao thì dòng điện trên dây càng nhỏ.",
      "k": "Máy biến áp lí tưởng giữ công suất: P = UI. Tăng áp lên k lần thì cường độ dòng điện giảm k lần."
    },
    {
      "t": "Nhiệm vụ 3: Máy phát chỉ cho phép điện áp hiệu dụng E trong khoảng 200 V đến 250 V. Chọn k (và các thông số khác) để công suất hao phí trên đường dây không quá 0,5% công suất truyền.",
      "h": "ΔP/P = RP/U². Cần U ≥ khoảng 4,5 kV; với E cỡ 220 V thì k phải từ 30 trở lên.",
      "d": "Hao phí tỉ lệ nghịch với bình phương điện áp truyền tải.",
      "k": "ΔP = RI² = R(P/U)²: tăng U k lần thì ΔP giảm k² lần. Đó là lí do dùng máy biến áp tăng áp trước khi truyền tải điện đi xa."
    }
  ],
  "TF": [
    {
      "t": "Câu 1. Về lực từ, từ thông và suất điện động cảm ứng:",
      "s": [
        {
          "t": "Đoạn dây thẳng mang dòng điện đặt trong từ trường đều chịu lực từ có độ lớn cực đại khi dây vuông góc với các đường sức từ.",
          "v": true,
          "e": "Đúng: F = BIl sinθ đạt cực đại khi sinθ = 1, tức θ = 90°."
        },
        {
          "t": "Khi đoạn dây mang dòng điện song song với các đường sức từ thì lực từ tác dụng lên dây có độ lớn cực đại.",
          "v": false,
          "e": "Sai: dây song song với đường sức (θ = 0) thì sinθ = 0 nên lực từ bằng 0."
        },
        {
          "t": "Từ thông qua một khung dây phẳng phụ thuộc vào B, diện tích S và góc giữa pháp tuyến của khung với đường sức từ.",
          "v": true,
          "e": "Đúng: Φ = BS cosα."
        },
        {
          "t": "Suất điện động cảm ứng trong mạch kín luôn tỉ lệ thuận với từ thông qua mạch ở thời điểm đang xét.",
          "v": false,
          "e": "Sai: suất điện động tỉ lệ với tốc độ biến thiên của từ thông, e = −ΔΦ/Δt, không phải với giá trị từ thông."
        }
      ]
    },
    {
      "t": "Câu 2. Về dòng điện xoay chiều, máy biến áp, truyền tải điện và sóng điện từ:",
      "s": [
        {
          "t": "Với dòng điện xoay chiều hình sin, điện áp hiệu dụng bằng điện áp cực đại chia cho √2.",
          "v": true,
          "e": "Đúng: U = U_{0}/√2."
        },
        {
          "t": "Máy biến áp lí tưởng làm điện áp tăng lên 10 lần thì công suất điện cũng tăng lên 10 lần.",
          "v": false,
          "e": "Sai: máy lí tưởng bảo toàn công suất; điện áp tăng 10 lần thì dòng điện giảm 10 lần."
        },
        {
          "t": "Truyền tải cùng một công suất, tăng điện áp lên k lần thì hao phí trên đường dây giảm k² lần.",
          "v": true,
          "e": "Đúng: I giảm k lần nên ΔP = RI² giảm k² lần."
        },
        {
          "t": "Trong sóng điện từ truyền trong chân không, vectơ E và vectơ B cùng phương với phương truyền sóng.",
          "v": false,
          "e": "Sai: E và B vuông góc với nhau và cùng vuông góc với phương truyền sóng (sóng ngang)."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Bẫy 1: “Quên đổi đơn vị là lỗi nhỏ.”",
      "w": "Thấy số liệu cm, cm², ms nên cứ thế thay vào công thức.",
      "f": "Các công thức F = BIl sinθ, Φ = BS cosα, e = ΔΦ/Δt dùng đơn vị SI: m, m², s. Quên đổi cm² (10^{-4}) hay ms (10^{-3}) làm kết quả sai nhiều bậc."
    },
    {
      "t": "Bẫy 2: “Từ thông bằng 0 thì suất điện động bằng 0.”",
      "w": "Lẫn giá trị của từ thông với tốc độ biến thiên của nó.",
      "f": "e = −NΔΦ/Δt. Khung song song với B có Φ = 0 nhưng Φ biến thiên nhanh nhất nên |e| cực đại; Φ cực đại thì e = 0."
    },
    {
      "t": "Bẫy 3: “Cứ có góc là dùng sin.”",
      "w": "Quên xem góc đó là góc nào.",
      "f": "Lực từ F = BIl sinθ với θ là góc giữa dây và đường sức từ. Từ thông Φ = BS cosα với α là góc giữa pháp tuyến của khung và đường sức từ."
    },
    {
      "t": "Bẫy 4: “Công suất xoay chiều tính bằng giá trị cực đại.”",
      "w": "Thấy U_{0} ghi trong biểu thức u = U_{0} cos(ωt) nên dùng luôn.",
      "f": "Công suất trung bình dùng giá trị hiệu dụng: P = U²/R = U_{0}²/(2R). Dùng U_{0} cho kết quả lớn gấp đôi."
    }
  ],
  "MORE": [
    "Hai góc dễ nhầm: trong F = BIl sinθ, θ là góc giữa dây và đường sức từ; trong Φ = BS cosα, α là góc giữa pháp tuyến của khung và đường sức từ.",
    "Chiều dòng điện cảm ứng luôn chống lại sự biến thiên của từ thông qua mạch (định luật Len-xơ); chiều lực từ xác định bằng quy tắc bàn tay trái.",
    "Qua máy biến áp lí tưởng, công suất được bảo toàn; chỉ cặp (điện áp, dòng điện) bị đổi. Vì vậy truyền tải điện đi xa luôn dùng điện áp cao để dòng điện nhỏ, hao phí ít."
  ]
};
