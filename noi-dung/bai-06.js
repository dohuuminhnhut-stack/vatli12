/* ============================================================
   NỘI DUNG BÀI 6: NHIỆT HÓA HƠI RIÊNG · VẬT LÍ 12
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL12-B06",
  "title": "Bài 6: Nhiệt hóa hơi riêng",
  "grade": "Vật lí 12 · Chương 1. Vật lí nhiệt",
  "yccd": [
    "Nêu được định nghĩa nhiệt hoá hơi riêng.",
    "Thảo luận để thiết kế phương án hoặc lựa chọn phương án và thực hiện phương án, đo được nhiệt hoá hơi riêng bằng dụng cụ thực hành.",
    "Giải thích được các hiện tượng, làm được các bài tập có liên quan đến nhiệt hóa hơi riêng."
  ],
  "cond": "Nước tinh khiết, áp suất khí quyển chuẩn (sôi ở 100 °C), bỏ qua hao phí. Hằng số theo SGK: nhiệt hóa hơi riêng của nước L = 2,26×10^{6} J/kg, c nước = 4200 J/(kg·K). Đồ thị vẽ theo tỉ lệ nhiệt lượng; sau khi hóa hơi hết, hơi nóng lên tiếp (không xét ở bài này).",
  "closer": "Nước sôi rồi mà vẫn “đứng yên” ở 100 °C: nhiệt lượng đang bận đưa phân tử đi du lịch xa nhau.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Dự đoán: một bếp có công suất không đổi (bỏ qua hao phí) đun 1 kg nước từ 20 °C tới sôi hết 5 phút. Cho c = 4200 J/(kg·K), L = 2,26×10^{6} J/kg. Nếu tiếp tục đun, bếp này làm 1 kg nước đang sôi hóa hơi hết trong khoảng:",
      "o": [
        "Khoảng 17 phút",
        "Khoảng 5 phút",
        "Khoảng 34 phút",
        "Khoảng 1 phút"
      ],
      "c": 2,
      "h": "Tính nhiệt lượng đun nóng 80 °C và nhiệt lượng hóa hơi, rồi so tỉ số.",
      "e": "Nhiệt lượng đun nóng Q_{1} = 1×4200×80 = 3,36×10^{5} J; hóa hơi Q_{2} = 2,26×10^{6} J, gấp khoảng 6,7 lần. Công suất không đổi nên thời gian cũng gấp khoảng 6,7 lần: 5 × 6,7 ≈ 34 phút.",
      "r": {
        "t": "Vì sao hóa hơi hết nước đang sôi lại cần nhiệt lượng lớn như vậy?",
        "o": [
          "Vì phải thắng lực hút giữa các phân tử để chúng bứt ra xa nhau, dù nhiệt độ không đổi",
          "Vì khi sôi nhiệt độ của nước tăng rất nhanh nên cần nhiều nhiệt hơn",
          "Vì hơi nước có nhiệt dung riêng lớn hơn nước nhiều lần",
          "Vì bếp toả nhiệt yếu hơn khi nước đã sôi"
        ],
        "c": 0
      }
    },
    {
      "t": "Nhiệt hóa hơi riêng của một chất lỏng là nhiệt lượng cần cung cấp để:",
      "o": [
        "1 kg chất lỏng đó tăng thêm 1 K mà vẫn ở thể lỏng",
        "1 kg chất lỏng đó hóa hơi hoàn toàn ở nhiệt độ sôi",
        "1 kg chất rắn đó nóng chảy hoàn toàn ở nhiệt độ nóng chảy",
        "1 kg chất lỏng đó nóng lên tới nhiệt độ sôi của nó"
      ],
      "c": 1,
      "h": "“Hóa hơi” là chuyển từ lỏng sang khí; “riêng” là tính cho 1 kg.",
      "e": "Nhiệt hóa hơi riêng L là nhiệt lượng để 1 kg chất lỏng hóa hơi hoàn toàn ở nhiệt độ sôi, đơn vị J/kg. Phương án “tăng 1 K” là nhiệt dung riêng, phương án “nóng chảy” là nhiệt nóng chảy riêng."
    },
    {
      "t": "Bỏng do hơi nước ở 100 °C thường nặng hơn bỏng do nước sôi ở 100 °C có cùng khối lượng. Nguyên nhân chính là:",
      "o": [
        "Hơi nước có nhiệt độ cao hơn nước sôi rất nhiều",
        "Hơi ngưng tụ trên da và toả thêm nhiệt lượng Lm",
        "Hơi nước có khối lượng riêng lớn nên đè mạnh lên da",
        "Nước sôi ở 100 °C không toả nhiệt khi chạm vào da"
      ],
      "c": 1,
      "h": "Hơi chạm da lạnh hơn sẽ biến thành nước. Quá trình đó thu hay toả nhiệt?",
      "e": "Cả hai đều ở 100 °C. Nhưng hơi ngưng tụ thành nước ở 100 °C toả nhiệt lượng Lm (bằng nhiệt lượng thu vào khi hóa hơi cùng khối lượng) rồi nước mới nguội tiếp, nên da nhận nhiều nhiệt hơn."
    },
    {
      "t": "Đo nhiệt hóa hơi riêng của nước bằng ấm điện: khi nước sôi ổn định, công suất điện trung bình là P; sau khoảng thời gian Δτ khối lượng nước trong ấm giảm Δm. Bỏ qua hao phí thì L bằng:",
      "o": [
        "P·Δτ/Δm",
        "P·Δm/Δτ",
        "Δm/(P·Δτ)",
        "P·Δτ·Δm"
      ],
      "c": 0,
      "h": "Nhiệt lượng làm hóa hơi là P·Δτ; L = Q/m với m là khối lượng đã hóa hơi.",
      "e": "Điện năng P·Δτ làm Δm kg nước hóa hơi nên L = Q/Δm = P·Δτ/Δm (đơn vị W·s/kg = J/kg)."
    }
  ],
  "MS": [
    {
      "t": "Nhiệm vụ 1: Nước 1,0 kg. Kéo Q để nước đang sôi và đã hóa hơi một phần (khoảng 20% đến 80% khối lượng). Quan sát nhiệt độ ở bình và trên đồ thị.",
      "h": "Sau đoạn đun nóng, đồ thị nằm ngang ở 100 °C. Cần Q vượt mcΔt một đoạn khá lớn nhưng chưa tới hết hơi.",
      "d": "Khi đang hóa hơi, nhiệt độ giữ nguyên.",
      "k": "Khi nước đang sôi (áp suất không đổi), nhiệt độ giữ nguyên 100 °C dù vẫn nhận nhiệt; nhiệt lượng dùng để các phân tử thắng lực hút và bứt ra thành hơi."
    },
    {
      "t": "Nhiệm vụ 2: Nước 1,0 kg, nhiệt độ ban đầu không quá 50 °C. Kéo Q sao cho đúng một nửa khối lượng nước đã hóa hơi (khoảng 45% đến 55%). Q lúc đó có bằng L·(m/2) = 1130 kJ không? Vì sao?",
      "h": "Phải cộng cả nhiệt lượng đun nước từ nhiệt độ ban đầu tới 100 °C với nhiệt lượng hóa hơi một nửa khối lượng.",
      "d": "Q = mcΔt + L·(m/2), không phải chỉ L·(m/2).",
      "k": "Nhiệt lượng tổng cộng gồm hai giai đoạn: đun nóng tới 100 °C (mcΔt) rồi hóa hơi (Lm′). Chỉ tính phần hóa hơi thì thiếu phần đun nóng."
    },
    {
      "t": "Nhiệm vụ 3: Nước 0,5 kg. Kéo Q để toàn bộ nước vừa hóa hơi hết (không cấp dư quá 10% so với nhiệt lượng cần). So hai số mcΔt và Lm trên đồ thị: phần nào chiếm đa số?",
      "h": "Q cần thiết = mcΔt + Lm. Nhìn số trong hộp kết quả bên dưới.",
      "d": "Phần hóa hơi chiếm tuyệt đại đa số nhiệt lượng.",
      "k": "Để hóa hơi hết nước ở 20 °C, nhiệt lượng hóa hơi Lm lớn hơn nhiệt lượng đun nóng mcΔt khoảng 6,7 lần (với Δt = 80 °C): hóa hơi tốn nhiều nhiệt hơn nhiều so với đun nóng."
    }
  ],
  "TF": [
    {
      "t": "Câu 1. Về nhiệt hóa hơi riêng L của một chất lỏng:",
      "s": [
        {
          "t": "Đơn vị của nhiệt hóa hơi riêng là J/kg.",
          "v": true,
          "e": "Đúng: L = Q/m nên đơn vị J/kg."
        },
        {
          "t": "Nếu khối lượng chất lỏng hóa hơi tăng gấp đôi thì nhiệt hóa hơi riêng L cũng tăng gấp đôi.",
          "v": false,
          "e": "Sai: L chỉ phụ thuộc loại chất (và nhiệt độ sôi). Khối lượng gấp đôi thì nhiệt lượng Q = Lm gấp đôi, còn L không đổi."
        },
        {
          "t": "Khi nước đang sôi ở 100 °C (áp suất khí quyển chuẩn) và vẫn được cấp nhiệt, nhiệt độ của nước giữ nguyên.",
          "v": true,
          "e": "Đúng: nhiệt lượng dùng để hóa hơi, không làm tăng nhiệt độ."
        },
        {
          "t": "Đun 1 kg nước từ 20 °C đến sôi rồi hóa hơi hết, giai đoạn hóa hơi cần ít nhiệt lượng hơn giai đoạn đun nóng.",
          "v": false,
          "e": "Sai: đun nóng cần khoảng 3,36×10^{5} J, hóa hơi cần 2,26×10^{6} J, nhiều hơn khoảng 6,7 lần."
        }
      ]
    },
    {
      "t": "Câu 2. Cho L = 2,26×10^{6} J/kg, c nước = 4200 J/(kg·K). Khối nước 0,50 kg đang sôi ở 100 °C, bỏ qua hao phí:",
      "s": [
        {
          "t": "Để hóa hơi hoàn toàn khối nước này cần nhiệt lượng 1,13×10^{6} J.",
          "v": true,
          "e": "Đúng: Q = Lm = 2,26×10^{6} × 0,50 = 1,13×10^{6} J."
        },
        {
          "t": "Để hóa hơi 0,20 kg nước trong khối này cần nhiệt lượng 4,52×10^{5} J.",
          "v": true,
          "e": "Đúng: Q = 2,26×10^{6} × 0,20 = 4,52×10^{5} J."
        },
        {
          "t": "Phải cộng thêm nhiệt lượng mcΔt với Δt = 100 °C để đưa nước lên nhiệt độ sôi trước khi hóa hơi.",
          "v": false,
          "e": "Sai: nước đã ở sẵn 100 °C nên không cần giai đoạn đun nóng; chỉ cần Q = Lm."
        },
        {
          "t": "Nhiệt độ của nước tăng lên trên 100 °C khi nhận 1,13×10^{6} J vì lượng nhiệt này rất lớn.",
          "v": false,
          "e": "Sai: nhiệt lượng này dùng để hóa hơi, nhiệt độ vẫn là 100 °C trong suốt quá trình."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Bẫy 1: “Nước đã sôi rồi thì không cần cấp thêm nhiệt nữa.”",
      "w": "Thấy nhiệt độ không tăng nên tưởng không cần nhiệt.",
      "f": "Muốn nước tiếp tục hóa hơi phải tiếp tục cấp nhiệt lượng Q = Lm; nhiệt độ giữ 100 °C vì nhiệt lượng dùng để phân tử bứt ra khỏi chất lỏng."
    },
    {
      "t": "Bẫy 2: “Hóa hơi hết nước ở 20 °C chỉ cần tính Q = Lm.”",
      "w": "Chỉ nhớ công thức vừa học, quên nước chưa ở 100 °C.",
      "f": "Phải cộng nhiệt lượng đun nóng tới 100 °C (mcΔt) với nhiệt lượng hóa hơi (Lm)."
    },
    {
      "t": "Bẫy 3: “Đun nước từ 20 °C lên 100 °C tốn nhiều nhiệt hơn hóa hơi hết lượng nước đó, vì nhiệt độ tăng tới 80 °C.”",
      "w": "Thấy nhiệt độ thay đổi nhiều thì nghĩ tốn nhiều nhiệt.",
      "f": "Với 1 kg: đun nóng cần khoảng 3,36×10^{5} J, hóa hơi cần 2,26×10^{6} J, gấp khoảng 6,7 lần."
    },
    {
      "t": "Bẫy 4: “Khối lượng nước càng lớn thì nhiệt hóa hơi riêng L càng lớn.”",
      "w": "Nhầm đại lượng riêng (tính cho 1 kg) với nhiệt lượng toàn phần.",
      "f": "L chỉ phụ thuộc chất lỏng và nhiệt độ sôi (đơn vị J/kg). Q = Lm mới phụ thuộc khối lượng."
    }
  ],
  "MORE": [
    "Khi hơi ngưng tụ hoàn toàn ở nhiệt độ sôi, nó toả ra nhiệt lượng bằng nhiệt lượng thu vào khi hóa hơi cùng khối lượng chất đó: Q = Lm.",
    "Nhiệt hóa hơi riêng của nước (2,26×10^{6} J/kg) gấp khoảng 6,8 lần nhiệt nóng chảy riêng của nước đá (3,34×10^{5} J/kg).",
    "Nhiều đề thi làm tròn L của nước thành 2,3×10^{6} J/kg. Bộ bài này dùng giá trị 2,26×10^{6} J/kg theo SGK; khi làm bài thi, luôn dùng số mà đề bài cho.",
    "Cơ thể toát mồ hôi để hạ nhiệt vì mồ hôi bay hơi lấy nhiệt từ da. Nhiệt hóa hơi riêng của nước tăng khi nhiệt độ giảm (khoảng 2,39×10^{6} J/kg ở 50 °C, gần 2,4×10^{6} J/kg ở nhiệt độ cơ thể), nên mỗi gam nước bay hơi lấy đi khoảng 2,4 kJ."
  ]
};
