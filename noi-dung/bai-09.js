/* ============================================================
   NỘI DUNG BÀI 9: ĐỊNH LUẬT BOYLE · VẬT LÍ 12
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL12-B09",
  "title": "Bài 9: Định luật Boyle",
  "grade": "Vật lí 12 · Chương 2. Khí lí tưởng",
  "yccd": [
    "Nêu được ba thông số p, V, T xác định trạng thái của một khối khí xác định.",
    "Trả lời được thế nào quá trình biến đổi trạng thái, quá trình đẳng nhiệt.",
    "Thực hiện thí nghiệm khảo sát được định luật Boyle: Khi giữ không đổi nhiệt độ của một khối lượng khí xác định thì áp suất gây ra bởi khí tỉ lệ nghịch với thể tích của nó. - Từ thí nghiệm ghi được bảng số liệu p, V và dùng bảng số liệu đó vẽ được đồ thị sự phụ thuộc p theo V.",
    "Phát biểu được nội dung và viết được biểu thức định luật Boyle.",
    "Vẽ được đường đẳng nhiệt trong hệ toạ độ p – V.",
    "Vận dụng định luật Boyle giải được một số bài tập đơn giản và giải thích được một số hiện tượng trong cuộc sống."
  ],
  "cond": "Một lượng khí xác định (n ≈ 2,4×10^{-3} mol, vẽ 24 hạt minh hoạ) trong xilanh kín; pít-tông được kéo thật chậm nên nhiệt độ khí giữ không đổi. Ở 300 K và 60 cm^{3}: p = 1,00×10^{5} Pa, nên p·V = nRT = 0,020 J/K × T. Chọn nhiệt độ rồi kéo pít-tông; đổi nhiệt độ là chuyển sang đường đẳng nhiệt khác (quan hệ p theo T học ở bài sau).",
  "closer": "Ép khí càng chặt, khí càng \"đẩy lại\" mạnh: nó không chịu thiệt một mình.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Dự đoán: một lượng khí xác định bị nhốt trong xilanh, nhiệt độ được giữ không đổi. Đẩy pít-tông thật chậm để thể tích khí giảm từ 60 cm³ xuống 30 cm³. Áp suất của khí sẽ thế nào?",
      "o": [
        "Tăng lên gấp đôi",
        "Giảm đi một nửa",
        "Tăng lên gấp bốn lần",
        "Vẫn giữ nguyên như cũ"
      ],
      "c": 0,
      "h": "Thử kéo thanh thể tích trong phòng thí nghiệm từ 60 xuống 30 cm³ và nhìn kim áp kế.",
      "e": "Nhiệt độ và lượng khí không đổi nên p·V không đổi: thể tích giảm một nửa thì áp suất tăng gấp đôi.",
      "r": {
        "t": "Vì sao áp suất tăng khi thể tích giảm (nhiệt độ không đổi)?",
        "o": [
          "Cùng số phân tử trong thể tích nhỏ hơn nên mỗi giây có nhiều va chạm lên thành hơn",
          "Các phân tử chuyển động nhanh hơn nhiều khi chúng bị pít-tông ép lại gần nhau",
          "Mỗi phân tử bị nén nhỏ lại nên mỗi va chạm vào thành bình mạnh hơn nhiều",
          "Khi nén, số phân tử khí trong xilanh tăng thêm nên áp suất tăng lên theo"
        ],
        "c": 0
      }
    },
    {
      "t": "Phát biểu nào sau đây đúng với định luật Boyle?",
      "o": [
        "Ở nhiệt độ không đổi, áp suất của một lượng khí xác định tỉ lệ nghịch với thể tích",
        "Ở thể tích không đổi, áp suất của một lượng khí xác định tỉ lệ thuận với nhiệt độ",
        "Ở nhiệt độ không đổi, áp suất của một lượng khí xác định tỉ lệ thuận với thể tích",
        "Ở áp suất không đổi, thể tích của một lượng khí xác định tỉ lệ nghịch với nhiệt độ"
      ],
      "c": 0,
      "h": "Chữ then chốt: giữ đại lượng nào không đổi? Hai đại lượng còn lại biến thiên ra sao?",
      "e": "Định luật Boyle: nhiệt độ không đổi thì p tỉ lệ nghịch với V, tức pV = hằng số (p_{1}V_{1} = p_{2}V_{2}). Hai phương án còn lại là quan hệ của các quá trình khác (đẳng tích, đẳng áp)."
    },
    {
      "t": "Trong hệ trục toạ độ p–V, đường đẳng nhiệt của một lượng khí xác định có dạng nào?",
      "o": [
        "Một nhánh của đường hypebol",
        "Đường thẳng đi qua gốc toạ độ",
        "Một nhánh của đường parabol",
        "Đường thẳng song song với trục V"
      ],
      "c": 0,
      "h": "Nhìn đồ thị bên trái trong phòng thí nghiệm: đường cong có chạm trục không?",
      "e": "p = hằng số/V nên đồ thị p theo V là một nhánh hypebol (chỉ lấy p, V > 0). Đồ thị p theo 1/V mới là đường thẳng đi qua gốc toạ độ."
    },
    {
      "t": "Dùng bơm tay, bịt kín đầu vòi rồi ấn pít-tông xuống thật chậm thì càng ấn càng nặng tay. Giải thích nào đúng (coi nhiệt độ khí không đổi)?",
      "o": [
        "Lượng khí trong bơm tăng lên nên pít-tông bị đẩy trở lại mạnh hơn",
        "Thể tích khí giảm nên áp suất khí tăng và đẩy pít-tông mạnh hơn",
        "Nhiệt độ khí giảm khi bị nén nên áp suất khí tăng lên đẩy pít-tông",
        "Áp suất khí giảm khi bị nén nên khí hút pít-tông trở về vị trí cũ"
      ],
      "c": 1,
      "h": "Bịt kín vòi nghĩa là lượng khí không đổi. Ấn xuống làm đại lượng nào của khí thay đổi?",
      "e": "Lượng khí và nhiệt độ không đổi, thể tích giảm nên p tăng (p tỉ lệ nghịch với V). Áp suất lớn hơn tác dụng lực đẩy lớn hơn lên pít-tông."
    }
  ],
  "MS": [
    {
      "t": "Nhiệm vụ 1: Khí đang có V = 60 cm³. Kéo pít-tông để áp suất khí lớn gấp đôi áp suất khi V = 60 cm³ (cùng nhiệt độ). Đọc dòng \"áp suất ×…\" ở bảng số liệu.",
      "h": "Áp suất tỉ lệ nghịch với thể tích: muốn gấp đôi thì thể tích phải còn bao nhiêu phần?",
      "d": "Thể tích giảm còn một nửa (khoảng 30 cm³) thì áp suất gấp đôi.",
      "k": "Định luật Boyle: nhiệt độ và lượng khí không đổi thì p tỉ lệ nghịch với V (pV = hằng số): V giảm bao nhiêu lần thì p tăng bấy nhiêu lần."
    },
    {
      "t": "Nhiệm vụ 2: Kéo pít-tông qua vài vị trí và quan sát tích p·V. Sau đó chỉ cần chỉnh nhiệt độ sao cho p·V = 6,4 J (kéo pít-tông không làm thay đổi tích này).",
      "h": "Ở mỗi nhiệt độ, p·V không đổi khi kéo pít-tông; ở 300 K là 6,0 J. Cần nhiệt độ cao hơn một chút.",
      "d": "p·V = 6,4 J ứng với T = 320 K, ở mọi thể tích.",
      "k": "Ở nhiệt độ không đổi, p·V là một hằng số của khối khí. Hằng số này phụ thuộc nhiệt độ (và lượng khí), nên mỗi nhiệt độ có một đường đẳng nhiệt riêng."
    },
    {
      "t": "Nhiệm vụ 3: Ở nhiệt độ 300 K, quan sát đồ thị p theo 1/V (bên phải). Đưa điểm biểu diễn tới vị trí có 1/V = 0,025 cm⁻³ (sai số cho phép 0,0015).",
      "h": "1/V = 0,025 cm⁻³ nghĩa là V = 1/0,025 = ? cm³. Giữ nhiệt độ 300 K.",
      "d": "V = 40 cm³ thì 1/V = 0,025 cm⁻³ và p = 1,5×10^{5} Pa; điểm nằm trên đường thẳng đi qua gốc toạ độ.",
      "k": "Đồ thị p theo 1/V là đường thẳng đi qua gốc toạ độ: p tỉ lệ thuận với 1/V, tức tỉ lệ nghịch với V. Đây là cách dễ kiểm tra bằng số liệu thí nghiệm."
    }
  ],
  "TF": [
    {
      "t": "Câu 1. Một nhóm học sinh khảo sát định luật Boyle bằng xilanh có áp kế, ghi cặp số liệu (V, p) rồi vẽ đồ thị:",
      "s": [
        {
          "t": "Cần đẩy pít-tông thật chậm và chờ số chỉ áp kế ổn định để nhiệt độ khí không đổi.",
          "v": true,
          "e": "Đúng: nén chậm để khí kịp trao đổi nhiệt với môi trường, giữ nhiệt độ không đổi."
        },
        {
          "t": "Đồ thị p theo V thu được là đường thẳng đi qua gốc toạ độ.",
          "v": false,
          "e": "Sai: đồ thị p theo V là một nhánh hypebol."
        },
        {
          "t": "Vẽ p theo 1/V thì các điểm thực nghiệm gần nằm trên một đường thẳng đi qua gốc toạ độ.",
          "v": true,
          "e": "Đúng: p tỉ lệ thuận với 1/V nên đồ thị p theo 1/V là đường thẳng qua gốc."
        },
        {
          "t": "Nếu vừa nén khí vừa đun nóng khí thì tích p·V vẫn không đổi.",
          "v": false,
          "e": "Sai: nhiệt độ tăng thì p·V tăng; định luật Boyle chỉ áp dụng khi nhiệt độ không đổi."
        }
      ]
    },
    {
      "t": "Câu 2. Một lượng khí ở áp suất 1,0×10^{5} Pa và thể tích 60 cm³ được nén đẳng nhiệt đến thể tích 40 cm³:",
      "s": [
        {
          "t": "Áp suất của khí sau khi nén là 1,5×10^{5} Pa.",
          "v": true,
          "e": "Đúng: p_{2} = p_{1}V_{1}/V_{2} = 1,0×10^{5} × 60/40 = 1,5×10^{5} Pa."
        },
        {
          "t": "Áp suất của khí sau khi nén là 0,67×10^{5} Pa vì thể tích giảm nên áp suất giảm.",
          "v": false,
          "e": "Sai: p tỉ lệ nghịch với V nên thể tích giảm thì áp suất tăng; 0,67×10^{5} Pa là kết quả khi nhân nhầm V_{2}/V_{1}."
        },
        {
          "t": "Mật độ phân tử khí (số phân tử trong một đơn vị thể tích) tăng lên 1,5 lần.",
          "v": true,
          "e": "Đúng: số phân tử không đổi, thể tích giảm 60/40 = 1,5 lần nên mật độ tăng 1,5 lần."
        },
        {
          "t": "Động năng trung bình của phân tử khí tăng lên 1,5 lần vì áp suất tăng 1,5 lần.",
          "v": false,
          "e": "Sai: nhiệt độ không đổi nên động năng trung bình của phân tử không đổi."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Bẫy 1: “Tỉ lệ nghịch nghĩa là thể tích giảm bao nhiêu đơn vị thì áp suất tăng bấy nhiêu đơn vị.”",
      "w": "Hiểu “nghịch” là cộng trừ cùng một lượng.",
      "f": "Tỉ lệ nghịch nghĩa là tích p·V không đổi: thể tích giảm một nửa thì áp suất tăng gấp đôi; thể tích giảm còn một phần ba thì áp suất tăng gấp ba."
    },
    {
      "t": "Bẫy 2: “Định luật Boyle đúng cho mọi cách nén khí.”",
      "w": "Quên điều kiện nhiệt độ và lượng khí không đổi.",
      "f": "Chỉ đúng khi nhiệt độ và lượng khí không đổi. Nén rất nhanh thì khí nóng lên (như thân bơm xe đạp nóng lên), tích p·V không còn giữ nguyên."
    },
    {
      "t": "Bẫy 3: “Nén khí thì các phân tử chuyển động nhanh hơn nên áp suất tăng.”",
      "w": "Nhầm với trường hợp tăng nhiệt độ.",
      "f": "Ở nhiệt độ không đổi, tốc độ trung bình của phân tử không đổi. Áp suất tăng vì mật độ phân tử tăng nên số va chạm lên thành trong mỗi giây tăng."
    },
    {
      "t": "Bẫy 4: “Đường đẳng nhiệt trên đồ thị p–V sẽ cắt các trục toạ độ.”",
      "w": "Nhìn đường cong và nghĩ nó đi xuống chạm trục V.",
      "f": "p = hằng số/V nên p càng nhỏ khi V càng lớn nhưng không bao giờ bằng 0; đường đẳng nhiệt (hypebol) tiến sát nhưng không chạm hai trục."
    }
  ],
  "MORE": [
    "Robert Boyle công bố định luật vào năm 1662; nhà vật lí Edme Mariotte tìm ra độc lập vào năm 1676, nên nhiều nước gọi là định luật Boyle – Mariotte.",
    "Đổi đơn vị: 1 lít = 1 dm^{3} = 10^{3} cm^{3} = 10^{-3} m^{3}; 1 atm ≈ 1,013×10^{5} Pa. Với định luật Boyle chỉ cần dùng cùng một đơn vị cho p_{1} và p_{2}, cùng một đơn vị cho V_{1} và V_{2}.",
    "Với khí thật, định luật Boyle chỉ gần đúng: sai lệch nhỏ khi áp suất không quá lớn (cỡ vài atm) và nhiệt độ không quá thấp."
  ]
};
