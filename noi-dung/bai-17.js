/* ============================================================
   NỘI DUNG BÀI 17: MÁY PHÁT ĐIỆN XOAY CHIỀU · VẬT LÍ 12
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL12-B17",
  "title": "Bài 17: Máy phát điện xoay chiều",
  "grade": "Vật lí 12 · Chương 3. Từ trường",
  "yccd": [
    "Trình bày được phương án tạo ra dòng điện xoay chiều, cấu tạo và nguyên tắc hoạt động của dòng điện xoay chiều.",
    "Nêu được chu kì, tần số, giá trị cực đại, giá trị hiệu dụng của cường độ dòng điện và điện áp xoay chiều.",
    "Nêu được một số quy tắc an toàn khi sử dụng dòng điện xoay chiều trong cuộc sống.",
    "Nêu được một số ứng dụng của dòng điện xoay chiều trong cuộc sống."
  ],
  "cond": "Khung dây quay đều trong từ trường đều B = 0,20 T, diện tích mỗi vòng S = 0,05 m², gốc thời gian lúc khung vuông góc với B nên e = E_{0} cos(ωt − π/2). Mô hình một cặp cực (f = n); máy nhiều cặp cực có f = np. Bỏ qua điện trở của khung.",
  "closer": "Ổ điện ghi 220 V nhưng điện áp tức thời chỉ bằng 220 V vài lần mỗi chu kì: hiệu dụng là con số “trung thực” về nhiệt, không phải về đỉnh.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Dự đoán: khung dây dẫn phẳng quay đều trong từ trường đều quanh trục vuông góc với đường sức từ. Tại thời điểm mặt phẳng khung song song với đường sức từ, độ lớn suất điện động cảm ứng trong khung là:",
      "o": [
        "Bằng 0",
        "Cực đại",
        "Bằng một nửa giá trị cực đại",
        "Bằng giá trị hiệu dụng"
      ],
      "c": 1,
      "h": "Nhìn vị trí khung trên hình và so với đường cong e: đỉnh của e ứng với khung nằm thế nào?",
      "e": "Khi khung song song với đường sức từ thì từ thông qua khung bằng 0 nhưng biến thiên nhanh nhất, nên độ lớn suất điện động cực đại.",
      "r": {
        "t": "Vì sao kết quả đó đúng?",
        "o": [
          "Từ thông qua khung bằng 0 nhưng biến thiên nhanh nhất, tức là đồ thị Φ theo t dốc nhất",
          "Từ thông qua khung đạt cực đại nên suất điện động cảm ứng cũng đạt cực đại",
          "Khung quay nhanh nhất ở vị trí này nên suất điện động cảm ứng lớn nhất",
          "Từ thông bằng 0 nên không còn gì để cảm ứng, vì vậy suất điện động bằng 0"
        ],
        "c": 0
      }
    },
    {
      "t": "Cường độ dòng điện hiệu dụng của dòng điện xoay chiều có ý nghĩa nào sau đây?",
      "o": [
        "Bằng trung bình cộng của các giá trị tức thời trong một chu kì",
        "Bằng giá trị lớn nhất mà dòng điện đạt được trong một chu kì",
        "Bằng cường độ dòng điện không đổi toả cùng nhiệt lượng trên cùng điện trở trong cùng thời gian",
        "Bằng giá trị tức thời của dòng điện ở thời điểm bắt đầu tính giờ"
      ],
      "c": 2,
      "h": "Giá trị hiệu dụng được định nghĩa qua tác dụng nhiệt, so với dòng không đổi.",
      "e": "Giá trị hiệu dụng I = I_{0}/√2 là cường độ của dòng không đổi toả ra cùng nhiệt lượng như dòng xoay chiều trên cùng điện trở, trong cùng thời gian. Trung bình cộng của giá trị tức thời trong một chu kì bằng 0."
    },
    {
      "t": "Từ thông qua khung dây quay đều biến thiên theo Φ = Φ_{0} cos(ωt). Suất điện động cảm ứng e = −ΔΦ/Δt trong khung biến thiên theo biểu thức nào?",
      "o": [
        "e = ωΦ_{0} cos(ωt)",
        "e = ωΦ_{0} cos(ωt + π/2)",
        "e = ωΦ_{0} cos(ωt − π/2)",
        "e = Φ_{0} cos(ωt − π/2)"
      ],
      "c": 2,
      "h": "Lấy đạo hàm Φ theo t rồi đổi dấu; −sin(ωt) và sin(ωt) khác nhau cách nhau π về pha.",
      "e": "e = −dΦ/dt = ωΦ_{0} sin(ωt) = ωΦ_{0} cos(ωt − π/2). Biên độ E_{0} = ωΦ_{0}; e chậm pha π/2 so với Φ."
    },
    {
      "t": "Quy tắc nào sau đây là an toàn khi sử dụng điện xoay chiều 220 V trong gia đình?",
      "o": [
        "Dùng dây đồng thay cho cầu chì để thiết bị không bị ngắt khi quá tải",
        "Cắm nhiều thiết bị công suất lớn vào cùng một ổ cắm để tiết kiệm chỗ",
        "Ngắt aptomat hoặc rút phích cắm trước khi sửa chữa, thay linh kiện thiết bị điện",
        "Chạm vào dây điện hở được vì chỉ chạm bằng một tay thì không bị giật"
      ],
      "c": 2,
      "h": "Loại các cách làm khiến dòng điện lớn không bị ngắt hoặc cho phép tiếp xúc trực tiếp với phần mang điện.",
      "e": "Phải ngắt nguồn điện trước khi sửa chữa. Cầu chì, aptomat dùng để ngắt khi quá tải; quá tải ổ cắm gây nóng, cháy; chạm dây điện hở rất nguy hiểm dù chỉ một tay."
    }
  ],
  "MS": [
    {
      "t": "Nhiệm vụ 1: Đặt khung ở vị trí để độ lớn suất điện động |e| gần cực đại (từ 99% E_{0} trở lên). Đọc từ thông Φ ở vị trí đó và so với Φ_{0}.",
      "h": "Đỉnh của đường e nằm ở θ gần 90° (và 270°): khung nằm song song với các đường sức.",
      "d": "|e| cực đại thì từ thông qua khung bằng 0.",
      "k": "Suất điện động tỉ lệ với tốc độ biến thiên của từ thông, không tỉ lệ với từ thông. Khung song song với B: Φ = 0 nhưng biến thiên nhanh nhất nên |e| cực đại; khung vuông góc với B: Φ cực đại nhưng e = 0. Vậy e chậm pha π/2 so với Φ."
    },
    {
      "t": "Nhiệm vụ 2: Máy phát chạy chậm: rôto chỉ quay 25 vòng/s (tần số 25 Hz). Chọn số vòng dây N để suất điện động hiệu dụng E vẫn khoảng 220 V (sai lệch không quá 3%).",
      "h": "E = NBSω/√2 với BS = 0,01 Wb mỗi vòng: khi n giảm một nửa thì N phải gấp đôi.",
      "d": "Quay chậm hơn thì cần nhiều vòng dây hơn mới giữ được điện áp.",
      "k": "E_{0} = NBSω nên E tỉ lệ với N, B, S và ω (tức tỉ lệ với n). Quay chậm thì phải tăng N (hoặc B, S) mới giữ được điện áp; còn tần số chỉ phụ thuộc tốc độ quay: f = np (ở đây p = 1)."
    },
    {
      "t": "Nhiệm vụ 3: Tìm vị trí khung để suất điện động tức thời e dương và bằng giá trị hiệu dụng E (sai lệch không quá 10%).",
      "h": "E = E_{0}/√2 ≈ 0,71 E_{0}; e = E_{0} sin θ, vậy cần sin θ ≈ 0,71.",
      "d": "e chỉ bằng E ở những góc nhất định, không phải lúc cực đại.",
      "k": "Giá trị hiệu dụng E = E_{0}/√2 ≈ 0,71 E_{0} không phải là giá trị đỉnh và cũng không phải giá trị trung bình: suất điện động tức thời chỉ bằng E tại những thời điểm nhất định (sin θ = 1/√2, tức θ = 45° hoặc 135° trong nửa chu kì dương)."
    }
  ],
  "TF": [
    {
      "t": "Câu 1. Khung dây dẫn quay đều trong từ trường đều quanh trục vuông góc với đường sức từ:",
      "s": [
        {
          "t": "Suất điện động cảm ứng trong khung biến thiên điều hoà theo thời gian.",
          "v": true,
          "e": "Đúng: e = E_{0} cos(ωt + φ), biến thiên điều hoà với tần số bằng số vòng quay mỗi giây (một cặp cực)."
        },
        {
          "t": "Suất điện động đạt cực đại tại thời điểm từ thông qua khung đạt cực đại.",
          "v": false,
          "e": "Sai: khi Φ cực đại thì e = 0; e cực đại khi Φ = 0 (e chậm pha π/2 so với Φ)."
        },
        {
          "t": "Giữ nguyên N, B, S và tăng gấp đôi tốc độ quay thì cả E_{0} lẫn tần số đều tăng gấp đôi.",
          "v": true,
          "e": "Đúng: E_{0} = NBSω tỉ lệ với ω; f = n cũng tỉ lệ với tốc độ quay."
        },
        {
          "t": "Điện áp hiệu dụng 220 V nghĩa là điện áp tức thời luôn bằng 220 V.",
          "v": false,
          "e": "Sai: điện áp tức thời biến thiên giữa −311 V và +311 V; 220 V là giá trị hiệu dụng (tương đương dòng không đổi về tác dụng nhiệt)."
        }
      ]
    },
    {
      "t": "Câu 2. Điện áp ở ổ cắm có biểu thức u = 220√2 cos(100πt) V (t tính bằng s):",
      "s": [
        {
          "t": "Tần số của điện áp là 50 Hz, nghĩa là mỗi giây điện áp lặp lại đầy đủ 50 chu kì.",
          "v": true,
          "e": "Đúng: ω = 100π rad/s = 2πf nên f = 50 Hz."
        },
        {
          "t": "Điện áp hiệu dụng của ổ cắm này bằng 311 V, còn giá trị cực đại thì lớn hơn thế.",
          "v": false,
          "e": "Sai: 311 V là giá trị cực đại U_{0}; hiệu dụng U = U_{0}/√2 = 220 V."
        },
        {
          "t": "Chu kì của điện áp là 0,02 s.",
          "v": true,
          "e": "Đúng: T = 1/f = 1/50 = 0,02 s."
        },
        {
          "t": "Tại thời điểm t = 0 thì điện áp tức thời ở ổ cắm bằng 0 vì khi đó mới bắt đầu tính giờ.",
          "v": false,
          "e": "Sai: u(0) = 220√2 cos 0 ≈ 311 V, đang ở giá trị cực đại."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Bẫy 1: “Từ thông qua khung cực đại thì suất điện động cũng cực đại.”",
      "w": "Thấy Φ lớn nên nghĩ “nhiều từ thông thì nhiều điện”.",
      "f": "Suất điện động tỉ lệ với tốc độ biến thiên của từ thông, không phải với từ thông. Khi Φ cực đại thì Φ đang “đổi chiều biến thiên” nên e = 0; khi Φ = 0 thì e cực đại."
    },
    {
      "t": "Bẫy 2: “Vôn kế xoay chiều chỉ giá trị cực đại của điện áp.”",
      "w": "Nhớ nhầm: tưởng 220 V ghi trên thiết bị là giá trị đỉnh.",
      "f": "Vôn kế và ampe kế xoay chiều chỉ giá trị hiệu dụng. Điện áp dân dụng 220 V là hiệu dụng; giá trị cực đại U_{0} = 220√2 ≈ 311 V."
    },
    {
      "t": "Bẫy 3: “Giá trị hiệu dụng là trung bình cộng của các giá trị tức thời.”",
      "w": "Quen với từ “trung bình”.",
      "f": "Trung bình của dòng xoay chiều trong một chu kì bằng 0. Giá trị hiệu dụng được định nghĩa theo tác dụng nhiệt: I = I_{0}/√2 toả nhiệt như dòng không đổi I."
    },
    {
      "t": "Bẫy 4: “Tần số của máy phát luôn bằng số vòng quay của rôto trong một giây.”",
      "w": "Chỉ nhớ mô hình một cặp cực.",
      "f": "f = np: máy có p cặp cực thì một vòng quay của rôto tạo p chu kì. Đổi vòng/phút sang vòng/giây trước khi dùng công thức."
    }
  ],
  "MORE": [
    "Lưới điện Việt Nam dùng tần số 50 Hz; một số nước (như Hoa Kỳ) dùng 60 Hz. Điện áp 220 V ở ổ cắm gia đình là giá trị hiệu dụng, giá trị cực đại khoảng 311 V.",
    "Máy phát của nhà máy nhiệt điện thường có 1 cặp cực nên rôto quay 3000 vòng/phút để có 50 Hz; máy phát thuỷ điện có nhiều cặp cực nên quay chậm hơn nhiều (ví dụ 20 cặp cực thì 150 vòng/phút cho 50 Hz).",
    "Trong máy phát thực, thường cuộn dây (phần ứng) đứng yên và nam châm hay nam châm điện (phần cảm) quay; nguyên tắc vẫn là từ thông qua cuộn dây biến thiên."
  ]
};
