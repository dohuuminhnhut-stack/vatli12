/* ============================================================
   NỘI DUNG BÀI 3: NHIỆT ĐỘ. THANG NHIỆT ĐỘ - NHIỆT KẾ · VẬT LÍ 12
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL12-B03",
  "title": "Bài 3: Nhiệt độ. Thang nhiệt độ - Nhiệt kế",
  "grade": "Vật lí 12 · Chương 1. Vật lí nhiệt",
  "yccd": [
    "Thực hiện thí nghiệm cho thấy chiều truyền nhiệt giữa hai vật tiếp xúc nhau; từ đó nêu được khi hai vật tiếp xúc với nhau, ở cùng nhiệt độ, sẽ không có sự truyền năng lượng nhiệt giữa chúng.",
    "Phân biệt được thang nhiệt độ Celsius và thang nhiệt độ Kelvin, nêu được định nghĩa độ không tuyệt đối.",
    "Chuyển đổi được nhiệt độ đo theo thang nhiệt độ Celsius sang nhiệt độ đo theo thang nhiệt độ Kelvin và ngược lại."
  ],
  "cond": "Hai khối cùng chất tiếp xúc nhau, cách nhiệt với bên ngoài; vật B có khối lượng gấp k lần vật A. Chuyển đổi: T(K) = t(°C) + 273. Độ không tuyệt đối 0 K ứng với khoảng −273 °C và không thể đạt tới, nên thanh trượt dừng ở −270 °C. Các hạt chỉ minh hoạ: tốc độ tỉ lệ căn của T (Kelvin).",
  "closer": "Nhiệt đi từ nơi nóng sang nơi lạnh, giống tin đồn đi từ người biết sang người chưa biết.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Dự đoán: hai khối kim loại giống hệt nhau, A ở 80 °C và B ở 20 °C, được đặt tiếp xúc nhau và cách nhiệt với bên ngoài. Sau một thời gian dài sẽ xảy ra điều gì?",
      "o": [
        "Nhiệt truyền từ B sang A cho tới khi hai khối cùng nhiệt độ",
        "Nhiệt truyền từ A sang B cho tới khi hai khối cùng nhiệt độ",
        "Nhiệt độ mỗi khối giữ nguyên vì hai khối giống hệt nhau",
        "Nhiệt truyền qua lại liên tục nên nhiệt độ mỗi khối cứ dao động mãi"
      ],
      "c": 1,
      "h": "Nhìn mũi tên trong phòng thí nghiệm: nó chỉ từ vật nào sang vật nào?",
      "e": "Năng lượng nhiệt truyền từ vật có nhiệt độ cao (A) sang vật có nhiệt độ thấp (B) cho tới khi nhiệt độ hai vật bằng nhau: trạng thái cân bằng nhiệt.",
      "r": {
        "t": "Vì sao khi đã cân bằng nhiệt thì hai khối không còn trao đổi nhiệt?",
        "o": [
          "Vì nội năng của hai khối đã trở nên bằng nhau",
          "Vì các phân tử của hai khối đã dừng chuyển động",
          "Vì hai khối cùng nhiệt độ nên không còn sự truyền năng lượng nhiệt giữa chúng",
          "Vì mỗi khối đã tỏa hết nhiệt lượng mà nó chứa"
        ],
        "c": 2
      }
    },
    {
      "t": "Nhiệt độ cơ thể người khỏe mạnh khoảng 37 °C. Dùng T = t + 273, nhiệt độ này trên thang Kelvin là:",
      "o": [
        "T = 310 K",
        "T = -236 K",
        "T = 37 K",
        "T = 373 K"
      ],
      "c": 0,
      "h": "Chuyển từ Celsius sang Kelvin thì cộng 273.",
      "e": "T = t + 273 = 37 + 273 = 310 K."
    },
    {
      "t": "Độ không tuyệt đối (0 K) là:",
      "o": [
        "Nhiệt độ thấp nhất có thể có, ứng với khoảng -273 °C",
        "Nhiệt độ mà nước đóng băng ở áp suất khí quyển chuẩn",
        "Nhiệt độ 0 °C trên thang Celsius",
        "Nhiệt độ thấp nhất mà nhiệt kế thủy ngân có thể đo được"
      ],
      "c": 0,
      "h": "Nhìn đầu bên trái của trục: 0 K ứng với bao nhiêu °C?",
      "e": "0 K ứng với khoảng -273 °C, là nhiệt độ thấp nhất có thể có; theo mô hình động học phân tử cổ điển, động năng chuyển động nhiệt của phân tử khi đó bằng không (cơ học lượng tử còn cho một dao động nhỏ không loại bỏ được). Trên thang Kelvin không có nhiệt độ âm."
    },
    {
      "t": "Nhiệt độ của một vật tăng thêm 25 °C. Trên thang Kelvin, độ tăng nhiệt độ của vật là:",
      "o": [
        "25 K",
        "298 K",
        "248 K",
        "273 K"
      ],
      "c": 0,
      "h": "Cộng 273 chỉ dùng để đổi một nhiệt độ; còn độ chênh nhiệt độ thì sao?",
      "e": "Một độ chia trên thang Kelvin bằng một độ chia trên thang Celsius nên Δt = ΔT: độ tăng là 25 K."
    }
  ],
  "MS": [
    {
      "t": "Nhiệm vụ 1: Xuất phát: hai vật cùng 20 °C, B bằng A. Hãy làm cho vật B có khối lượng gấp ít nhất 8 lần A nhưng vẫn nhận nhiệt từ A, vì A nóng hơn B ít nhất 50 °C.",
      "h": "Kéo k lên 8 trở lên; đặt nhiệt độ A cao hơn B từ 50 °C trở lên. Mũi tên chỉ chiều truyền nhiệt.",
      "d": "Vật nhỏ mà nóng vẫn truyền nhiệt cho vật lớn mà lạnh.",
      "k": "Chiều truyền nhiệt chỉ phụ thuộc nhiệt độ: nhiệt truyền từ vật có nhiệt độ cao sang vật có nhiệt độ thấp, dù vật lạnh có khối lượng lớn hơn nhiều."
    },
    {
      "t": "Nhiệm vụ 2: Xuất phát: A ở 80 °C, B ở 20 °C. Hãy đưa hai vật về cùng một nhiệt độ, không nhỏ hơn 40 °C, để mũi tên truyền nhiệt biến mất.",
      "h": "Đặt hai thanh nhiệt độ về cùng một giá trị, từ 40 °C trở lên.",
      "d": "Cùng nhiệt độ thì không có mũi tên.",
      "k": "Hai vật tiếp xúc nhau ở cùng nhiệt độ thì không có sự truyền năng lượng nhiệt giữa chúng (cân bằng nhiệt). Cùng nhiệt độ thì số đo trên thang Kelvin cũng bằng nhau."
    },
    {
      "t": "Nhiệm vụ 3: Hãy hạ nhiệt độ vật A xuống gần độ không tuyệt đối, sao cho nhiệt kế Kelvin của A chỉ không quá 13 K (dùng T = t + 273). Nhìn trục: số đo theo °C là số âm còn theo K thì dương.",
      "h": "Kéo thanh nhiệt độ vật A về phía −270 °C; dùng công thức T = t + 273 để kiểm tra số Kelvin.",
      "d": "Số Kelvin không bao giờ âm.",
      "k": "Độ không tuyệt đối 0 K ứng với khoảng −273 °C là nhiệt độ thấp nhất có thể có; trên thang Kelvin không có nhiệt độ âm. Càng gần 0 K, chuyển động nhiệt của các hạt càng yếu."
    }
  ],
  "TF": [
    {
      "t": "Câu 1. Hai vật tiếp xúc nhau và cách nhiệt với bên ngoài:",
      "s": [
        {
          "t": "Nếu nhiệt độ hai vật khác nhau thì năng lượng nhiệt truyền từ vật có nhiệt độ cao sang vật có nhiệt độ thấp.",
          "v": true,
          "e": "Đúng: đây là chiều truyền nhiệt."
        },
        {
          "t": "Năng lượng nhiệt luôn truyền từ vật có khối lượng lớn hơn sang vật có khối lượng nhỏ hơn.",
          "v": false,
          "e": "Sai: chiều truyền nhiệt do nhiệt độ quyết định, không phụ thuộc khối lượng."
        },
        {
          "t": "Khi hai vật có cùng nhiệt độ thì không có sự truyền năng lượng nhiệt giữa chúng.",
          "v": true,
          "e": "Đúng: hai vật ở trạng thái cân bằng nhiệt."
        },
        {
          "t": "Khi hai vật đã cân bằng nhiệt, các phân tử của chúng ngừng chuyển động.",
          "v": false,
          "e": "Sai: các phân tử vẫn chuyển động nhiệt; chỉ là không còn sự truyền năng lượng nhiệt giữa hai vật."
        }
      ]
    },
    {
      "t": "Câu 2. Về nhiệt kế và các thang nhiệt độ (lấy T = t + 273):",
      "s": [
        {
          "t": "Nhiệt kế thủy ngân hoạt động dựa vào sự dãn nở vì nhiệt của thủy ngân.",
          "v": true,
          "e": "Đúng: thể tích thủy ngân thay đổi theo nhiệt độ nên mực thủy ngân trong ống thay đổi."
        },
        {
          "t": "Một độ chia trên thang Kelvin bằng một độ chia trên thang Celsius.",
          "v": true,
          "e": "Đúng: nên độ chênh nhiệt độ Δt (°C) và ΔT (K) có cùng số đo."
        },
        {
          "t": "Nước sôi ở áp suất khí quyển chuẩn có nhiệt độ 100 K.",
          "v": false,
          "e": "Sai: nước sôi ở 100 °C, tức 373 K."
        },
        {
          "t": "Trên thang Kelvin có thể có nhiệt độ âm, chẳng hạn -50 K.",
          "v": false,
          "e": "Sai: 0 K là độ không tuyệt đối, thấp nhất có thể có; nhiệt độ âm trên thang Celsius vẫn ứng với số Kelvin dương (chẳng hạn -50 °C = 223 K)."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Bẫy 1: “Vật nào nặng hơn hoặc có nội năng lớn hơn thì truyền nhiệt cho vật kia.”",
      "w": "Nghĩ vật “to” thì “nhiều nhiệt” hơn nên phải cho đi.",
      "f": "Chiều truyền nhiệt chỉ do nhiệt độ quyết định: từ nhiệt độ cao sang nhiệt độ thấp. Một giọt nước sôi vẫn truyền nhiệt cho cả hồ nước lạnh."
    },
    {
      "t": "Bẫy 2: “Chạm vào sắt thấy lạnh hơn gỗ, nghĩa là sắt có nhiệt độ thấp hơn.”",
      "w": "Tin vào cảm giác của tay như một chiếc nhiệt kế.",
      "f": "Để trong phòng đủ lâu thì sắt và gỗ cùng nhiệt độ phòng. Sắt dẫn nhiệt tốt hơn nên lấy nhiệt khỏi tay nhanh hơn, làm tay thấy lạnh hơn. Tay cảm nhận tốc độ truyền nhiệt, không đo nhiệt độ."
    },
    {
      "t": "Bẫy 3: “20 °C lên 40 °C là nóng gấp đôi.”",
      "w": "Lấy tỉ số hai số đo trên thang Celsius, mà số 0 của thang này chỉ là mốc nước đóng băng.",
      "f": "Thang Celsius không có gốc tuyệt đối. Trên thang Kelvin: 293 K lên 313 K, chỉ tăng khoảng 7%. Chỉ nên lấy tỉ số nhiệt độ trên thang Kelvin."
    },
    {
      "t": "Bẫy 4: “Đổi K sang °C thì cộng 273.”",
      "w": "Nhớ “273” nhưng nhầm chiều đổi.",
      "f": "T = t + 273 nên t = T − 273. Kiểm tra nhanh: nước đóng băng ở 0 °C ứng với 273 K, nên số Kelvin luôn lớn hơn số Celsius."
    }
  ],
  "MORE": [
    "Thang Celsius được chia với hai mốc: 0 °C là nhiệt độ nước đá tinh khiết đang tan và 100 °C là nhiệt độ nước tinh khiết đang sôi, cả hai ở áp suất khí quyển chuẩn. Một độ chia Kelvin bằng một độ chia Celsius.",
    "Nhiệt kế chất lỏng (rượu, thủy ngân) hoạt động dựa vào sự dãn nở vì nhiệt của chất lỏng; nhiệt kế điện tử dùng cảm biến điện; nhiệt kế hồng ngoại đo bức xạ do vật phát ra.",
    "Nhiều sách ghi giá trị chính xác hơn là 0 K = −273,15 °C, tức T = t + 273,15; trong các bài tập ở lớp 12 thường làm tròn T = t + 273, đề bài sẽ nói rõ.",
    "Các phòng thí nghiệm đã làm lạnh vật tới rất gần độ không tuyệt đối (cỡ nanokelvin hoặc thấp hơn) nhưng chưa bao giờ chạm đúng 0 K."
  ]
};
