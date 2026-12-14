/* ============================================================
   NỘI DUNG BÀI 13: BÀI TẬP VỀ KHÍ LÍ TƯỞNG · VẬT LÍ 12
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL12-B13",
  "title": "Bài 13: Bài tập về khí lí tưởng",
  "grade": "Vật lí 12 · Chương 2. Khí lí tưởng",
  "yccd": [
    "Vận dụng phương trình trạng thái của khí lí tưởng giải thích được hiện tượng, nguyên lí hoạt động của một số thiết bị trong cuộc sống.",
    "Áp dụng được phương trình trạng thái của khí lí tưởng để giải một số bài tập định lượng: tính toán tìm đại lượng, bài tập liên quan đến đồ thị...",
    "Phân tích được bảng số liệu nghiên cứu một quá trình biến đổi trạng thái nào đó (như quá trình đẳng áp, đẳng nhiệt, đẳng tích) để tìm ra quy luật, xử lí được số liệu, rút ra kết luận, vẽ được đồ thị."
  ],
  "cond": "Khối khí lí tưởng xác định (lượng khí không đổi). Trạng thái 1: p_{1} = 100 kPa, V_{1} = 2,0 L, T_{1} = 300 K (27 °C). Hệ số x: đẳng nhiệt x = V_{2}/V_{1}; đẳng áp x = V_{2}/V_{1} = T_{2}/T_{1}; đẳng tích x = p_{2}/p_{1} = T_{2}/T_{1}. T = t + 273 (K).",
  "closer": "Bài nhiều bước chỉ là nhiều bài một bước đứng xếp hàng: lập bảng trạng thái, rồi giải từng bước một.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Một lượng khí lí tưởng bị nén đẳng nhiệt đến thể tích bằng một nửa, sau đó được nung nóng đẳng tích sao cho nhiệt độ tuyệt đối tăng gấp đôi. So với lúc đầu, áp suất cuối cùng:",
      "o": [
        "Gấp 2 lần",
        "Gấp 8 lần",
        "Gấp 4 lần",
        "Không đổi"
      ],
      "c": 2,
      "h": "Làm từng bước: sau bước nén đẳng nhiệt p đổi bao nhiêu lần, rồi bước đẳng tích p đổi bao nhiêu lần?",
      "e": "Bước 1 (đẳng nhiệt): pV không đổi, V giảm một nửa nên p gấp 2. Bước 2 (đẳng tích): p/T không đổi, T gấp 2 nên p gấp 2 nữa. Vậy p cuối gấp 2·2 = 4 lần.",
      "r": {
        "t": "Vì sao em chọn như vậy?",
        "o": [
          "Vì áp suất chỉ phụ thuộc nhiệt độ nên chỉ bước nung nóng làm p gấp đôi",
          "Vì cả hai bước đều làm p tăng gấp đôi, các hệ số nhân với nhau (2×2)",
          "Vì pV/T không đổi nên áp suất sau hai bước vẫn bằng áp suất ban đầu",
          "Vì hai hệ số cộng với nhau: giảm V đi 2 và tăng T lên 2 thành p tăng 4"
        ],
        "c": 1
      }
    },
    {
      "t": "Khí lí tưởng ở 27 °C có p_{1} = 1 atm, V_{1} = 600 cm³. Sau khi bị nén, khí có p_{2} = 12 atm, V_{2} = 100 cm³. Nhiệt độ của khí lúc này là:",
      "o": [
        "600 °C",
        "54 °C",
        "327 °C",
        "−123 °C"
      ],
      "c": 2,
      "h": "Đổi 27 °C sang kelvin; ở hai vế của pV/T = hằng số, cm³ và atm chỉ cần giữ nguyên đơn vị.",
      "e": "T_{1} = 300 K. T_{2} = T_{1}·p_{2}V_{2}/(p_{1}V_{1}) = 300·(12·100)/(1·600) = 600 K, tức t_{2} = 600 − 273 = 327 °C."
    },
    {
      "t": "Bình thể tích 10 L chứa khí lí tưởng ở 27 °C và 2,0×10^{5} Pa. Cho một phần khí thoát ra, rồi đóng van; nhiệt độ vẫn 27 °C và áp suất còn 1,2×10^{5} Pa. Lấy R = 8,31 J/(mol·K). Số mol khí đã thoát ra xấp xỉ:",
      "o": [
        "0,48 mol",
        "3,57 mol",
        "321 mol",
        "0,32 mol"
      ],
      "c": 3,
      "h": "Lượng khí thay đổi nên dùng pV = nRT cho từng trạng thái; đổi 10 L ra m³.",
      "e": "n_{1} = pV/(RT) = 2,0×10^{5}·10^{-2}/(8,31·300) ≈ 0,802 mol; n_{2} = 1,2×10^{5}·10^{-2}/(8,31·300) ≈ 0,481 mol. Đã thoát ra: n_{1} − n_{2} ≈ 0,32 mol."
    },
    {
      "t": "Trên đồ thị p–T (T là nhiệt độ tuyệt đối), quá trình 1 → 2 của một khối khí là đoạn thẳng có đường kéo dài đi qua gốc toạ độ O. Biết p_{1} = 1,0×10^{5} Pa, T_{1} = 300 K và T_{2} = 450 K. Áp suất p_{2} và thể tích khí trong quá trình này là:",
      "o": [
        "p_{2} = 1,5×10^{5} Pa; thể tích khí tăng 1,5 lần",
        "p_{2} = 0,67×10^{5} Pa; thể tích khí không đổi",
        "p_{2} = 1,0×10^{5} Pa; thể tích khí tăng 1,5 lần",
        "p_{2} = 1,5×10^{5} Pa; thể tích khí không đổi"
      ],
      "c": 3,
      "h": "Đoạn thẳng qua gốc O trên đồ thị p–T cho biết p/T không đổi: đó là quá trình nào?",
      "e": "Đường thẳng qua O trên p–T là quá trình đẳng tích: p_{2} = p_{1}T_{2}/T_{1} = 1,0×10^{5}·450/300 = 1,5×10^{5} Pa và thể tích không đổi."
    }
  ],
  "MS": [
    {
      "t": "Nhiệm vụ 1: Nhìn đồ thị p–V. Chọn quá trình mà trên đồ thị p–V là đoạn nằm ngang, đồng thời nhiệt độ tuyệt đối cuối gấp ít nhất 1,5 lần nhiệt độ đầu.",
      "h": "Đoạn nằm ngang trên p–V nghĩa là p không đổi. Hệ số x lúc đó chính là T_{2}/T_{1}.",
      "d": "Đoạn nằm ngang trên p–V là quá trình đẳng áp; V tăng thì T tăng cùng tỉ lệ.",
      "k": "Đẳng áp: p không đổi, V/T = hằng số. Trên p–V là đoạn nằm ngang; trên V–T là đoạn thẳng có đường kéo dài đi qua O (T tính bằng kelvin)."
    },
    {
      "t": "Nhiệm vụ 2: Nén khí ở nhiệt độ không đổi sao cho áp suất cuối gấp ít nhất 1,8 lần áp suất đầu.",
      "h": "Đẳng nhiệt: pV không đổi. Muốn p tăng ít nhất 1,8 lần thì V phải giảm còn không quá 1/1,8 thể tích đầu.",
      "d": "Ở nhiệt độ không đổi, p tăng bao nhiêu lần thì V giảm bấy nhiêu lần.",
      "k": "Đẳng nhiệt (định luật Boyle): pV = hằng số. Trên p–V là cung hypebol; trên V–T và p–T là đoạn thẳng đứng."
    },
    {
      "t": "Nhiệm vụ 3: Làm lạnh khí ở thể tích không đổi cho đến khi áp suất giảm còn không quá 0,6 lần áp suất đầu (không quá 60 kPa).",
      "h": "Đẳng tích: p/T không đổi. p giảm còn 0,6 lần thì T cũng giảm còn 0,6 lần.",
      "d": "Ở thể tích không đổi, áp suất giảm cùng tỉ lệ với nhiệt độ tuyệt đối.",
      "k": "Đẳng tích (định luật Charles về áp suất): p/T = hằng số, p tỉ lệ với T (kelvin). Trên p–T là đoạn thẳng có đường kéo dài đi qua O; trên p–V là đoạn thẳng đứng."
    }
  ],
  "TF": [
    {
      "t": "Câu 1. Về các đồ thị biểu diễn quá trình biến đổi trạng thái của khối khí xác định:",
      "s": [
        {
          "t": "Trên đồ thị p–V, quá trình đẳng nhiệt được biểu diễn bằng một phần đường hypebol.",
          "v": true,
          "e": "Đúng: pV = hằng số nên p tỉ lệ nghịch với V."
        },
        {
          "t": "Trên đồ thị V–T (T tính bằng kelvin), quá trình đẳng áp là đoạn thẳng có đường kéo dài đi qua gốc toạ độ O.",
          "v": true,
          "e": "Đúng: V/T = hằng số nên V tỉ lệ thuận với T."
        },
        {
          "t": "Trên đồ thị p–t (t tính bằng °C), quá trình đẳng tích là đường thẳng đi qua gốc toạ độ.",
          "v": false,
          "e": "Sai: p tỉ lệ với T = t + 273, nên đường thẳng cắt trục t tại −273 °C chứ không qua gốc toạ độ (0 °C)."
        },
        {
          "t": "Trên đồ thị p–V, quá trình đẳng tích là đoạn nằm ngang.",
          "v": false,
          "e": "Sai: đẳng tích có V không đổi nên là đoạn thẳng đứng; đoạn nằm ngang là đẳng áp."
        }
      ]
    },
    {
      "t": "Câu 2. Một nhóm học sinh ghi bảng số liệu của một khối khí khi nén chậm (p tính bằng atm, V tính bằng lít): (1,0; 6,0), (1,5; 4,0), (2,0; 3,0), (3,0; 2,0).",
      "s": [
        {
          "t": "Tích pV xấp xỉ bằng nhau (6,0 atm·L), nên có thể kết luận quá trình gần như đẳng nhiệt.",
          "v": true,
          "e": "Đúng: cả bốn cặp đều có pV = 6,0 atm·L."
        },
        {
          "t": "Đồ thị p theo 1/V của bảng số liệu này là đường thẳng đi qua gốc toạ độ.",
          "v": true,
          "e": "Đúng: p = 6,0·(1/V) nên p tỉ lệ thuận với 1/V."
        },
        {
          "t": "Nhiệt độ khối khí tăng dần trong quá trình này vì thể tích giảm dần.",
          "v": false,
          "e": "Sai: pV không đổi cho thấy nhiệt độ gần như không đổi."
        },
        {
          "t": "Nếu tiếp tục nén đến V = 1,5 L thì áp suất khoảng 3,0 atm.",
          "v": false,
          "e": "Sai: p = 6,0/1,5 = 4,0 atm (p tỉ lệ nghịch với V, không phải tăng tuyến tính khi V giảm)."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Bẫy 1: “Thay thẳng nhiệt độ Celsius vào công thức cho nhanh.”",
      "w": "Đề toàn cho °C nên dùng luôn.",
      "f": "Mọi công thức của khí lí tưởng đều dùng nhiệt độ tuyệt đối T = t + 273 (K). Với bài nhiều bước, hãy đổi t sang T ngay ở bước đầu và ghi vào bảng trạng thái."
    },
    {
      "t": "Bẫy 2: “Bài nào có khí cũng dùng pV/T = hằng số.”",
      "w": "Quen công thức nên áp dụng ngay.",
      "f": "Công thức đó chỉ dùng cho lượng khí không đổi. Khi khí thoát ra, được bơm thêm, hoặc đổ sang bình khác: viết pV = nRT cho từng trạng thái (hoặc từng phần khí) rồi so sánh số mol."
    },
    {
      "t": "Bẫy 3: “Đồ thị V–T là đường thẳng thì chắc chắn là quá trình đẳng áp.”",
      "w": "Thấy đường thẳng là kết luận luôn.",
      "f": "Cần đường thẳng mà đường kéo dài đi qua gốc toạ độ O khi T tính bằng kelvin. Đường thẳng không qua O thì V không tỉ lệ với T nên không phải đẳng áp của khí lí tưởng."
    },
    {
      "t": "Bẫy 4: “R = 8,31 dùng được cho mọi đơn vị.”",
      "w": "Thấy đề cho atm, lít, cm³ vẫn thay thẳng vào pV = nRT.",
      "f": "R = 8,31 J/(mol·K) chỉ đi với p (Pa), V (m³). Đổi: 1 atm = 1,013×10^{5} Pa; 1 L = 10^{-3} m³; 1 cm³ = 10^{-6} m³. Khi chỉ lập tỉ số p_{1}V_{1}/T_{1} = p_{2}V_{2}/T_{2} thì p, V cùng đơn vị ở hai vế là đủ."
    }
  ],
  "MORE": [
    "Mẹo giải bài nhiều bước: lập bảng trạng thái (p, V, T) cho từng bước, ghi rõ đại lượng nào không đổi ở mỗi bước, rồi chọn công thức tương ứng (pV, V/T hoặc p/T = hằng số).",
    "Đồ thị V–T với nhiệt độ Celsius là đường thẳng cắt trục nhiệt độ tại khoảng −273 °C: đó là ý nghĩa của độ không tuyệt đối (khi đã kéo dài đường thẳng).",
    "Khi cần so sánh hai lượng khí trong hai bình thông nhau hay một bình đang rò khí, hãy dùng pV = nRT cho từng phần: tổng số mol được bảo toàn.",
    "Một số bình khí nén, bơm xe đạp, nồi áp suất đều hoạt động theo phương trình trạng thái; lốp xe nóng lên sau khi chạy vì T tăng làm áp suất trong lốp tăng."
  ]
};
