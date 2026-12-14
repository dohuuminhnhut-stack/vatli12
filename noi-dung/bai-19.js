/* ============================================================
   NỘI DUNG BÀI 19: ĐIỆN TỪ TRƯỜNG. MÔ HÌNH SÓNG ĐIỆN TỪ · VẬT LÍ 12
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL12-B19",
  "title": "Bài 19: Điện từ trường. Mô hình sóng điện từ",
  "grade": "Vật lí 12 · Chương 3. Từ trường",
  "yccd": [
    "Nêu được mối liên hệ giữa điện trường biến thiên và từ trường biến thiên.",
    "Mô tả được mô hình sóng điện từ.",
    "Sử dụng mô hình sóng điện từ để giải thích được tính chất của sóng điện từ."
  ],
  "cond": "Sóng điện từ phẳng, truyền theo trục x trong chân không với tốc độ c = 3×10^{8} m/s; E dọc trục y, B dọc trục z. Ranh giới giữa các vùng của thang sóng chỉ gần đúng (các vùng chồng lấn nhau). Hình vẽ rút gọn: số bước sóng hiển thị luôn là 2 dù tần số thay đổi.",
  "closer": "Ánh sáng, sóng wifi và sóng radio thật ra là “họ hàng”: cùng là sóng điện từ, chỉ khác nhau về tần số.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Dự đoán: sóng điện từ truyền trong chân không theo trục +x. Tại một điểm, vectơ cường độ điện trường E hướng theo trục y. Vectơ cảm ứng từ B tại điểm đó nằm dọc theo:",
      "o": [
        "Trục z, vuông góc với cả E lẫn phương truyền",
        "Trục x, cùng phương với phương truyền sóng",
        "Trục y, cùng phương với vectơ E",
        "Trục y nhưng luôn ngược chiều với vectơ E"
      ],
      "c": 0,
      "h": "Nhìn hình: nét xanh chàm (B) và nét vàng (E) nằm trong hai mặt phẳng nào so với trục truyền?",
      "e": "Trong sóng điện từ, E và B vuông góc với nhau và cùng vuông góc với phương truyền: ba phương x, y, z vuông góc đôi một.",
      "r": {
        "t": "Điều đó cho thấy sóng điện từ là sóng gì?",
        "o": [
          "Sóng ngang, vì E và B vuông góc với phương truyền sóng",
          "Sóng dọc, vì E và B dao động dọc theo phương truyền sóng",
          "Sóng cơ, vì phải có môi trường vật chất đàn hồi để truyền đi",
          "Sóng dừng, vì E và B đứng yên tại các điểm cố định"
        ],
        "c": 0
      }
    },
    {
      "t": "Tại một điểm trên phương truyền của sóng điện từ, vào thời điểm cường độ điện trường E bằng không thì cảm ứng từ B tại điểm đó:",
      "o": [
        "Cũng bằng không, vì E và B cùng pha",
        "Đạt giá trị cực đại, vì E và B lệch pha π/2",
        "Đạt cực đại theo chiều ngược lại, vì E và B ngược pha",
        "Bằng một nửa giá trị cực đại, vì E và B lệch pha π/4"
      ],
      "c": 0,
      "h": "Kéo thời điểm t trên hình và xem hai chấm (vàng và xanh) có cùng về vị trí cân bằng không.",
      "e": "E và B biến thiên cùng tần số và cùng pha: cùng đạt cực đại, cùng bằng không tại cùng một điểm và cùng một thời điểm."
    },
    {
      "t": "Theo lí thuyết điện từ, điện trường biến thiên theo thời gian trong một vùng không gian (kể cả chân không) sẽ:",
      "o": [
        "Sinh ra từ trường biến thiên bao quanh vùng không gian đó",
        "Chỉ sinh ra từ trường nếu ở đó có dòng điện chạy qua dây dẫn",
        "Không sinh ra gì, vì điện trường và từ trường hoàn toàn độc lập",
        "Sinh ra một điện trường không đổi bao quanh vùng đó"
      ],
      "c": 0,
      "h": "Nhớ lại: từ trường biến thiên sinh điện trường xoáy. Chiều ngược lại thì sao?",
      "e": "Điện trường biến thiên sinh ra từ trường biến thiên, từ trường biến thiên lại sinh điện trường biến thiên; cứ thế lan truyền trong không gian thành sóng điện từ, không cần dây dẫn hay môi trường."
    },
    {
      "t": "Phát biểu nào sau đây về sóng điện từ trong chân không là đúng?",
      "o": [
        "Cần có môi trường vật chất đàn hồi như không khí để truyền đi",
        "Là sóng dọc vì E và B cùng phương với phương truyền sóng",
        "Sóng có tần số cao truyền nhanh hơn sóng có tần số thấp",
        "Truyền với tốc độ c ≈ 3×10^{8} m/s với mọi tần số"
      ],
      "c": 3,
      "h": "Ánh sáng Mặt Trời truyền tới Trái Đất qua khoảng chân không. Sóng điện từ có cần môi trường không, và tốc độ phụ thuộc gì?",
      "e": "Sóng điện từ truyền được cả trong chân không với tốc độ c ≈ 3×10^{8} m/s, không phụ thuộc tần số; là sóng ngang (E, B vuông góc phương truyền)."
    }
  ],
  "MS": [
    {
      "t": "Nhiệm vụ 1: Chọn vị trí x và thời điểm t sao cho tại điểm quan sát, E và B đồng thời đạt giá trị cực đại dương (E/E_{0} và B/B_{0} đều từ 0,99 trở lên).",
      "h": "Xem số E/E_{0} và B/B_{0}: chúng luôn bằng nhau. Cần x/λ − t/T là một số nguyên (0, 1, 2…).",
      "d": "E và B cùng đạt cực đại tại cùng điểm và cùng lúc.",
      "k": "Trong sóng điện từ, E và B biến thiên cùng pha: hai đại lượng cùng đạt cực đại, cùng bằng không, đồng thời đổi chiều. E, B và phương truyền vuông góc đôi một (E × B hướng theo chiều truyền)."
    },
    {
      "t": "Nhiệm vụ 2: Chọn tần số để bước sóng λ = c/f đạt 3 m (sai lệch không quá 3%). Đó là bước sóng của sóng vô tuyến phát thanh FM.",
      "h": "λ = c/f nên f = c/λ = 3×10^{8}/3 = 10^{8} Hz.",
      "d": "Tần số 100 MHz ứng với bước sóng 3 m.",
      "k": "λ = c/f: trong chân không, tần số càng cao thì bước sóng càng ngắn. Sóng FM 100 MHz có λ = 3×10^{8}/10^{8} = 3 m."
    },
    {
      "t": "Nhiệm vụ 3: Chọn tần số để sóng điện từ là ánh sáng nhìn thấy (bước sóng từ 380 nm đến 760 nm). Đọc tên vùng ở số liệu.",
      "h": "Ánh sáng nhìn thấy có f cỡ 4×10^{14} đến 8×10^{14} Hz, tức lg f khoảng 14,6 đến 14,9.",
      "d": "Ánh sáng nhìn thấy chỉ là một dải rất hẹp của thang sóng điện từ.",
      "k": "Ánh sáng nhìn thấy là sóng điện từ có bước sóng khoảng 380–760 nm (tần số khoảng 3,9×10^{14}–7,9×10^{14} Hz). Phía tần số thấp hơn là hồng ngoại, vi sóng, sóng vô tuyến; phía cao hơn là tử ngoại, tia X, tia gamma."
    }
  ],
  "TF": [
    {
      "t": "Câu 1. Sóng điện từ truyền trong chân không theo một phương xác định:",
      "s": [
        {
          "t": "Vectơ cường độ điện trường E và vectơ cảm ứng từ B tại mỗi điểm luôn vuông góc với nhau.",
          "v": true,
          "e": "Đúng: E vuông góc với B và cả hai vuông góc với phương truyền sóng."
        },
        {
          "t": "Vectơ E và vectơ B dao động dọc theo phương truyền sóng nên đây là sóng dọc.",
          "v": false,
          "e": "Sai: E và B vuông góc với phương truyền nên sóng điện từ là sóng ngang."
        },
        {
          "t": "Sóng điện từ truyền được cả trong chân không, không cần môi trường vật chất.",
          "v": true,
          "e": "Đúng: điện trường biến thiên sinh từ trường biến thiên và ngược lại nên sóng tự lan truyền trong không gian."
        },
        {
          "t": "Trong chân không, sóng điện từ có tần số cao truyền nhanh hơn sóng điện từ có tần số thấp.",
          "v": false,
          "e": "Sai: mọi sóng điện từ trong chân không đều có tốc độ c; khác nhau ở bước sóng λ = c/f."
        }
      ]
    },
    {
      "t": "Câu 2. Thang sóng điện từ và bước sóng trong chân không:",
      "s": [
        {
          "t": "Ánh sáng nhìn thấy là một loại sóng điện từ có bước sóng khoảng từ 380 nm đến 760 nm.",
          "v": true,
          "e": "Đúng: ánh sáng nhìn thấy là một dải hẹp của thang sóng điện từ."
        },
        {
          "t": "Sóng FM tần số 100 MHz có bước sóng lớn hơn bước sóng của ánh sáng nhìn thấy.",
          "v": true,
          "e": "Đúng: λ = c/f = 3 m, lớn hơn rất nhiều so với vài trăm nm của ánh sáng."
        },
        {
          "t": "Tia X có tần số nhỏ hơn tần số của sóng vô tuyến vì tia X có năng lượng lớn.",
          "v": false,
          "e": "Sai: tia X có bước sóng ngắn hơn rất nhiều nên tần số lớn hơn nhiều so với sóng vô tuyến."
        },
        {
          "t": "Vì λ = c/f nên khi tần số tăng gấp đôi thì bước sóng cũng tăng gấp đôi.",
          "v": false,
          "e": "Sai: λ tỉ lệ nghịch với f; tần số tăng gấp đôi thì bước sóng giảm một nửa."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Bẫy 1: “Sóng điện từ là sóng dọc, giống sóng âm.”",
      "w": "Nhầm với sóng âm vì cả hai đều gọi là “sóng”.",
      "f": "Sóng điện từ là sóng ngang: E và B vuông góc với nhau và cùng vuông góc với phương truyền. Hơn nữa, sóng điện từ truyền được trong chân không, còn sóng âm cần môi trường."
    },
    {
      "t": "Bẫy 2: “Khi E cực đại thì B bằng không.”",
      "w": "Nhầm với mạch dao động LC, nơi điện tích và dòng điện lệch pha π/2.",
      "f": "Trong sóng điện từ, tại mỗi điểm E và B cùng pha: cùng cực đại, cùng bằng không, đổi chiều đồng thời."
    },
    {
      "t": "Bẫy 3: “Sóng tần số cao truyền nhanh hơn sóng tần số thấp.”",
      "w": "Nghĩ “tần số cao là dao động nhanh nên đi nhanh”.",
      "f": "Trong chân không mọi sóng điện từ có cùng tốc độ c. Tần số tăng thì bước sóng giảm (λ = c/f), tốc độ không đổi."
    },
    {
      "t": "Bẫy 4: “Hồng ngoại, tia X là các tia khác hẳn, không phải sóng điện từ như ánh sáng.”",
      "w": "Tên gọi “tia” làm ta tưởng chúng là loại khác.",
      "f": "Sóng vô tuyến, hồng ngoại, ánh sáng nhìn thấy, tử ngoại, tia X và tia gamma đều là sóng điện từ, chỉ khác nhau về tần số (bước sóng)."
    }
  ],
  "MORE": [
    "Tốc độ ánh sáng trong chân không chính xác là c = 299 792 458 m/s, thường lấy gần đúng 3×10^{8} m/s.",
    "Wi-Fi 2,4 GHz có bước sóng khoảng λ = 3×10^{8}/(2,4×10^{9}) = 0,125 m (12,5 cm); lò vi sóng dùng sóng cỡ 2,45 GHz, bước sóng cỡ 12 cm.",
    "Ánh sáng nhìn thấy có bước sóng khoảng 380 nm (tím) đến 760 nm (đỏ), ứng với tần số khoảng 7,9×10^{14} Hz đến 3,9×10^{14} Hz.",
    "Ánh sáng Mặt Trời mất khoảng 8 phút 20 giây để tới Trái Đất (khoảng cách 1,5×10^{11} m)."
  ]
};
