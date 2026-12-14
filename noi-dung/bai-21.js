/* ============================================================
   NỘI DUNG BÀI 21: CẤU TRÚC HẠT NHÂN · VẬT LÍ 12
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL12-B21",
  "title": "Bài 21: Cấu trúc hạt nhân",
  "grade": "Vật lí 12 · Chương 4. Vật lí hạt nhân",
  "yccd": [
    "Rút ra được sự tồn tại và đánh giá được kích thước của hạt nhân từ phân tích kết quả thí nghiệm tán xạ hạt α.",
    "Mô tả được mô hình hành tinh nguyên tử của Rutherford.",
    "Nêu được đơn vị khối lượng nguyên tử là amu.",
    "Biểu diễn được kí hiệu hạt nhân của nguyên tử bằng số nucleon và số proton.",
    "Nêu được khái niệm đồng vị."
  ],
  "cond": "Phần trên: hạt α bắn vào hạt nhân vàng (Z = 79) đứng yên, chỉ có lực đẩy Coulomb, k e^{2} = 1,44 MeV·fm, 1 fm = 10^{-15} m; hình vẽ đúng tỉ lệ (1 fm = 1 đơn vị), riêng hạt α vẽ to hơn thật. Phần dưới: dựng hạt nhân từ proton và neutron (chỉ minh hoạ số hạt).",
  "closer": "Nguyên tử gần như rỗng, vậy mà đặt bàn tay lên bàn không bị lọt xuống: nhờ lực điện chứ không nhờ “đặc”.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Dự đoán: Rutherford cho chùm hạt α (mang điện dương) đi qua một lá vàng rất mỏng và quan sát hướng bay của chúng. Kết quả nào xảy ra?",
      "o": [
        "Hầu hết hạt α bị lá vàng làm lệch mạnh khỏi phương ban đầu, chỉ rất ít hạt đi thẳng",
        "Hầu hết hạt α đi thẳng, rất ít hạt bị lệch mạnh, thậm chí bật ngược",
        "Toàn bộ hạt α bị lá vàng hấp thụ nên không có hạt nào ra khỏi lá",
        "Mọi hạt α bị lệch đều đặn về một phía với cùng một góc nhỏ"
      ],
      "c": 1,
      "h": "Nhìn phần tán xạ: ở b lớn thì đường bay của α ra sao? Có nhiều hạt bay sát hạt nhân không?",
      "e": "Đa số hạt α xuyên thẳng; chỉ một phần rất nhỏ (cỡ một trên hàng nghìn đến hàng chục nghìn hạt) bị lệch góc lớn, vài hạt bật ngược.",
      "r": {
        "t": "Vì sao có rất ít hạt α bị bật ngược lại?",
        "o": [
          "Vì electron nặng hơn hạt α rất nhiều nên va chạm với electron làm α bật ngược lại",
          "Vì điện tích dương và khối lượng tập trung ở hạt nhân rất nhỏ, chỉ α bay sát hạt nhân mới bị đẩy mạnh",
          "Vì điện tích dương phân bố đều trong cả nguyên tử nên ở chỗ nào cũng đẩy α rất mạnh như nhau",
          "Vì lá vàng phản xạ hạt α giống như mặt gương ở mặt trước nên chỉ vài hạt xuyên qua được"
        ],
        "c": 1
      }
    },
    {
      "t": "Theo mô hình hành tinh nguyên tử của Rutherford, phát biểu nào đúng?",
      "o": [
        "Electron mang điện âm quay quanh hạt nhân mang điện dương ở tâm, như hành tinh quanh Mặt Trời",
        "Điện tích dương phân bố đều trong cả nguyên tử, các electron nằm rải rác bên trong khối điện tích dương đó",
        "Hạt nhân mang điện âm nằm ở tâm, còn các electron mang điện dương chuyển động xung quanh hạt nhân",
        "Electron nằm yên sát bề mặt hạt nhân nên nguyên tử là một khối đặc, không có khoảng trống"
      ],
      "c": 0,
      "h": "Nhớ kết quả thí nghiệm: nguyên tử gần như rỗng, điện tích dương tập trung ở đâu?",
      "e": "Hạt nhân nhỏ, mang điện dương, chứa gần hết khối lượng; electron mang điện âm chuyển động xung quanh, phần lớn nguyên tử là khoảng trống."
    },
    {
      "t": "Trong các cặp hạt nhân dưới đây, cặp nào gồm hai đồng vị của cùng một nguyên tố hoá học (cùng chiếm một ô trong bảng tuần hoàn)?",
      "o": [
        "^{14}_{6}C và ^{14}_{7}N",
        "^{23}_{11}Na và ^{23}_{12}Mg",
        "^{12}_{6}C và ^{13}_{6}C",
        "^{16}_{8}O và ^{14}_{7}N"
      ],
      "c": 2,
      "h": "Đồng vị: giống nhau ở đại lượng nào, khác nhau ở đại lượng nào trong bộ (Z, N)?",
      "e": "Đồng vị có cùng số proton Z (cùng nguyên tố) nhưng khác số neutron N, nên khác số khối A. ^{12}_{6}C và ^{13}_{6}C cùng Z = 6."
    },
    {
      "t": "Đơn vị khối lượng nguyên tử (amu, còn kí hiệu u) được định nghĩa bằng:",
      "o": [
        "khối lượng của một nguyên tử hiđro ^{1}_{1}H ở trạng thái cơ bản",
        "khối lượng của một nguyên tử cacbon ^{12}_{6}C đứng yên",
        "1/12 khối lượng của một nguyên tử cacbon ^{12}_{6}C",
        "khối lượng của một hạt proton đứng yên"
      ],
      "c": 2,
      "h": "Cacbon-12 có khối lượng đúng 12 amu. Vậy 1 amu bằng bao nhiêu phần của nó?",
      "e": "1 amu = 1/12 khối lượng một nguyên tử ^{12}_{6}C ≈ 1,66×10^{-27} kg, ứng với 931,5 MeV/c^{2}. Khối lượng mỗi nucleon xấp xỉ 1 amu."
    }
  ],
  "MS": [
    {
      "t": "Nhiệm vụ 1: Giữ E = 5 MeV. Hạt α ở b = 40 fm chỉ lệch nhẹ. Kéo b để α bay sát hạt nhân tới mức bị bật ngược về phía nguồn (góc lệch ít nhất 120°).",
      "h": "Nhìn góc lệch θ ở phần số liệu. Hạt lệch mạnh khi bay rất gần hạt nhân: b chỉ cỡ vài chục phần trăm của d_{0}, khoảng 10 fm.",
      "d": "Chỉ khi b rất nhỏ (cỡ 10^{-14} m) hạt α mới bị bật ngược.",
      "k": "Hầu hết hạt α xuyên thẳng, chỉ hạt bay sát hạt nhân mới bị lệch góc lớn. Vậy điện tích dương và gần như toàn bộ khối lượng nguyên tử tập trung ở hạt nhân rất nhỏ; nguyên tử phần lớn là khoảng trống."
    },
    {
      "t": "Nhiệm vụ 2: Bắn α thẳng vào tâm hạt nhân vàng (b ≈ 0). Kéo E để α tiến gần hạt nhân nhất ở khoảng từ 40 đến 46 fm (cỡ 4×10^{-14} m).",
      "h": "Khi b = 0, khoảng cách gần nhất d_{0} = 2·79·1,44/E. Muốn d_{0} ≈ 43 fm thì E cỡ 5 đến 5,5 MeV.",
      "d": "Động năng càng lớn thì α tới càng gần hạt nhân.",
      "k": "Khi α bay thẳng vào tâm, động năng chuyển hết thành thế năng tĩnh điện ở điểm gần nhất: E = k·(2e)(Ze)/d. Vậy hạt nhân nhỏ hơn d (cỡ 10^{-14} m), tức nhỏ hơn nguyên tử (cỡ 10^{-10} m) ít nhất hàng nghìn lần; kích thước thật của hạt nhân còn nhỏ hơn d, cỡ 10^{-15} đến 10^{-14} m, tức nhỏ hơn nguyên tử cỡ 10^{4} đến 10^{5} lần."
    },
    {
      "t": "Nhiệm vụ 3: Ở phần dựng hạt nhân đang là ^{12}_{6}C. Giữ nguyên tố cacbon (Z = 6), kéo số neutron để tạo một đồng vị có số khối A = 13.",
      "h": "Đồng vị giữ nguyên Z, chỉ đổi N; số khối A = Z + N = 13.",
      "d": "^{13}_{6}C có Z = 6, N = 7, A = 13.",
      "k": "Đồng vị là các hạt nhân cùng số proton Z (cùng nguyên tố) nhưng khác số neutron N nên khác số khối A. Kí hiệu ^{A}_{Z}X, với A = Z + N là số nucleon."
    }
  ],
  "TF": [
    {
      "t": "Câu 1. Trong thí nghiệm tán xạ hạt α của Rutherford trên lá vàng mỏng:",
      "s": [
        {
          "t": "Đa số hạt α đi qua lá vàng mà gần như không bị lệch hướng.",
          "v": true,
          "e": "Đúng: nguyên tử phần lớn là khoảng trống nên đa số α không bay sát hạt nhân."
        },
        {
          "t": "Kết quả cho thấy hạt nhân có kích thước cỡ 10^{-10} m, bằng kích thước nguyên tử.",
          "v": false,
          "e": "Sai: hạt nhân cỡ 10^{-15} đến 10^{-14} m, còn 10^{-10} m là kích thước nguyên tử."
        },
        {
          "t": "Một số ít hạt α bị lệch góc lớn vì bị các electron của vàng đẩy mạnh.",
          "v": false,
          "e": "Sai: electron quá nhẹ. Lệch mạnh là do lực đẩy của hạt nhân dương, nặng và rất nhỏ."
        },
        {
          "t": "Hạt α càng có động năng lớn thì khi bắn thẳng vào tâm hạt nhân càng tiến gần hạt nhân hơn.",
          "v": true,
          "e": "Đúng: khoảng cách gần nhất d = 2Z·k e^{2}/E tỉ lệ nghịch với động năng E."
        }
      ]
    },
    {
      "t": "Câu 2. Về kí hiệu hạt nhân ^{A}_{Z}X và khái niệm đồng vị, hãy cho biết mỗi phát biểu sau đúng hay sai:",
      "s": [
        {
          "t": "^{12}_{6}C và ^{13}_{6}C là hai đồng vị của cacbon.",
          "v": true,
          "e": "Đúng: cùng Z = 6, khác số neutron (6 và 7)."
        },
        {
          "t": "^{14}_{6}C và ^{14}_{7}N là đồng vị của nhau vì có cùng số khối.",
          "v": false,
          "e": "Sai: đồng vị phải cùng Z. Hai hạt nhân này khác Z (6 và 7) nên là hai nguyên tố khác nhau."
        },
        {
          "t": "Hạt nhân ^{238}_{92}U có 146 neutron.",
          "v": true,
          "e": "Đúng: N = A − Z = 238 − 92 = 146."
        },
        {
          "t": "1 amu bằng khối lượng của một nguyên tử hiđro ^{1}_{1}H.",
          "v": false,
          "e": "Sai: 1 amu bằng 1/12 khối lượng nguyên tử ^{12}_{6}C; nguyên tử ^{1}_{1}H nặng khoảng 1,0078 amu."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Bẫy 1: “Các hạt α bị lệch vì va chạm với electron của nguyên tử vàng.”",
      "w": "Electron cũng mang điện nên dễ nghĩ chúng đẩy hạt α.",
      "f": "Khối lượng electron chỉ bằng khoảng 1/7300 khối lượng hạt α, không thể làm α lệch mạnh hay bật ngược. Lực đẩy mạnh đến từ hạt nhân mang điện dương, nặng và rất nhỏ."
    },
    {
      "t": "Bẫy 2: “^{14}_{6}C và ^{14}_{7}N cùng số khối 14 nên là đồng vị.”",
      "w": "Thấy cùng số 14 là kết luận ngay.",
      "f": "Đồng vị phải cùng số proton Z (cùng nguyên tố), chỉ khác số neutron. ^{14}_{6}C và ^{14}_{7}N khác Z nên là hai nguyên tố khác nhau."
    },
    {
      "t": "Bẫy 3: “Hạt nhân chiếm gần hết thể tích nguyên tử.”",
      "w": "Hình vẽ mô hình thường vẽ hạt nhân to cho dễ nhìn.",
      "f": "Nguyên tử cỡ 10^{-10} m, hạt nhân chỉ cỡ 10^{-15} đến 10^{-14} m: nhỏ hơn hàng chục nghìn lần, nhưng chứa hầu hết khối lượng nguyên tử."
    },
    {
      "t": "Bẫy 4: “Số khối A chính là khối lượng hạt nhân tính theo amu, đúng chính xác.”",
      "w": "Thấy khối lượng hạt nhân gần bằng A amu nên coi như bằng nhau.",
      "f": "A là số nucleon (một số nguyên). Khối lượng hạt nhân tính theo amu chỉ xấp xỉ A và hơi khác A (ví dụ ^{4}_{2}He khoảng 4,0015 amu)."
    }
  ],
  "MORE": [
    "Bán kính hạt nhân có thể ước lượng bằng công thức thực nghiệm R ≈ 1,2·A^{1/3} fm. Với vàng (A = 197), R ≈ 7 fm, nhỏ hơn khoảng cách gần nhất 45 fm mà α 5 MeV tới được; vì vậy tán xạ của α 5 MeV trên vàng chỉ do lực đẩy Coulomb.",
    "Thí nghiệm do Geiger và Marsden thực hiện năm 1909, dưới sự hướng dẫn của Rutherford; năm 1911 Rutherford phân tích kết quả và đề xuất mô hình hành tinh nguyên tử.",
    "Khối lượng riêng của vật chất hạt nhân khoảng 2×10^{17} kg/m^{3}: một thìa cà phê (cỡ 5 cm^{3}) vật chất hạt nhân nặng cỡ một tỉ tấn."
  ]
};
