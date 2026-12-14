/* ============================================================
   NỘI DUNG BÀI 18: ỨNG DỤNG HIỆN TƯỢNG CẢM ỨNG ĐIỆN TỪ · VẬT LÍ 12
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL12-B18",
  "title": "Bài 18: Ứng dụng hiện tượng cảm ứng điện từ",
  "grade": "Vật lí 12 · Chương 3. Từ trường",
  "yccd": [
    "Giải thích được một số ứng dụng đơn giản của hiện tượng cảm ứng điện từ.",
    "Vận dụng được định luật Faraday và định luật Lenz về cảm ứng điện từ."
  ],
  "cond": "Nguồn xoay chiều hình sin 50 Hz, hệ số công suất của tải bằng 1. Máy lí tưởng (H = 100%): điện trở cuộn dây bằng 0, không rò từ thông, lõi không có dòng Fu-cô và từ trễ. Máy thực (H < 100%) có hao phí do toả nhiệt trong cuộn dây và lõi; mô hình chỉ tính hao phí công suất và bỏ qua sụt áp nhỏ. Hình chỉ vẽ số vòng dây theo tỉ lệ rút gọn (mỗi vòng vẽ ứng với khoảng 100 vòng).",
  "closer": "Máy biến áp không “làm ra” điện năng: nó chỉ đổi cặp (điện áp, dòng điện) và còn thu một chút “phí môi giới” dưới dạng nhiệt.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Dự đoán: nối hai đầu cuộn sơ cấp của một máy biến áp với acquy 12 V (dòng điện không đổi). Khi dòng điện đã ổn định, điện áp giữa hai đầu cuộn thứ cấp để hở là:",
      "o": [
        "Bằng 0",
        "Bằng 12 V",
        "Bằng 12 V × (N_{2}/N_{1})",
        "Dao động quanh 12 V"
      ],
      "c": 0,
      "h": "Suất điện động cảm ứng cần từ thông qua cuộn thứ cấp biến thiên. Dòng không đổi tạo từ thông thế nào?",
      "e": "Dòng điện không đổi tạo từ thông không đổi trong lõi (ΔΦ = 0), nên ở cuộn thứ cấp không có suất điện động cảm ứng: điện áp bằng 0. Máy biến áp chỉ hoạt động với dòng điện xoay chiều.",
      "r": {
        "t": "Vì sao điện áp thứ cấp bằng 0?",
        "o": [
          "Dòng không đổi tạo từ thông không đổi trong lõi nên ở thứ cấp không có suất điện động cảm ứng",
          "Dòng điện không đổi không tạo ra từ trường trong lõi thép của máy biến áp",
          "Lõi thép là chất cách điện nên không cho dòng điện không đổi đi qua cuộn sơ cấp",
          "Cuộn thứ cấp để hở nên hoàn toàn không xảy ra hiện tượng cảm ứng điện từ"
        ],
        "c": 0
      }
    },
    {
      "t": "Lõi của máy biến áp thường ghép từ nhiều lá thép kĩ thuật điện mỏng, cách điện với nhau, thay vì một khối thép đặc. Mục đích chính của cách làm này là:",
      "o": [
        "Tăng số vòng dây quấn được trên lõi để điện áp thứ cấp lớn hơn",
        "Giảm dòng Fu-cô trong lõi, nhờ đó giảm toả nhiệt và hao phí",
        "Làm điện trở của cuộn sơ cấp và thứ cấp nhỏ hơn rất nhiều",
        "Giữ cho lõi bị nhiễm từ vĩnh cửu để từ trường luôn mạnh"
      ],
      "c": 1,
      "h": "Khối thép đặc là một vòng dây dẫn khổng lồ trong từ trường biến thiên. Chia lá mỏng thì dòng điện cảm ứng sẽ ra sao?",
      "e": "Từ thông biến thiên sinh dòng điện cảm ứng khép kín (dòng Fu-cô) trong khối kim loại, làm toả nhiệt. Các lá thép mỏng, cách điện cắt nhỏ đường đi của dòng Fu-cô nên hao phí giảm."
    },
    {
      "t": "Bếp từ làm nóng đáy nồi kim loại đặt trên mặt bếp chủ yếu nhờ cơ chế nào?",
      "o": [
        "Từ trường biến thiên của cuộn dây dưới mặt bếp sinh dòng Fu-cô trong đáy nồi, dòng này toả nhiệt",
        "Mặt bếp phát tia hồng ngoại rất mạnh làm nóng đáy nồi từ bên ngoài",
        "Dòng điện từ cuộn dây chạy thẳng sang đáy nồi giống như chạy qua dây điện trở",
        "Nam châm vĩnh cửu trong bếp quay nhanh và cọ xát với đáy nồi"
      ],
      "c": 0,
      "h": "Cuộn dây trong bếp được cấp dòng xoay chiều tần số cao. Từ trường của nó biến đổi thế nào, và đáy nồi kim loại phản ứng ra sao?",
      "e": "Dòng xoay chiều trong cuộn dây tạo từ trường biến thiên xuyên qua đáy nồi; trong đáy nồi xuất hiện dòng Fu-cô (cảm ứng điện từ) và toả nhiệt theo hiệu ứng Jun-Len-xơ."
    },
    {
      "t": "Muốn giảm hao phí khi truyền tải điện năng đi xa với cùng công suất, người ta dùng máy biến áp tăng điện áp ở đầu đường dây. Lí do là:",
      "o": [
        "Công suất của nguồn điện tăng lên nên điện năng đến nơi tiêu thụ nhiều hơn trước",
        "Điện trở của dây dẫn giảm đi nên dòng điện chạy qua dễ dàng hơn",
        "Cường độ dòng điện trên dây giảm nên nhiệt toả ra trên dây (RI^{2}) giảm",
        "Tần số của dòng điện tăng nên điện năng truyền đi với tốc độ lớn hơn"
      ],
      "c": 2,
      "h": "Với cùng công suất P = UI, tăng U thì I thay đổi thế nào? Hao phí nhiệt trên dây tính theo I và R ra sao?",
      "e": "P = UI nên tăng U thì I giảm; công suất hao phí ΔP = RI² giảm theo bình phương cường độ dòng. Máy biến áp không làm tăng công suất và không đổi điện trở dây hay tần số."
    }
  ],
  "MS": [
    {
      "t": "Nhiệm vụ 1: Làm bộ nguồn hạ áp cho thiết bị cần 12 V: chọn số vòng dây của hai cuộn để điện áp thứ cấp U_{2} nằm trong khoảng 11,4 V đến 12,6 V (sai lệch không quá 5%).",
      "h": "U_{2} = U_{1}N_{2}/N_{1}. Với U_{1} = 220 V cần N_{2}/N_{1} ≈ 0,055 (khoảng 1/18).",
      "d": "Tỉ số điện áp bằng tỉ số vòng dây.",
      "k": "Máy biến áp lí tưởng: U_{2}/U_{1} = N_{2}/N_{1}. N_{2} < N_{1} là máy hạ áp; N_{2} > N_{1} là máy tăng áp. Điện áp thứ cấp chỉ xuất hiện khi dòng sơ cấp là dòng xoay chiều, vì khi đó từ thông trong lõi biến thiên."
    },
    {
      "t": "Nhiệm vụ 2: Với máy lí tưởng (H = 100%), hãy chọn số vòng dây để dòng điện thứ cấp I_{2} lớn gấp 10 lần dòng sơ cấp I_{1} (sai lệch không quá 3%). Đọc cả hai dòng điện ở số liệu.",
      "h": "Đặt H = 100%. Khi U giảm bao nhiêu lần thì I tăng bấy nhiêu lần: cần N_{1}/N_{2} = 10.",
      "d": "Hạ áp 10 lần thì dòng điện tăng 10 lần.",
      "k": "Máy lí tưởng không hao phí: U_{1}I_{1} = U_{2}I_{2}, suy ra I_{2}/I_{1} = U_{1}/U_{2} = N_{1}/N_{2}. Hạ áp thì dòng thứ cấp lớn hơn dòng sơ cấp (nên dây cuộn thứ cấp phải to); máy biến áp không tạo thêm công suất."
    },
    {
      "t": "Nhiệm vụ 3: Máy biến áp thực có hao phí. Hãy chọn hiệu suất H (nhỏ hơn 100%) và công suất tải P_{2} để công suất hao phí ΔP = P_{1} − P_{2} bằng 10 W (sai lệch không quá 0,5 W).",
      "h": "ΔP = P_{2}(1/H − 1). Thử H = 90% và H = 80% với các giá trị P_{2} khác nhau.",
      "d": "Hiệu suất thấp hơn hoặc tải lớn hơn thì hao phí nhiều hơn.",
      "k": "Máy thực có hao phí do toả nhiệt trong cuộn dây (điện trở), dòng Fu-cô và từ trễ trong lõi, từ thông rò. Hiệu suất H = P_{2}/P_{1} < 100%; phần ΔP = P_{1} − P_{2} biến thành nhiệt và tăng khi tải tăng hoặc hiệu suất giảm."
    }
  ],
  "TF": [
    {
      "t": "Câu 1. Máy biến áp lí tưởng có số vòng dây cuộn thứ cấp nhiều gấp 10 lần cuộn sơ cấp, được nối với nguồn xoay chiều:",
      "s": [
        {
          "t": "Máy biến áp hoạt động dựa trên hiện tượng cảm ứng điện từ.",
          "v": true,
          "e": "Đúng: từ thông biến thiên trong lõi gây ra suất điện động cảm ứng ở cuộn thứ cấp."
        },
        {
          "t": "Điện áp hiệu dụng ở cuộn thứ cấp lớn gấp 10 lần điện áp ở cuộn sơ cấp.",
          "v": true,
          "e": "Đúng: U_{2}/U_{1} = N_{2}/N_{1} = 10."
        },
        {
          "t": "Công suất ở cuộn thứ cấp lớn gấp 10 lần công suất ở cuộn sơ cấp.",
          "v": false,
          "e": "Sai: máy lí tưởng không hao phí nên P_{2} = P_{1}; điện áp tăng 10 lần thì dòng điện giảm 10 lần."
        },
        {
          "t": "Máy này vẫn tăng được điện áp nếu thay nguồn xoay chiều bằng nguồn điện một chiều không đổi.",
          "v": false,
          "e": "Sai: dòng không đổi tạo từ thông không đổi trong lõi nên không có suất điện động cảm ứng ở thứ cấp."
        }
      ]
    },
    {
      "t": "Câu 2. Dòng điện Fu-cô và các ứng dụng:",
      "s": [
        {
          "t": "Dòng Fu-cô là dòng điện cảm ứng xuất hiện trong khối kim loại đặt trong từ trường biến thiên.",
          "v": true,
          "e": "Đúng: từ thông biến thiên qua khối kim loại gây dòng cảm ứng khép kín trong khối."
        },
        {
          "t": "Dòng Fu-cô luôn có hại nên không có ứng dụng nào trong đời sống.",
          "v": false,
          "e": "Sai: bếp từ, phanh điện từ, lò cảm ứng đều khai thác dòng Fu-cô."
        },
        {
          "t": "Đáy nồi trên bếp từ nóng lên vì có dòng Fu-cô chạy trong đáy nồi.",
          "v": true,
          "e": "Đúng: dòng Fu-cô toả nhiệt theo hiệu ứng Jun-Len-xơ trong đáy nồi."
        },
        {
          "t": "Lõi máy biến áp nên làm bằng khối thép đặc để dòng Fu-cô lớn nhất, làm tăng hiệu suất.",
          "v": false,
          "e": "Sai: dòng Fu-cô lớn làm lõi nóng và hao phí tăng; vì vậy lõi được ghép từ các lá thép mỏng cách điện."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Bẫy 1: “Máy biến áp tăng điện áp thì cũng tăng công suất.”",
      "w": "Thấy U lớn lên nên tưởng điện năng “nhiều hơn”.",
      "f": "Máy biến áp không tạo ra năng lượng. Tăng áp k lần thì dòng điện giảm k lần (máy lí tưởng), công suất không đổi; máy thực còn mất một phần thành nhiệt."
    },
    {
      "t": "Bẫy 2: “Có thể dùng máy biến áp để đổi điện áp của pin, acquy.”",
      "w": "Quên rằng nguyên lí cần từ thông biến thiên.",
      "f": "Dòng điện không đổi tạo từ thông không đổi nên không có suất điện động cảm ứng ở thứ cấp. Máy biến áp chỉ làm việc với dòng xoay chiều (dòng biến thiên)."
    },
    {
      "t": "Bẫy 3: “Điện áp tỉ lệ nghịch với số vòng dây.”",
      "w": "Nhớ nhầm với dòng điện, vốn tỉ lệ nghịch với số vòng.",
      "f": "U_{2}/U_{1} = N_{2}/N_{1} (tỉ lệ thuận), còn I_{2}/I_{1} = N_{1}/N_{2} (tỉ lệ nghịch) với máy lí tưởng."
    },
    {
      "t": "Bẫy 4: “Dòng Fu-cô lúc nào cũng có hại nên phải loại bỏ.”",
      "w": "Chỉ thấy lõi máy biến áp nóng lên.",
      "f": "Dòng Fu-cô gây hao phí trong lõi máy biến áp (nên phải giảm bằng lá thép mỏng), nhưng lại có ích trong bếp từ, phanh điện từ, lò cảm ứng nấu chảy kim loại."
    }
  ],
  "MORE": [
    "Máy biến áp công suất lớn của lưới điện có hiệu suất rất cao (thường trên 98%); bộ sạc nhỏ trong gia đình hiệu suất thấp hơn. Phần hao phí biến thành nhiệt nên máy biến áp nóng lên khi hoạt động.",
    "Phanh điện từ: khối kim loại chuyển động trong từ trường sinh dòng Fu-cô; theo định luật Len-xơ, dòng này tạo lực cản chuyển động, giúp hãm xe, tàu mà không cần ma sát.",
    "Bếp từ thường chỉ dùng được với nồi có đáy nhiễm từ (thép, gang, inox có từ tính); nhiệt toả ra chủ yếu ngay trong đáy nồi nên hiệu suất cao."
  ]
};
