/* ============================================================
   NỘI DUNG BÀI 11: PHƯƠNG TRÌNH TRẠNG THÁI KHÍ LÍ TƯỞNG · VẬT LÍ 12
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL12-B11",
  "title": "Bài 11: Phương trình trạng thái khí lí tưởng",
  "grade": "Vật lí 12 · Chương 2. Khí lí tưởng",
  "yccd": [
    "Bằng kiến thức cũ về quá trình đẳng nhiệt và đẳng áp, HS thiết lập được mối liên hệ p, V, T của một khối khí lí tưởng xác định.",
    "Viết được phương trình trạng thái của khí lí tưởng.",
    "Viết được phương trình Claperon.",
    "Tính toán để tìm được hằng số khí lí tưởng R = 8,31 J/mol.K.",
    "Áp dụng phương trình trạng thái của khí lí tưởng giải được một số bài tập.",
    "Vận dụng được phương trình trạng thái của khí lí tưởng giải thích được một số hiện tượng đơn giản, giải thích được nguyên lí hoạt động của một số thiết bị như bóng thám không, túi khí trong xe ô tô,..."
  ],
  "cond": "Khí lí tưởng, R = 8,31 J/(mol·K), N_{A} = 6,02×10^{23} mol^{-1}, T = t + 273. Ban đầu n = 80 mmol, V = 2,0 L, T = 300 K, p ≈ 99,7 kPa (vạch nét đứt). Xilanh kín không rò: lượng khí chỉ đổi khi em chỉnh thanh “Lượng khí”.",
  "closer": "Khí không biết đọc nhiệt kế Celsius: cứ đổi sang kelvin rồi hãy tính.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Một khối khí xác định trong xilanh có pít-tông. Giữ nguyên áp suất, làm cho nhiệt độ tuyệt đối của khối khí tăng gấp đôi. Thể tích khí sẽ thay đổi thế nào?",
      "o": [
        "Tăng gấp bốn lần",
        "Không thay đổi",
        "Tăng gấp đôi",
        "Giảm đi một nửa"
      ],
      "c": 2,
      "h": "Nhiệm vụ 1 trong phòng thí nghiệm: khi p không đổi thì V và T liên hệ với nhau ra sao?",
      "e": "Với khối khí xác định, pV/T = hằng số. Khi p không đổi thì V/T = hằng số, nên T (kelvin) gấp đôi thì V gấp đôi.",
      "r": {
        "t": "Vì sao em chọn như vậy?",
        "o": [
          "Vì V tỉ lệ nghịch với T khi p không đổi, nên T tăng thì V giảm",
          "Vì V tỉ lệ với nhiệt độ Celsius nên nhiệt độ gấp đôi thì V gấp đôi",
          "Vì pV/T không đổi và p không đổi, nên V tỉ lệ thuận với T tuyệt đối",
          "Vì số phân tử khí tăng gấp đôi khi nhiệt độ tuyệt đối tăng gấp đôi"
        ],
        "c": 2
      }
    },
    {
      "t": "Khối khí lí tưởng ở 27 °C có p_{1} = 1 atm, V_{1} = 6 L. Sau khi bị nén, khí có p_{2} = 2 atm, V_{2} = 2 L. Nhiệt độ của khí lúc này là:",
      "o": [
        "177 °C",
        "18 °C",
        "−73 °C",
        "200 °C"
      ],
      "c": 2,
      "h": "Đổi 27 °C sang kelvin trước, rồi mới dùng pV/T = hằng số; cuối cùng đổi kết quả về °C.",
      "e": "T_{1} = 27 + 273 = 300 K. T_{2} = T_{1}·p_{2}V_{2}/(p_{1}V_{1}) = 300·(2·2)/(1·6) = 200 K, tức t_{2} = 200 − 273 = −73 °C."
    },
    {
      "t": "Bình kín dung tích 5,0 L chứa khí lí tưởng ở 27 °C, áp suất 2,0×10^{5} Pa. Lấy R = 8,31 J/(mol·K). Số mol khí trong bình xấp xỉ:",
      "o": [
        "4,46 mol",
        "2,49 mol",
        "0,40 mol",
        "401 mol"
      ],
      "c": 2,
      "h": "pV = nRT dùng đơn vị SI: p theo Pa, V theo m³, T theo K.",
      "e": "V = 5,0 L = 5,0×10^{-3} m³, T = 300 K. n = pV/(RT) = 2,0×10^{5}·5,0×10^{-3}/(8,31·300) ≈ 0,40 mol."
    },
    {
      "t": "Bóng thám không chứa khí ở mặt đất có p_{1} = 1,0×10^{5} Pa, t_{1} = 27 °C. Lên cao, khí trong bóng có p_{2} = 0,25×10^{5} Pa, t_{2} = −33 °C (lượng khí không đổi). Thể tích bóng khi đó gấp bao nhiêu lần lúc đầu?",
      "o": [
        "4,0 lần",
        "5,0 lần",
        "3,2 lần",
        "0,2 lần"
      ],
      "c": 2,
      "h": "V_{2}/V_{1} = (p_{1}/p_{2})·(T_{2}/T_{1}) với T tính bằng kelvin.",
      "e": "T_{1} = 300 K, T_{2} = 240 K. V_{2}/V_{1} = (p_{1}/p_{2})(T_{2}/T_{1}) = 4·0,8 = 3,2 lần: áp suất giảm mạnh nên bóng nở to dù khí lạnh đi."
    }
  ],
  "MS": [
    {
      "t": "Nhiệm vụ 1: Giữ nguyên lượng khí (80 mmol). Tìm trạng thái mà áp suất vẫn xấp xỉ lúc đầu (khoảng 99,7 kPa, lệch không quá 6%) nhưng thể tích đã tăng lên ít nhất 3,0 L. Nhiệt độ phải đổi thế nào?",
      "h": "p không đổi thì V/T không đổi: V gấp bao nhiêu lần thì T (kelvin) gấp bấy nhiêu lần.",
      "d": "Thể tích tăng mà áp suất không đổi thì nhiệt độ tuyệt đối tăng theo cùng tỉ lệ.",
      "k": "Với khối khí xác định, pV/T = hằng số. Khi p không đổi thì V/T = hằng số: V gấp bao nhiêu lần thì T (kelvin, không phải °C) gấp bấy nhiêu lần."
    },
    {
      "t": "Nhiệm vụ 2: Giữ thể tích khoảng 2 L (từ 1,5 đến 2,5 L) và nhiệt độ khoảng 300 K (từ 260 đến 340 K). Hãy bơm thêm khí vào xilanh để áp suất lên khoảng gấp đôi lúc đầu (từ 1,7 đến 2,3 lần).",
      "h": "Lượng khí đã đổi nên pV/T không còn giữ nguyên. Ở V và T không đổi, p tỉ lệ với n (pV = nRT).",
      "d": "Cùng V và T, lượng khí gấp đôi thì áp suất gấp đôi.",
      "k": "Khi lượng khí thay đổi (bơm thêm, rò ra) không dùng được pV/T = hằng số cho hai trạng thái. Dùng pV = nRT: V, T không đổi thì p tỉ lệ thuận với n."
    },
    {
      "t": "Nhiệm vụ 3 (bóng thám không): Giữ nguyên lượng khí 80 mmol. Tìm trạng thái ở độ cao lớn: nhiệt độ không quá 250 K và áp suất chỉ còn không quá 55% lúc đầu (không quá 54,8 kPa). Quan sát thể tích khí khi đó.",
      "h": "Khối khí không đổi: V_{2}/V_{1} = (p_{1}/p_{2})(T_{2}/T_{1}). Áp suất giảm nhiều hơn nhiệt độ thì V tăng.",
      "d": "Áp suất giảm mạnh, nhiệt độ giảm ít hơn: thể tích khí tăng, bóng nở to.",
      "k": "Lượng khí không đổi: p_{1}V_{1}/T_{1} = p_{2}V_{2}/T_{2}. Khi lên cao p giảm nhiều hơn T nên V_{2} > V_{1}: bóng thám không nở dần."
    }
  ],
  "TF": [
    {
      "t": "Câu 1. Về phương trình trạng thái của khí lí tưởng:",
      "s": [
        {
          "t": "Với một khối khí xác định, tích pV chia cho T giữ nguyên giá trị khi cả ba đại lượng p, V, T cùng thay đổi.",
          "v": true,
          "e": "Đúng: pV/T = hằng số cho khối khí có lượng khí không đổi."
        },
        {
          "t": "Khi dùng pV/T = hằng số, có thể thay T bằng nhiệt độ Celsius nếu dùng cùng một thang cho hai trạng thái.",
          "v": false,
          "e": "Sai: tỉ lệ chỉ đúng với nhiệt độ tuyệt đối T = t + 273; gốc 0 °C của thang Celsius không phải là không độ tuyệt đối (0 K)."
        },
        {
          "t": "Hằng số R = 8,31 J/(mol·K) có thể tính từ điều kiện chuẩn: 1 mol khí ở 273 K, 1,013×10^{5} Pa chiếm 22,4 L.",
          "v": true,
          "e": "Đúng: R = pV/(nT) = 1,013×10^{5}·22,4×10^{-3}/273 ≈ 8,31 J/(mol·K)."
        },
        {
          "t": "Bơm thêm khí vào bình kín (V, T không đổi) thì tỉ số pV/T không đổi.",
          "v": false,
          "e": "Sai: pV/T = nR nên tăng khi n tăng; công thức pV/T = hằng số chỉ dùng cho lượng khí không đổi."
        }
      ]
    },
    {
      "t": "Câu 2. Vận dụng phương trình trạng thái giải thích hiện tượng:",
      "s": [
        {
          "t": "Túi khí ô tô phồng lên vì phản ứng sinh ra khí làm số mol khí trong túi tăng rất nhanh.",
          "v": true,
          "e": "Đúng: p = nRT/V, n tăng nhanh nên khí chiếm thể tích lớn hơn và căng túi."
        },
        {
          "t": "Bóng thám không nở to khi lên cao chủ yếu vì áp suất khí quyển giảm (mặc dù nhiệt độ cũng giảm).",
          "v": true,
          "e": "Đúng: V_{2}/V_{1} = (p_{1}/p_{2})(T_{2}/T_{1}); p giảm nhiều hơn T nên V tăng."
        },
        {
          "t": "Lốp xe để ngoài nắng có áp suất tăng vì số phân tử khí trong lốp tăng.",
          "v": false,
          "e": "Sai: n gần như không đổi; V cũng gần như không đổi nên p tăng do nhiệt độ T tăng."
        },
        {
          "t": "Một khối khí có áp suất tăng gấp đôi và thể tích tăng gấp đôi thì nhiệt độ tuyệt đối tăng gấp bốn.",
          "v": true,
          "e": "Đúng: T_{2}/T_{1} = (p_{2}V_{2})/(p_{1}V_{1}) = 2·2 = 4."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Bẫy 1: “Cứ thay nhiệt độ °C vào pV/T = hằng số cho nhanh.”",
      "w": "Đề cho 27 °C và 127 °C nên dễ lấy luôn hai số này để tính tỉ số.",
      "f": "Phải dùng nhiệt độ tuyệt đối T = t + 273 (K). Từ 27 °C lên 127 °C, T tăng từ 300 K lên 400 K (gấp 1,33 lần) chứ không phải gấp 4,7 lần."
    },
    {
      "t": "Bẫy 2: “R = 8,31 nên dùng được với p theo atm và V theo lít.”",
      "w": "Thấy đề cho sẵn atm và lít nên thay thẳng vào pV = nRT.",
      "f": "R = 8,31 J/(mol·K) chỉ đi với p theo Pa, V theo m³. Với p theo atm và V theo lít phải đổi (1 atm = 1,013×10^{5} Pa; 1 L = 10^{-3} m³). Còn khi lập tỉ số p_{1}V_{1}/T_{1} = p_{2}V_{2}/T_{2} thì p, V chỉ cần cùng đơn vị ở hai vế."
    },
    {
      "t": "Bẫy 3: “pV/T = hằng số đúng cho mọi trường hợp.”",
      "w": "Nhớ công thức nhưng quên điều kiện.",
      "f": "Chỉ đúng với một khối khí xác định (lượng khí không đổi). Khi bơm thêm hoặc rò khí, hãy viết pV = nRT cho từng trạng thái rồi so sánh n."
    },
    {
      "t": "Bẫy 4: “Nhiệt độ tăng gấp đôi thì áp suất tăng gấp đôi.”",
      "w": "Thấy nhiệt độ từ 20 °C lên 40 °C là gấp đôi.",
      "f": "Phải so sánh T (kelvin): 293 K lên 313 K chỉ tăng khoảng 6,8%. Và áp suất chỉ tỉ lệ với T khi V và lượng khí không đổi."
    }
  ],
  "MORE": [
    "Hằng số R suy ra từ điều kiện chuẩn: 1 mol khí lí tưởng ở 0 °C (273 K) và 1,013×10^{5} Pa chiếm thể tích khoảng 22,4 L, nên R = pV/(nT) = 1,013×10^{5}·22,4×10^{-3}/273 ≈ 8,31 J/(mol·K).",
    "Nếu dùng đơn vị atm và lít thì R ≈ 0,082 atm·L/(mol·K). Đừng trộn 8,31 với atm hay lít.",
    "Khí thực chỉ gần đúng với khí lí tưởng khi áp suất không quá lớn và nhiệt độ không quá thấp (so với nhiệt độ hóa lỏng).",
    "Túi khí ô tô: khi va chạm, phản ứng hóa học sinh ra nhanh một lượng khí nitơ, n tăng rất nhanh nên p tăng và túi phồng lên trong khoảng vài chục mili giây."
  ]
};
