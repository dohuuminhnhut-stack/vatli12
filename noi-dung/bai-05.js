/* ============================================================
   NỘI DUNG BÀI 5: NHIỆT NÓNG CHẢY RIÊNG · VẬT LÍ 12
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL12-B05",
  "title": "Bài 5: Nhiệt nóng chảy riêng",
  "grade": "Vật lí 12 · Chương 1. Vật lí nhiệt",
  "yccd": [
    "Nêu được định nghĩa nhiệt nóng chảy riêng.",
    "Thảo luận để thiết kế phương án hoặc lựa chọn phương án và thực hiện phương án, đo được nhiệt nóng chảy riêng bằng dụng cụ thực hành.",
    "Giải thích được các hiện tượng, làm được các bài tập có liên quan đến nhiệt nóng chảy riêng."
  ],
  "cond": "Khối chất rắn kết tinh đã ở sẵn nhiệt độ nóng chảy, áp suất khí quyển chuẩn, bỏ qua hao phí và sự thay đổi thể tích. Nhiệt nóng chảy riêng: nước đá 3,34×10^{5} J/kg, đồng 1,8×10^{5} J/kg, sắt 2,77×10^{5} J/kg. Khi tính toán: c nước = 4200 J/(kg·K), c nước đá = 2100 J/(kg·K).",
  "closer": "Làm tan hẳn một khối nước đá “ngốn” lượng nhiệt đủ đun nóng khối nước cùng khối lượng thêm gần 80 °C. Đá lạnh mà tính toán không hề lạnh lùng.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Dự đoán: một khối nước đá 1 kg ở 0 °C cần nhiệt lượng Q để tan hết thành nước ở 0 °C. Muốn làm tan hết khối nước đá 2 kg cũng ở 0 °C thì cần nhiệt lượng:",
      "o": [
        "Bằng Q, vì nhiệt độ của cả hai khối đều giữ nguyên 0 °C",
        "Gấp đôi Q, vì nhiệt lượng tỉ lệ với khối lượng",
        "Bằng một nửa Q, vì khối lớn thì dễ tan hơn",
        "Gấp bốn lần Q, vì cả khối lượng lẫn thể tích tăng"
      ],
      "c": 1,
      "h": "Mỗi kilôgam nước đá ở 0 °C cần một lượng nhiệt như nhau để tan hết.",
      "e": "Tan 1 kg cần Q = λ·1 kg; tan 2 kg cần λ·2 kg = 2Q. Nhiệt lượng làm nóng chảy hoàn toàn tỉ lệ thuận với khối lượng.",
      "r": {
        "t": "Vì sao nhiệt lượng làm nóng chảy tỉ lệ thuận với khối lượng?",
        "o": [
          "Vì mỗi kilôgam chất cần một nhiệt lượng như nhau để nóng chảy (λ không đổi)",
          "Vì λ tăng gấp đôi khi khối lượng tăng gấp đôi nên Q tăng gấp bốn",
          "Vì khối lượng lớn hơn thì nhiệt độ nóng chảy phải cao hơn",
          "Vì nhiệt độ không đổi nên nhiệt lượng cần thiết cũng không đổi"
        ],
        "c": 0
      }
    },
    {
      "t": "Nhiệt nóng chảy riêng của một chất rắn kết tinh là nhiệt lượng cần cung cấp để:",
      "o": [
        "1 kg chất đó tăng thêm 1 K mà vẫn ở thể rắn",
        "1 kg chất đó nóng chảy hoàn toàn ở nhiệt độ nóng chảy",
        "1 kg chất đó hóa hơi hoàn toàn ở nhiệt độ sôi",
        "1 kg chất đó nóng lên tới nhiệt độ nóng chảy của nó"
      ],
      "c": 1,
      "h": "“Riêng” nghĩa là tính cho 1 kg; “nóng chảy” nghĩa là chuyển từ rắn sang lỏng.",
      "e": "Nhiệt nóng chảy riêng λ là nhiệt lượng cần để 1 kg chất rắn nóng chảy hoàn toàn ở nhiệt độ nóng chảy; đơn vị J/kg. Phương án “tăng 1 K” là nhiệt dung riêng, phương án “hóa hơi” là nhiệt hóa hơi riêng."
    },
    {
      "t": "Cho nhiệt nóng chảy riêng của nước đá là 3,34×10^{5} J/kg và của đồng là 1,8×10^{5} J/kg. Nung chảy hoàn toàn 1 kg mỗi chất ở nhiệt độ nóng chảy của nó thì:",
      "o": [
        "Đồng cần nhiệt lượng lớn hơn vì đồng nóng chảy ở nhiệt độ cao hơn nhiều",
        "Nước đá cần nhiệt lượng lớn hơn vì λ của nước đá lớn hơn",
        "Hai chất cần nhiệt lượng bằng nhau vì cùng khối lượng 1 kg",
        "Không so sánh được vì hai chất có nhiệt độ nóng chảy khác nhau"
      ],
      "c": 1,
      "h": "Viết Q = λm cho từng chất với cùng m = 1 kg. Nhiệt độ nóng chảy có mặt trong công thức này không?",
      "e": "Q = λm: cùng m = 1 kg thì Q tỉ lệ với λ. Nước đá cần 3,34×10^{5} J, đồng cần 1,8×10^{5} J. Nhiệt độ nóng chảy không xuất hiện trong công thức Q = λm."
    },
    {
      "t": "Đo nhiệt nóng chảy riêng của nước đá bằng bộ gia nhiệt điện, người ta tính λ = P·τ/m (P: công suất điện trung bình, τ: thời gian nóng chảy, m: khối lượng đá). Nếu bỏ qua việc một phần nhiệt toả ra môi trường thì λ tính được so với giá trị thật:",
      "o": [
        "Lớn hơn, vì điện năng P·τ gồm cả phần nhiệt hao phí",
        "Nhỏ hơn, vì một phần nhiệt lượng đã bị mất đi",
        "Bằng nhau, vì nhiệt độ lúc nóng chảy không đổi",
        "Không so sánh được, vì còn phụ thuộc nhiệt độ ban đầu của đá"
      ],
      "c": 0,
      "h": "So sánh nhiệt lượng thật sự làm đá tan với điện năng P·τ.",
      "e": "Nhiệt lượng thật sự làm đá tan nhỏ hơn P·τ (một phần mất ra ngoài), nhưng ta lại lấy cả P·τ chia cho m, nên λ tính được lớn hơn giá trị thật."
    }
  ],
  "MS": [
    {
      "t": "Nhiệm vụ 1: Chọn nước đá. Với mỗi khối lượng m, tìm nhiệt lượng Q để nước đá vừa tan hết (đã chảy khoảng 100%, lệch không quá 5%). So Q với m ở vài khối lượng khác nhau.",
      "h": "Đồ thị: hoành độ của điểm cuối đoạn nằm ngang chính là λm. Với nước đá 1 kg, Q khoảng 334 kJ (thanh trượt nhảy 20 kJ nên chọn 320 hoặc 340).",
      "d": "Nhiệt lượng để tan hết tỉ lệ với khối lượng.",
      "k": "Q = λm: nước đá 1 kg cần khoảng 334 kJ, 2 kg cần gấp đôi. Nhiệt lượng để nóng chảy hoàn toàn tỉ lệ thuận với khối lượng; λ chỉ phụ thuộc loại chất."
    },
    {
      "t": "Nhiệm vụ 2: Cả ba chất đều 1,0 kg, đều đang ở nhiệt độ nóng chảy của mình và cùng nhận Q = 220 kJ. Chỉ đổi chất: tìm chất mà nhiệt lượng ấy chỉ làm chảy khoảng 80% khối lượng.",
      "h": "Tính r = Q/(λm) cho từng chất: chất nào có r khoảng 0,8 thì chỉ chảy 80%.",
      "d": "Cùng khối lượng, cùng Q nhưng mỗi chất chảy một lượng khác nhau.",
      "k": "Nhiệt nóng chảy riêng là đặc trưng của từng chất: cùng khối lượng, cùng nhiệt lượng nhưng chất có λ lớn hơn thì chảy ít hơn (sắt λ = 2,77×10^{5} J/kg: 220 kJ chỉ làm chảy khoảng 79%)."
    },
    {
      "t": "Nhiệm vụ 3: Chọn đồng. Kéo Q để đồng đang nóng chảy dở (khoảng 30% đến 70% khối lượng đã chảy), rồi nhìn nhiệt độ trên bình và đồ thị: nhiệt độ có tăng không?",
      "h": "Đoạn nằm ngang trên đồ thị là lúc đang nóng chảy. Cần Q nhỏ hơn λm của đồng nhưng không quá nhỏ.",
      "d": "Đang nóng chảy thì nhiệt độ giữ nguyên.",
      "k": "Trong lúc nóng chảy (còn cả rắn lẫn lỏng), nhiệt độ giữ nguyên ở nhiệt độ nóng chảy (đồng: 1084 °C) dù vẫn nhận nhiệt: nhiệt lượng dùng để phá cấu trúc tinh thể, không làm tăng động năng trung bình của phân tử."
    }
  ],
  "TF": [
    {
      "t": "Câu 1. Về nhiệt nóng chảy riêng λ của một chất rắn kết tinh:",
      "s": [
        {
          "t": "Đơn vị của nhiệt nóng chảy riêng là J/kg.",
          "v": true,
          "e": "Đúng: λ = Q/m nên đơn vị là J/kg."
        },
        {
          "t": "Nhiệt nóng chảy riêng cho biết nhiệt lượng cần để 1 kg chất đó tăng thêm 1 K.",
          "v": false,
          "e": "Sai: đó là nhiệt dung riêng c. λ là nhiệt lượng để 1 kg chất nóng chảy hoàn toàn ở nhiệt độ nóng chảy."
        },
        {
          "t": "Nhiệt lượng để làm nóng chảy hoàn toàn khối chất ở nhiệt độ nóng chảy tỉ lệ thuận với khối lượng của khối chất: Q = λm.",
          "v": true,
          "e": "Đúng: cùng loại chất thì λ không đổi, khối lượng gấp đôi thì Q gấp đôi."
        },
        {
          "t": "Trong lúc khối chất đang nóng chảy, nhiệt độ của nó tăng dần nên ngoài λm còn phải tính thêm mcΔT.",
          "v": false,
          "e": "Sai: lúc đang nóng chảy nhiệt độ giữ nguyên nên không có phần mcΔT trong giai đoạn này. Chỉ khi nung nóng khối chất tới nhiệt độ nóng chảy mới cần mcΔT."
        }
      ]
    },
    {
      "t": "Câu 2. Cho λ nước đá = 3,34×10^{5} J/kg. Một khối nước đá khối lượng 0,50 kg ở 0 °C được cấp nhiệt, bỏ qua hao phí:",
      "s": [
        {
          "t": "Để chảy hết, khối nước đá cần nhận nhiệt lượng 1,67×10^{5} J.",
          "v": true,
          "e": "Đúng: Q = λm = 3,34×10^{5} × 0,50 = 1,67×10^{5} J."
        },
        {
          "t": "Khi đã nhận 8,35×10^{4} J, khoảng một nửa khối lượng đá đã tan và nhiệt độ hỗn hợp vẫn là 0 °C.",
          "v": true,
          "e": "Đúng: 8,35×10^{4} J bằng một nửa của 1,67×10^{5} J nên tan một nửa; hỗn hợp đá và nước vẫn ở 0 °C."
        },
        {
          "t": "Nếu nhận 1,67×10^{5} J thì nước thu được có nhiệt độ cao hơn 0 °C một chút.",
          "v": false,
          "e": "Sai: nhiệt lượng này vừa đủ để chảy hết, nước vừa tạo thành vẫn ở 0 °C; nhiệt độ chỉ tăng nếu còn nhiệt lượng thừa."
        },
        {
          "t": "Khối nước đá 1,0 kg cần ít nhiệt lượng hơn khối 0,50 kg để chảy hết vì λ của khối lớn nhỏ hơn.",
          "v": false,
          "e": "Sai: λ chỉ phụ thuộc chất nên không đổi; khối 1,0 kg cần nhiều nhiệt lượng hơn (3,34×10^{5} J)."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Bẫy 1: “Cứ cấp nhiệt thì nhiệt độ vật phải tăng, kể cả lúc đang nóng chảy.”",
      "w": "Quen với việc đun nóng thì vật nóng dần lên.",
      "f": "Chất rắn kết tinh đang nóng chảy giữ nguyên nhiệt độ nóng chảy cho tới khi chảy hết; nhiệt lượng làm thay đổi cấu trúc, không làm tăng động năng trung bình của phân tử."
    },
    {
      "t": "Bẫy 2: “Khối lượng càng lớn thì nhiệt nóng chảy riêng λ càng lớn.”",
      "w": "Nhầm đại lượng riêng (tính cho 1 kg) với nhiệt lượng toàn phần.",
      "f": "λ chỉ phụ thuộc loại chất (đơn vị J/kg). Nhiệt lượng Q = λm mới phụ thuộc khối lượng."
    },
    {
      "t": "Bẫy 3: “Nung chảy một khối kim loại ở nhiệt độ phòng chỉ cần Q = λm.”",
      "w": "Chỉ nhớ công thức vừa học mà quên khối kim loại chưa ở nhiệt độ nóng chảy.",
      "f": "Phải cộng hai phần: nhiệt lượng nung nóng tới nhiệt độ nóng chảy (mcΔT) và nhiệt lượng nóng chảy (λm)."
    },
    {
      "t": "Bẫy 4: “Nhiệt nóng chảy riêng có đơn vị J/(kg·K) giống nhiệt dung riêng.”",
      "w": "Hai đại lượng cùng là “nhiệt lượng tính cho 1 kg” nên dễ lẫn đơn vị.",
      "f": "λ có đơn vị J/kg vì không có độ tăng nhiệt độ trong quá trình nóng chảy; còn nhiệt dung riêng c có đơn vị J/(kg·K)."
    }
  ],
  "MORE": [
    "Khi 1 kg chất lỏng đông đặc hoàn toàn ở đúng nhiệt độ nóng chảy, nó toả ra nhiệt lượng bằng nhiệt lượng thu vào khi 1 kg chất đó nóng chảy, tức là bằng λ.",
    "Nhiệt lượng làm tan hết 1 kg nước đá ở 0 °C (3,34×10^{5} J) đủ để làm 1 kg nước nóng thêm khoảng 80 °C (vì 3,34×10^{5}/4200 ≈ 79,5).",
    "Các chất rắn vô định hình (thủy tinh, nhựa đường) không có nhiệt độ nóng chảy xác định, nên không có nhiệt nóng chảy riêng như chất rắn kết tinh.",
    "Vì sao đúc đồng khó hơn đúc chì: đồng phải nung tới khoảng 1084 °C và còn cần thêm 1,8×10^{5} J cho mỗi kilôgam để chảy hết, còn chì nóng chảy ở khoảng 327 °C và chỉ cần khoảng 0,25×10^{5} J/kg."
  ]
};
