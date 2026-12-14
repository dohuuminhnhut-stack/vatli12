/* ============================================================
   NỘI DUNG BÀI 4: NHIỆT DUNG RIÊNG · VẬT LÍ 12
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL12-B04",
  "title": "Bài 4: Nhiệt dung riêng",
  "grade": "Vật lí 12 · Chương 1. Vật lí nhiệt",
  "yccd": [
    "Nêu được định nghĩa nhiệt dung riêng.",
    "Thảo luận để thiết kế phương án hoặc lựa chọn phương án và thực hiện phương án, đo được nhiệt dung riêng bằng dụng cụ thực hành.",
    "Giải thích được các hiện tượng, làm được các bài tập có liên quan đến nhiệt dung riêng."
  ],
  "cond": "Khối chất ban đầu ở 20 °C, được đun bằng điện trở nhúng; bỏ qua hao phí và nhiệt dung của nhiệt lượng kế; chất không đổi trạng thái. Nhiệt dung riêng c (J/(kg·K)): nước 4200, nhôm 880, sắt 460, đồng 380 (giá trị thường dùng; đề thi luôn cho sẵn). Δt tính bằng K cũng chính là độ tăng tính bằng °C.",
  "closer": "Nước là “người chịu đựng” giỏi nhất: cho bao nhiêu nhiệt cũng chỉ ấm lên chút xíu.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Dự đoán: một khối nước và một khối đồng, cùng khối lượng 1 kg và cùng nhiệt độ ban đầu, được cấp cùng một nhiệt lượng 30 kJ. Khối nào nóng lên nhiều hơn?",
      "o": [
        "Khối đồng nóng lên nhiều hơn",
        "Khối nước nóng lên nhiều hơn",
        "Hai khối nóng lên như nhau vì cùng khối lượng và cùng nhiệt lượng",
        "Không so sánh được nếu chưa biết nhiệt độ ban đầu"
      ],
      "c": 0,
      "h": "Nhìn đồ thị: với cùng Q, đường nào dốc hơn, nước hay đồng?",
      "e": "Δt = Q/(mc). Cùng Q và m, chất nào có c nhỏ hơn thì Δt lớn hơn. Đồng (380) nhỏ hơn nước (4200) nên đồng nóng lên nhiều hơn.",
      "r": {
        "t": "Vì sao đồng nóng lên nhiều hơn nước trong cùng điều kiện?",
        "o": [
          "Vì đồng có nhiệt dung riêng nhỏ hơn: mỗi kilogam chỉ cần ít nhiệt lượng hơn để tăng 1 K",
          "Vì đồng có khối lượng riêng lớn hơn nên hấp thụ nhiệt tốt hơn",
          "Vì nước truyền hết nhiệt lượng ra môi trường nên không nóng lên",
          "Vì nhiệt độ ban đầu của đồng thấp hơn nhiệt độ ban đầu của nước"
        ],
        "c": 0
      }
    },
    {
      "t": "Nhiệt dung riêng của một chất cho biết:",
      "o": [
        "Nhiệt lượng cần cấp cho 1 kg chất để nhiệt độ tăng thêm 1 K",
        "Nhiệt lượng cần cấp cho cả vật để nhiệt độ của vật đó tăng thêm 1 K",
        "Nhiệt lượng cần cấp để 1 kg chất nóng chảy hoàn toàn ở nhiệt độ nóng chảy",
        "Nhiệt lượng chất đó tỏa ra khi nhiệt độ giảm xuống 0 °C"
      ],
      "c": 0,
      "h": "“Riêng” nghĩa là tính cho mỗi đơn vị khối lượng.",
      "e": "Nhiệt dung riêng c là nhiệt lượng cần truyền cho 1 kg chất để nhiệt độ tăng thêm 1 K. Nhiệt lượng cần cho cả vật là m·c·Δt."
    },
    {
      "t": "Từ công thức Q = m·c·Δt, trong đó nhiệt lượng Q đo bằng jun (J), khối lượng m đo bằng kilôgam (kg) và độ biến thiên nhiệt độ Δt đo bằng kenvin (K), đơn vị của nhiệt dung riêng c trong hệ SI là:",
      "o": [
        "J/(kg·K)",
        "J·kg/K",
        "J/K",
        "kg·K/J"
      ],
      "c": 0,
      "h": "Từ c = Q/(m·Δt): lấy đơn vị của Q chia cho đơn vị của m và Δt.",
      "e": "c = Q/(mΔt) nên đơn vị là J/(kg·K)."
    },
    {
      "t": "Vì sao vùng ven biển thường có khí hậu ôn hòa hơn, chênh lệch nhiệt độ ngày đêm nhỏ hơn, so với vùng sa mạc?",
      "o": [
        "Nước biển hấp thụ rất ít năng lượng ánh sáng Mặt Trời vào ban ngày so với cát",
        "Nước có nhiệt dung riêng lớn nên nhiệt độ đổi chậm khi nhận hoặc tỏa nhiệt",
        "Ban đêm nước biển hoàn toàn không tỏa nhiệt vào không khí xung quanh nó",
        "Khối lượng riêng của nước biển nhỏ hơn khối lượng riêng của cát khô nên nóng chậm"
      ],
      "c": 1,
      "h": "Nhìn nhiệm vụ 3: nước nhận nhiều nhiệt mà nóng lên ít.",
      "e": "Nước có nhiệt dung riêng lớn: nhận hoặc tỏa cùng một nhiệt lượng thì nhiệt độ của nước biến đổi ít hơn đất, cát. Vì vậy ven biển ban ngày ít nóng, ban đêm ít lạnh hơn sa mạc. Các đáp án khác sai: nước biển vẫn hấp thụ nhiều năng lượng Mặt Trời; ban đêm nước vẫn tỏa nhiệt (chỉ là nhiệt độ giảm chậm); khối lượng riêng không quyết định tốc độ đổi nhiệt độ."
    }
  ],
  "MS": [
    {
      "t": "Nhiệm vụ 1: Xuất phát: 2 kg nước, Q = 20 kJ (nóng thêm chưa tới 3 K). Hãy chọn chất và Q (khối lượng không nhỏ hơn 2 kg) để vật nóng thêm ít nhất 30 K. Chất nào làm được?",
      "h": "Dùng kim loại có c nhỏ (đồng, sắt) và cấp Q đủ lớn, khoảng từ 24 kJ trở lên.",
      "d": "Kim loại nóng nhanh, nước thì rất chậm.",
      "k": "Cùng Q và m, chất có nhiệt dung riêng nhỏ hơn thì nóng lên nhiều hơn (Δt = Q/(mc)). Đồng và sắt (c nhỏ) nóng nhanh; nước (c lớn) rất khó nóng."
    },
    {
      "t": "Nhiệm vụ 2: Xuất phát: 1 kg nhôm, Q = 30 kJ (nóng thêm khoảng 34 K). Hãy giữ chất là nhôm và Q ≥ 30 kJ nhưng làm nhiệt độ chỉ tăng không quá 10 K bằng cách đổi khối lượng.",
      "h": "Tăng khối lượng: Δt tỉ lệ nghịch với m. Cần khối lượng từ 3,5 kg trở lên.",
      "d": "Cùng nhiệt lượng, khối lượng lớn thì ít nóng hơn.",
      "k": "Δt = Q/(mc): với cùng chất và cùng Q, khối lượng càng lớn thì nhiệt độ tăng càng ít (Δt tỉ lệ nghịch với m)."
    },
    {
      "t": "Nhiệm vụ 3: Xuất phát: 1 kg đồng nhận 30 kJ (nóng thêm khoảng 79 K). Hãy chuyển sang nước sao cho vật nhận ít nhất 30 kJ mà chỉ nóng thêm không quá 5 K.",
      "h": "Chọn chất là nước và tăng khối lượng lên từ 1,5 kg trở lên.",
      "d": "Nước hấp thụ nhiều nhiệt mà chỉ ấm lên chút ít.",
      "k": "Nước có nhiệt dung riêng rất lớn (4200 J/(kg·K)): hấp thụ nhiều nhiệt lượng mà nhiệt độ tăng ít. Vì thế nước thường dùng làm chất tải nhiệt, làm mát và điều hòa nhiệt độ."
    }
  ],
  "TF": [
    {
      "t": "Câu 1. Về nhiệt dung riêng của một chất (đo bằng J/(kg·K)):",
      "s": [
        {
          "t": "Nhiệt dung riêng là đại lượng đặc trưng cho chất, không phụ thuộc khối lượng của vật.",
          "v": true,
          "e": "Đúng: cùng một chất thì c như nhau cho 1 kg hay 10 kg."
        },
        {
          "t": "Khối lượng của vật tăng gấp đôi thì nhiệt dung riêng của chất làm vật cũng tăng gấp đôi.",
          "v": false,
          "e": "Sai: khối lượng gấp đôi thì nhiệt dung C = m·c của cả vật gấp đôi, còn nhiệt dung riêng c không đổi."
        },
        {
          "t": "Nhôm có c = 880 J/(kg·K) nghĩa là cần cấp 880 J để 1 kg nhôm tăng thêm 1 K.",
          "v": true,
          "e": "Đúng: đó chính là định nghĩa nhiệt dung riêng."
        },
        {
          "t": "Nước có nhiệt dung riêng lớn hơn nhôm nên cùng khối lượng, cùng nhiệt lượng nhận thì nước nóng lên nhiều hơn nhôm.",
          "v": false,
          "e": "Sai: Δt = Q/(mc) nên c lớn thì Δt nhỏ; nước nóng lên ít hơn nhôm."
        }
      ]
    },
    {
      "t": "Câu 2. Thí nghiệm đo nhiệt dung riêng bằng điện trở nhúng (Q = P·t) trong nhiệt lượng kế:",
      "s": [
        {
          "t": "Cần dùng cân để đo khối lượng, nhiệt kế để đo nhiệt độ và đo công suất, thời gian đun để suy ra nhiệt lượng.",
          "v": true,
          "e": "Đúng: c = P·t/(m·Δt) nên cần m, Δt, P và t."
        },
        {
          "t": "Cần khuấy đều chất trong quá trình đun để nhiệt độ ở các chỗ trong nhiệt lượng kế đồng đều.",
          "v": true,
          "e": "Đúng: khuấy đều thì nhiệt kế mới chỉ nhiệt độ của cả khối chất."
        },
        {
          "t": "Nếu có hao phí nhiệt ra môi trường nhưng vẫn lấy Q = P·t thì giá trị c tính được nhỏ hơn giá trị thật.",
          "v": false,
          "e": "Sai: nhiệt lượng thật sự vào chất nhỏ hơn P·t nên Δt thu được nhỏ hơn dự kiến; tính theo P·t làm c đo được lớn hơn giá trị thật."
        },
        {
          "t": "Đun cùng công suất, thời gian càng dài thì nhiệt dung riêng tính được càng lớn.",
          "v": false,
          "e": "Sai: thời gian dài hơn thì Δt cũng lớn hơn tương ứng, tỉ số P·t/(m·Δt) giữ nguyên; c là đặc trưng của chất."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Bẫy 1: “Chất có nhiệt dung riêng lớn thì nóng lên nhanh.”",
      "w": "Nghe “dung riêng lớn” tưởng là “nhận nhiệt giỏi” nên phải nóng nhanh.",
      "f": "Δt = Q/(mc): c càng lớn thì cùng nhiệt lượng nhiệt độ càng tăng ít. Nước có c lớn nên lâu nóng và cũng lâu nguội."
    },
    {
      "t": "Bẫy 2: “Vật nặng hơn thì nhiệt dung riêng lớn hơn.”",
      "w": "Nhầm nhiệt dung riêng c với nhiệt dung C = m·c của cả vật.",
      "f": "Nhiệt dung riêng c đặc trưng cho chất, không phụ thuộc khối lượng hay nhiệt lượng. Nhiệt dung C = m·c của cả vật mới tăng theo khối lượng."
    },
    {
      "t": "Bẫy 3: Quên đổi đơn vị: gam ra kilogam, kJ ra J, phút ra giây.",
      "w": "Đề cho m bằng gam, Q bằng kJ, thời gian bằng phút, còn c tính theo J/(kg·K).",
      "f": "Luôn đưa về m (kg), Q (J), t (s). Độ chênh nhiệt độ Δt (K) bằng Δt (°C), không cộng thêm 273 vào độ chênh."
    },
    {
      "t": "Bẫy 4: “Mỗi chất chỉ có đúng một giá trị nhiệt dung riêng.”",
      "w": "Thấy bảng số liệu chỉ ghi một con số cho mỗi chất.",
      "f": "c phụ thuộc trạng thái của chất (nước lỏng cỡ 4200, nước đá cỡ 2100 J/(kg·K)) và thay đổi nhẹ theo nhiệt độ. Bảng số liệu cho giá trị gần đúng trong điều kiện thường."
    }
  ],
  "MORE": [
    "Nhiệt dung riêng của nước thuộc loại lớn nhất trong các chất thường gặp, nên nước được dùng để tải nhiệt trong hệ thống làm mát động cơ và sưởi ấm, và biển điều hòa khí hậu cho vùng ven bờ.",
    "Nhiệt dung của cả vật là C = m·c, đơn vị J/K: cần cấp C joule để cả vật nóng thêm 1 K.",
    "Một số tài liệu lấy nhiệt dung riêng của nước là 4180 J/(kg·K) (giá trị chính xác hơn); trong bài này và theo SGK lấy 4200 J/(kg·K), đề bài luôn cho sẵn giá trị cần dùng. Kết quả đo thực tế thường lớn hơn giá trị thật nếu để mất nhiệt ra môi trường, vì khi đó nhiệt lượng thật sự vào vật nhỏ hơn P·t."
  ]
};
