/* ============================================================
   NỘI DUNG BÀI 14: TỪ TRƯỜNG · VẬT LÍ 12
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL12-B14",
  "title": "Bài 14: Từ trường",
  "grade": "Chương 3. Từ trường",
  "yccd": [
    "Nêu được khái niệm từ trường, tính chất của từ trường, tương tác từ.",
    "Mô tả được từ phổ, đường sức từ trong một số trường hợp đơn giản.",
    "Vận dụng được quy tắc bàn tay phải xác định được chiều đường từ trong một số trường hợp đơn giản.",
    "Thực hiện thí nghiệm tạo ra được các đường sức từ bằng các dụng cụ đơn giản.",
    "Thiết kế và thực hiện được mô hình chuông điện đơn giản."
  ],
  "cond": "Mô hình định tính: kim nam châm thử rất nhỏ, bỏ qua từ trường Trái Đất. Trục z hướng ra khỏi trang; ⊙ là ra khỏi trang, ⊗ là vào trang. Dòng I > 0: ở dây thẳng là ⊙; ở ống dây là ⊙ ở dây phía trên ống và ⊗ ở dây phía dưới. Độ mạnh chỉ là tương đối, tính bằng mô hình số.",
  "closer": "Kim nam châm không bao giờ chỉ thẳng vào dây: nó chỉ chịu đi vòng quanh, giống như cả lớp đi chơi vòng quanh sân trường.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Dự đoán: dây dẫn thẳng đứng, rất dài, xuyên qua mặt bàn ngang. Các kim nam châm nhỏ đặt trên bàn, cách đều dây, ban đầu chỉ hướng Bắc–Nam. Cho dòng điện đủ mạnh chạy qua dây (khi đó bỏ qua từ trường Trái Đất). Các kim sẽ nằm theo hướng nào?",
      "o": [
        "Vẫn chỉ hướng Bắc–Nam, vì dòng điện không tác dụng lực lên kim nam châm",
        "Quay thẳng về phía dây, theo phương bán kính, như bị dây hút lại gần",
        "Nằm theo phương tiếp tuyến với đường tròn tâm trên dây, cùng chiều quay",
        "Nằm song song với dây, tức là hướng thẳng đứng lên hoặc xuống dưới"
      ],
      "c": 2,
      "h": "Nhìn kim ở nhiệm vụ 1: kim có chỉ thẳng vào dây hay chỉ vuông góc với đường nối kim và dây?",
      "e": "Dòng điện sinh ra từ trường quanh dây; đường sức là những đường tròn có tâm trên dây, nằm trong mặt phẳng vuông góc với dây. Kim nằm theo tiếp tuyến của đường sức tại chỗ đặt.",
      "r": {
        "t": "Vì sao các kim bị quay khỏi hướng Bắc–Nam?",
        "o": [
          "Dây nóng lên khi có dòng điện nên không khí đối lưu làm kim quay",
          "Dòng điện sinh ra từ trường quanh dây; kim nằm dọc theo đường sức tại đó",
          "Dây trở thành thanh nam châm thẳng đứng và hút kim về phía nó",
          "Dòng điện làm kim nhiễm điện nên chịu lực tĩnh điện của dây"
        ],
        "c": 1
      }
    },
    {
      "t": "Phát biểu nào sau đây đúng về đường sức từ của một nam châm thẳng?",
      "o": [
        "Là đường cong khép kín; bên ngoài nam châm đi ra từ cực Bắc, vào cực Nam",
        "Là đường hở: xuất phát từ cực Bắc rồi kết thúc ngay tại cực Nam của nam châm",
        "Bên ngoài nam châm đi ra từ cực Nam, đi vào cực Bắc rồi khép kín qua nam châm",
        "Có thể cắt nhau tại hai cực, nơi từ trường của nam châm mạnh nhất"
      ],
      "c": 0,
      "h": "Nhớ lại từ phổ của nam châm thẳng: các đường mạt sắt có bị đứt giữa nam châm không?",
      "e": "Đường sức từ là những đường khép kín, không cắt nhau. Bên ngoài nam châm chúng đi ra từ cực Bắc vào cực Nam; bên trong nam châm chúng đi từ cực Nam sang cực Bắc."
    },
    {
      "t": "Ống dây có trục nằm ngang. Nhìn từ phía trước, dòng điện ở phần dây quấn phía trước (gần người nhìn) chạy từ trên xuống dưới. Đầu nào của ống dây là cực Bắc?",
      "o": [
        "Cả hai đầu đều là cực Bắc, vì dòng điện đi qua cả hai đầu ống dây",
        "Đầu bên trái, vì đường sức trong lòng ống hướng sang bên trái",
        "Không đầu nào, vì ống dây không phải là nam châm vĩnh cửu",
        "Đầu bên phải, vì đường sức trong lòng ống hướng sang bên phải"
      ],
      "c": 3,
      "h": "Khum bàn tay phải sao cho các ngón tay theo chiều dòng điện; ngón cái choãi ra chỉ chiều nào?",
      "e": "Quy tắc nắm tay phải cho ống dây: các ngón tay khum theo chiều dòng điện thì ngón cái chỉ chiều đường sức trong lòng ống. Dòng phía trước đi xuống nên ngón cái chỉ sang phải: đường sức đi ra ở đầu bên phải, đó là cực Bắc."
    },
    {
      "t": "Dây dẫn thẳng đứng có dòng điện hướng từ dưới lên trên. Nhìn từ trên xuống, các đường sức từ quanh dây có dạng nào?",
      "o": [
        "Những tia thẳng, hướng ra xa dây theo mọi phương",
        "Những đường tròn có tâm trên dây, ngược chiều kim đồng hồ",
        "Những đường tròn có tâm trên dây, cùng chiều kim đồng hồ",
        "Những đường thẳng song song với dây, hướng thẳng đứng lên trên"
      ],
      "c": 1,
      "h": "Nắm bàn tay phải: ngón cái theo chiều dòng điện (lên trên), bốn ngón còn lại khum theo chiều nào khi nhìn từ trên xuống?",
      "e": "Ngón cái chỉ lên (chiều dòng điện) thì các ngón khum chỉ chiều đường sức: nhìn từ trên xuống, đó là chiều ngược chiều kim đồng hồ."
    }
  ],
  "MS": [
    {
      "t": "Nhiệm vụ 1: Chọn dây thẳng, đặt kim ngay phía trên dây (x = 0, y > 0). Kéo thanh dòng điện để cực Bắc của kim chỉ sang PHẢI, với dòng đủ mạnh (từ 3 A trở lên).",
      "h": "Kim ở phía trên dây: tìm chiều dòng điện (⊙ hay ⊗) sao cho đường sức tại đó hướng sang phải. Nắm bàn tay phải: ngón cái theo chiều dòng điện.",
      "d": "Dòng điện vào trang (⊗): đường sức quay cùng chiều kim đồng hồ, nên ở phía trên dây kim chỉ sang phải.",
      "k": "Quy tắc nắm tay phải cho dây thẳng: ngón cái chỉ chiều dòng điện, các ngón khum chỉ chiều đường sức. Đường sức là những đường tròn tâm trên dây; kim nằm theo tiếp tuyến của đường tròn đó."
    },
    {
      "t": "Nhiệm vụ 2: Chọn ống dây và đặt kim trong lòng ống (x từ −2 đến 2, y từ −0,5 đến 0,5). Kéo dòng điện sao cho kim chỉ sang PHẢI (dòng từ 3 A trở lên) và để ý đầu nào của ống thành cực Bắc.",
      "h": "Dòng ở dây phía trên ống là ⊙ (ra khỏi trang), ở dây phía dưới là ⊗. Khum bàn tay phải theo chiều dòng điện trong các vòng dây rồi xem ngón cái chỉ đâu.",
      "d": "Trong lòng ống kim chỉ sang phải; đường sức đi ra ở đầu bên phải nên đầu đó là cực Bắc.",
      "k": "Ống dây có dòng điện hoạt động như nam châm thẳng. Quy tắc nắm tay phải: các ngón khum theo chiều dòng điện thì ngón cái chỉ chiều đường sức trong lòng ống, tức là chỉ về cực Bắc của ống."
    },
    {
      "t": "Nhiệm vụ 3: Giữ dòng điện lớn nhất (5 A, chiều tuỳ ý). Dời kim ra xa nguồn tới nơi từ trường chỉ còn dưới 23% mốc ghi ở phần số liệu, nơi các đường sức vẽ thưa.",
      "h": "Ở dây thẳng, các đường tròn càng ra xa càng thưa. Thử đưa kim ra xa nguồn theo trục x hoặc y.",
      "d": "Xa nguồn, đường sức thưa và từ trường yếu.",
      "k": "Nơi các đường sức vẽ mau (dày) thì từ trường mạnh, nơi thưa thì từ trường yếu. Càng xa dòng điện, từ trường càng yếu."
    }
  ],
  "TF": [
    {
      "t": "Câu 1. Về từ trường và đường sức từ:",
      "s": [
        {
          "t": "Xung quanh nam châm và xung quanh dây dẫn có dòng điện đều tồn tại từ trường; từ trường tác dụng lực từ lên kim nam châm đặt trong nó.",
          "v": true,
          "e": "Ý này đúng: từ trường tồn tại quanh nam châm và quanh dòng điện, và tác dụng lực từ lên nam châm khác hoặc dòng điện khác đặt trong nó."
        },
        {
          "t": "Đường sức từ của nam châm thẳng bắt đầu ở cực Bắc và kết thúc ở cực Nam, nên trong lòng nam châm không có đường sức.",
          "v": false,
          "e": "Sai: đường sức từ khép kín; trong lòng nam châm chúng đi từ cực Nam sang cực Bắc."
        },
        {
          "t": "Từ phổ của nam châm cho biết cả dạng lẫn chiều của các đường sức từ.",
          "v": false,
          "e": "Sai: từ phổ chỉ cho thấy dạng của đường sức; chiều phải xác định bằng kim nam châm thử."
        },
        {
          "t": "Nơi các đường sức từ vẽ mau (sát nhau) hơn thì từ trường ở đó mạnh hơn.",
          "v": true,
          "e": "Ý này đúng: người ta quy ước vẽ đường sức mau ở nơi từ trường mạnh và thưa ở nơi từ trường yếu."
        }
      ]
    },
    {
      "t": "Câu 2. Từ trường của dòng điện:",
      "s": [
        {
          "t": "Quanh dây thẳng dài có dòng điện, các đường sức từ là những đường tròn nằm trong mặt phẳng vuông góc với dây, có tâm trên dây.",
          "v": true,
          "e": "Ý này đúng, chiều của chúng xác định bằng quy tắc nắm tay phải."
        },
        {
          "t": "Đảo chiều dòng điện trong dây thẳng thì chiều đường sức từ quanh dây không đổi, chỉ có độ mạnh thay đổi.",
          "v": false,
          "e": "Sai: đảo chiều dòng điện thì chiều đường sức cũng đảo ngược."
        },
        {
          "t": "Trong lòng ống dây dài có dòng điện, các đường sức từ gần như song song với trục ống, cùng chiều và cách đều nhau.",
          "v": true,
          "e": "Ý này đúng: từ trường trong lòng ống dây dài gần như là từ trường đều."
        },
        {
          "t": "Khi chuông điện đang kêu, dòng điện trong cuộn dây của nam châm điện chạy liên tục, không bị ngắt.",
          "v": false,
          "e": "Sai: dòng điện được đóng và ngắt liên tục nhờ tiếp điểm; nam châm điện hút rồi nhả, búa nhờ đó gõ vào chuông liên tiếp."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Bẫy 1: “Đường sức từ xuất phát từ cực Bắc rồi kết thúc ở cực Nam, giống đường sức điện.”",
      "w": "Nhớ đường sức điện đi ra từ điện tích dương và kết thúc ở điện tích âm, nên áp dụng sang từ trường.",
      "f": "Đường sức từ là những đường khép kín: bên ngoài nam châm đi từ cực Bắc đến cực Nam, bên trong nam châm đi tiếp từ cực Nam sang cực Bắc."
    },
    {
      "t": "Bẫy 2: “Kim nam châm đặt gần dây có dòng điện sẽ chỉ thẳng về phía dây (hoặc ra xa dây).”",
      "w": "Quen với lực hút, đẩy giữa hai vật tích điện, nên tưởng dây hút hoặc đẩy kim theo đường nối.",
      "f": "Đường sức quanh dây thẳng là những đường tròn có tâm trên dây; kim nằm theo tiếp tuyến, tức là vuông góc với đường nối kim và dây."
    },
    {
      "t": "Bẫy 3: “Từ phổ cho biết cả hình dạng lẫn chiều của đường sức từ.”",
      "w": "Thấy các đường mạt sắt rõ ràng nên nghĩ chúng cũng cho biết chiều.",
      "f": "Từ phổ (hình ảnh mạt sắt) chỉ cho thấy dạng của đường sức. Chiều đường sức phải xác định bằng kim nam châm thử hoặc quy tắc nắm tay phải."
    },
    {
      "t": "Bẫy 4: “Ở chỗ từ trường rất mạnh, các đường sức từ có thể cắt nhau.”",
      "w": "Tưởng nơi từ trường mạnh thì có nhiều đường sức nên chúng chồng lên nhau.",
      "f": "Tại mỗi điểm trong từ trường chỉ có một hướng của từ trường nên chỉ có một đường sức đi qua; các đường sức không bao giờ cắt nhau. Từ trường mạnh được vẽ bằng các đường mau (sát nhau)."
    }
  ],
  "MORE": [
    "Kim la bàn chỉ hướng Bắc–Nam vì Trái Đất có từ trường. Từ trường Trái Đất ở mặt đất cỡ vài chục micrô tesla (khoảng 5×10^{-5} T), yếu hơn nhiều so với từ trường của nam châm thường dùng (cỡ 0,01 T đến 1 T). Gần cực Bắc địa lí là một cực từ Nam của Trái Đất, nên cực Bắc của kim bị hút về phía đó.",
    "Năm 1820, nhà vật lí Đan Mạch Ơ-xtét (H. C. Oersted) thấy kim nam châm bị lệch khi đặt gần dây có dòng điện chạy qua. Đó là thí nghiệm đầu tiên cho thấy dòng điện sinh ra từ trường.",
    "Cuộn dây có lõi sắt non gọi là nam châm điện: từ trường mạnh hơn nhiều so với cuộn dây không lõi và gần như biến mất khi ngắt dòng điện. Chuông điện dùng nam châm điện: dòng điện bị ngắt và đóng liên tục nên búa gõ vào chuông hết lần này đến lần khác."
  ]
};
