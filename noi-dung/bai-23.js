/* ============================================================
   NỘI DUNG BÀI 23: HIỆN TƯỢNG PHÓNG XẠ · VẬT LÍ 12
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL12-B23",
  "title": "Bài 23: Hiện tượng phóng xạ",
  "grade": "Vật lí 12 · Chương 4. Vật lí hạt nhân",
  "yccd": [
    "Thực hiện được thí nghiệm quan sát tia phóng xạ với buồng mây Wilson.",
    "Nêu được bản chất tự phát và ngẫu nhiên của sự phân rã phóng xạ.",
    "Mô tả được sơ lược một số tính chất của các phóng xạ α, β và γ.",
    "Định nghĩa được độ phóng xạ, hằng số phóng xạ và vận dụng được liên hệ H = λN.",
    "Vận dụng được công thức x = x0e-λt, với x là độ phóng xạ, số hạt chưa phân rã hoặc tốc độ số hạt đếm được.",
    "Định nghĩa được chu kì bán rã.",
    "Nhận biết được dấu hiệu vị trí có phóng xạ thông qua các biển báo.",
    "Nêu được các nguyên tắc an toàn phóng xạ; tuân thủ quy tắc an toàn phóng xạ."
  ],
  "cond": "N = N_{0}e^{-λt} = N_{0}·2^{-t/T}, λ = ln2/T, H = λN. Mô phỏng: mỗi hạt nhân có thời điểm phân rã ngẫu nhiên lấy từ bộ sinh số ngẫu nhiên với SEED CỐ ĐỊNH (2375), nên mở lại bài luôn cho cùng kết quả; seed khác sẽ cho số hạt đếm được lệch khác. Đây là kết quả thống kê, không phải số chính xác. Tấm chắn: đầu dò cách nguồn 2 cm trong không khí; nguồn phát α ≈ 5 MeV, β (tối đa ≈ 1 MeV), γ ≈ 1 MeV; độ dày không vẽ đúng tỉ lệ.",
  "closer": "Không ai đoán được hạt nhân nào sẽ phân rã trước, vậy mà cả đám đông lại tuân theo quy luật rất đều: ngẫu nhiên từng hạt, trật tự cả mẫu.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Dự đoán: Một chất phóng xạ có chu kì bán rã T. Sau khoảng thời gian bằng 2T kể từ lúc đầu, phần số hạt nhân ban đầu đã phân rã là bao nhiêu?",
      "o": [
        "100% số hạt nhân ban đầu",
        "75% số hạt nhân ban đầu",
        "50% số hạt nhân ban đầu",
        "25% số hạt nhân ban đầu"
      ],
      "c": 1,
      "h": "Kéo t lên 2 T ở phòng thí nghiệm và nhìn đồ thị N/N_{0}: còn lại bao nhiêu?",
      "e": "Sau 1T còn 1/2; sau 2T còn 1/4 số hạt ban đầu, nên đã phân rã 75%.",
      "r": {
        "t": "Vì sao sau 2T không phải đã phân rã hết (100%)?",
        "o": [
          "Vì sau chu kì thứ nhất các hạt nhân còn lại trở nên bền nên không phân rã nữa",
          "Vì mỗi chu kì chỉ một nửa số hạt đang còn phân rã; phần còn lại tiếp tục phân rã dần theo cùng quy luật",
          "Vì chu kì bán rã chỉ áp dụng cho nửa đầu của mẫu, nửa sau phân rã chậm hơn nhiều",
          "Vì quá trình phân rã tự dừng lại khi lượng chất giảm còn 25% lượng ban đầu"
        ],
        "c": 1
      }
    },
    {
      "t": "Cho tia α, tia β⁻ và tia γ bay vào vùng điện trường đều giữa hai bản tụ điện tích trái dấu. Phát biểu nào đúng?",
      "o": [
        "Tia α lệch về phía bản âm, tia β⁻ lệch về phía bản dương, tia γ không bị lệch",
        "Tia α lệch về phía bản dương, tia β⁻ lệch về phía bản âm, tia γ không bị lệch hướng",
        "Cả tia α và tia β⁻ đều lệch về phía bản âm, còn tia γ lệch về phía bản dương",
        "Cả ba tia đều không bị lệch vì chúng đều là các hạt chuyển động rất nhanh"
      ],
      "c": 0,
      "h": "Tia nào mang điện dương, mang điện âm, không mang điện? Điện tích dương bị hút về bản âm.",
      "e": "Tia α là hạt nhân ^{4}_{2}He mang điện dương nên lệch về bản âm; tia β⁻ là electron mang điện âm nên lệch về bản dương; tia γ là sóng điện từ, không mang điện nên không lệch."
    },
    {
      "t": "Phát biểu nào đúng về bản chất của sự phân rã phóng xạ?",
      "o": [
        "Là quá trình tự phát và ngẫu nhiên: không đoán trước được hạt nhân cụ thể phân rã lúc nào, nhưng số hạt lớn thì phân rã theo quy luật thống kê",
        "Chỉ xảy ra khi hạt nhân bị kích thích bằng chùm neutron, vì vậy con người điều khiển được thời điểm phân rã của từng hạt nhân riêng lẻ",
        "Hạt nhân nào được tạo ra trước thì sẽ phân rã trước, hạt nhân tạo ra sau thì phân rã sau theo đúng thứ tự thời gian",
        "Tăng nhiệt độ và áp suất của mẫu thì tốc độ phân rã tăng lên rõ rệt, vì vậy có thể điều khiển được tốc độ đó"
      ],
      "c": 0,
      "h": "Nhìn các hạt nhân đổi màu trong mô phỏng: có thể dự đoán hạt nào đổi màu trước không?",
      "e": "Phân rã là tự phát (không cần tác động bên ngoài) và ngẫu nhiên (xác suất phân rã trong mỗi đơn vị thời gian của một hạt nhân là như nhau). Quy luật chỉ rõ nét với số hạt lớn."
    },
    {
      "t": "Biện pháp nào phù hợp với nguyên tắc an toàn khi làm việc gần một nguồn phóng xạ phát tia γ?",
      "o": [
        "Rút ngắn thời gian tiếp xúc, đứng xa nguồn và dùng tấm chắn như chì hay bê tông dày",
        "Đứng sát nguồn để thao tác thật nhanh và chỉ cần đeo khẩu trang vải thông thường",
        "Chỉ cần đeo kính râm vì tia phóng xạ chủ yếu gây hại cho mắt của người làm việc",
        "Để nguồn ở nơi thật nóng cho chất phóng xạ phân rã nhanh hết rồi mới đến tiếp xúc với nó"
      ],
      "c": 0,
      "h": "Ở phần tấm chắn, tia γ bị làm yếu mạnh nhất bởi vật liệu nào? Liều nhận được còn phụ thuộc thời gian và khoảng cách.",
      "e": "Ba nguyên tắc cơ bản: giảm thời gian, tăng khoảng cách, dùng vật che chắn. Nhiệt độ không làm thay đổi tốc độ phân rã."
    }
  ],
  "MS": [
    {
      "t": "Nhiệm vụ 1: Kéo thời gian t để số hạt nhân chưa phân rã, theo lí thuyết N = N_{0}·2^{-t/T}, còn đúng 1/8 số hạt ban đầu.",
      "h": "Mỗi chu kì bán rã số hạt giảm một nửa: 1, 1/2, 1/4, 1/8. Cần mấy chu kì?",
      "d": "Sau 3 chu kì còn 1/2·1/2·1/2 = 1/8.",
      "k": "Chu kì bán rã T là thời gian để một nửa số hạt nhân phóng xạ ban đầu phân rã. N = N_{0}·2^{-t/T}; sau n chu kì còn N_{0}/2^{n}. Độ phóng xạ H = λN giảm theo cùng quy luật."
    },
    {
      "t": "Nhiệm vụ 2: Chọn tấm chắn sao cho chỉ còn tia γ tới đầu dò (γ còn từ 50% trở lên), còn tia α và tia β bị chặn hoàn toàn.",
      "h": "Tia α bị chặn bởi tờ giấy; tia β cần vật chắn dày cỡ mm kim loại. Chì dày 5 cm làm yếu γ còn rất ít.",
      "d": "Tấm nhôm dày vài mm chặn α và β nhưng γ vẫn đi qua gần hết.",
      "k": "Khả năng xuyên thấu tăng dần: α (bị giấy chặn) < β⁻ (bị vài mm nhôm chặn) < γ (xuyên sâu, chỉ bị làm yếu dần bởi vật liệu dày như chì, bê tông). Vì vậy che chắn γ cần tấm dày, nặng."
    },
    {
      "t": "Nhiệm vụ 3: Chọn mẫu nhỏ N_{0} = 25 và kéo t trong khoảng từ 1T đến 3T để tìm một thời điểm mà số hạt còn lại đếm được khác giá trị lí thuyết từ 2 hạt trở lên.",
      "h": "So số hạt đếm được ở phần số liệu với N_{0}·2^{-t/T}. Thử vài giá trị t. Với mẫu nhỏ độ lệch thường lớn.",
      "d": "Mẫu nhỏ có độ lệch thống kê lớn so với lí thuyết.",
      "k": "Phân rã là ngẫu nhiên: mỗi hạt nhân phân rã lúc nào không đoán trước được. Quy luật N = N_{0}·2^{-t/T} đúng cho giá trị trung bình; với mẫu rất nhỏ số đếm lệch rõ, mẫu càng lớn (N_{0} cỡ 10^{20}) thì độ lệch tương đối (tính theo phần trăm) càng nhỏ."
    }
  ],
  "TF": [
    {
      "t": "Câu 1. Về bản chất và tính chất của các tia phóng xạ, hãy xét từng phát biểu sau:",
      "s": [
        {
          "t": "Tia α là dòng các hạt nhân ^{4}_{2}He và có thể bị một tờ giấy mỏng chặn lại.",
          "v": true,
          "e": "Đúng: tia α mang điện dương, khả năng xuyên thấu yếu, đi được vài cm trong không khí."
        },
        {
          "t": "Tia β⁻ là dòng electron, được sinh ra khi một neutron trong hạt nhân biến thành proton.",
          "v": true,
          "e": "Đúng: n → p + e⁻ + phản nơtrinô; electron không có sẵn trong hạt nhân."
        },
        {
          "t": "Tia γ là dòng hạt mang điện dương nên bị lệch về phía bản âm của tụ điện.",
          "v": false,
          "e": "Sai: tia γ là sóng điện từ có bước sóng rất ngắn, không mang điện nên không bị lệch trong điện trường."
        },
        {
          "t": "Trong buồng mây Wilson, vết của hạt α dài, mảnh và ngoằn ngoèo, còn vết của electron ngắn, thẳng và đậm.",
          "v": false,
          "e": "Sai: ngược lại. Hạt α nặng, ion hoá mạnh nên vết ngắn, thẳng, đậm; electron nhẹ nên vết mảnh, dài hơn và dễ bị lệch hướng."
        }
      ]
    },
    {
      "t": "Câu 2. Về độ phóng xạ, chu kì bán rã và an toàn phóng xạ, hãy xét từng phát biểu sau:",
      "s": [
        {
          "t": "Hằng số phóng xạ λ liên hệ với chu kì bán rã T bởi hệ thức λ = ln2/T.",
          "v": true,
          "e": "Đúng: từ N = N_{0}e^{-λt} và N = N_{0}/2 khi t = T suy ra λT = ln2."
        },
        {
          "t": "Nung nóng mẫu hoặc đặt mẫu trong từ trường mạnh làm chu kì bán rã của nó giảm đi.",
          "v": false,
          "e": "Sai: chu kì bán rã không phụ thuộc điều kiện bên ngoài như nhiệt độ, áp suất hay từ trường."
        },
        {
          "t": "Đơn vị của độ phóng xạ là becơren (Bq), với 1 Bq bằng một phân rã trong một phút.",
          "v": false,
          "e": "Sai: 1 Bq bằng một phân rã trong một giây."
        },
        {
          "t": "Biển có kí hiệu ba cánh quạt trên nền vàng báo hiệu khu vực có chất phóng xạ hoặc bức xạ ion hoá, cần tuân thủ quy tắc an toàn.",
          "v": true,
          "e": "Đúng: đó là biển cảnh báo phóng xạ; khi thấy cần hạn chế thời gian ở lại, giữ khoảng cách và không tự ý lại gần nguồn."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Bẫy 1: “Sau hai chu kì bán rã thì chất phóng xạ đã phân rã hết.”",
      "w": "Nghĩ hai nửa ghép lại thành một khối.",
      "f": "Mỗi chu kì chỉ một nửa số hạt đang còn lại phân rã. Sau 1T còn 1/2, sau 2T còn 1/4, sau 3T còn 1/8: số hạt giảm theo hàm mũ và về lí thuyết không bao giờ hết hẳn."
    },
    {
      "t": "Bẫy 2: “Đun nóng hay nén mạnh mẫu thì chất phóng xạ phân rã nhanh hơn.”",
      "w": "Với phản ứng hoá học, nhiệt độ và áp suất ảnh hưởng đến tốc độ phản ứng, nên dễ suy ra điều tương tự.",
      "f": "Chu kì bán rã chỉ phụ thuộc bản chất hạt nhân, không phụ thuộc nhiệt độ, áp suất hay lượng chất. Phân rã phóng xạ là quá trình tự phát trong hạt nhân."
    },
    {
      "t": "Bẫy 3: “Tia β⁻ là electron có sẵn trong hạt nhân bay ra.”",
      "w": "Thấy electron bay ra từ hạt nhân nên nghĩ nó nằm sẵn trong đó.",
      "f": "Hạt nhân chỉ chứa proton và neutron. Trong phân rã β⁻, một neutron biến thành proton, đồng thời sinh ra electron và phản nơtrinô; số khối giữ nguyên, Z tăng 1."
    },
    {
      "t": "Bẫy 4: “Sau đúng một chu kì, mẫu nào cũng còn đúng một nửa số hạt.”",
      "w": "Công thức N = N_{0}·2^{-t/T} cho một con số cụ thể nên dễ tưởng đo được chính xác.",
      "f": "Phân rã là ngẫu nhiên nên công thức cho giá trị trung bình. Với mẫu nhỏ (vài chục hạt) số hạt còn lại có thể lệch rõ so với một nửa; mẫu rất lớn mới cho kết quả sát lí thuyết."
    }
  ],
  "MORE": [
    "Phương pháp xác định tuổi bằng cacbon-14: cây sống hấp thụ CO_{2} nên tỉ lệ ^{14}C/^{12}C trong cây gần bằng tỉ lệ trong khí quyển; khi cây chết, ^{14}C không được bổ sung và giảm dần với chu kì 5730 năm. Đo độ phóng xạ còn lại, ta suy ra tuổi (dùng được đến cỡ vài chục nghìn năm).",
    "Iot-131 (chu kì bán rã khoảng 8,02 ngày) được dùng trong y học hạt nhân để chẩn đoán và điều trị bệnh tuyến giáp vì tuyến giáp hấp thụ iot; chu kì ngắn giúp chất này nhanh chóng giảm hoạt tính trong cơ thể.",
    "Thời gian sống trung bình của hạt nhân phóng xạ là τ = 1/λ = T/ln2 ≈ 1,44T. Đơn vị cũ của độ phóng xạ là curi: 1 Ci = 3,7×10^{10} Bq."
  ]
};
