/* ============================================================
   NỘI DUNG BÀI 22: PHẢN ỨNG HẠT NHÂN VÀ NĂNG LƯỢNG LIÊN KẾT · VẬT LÍ 12
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL12-B22",
  "title": "Bài 22: Phản ứng hạt nhân và năng lượng liên kết",
  "grade": "Vật lí 12 · Chương 4. Vật lí hạt nhân",
  "yccd": [
    "Viết được đúng phương trình phân rã hạt nhân đơn giản.",
    "Nêu được mối liên hệ giữa năng lượng liên kết riêng và độ bền vững của hạt nhân.",
    "Thảo luận hệ thức E = mc2, nêu được liên hệ giữa khối lượng và năng lượng.",
    "Nêu được sự phân hạch và sự tổng hợp hạt nhân."
  ],
  "cond": "u = 931,5 MeV/c^{2}. Khối lượng hạt nhân tính từ khối lượng nguyên tử (NIST) trừ khối lượng các electron. Hạt nơtrinô (ν, ν̄) có A = 0, Z = 0 và khối lượng nghỉ coi như bằng 0. Hạt thăm dò ε là các hạt nhân thật (số liệu NIST); đường nối chỉ để dễ nhìn.",
  "closer": "Muốn đổi khối lượng thành năng lượng, chỉ cần nhân với c^{2}: giá của một ít khối lượng là rất nhiều năng lượng.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Dự đoán: Hạt nhân ^{4}_{2}He gồm 2 proton và 2 neutron. So với tổng khối lượng của 2 proton và 2 neutron đứng riêng rẽ, khối lượng của hạt nhân ^{4}_{2}He:",
      "o": [
        "nhỏ hơn tổng đó một lượng Δm",
        "bằng tổng đó vì số nucleon vẫn là 4",
        "lớn hơn tổng đó vì có thêm năng lượng liên kết",
        "nhỏ hơn hay lớn hơn tuỳ theo nhiệt độ"
      ],
      "c": 0,
      "h": "Nhìn đồ thị ε: chấm thăm dò He-4 có Δm dương hay âm? Đọc Δm ở phần số liệu.",
      "e": "Khối lượng hạt nhân nhỏ hơn tổng khối lượng các nucleon: Δm = Z m_{p} + N m_{n} − m > 0, gọi là độ hụt khối.",
      "r": {
        "t": "Phần khối lượng hao hụt Δm ứng với đại lượng nào?",
        "o": [
          "Khối lượng các electron của nguyên tử bị mất đi khi hạt nhân hình thành",
          "Năng lượng liên kết E_{lk} = Δm·c^{2} toả ra khi các nucleon kết hợp thành hạt nhân",
          "Một phần các nucleon biến mất khi chúng kết hợp lại với nhau thành hạt nhân",
          "Nhiệt lượng toả ra do các nucleon cọ xát khi chuyển động trong hạt nhân"
        ],
        "c": 1
      }
    },
    {
      "t": "Hạt nhân ^{16}_{8}O có năng lượng liên kết khoảng 127,6 MeV; hạt nhân ^{235}_{92}U có năng lượng liên kết khoảng 1784 MeV. Hạt nhân nào bền vững hơn?",
      "o": [
        "^{235}_{92}U, vì năng lượng liên kết của nó lớn hơn rất nhiều",
        "^{16}_{8}O, vì năng lượng liên kết riêng của nó lớn hơn (7,98 so với 7,59 MeV/nucleon)",
        "^{235}_{92}U, vì có nhiều nucleon hơn nên các nucleon liên kết chắc hơn",
        "Hai hạt nhân bền như nhau vì đều là hạt nhân có trong tự nhiên"
      ],
      "c": 1,
      "h": "Độ bền phụ thuộc năng lượng liên kết tính trên mỗi nucleon. Chia E_{lk} cho A.",
      "e": "ε(O-16) = 127,6/16 ≈ 7,98 MeV/nucleon; ε(U-235) = 1784/235 ≈ 7,59 MeV/nucleon. ε lớn hơn thì bền vững hơn, dù E_{lk} toàn phần của U-235 lớn hơn."
    },
    {
      "t": "Phản ứng nào dưới đây là phản ứng tổng hợp hạt nhân?",
      "o": [
        "^{235}_{92}U + ^{1}_{0}n → ^{139}_{56}Ba + ^{94}_{36}Kr + 3 ^{1}_{0}n",
        "^{2}_{1}H + ^{3}_{1}H → ^{4}_{2}He + ^{1}_{0}n",
        "^{226}_{88}Ra → ^{222}_{86}Rn + ^{4}_{2}He",
        "^{14}_{7}N + ^{4}_{2}He → ^{17}_{8}O + ^{1}_{1}p"
      ],
      "c": 1,
      "h": "Tổng hợp: hai hạt nhân rất nhẹ kết hợp thành một hạt nhân nặng hơn. Chọn lại phản ứng có hai hạt nhẹ ở vế trái.",
      "e": "^{2}_{1}H + ^{3}_{1}H → ^{4}_{2}He + ^{1}_{0}n: hai hạt nhân nhẹ hợp thành hạt nhân nặng hơn. Phản ứng đầu là phân hạch, phản ứng thứ ba là phóng xạ α, phản ứng thứ tư là biến đổi hạt nhân bằng bắn hạt α."
    },
    {
      "t": "Một hạt nhân đứng yên phân rã và toả năng lượng dưới dạng động năng các hạt sinh ra. Phát biểu nào đúng về khối lượng nghỉ?",
      "o": [
        "Tổng khối lượng nghỉ các hạt sinh ra nhỏ hơn khối lượng hạt nhân mẹ; phần giảm Δm ứng với năng lượng toả ra Δm·c^{2}",
        "Tổng khối lượng nghỉ các hạt sinh ra bằng khối lượng hạt nhân mẹ vì số khối luôn được bảo toàn",
        "Tổng khối lượng nghỉ các hạt sinh ra lớn hơn khối lượng hạt nhân mẹ vì chúng còn có thêm động năng",
        "Một phần khối lượng mất đi hoàn toàn mà không ứng với bất kì dạng năng lượng nào"
      ],
      "c": 0,
      "h": "Năng lượng nghỉ E = mc^{2}. Muốn có động năng thì năng lượng nghỉ phải giảm.",
      "e": "Năng lượng toàn phần (gồm năng lượng nghỉ mc^{2} và động năng) được bảo toàn, còn khối lượng nghỉ thì không: khối lượng nghỉ giảm Δm, động năng các hạt tăng Δm·c^{2}."
    }
  ],
  "MS": [
    {
      "t": "Nhiệm vụ 1: Phản ứng đang xét là phân rã β⁻ của cacbon-14: ^{14}_{6}C → ^{14}_{7}N + X + ν̄. Chọn hạt X để số khối và điện tích hai vế cân bằng.",
      "h": "Vế trái Z = 6; vế phải đã có Z = 7 nên X phải có Z = −1. Số khối hai vế đã bằng nhau (14) nên X có A = 0.",
      "d": "X là electron ^{0}_{-1}e: A = 0, Z = −1.",
      "k": "Phương trình phản ứng phải bảo toàn số khối và điện tích. Trong phân rã β⁻, một neutron biến thành proton, sinh ra electron ^{0}_{-1}e và phản nơtrinô; hạt nhân con có Z lớn hơn 1, A không đổi."
    },
    {
      "t": "Nhiệm vụ 2: Trong sáu phản ứng chỉ có một phản ứng thu năng lượng. Hãy cân bằng từng phản ứng (chọn hạt X) và tìm ra phản ứng đó.",
      "h": "Đọc dấu của Q ở phần số liệu. Phản ứng thu năng lượng có tổng khối lượng sau lớn hơn tổng khối lượng trước. Thử lần lượt từng phản ứng, nhớ chọn X cân bằng trước.",
      "d": "Chỉ có phản ứng của nitơ bị bắn bằng hạt α thu năng lượng (Q ≈ −1,19 MeV).",
      "k": "Q > 0 (tổng khối lượng giảm): phản ứng toả năng lượng. Q < 0 (tổng khối lượng tăng): phản ứng thu năng lượng, phải cung cấp động năng cho hạt đạn. Phản ứng ^{14}_{7}N + ^{4}_{2}He → ^{17}_{8}O + ^{1}_{1}p thu khoảng 1,19 MeV."
    },
    {
      "t": "Nhiệm vụ 3: Kéo thanh “hạt nhân thăm dò” để chọn hạt nhân bền vững nhất trong danh sách, tức là hạt nhân có năng lượng liên kết riêng ε lớn nhất.",
      "h": "Đỉnh của đồ thị nằm ở khoảng A = 56 đến 62. Đọc giá trị ε của từng hạt nhân.",
      "d": "^{56}_{26}Fe có ε ≈ 8,79 MeV/nucleon, lớn nhất trong danh sách.",
      "k": "Năng lượng liên kết riêng ε càng lớn thì hạt nhân càng bền vững. Các hạt nhân trung bình quanh A = 56 có ε lớn nhất (≈ 8,8 MeV/nucleon); hạt nhân rất nhẹ và rất nặng có ε nhỏ hơn."
    }
  ],
  "TF": [
    {
      "t": "Câu 1. Về các phương trình và định luật bảo toàn trong phản ứng hạt nhân, hãy xét từng phát biểu sau:",
      "s": [
        {
          "t": "^{14}_{6}C → ^{14}_{7}N + ^{0}_{-1}e + ν̄ là phương trình đúng của phân rã β⁻ vì số khối và điện tích hai vế đều bằng nhau.",
          "v": true,
          "e": "Đúng: số khối 14 = 14 + 0; điện tích 6 = 7 + (−1)."
        },
        {
          "t": "^{210}_{84}Po → ^{206}_{83}Bi + ^{4}_{2}He là phương trình đúng của phân rã α của poloni.",
          "v": false,
          "e": "Sai: điện tích vế phải là 83 + 2 = 85 khác 84. Hạt nhân con phải là ^{206}_{82}Pb."
        },
        {
          "t": "Trong phản ứng hạt nhân, tổng khối lượng nghỉ của các hạt trước và sau phản ứng luôn bằng nhau.",
          "v": false,
          "e": "Sai: khối lượng nghỉ không được bảo toàn; chỉ số khối, điện tích và năng lượng toàn phần được bảo toàn."
        },
        {
          "t": "Trong phản ứng hạt nhân, tổng số khối và tổng điện tích của các hạt trước và sau phản ứng đều bằng nhau.",
          "v": true,
          "e": "Đúng: đó là hai định luật bảo toàn dùng để viết phương trình phản ứng."
        }
      ]
    },
    {
      "t": "Câu 2. Về năng lượng liên kết và năng lượng của phản ứng hạt nhân, hãy xét từng phát biểu sau:",
      "s": [
        {
          "t": "Năng lượng liên kết của hạt nhân là năng lượng tối thiểu cần cung cấp để tách hạt nhân thành các nucleon riêng lẻ.",
          "v": true,
          "e": "Đúng: bằng E_{lk} = Δm·c^{2}, cũng là năng lượng toả ra khi các nucleon kết hợp thành hạt nhân."
        },
        {
          "t": "Hạt nhân có năng lượng liên kết E_{lk} càng lớn thì càng bền vững.",
          "v": false,
          "e": "Sai: độ bền do năng lượng liên kết riêng ε = E_{lk}/A quyết định."
        },
        {
          "t": "Phản ứng hạt nhân toả năng lượng khi tổng khối lượng nghỉ các hạt sau phản ứng nhỏ hơn tổng khối lượng nghỉ các hạt trước phản ứng.",
          "v": true,
          "e": "Đúng: Δm = m_{trước} − m_{sau} > 0 nên Q = Δm·c^{2} > 0."
        },
        {
          "t": "Phân hạch ^{235}_{92}U toả năng lượng vì các hạt nhân sản phẩm có năng lượng liên kết riêng nhỏ hơn của ^{235}_{92}U.",
          "v": false,
          "e": "Sai: sản phẩm (A khoảng 90 đến 140) có ε lớn hơn (≈ 8,4 so với 7,6 MeV/nucleon), bền hơn nên toả năng lượng."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Bẫy 1: “Số khối được bảo toàn nên khối lượng cũng được bảo toàn trong phản ứng hạt nhân.”",
      "w": "Số khối A là số nucleon, trông giống khối lượng nên dễ đánh đồng.",
      "f": "Số khối, điện tích và năng lượng toàn phần được bảo toàn; khối lượng nghỉ thì không. Phản ứng toả năng lượng có tổng khối lượng nghỉ giảm Δm, và Q = Δm·c^{2}."
    },
    {
      "t": "Bẫy 2: “Năng lượng liên kết E_{lk} của hạt nhân càng lớn thì hạt nhân càng bền.”",
      "w": "Thấy U-235 có E_{lk} = 1784 MeV, lớn hơn Fe-56 (492 MeV), nên nghĩ U-235 bền hơn.",
      "f": "Độ bền được đánh giá bằng năng lượng liên kết riêng ε = E_{lk}/A. ε của Fe-56 (8,79 MeV/nucleon) lớn hơn ε của U-235 (7,59 MeV/nucleon) nên Fe-56 bền hơn."
    },
    {
      "t": "Bẫy 3: “Mọi phản ứng hạt nhân đều toả năng lượng.”",
      "w": "Thường chỉ gặp phân rã, phân hạch, tổng hợp là những phản ứng toả năng lượng.",
      "f": "Phản ứng thu năng lượng khi tổng khối lượng nghỉ sau phản ứng lớn hơn tổng khối lượng nghỉ trước. Ví dụ ^{14}_{7}N + ^{4}_{2}He → ^{17}_{8}O + ^{1}_{1}p thu khoảng 1,19 MeV."
    },
    {
      "t": "Bẫy 4: “Trong phân rã β⁻, hạt nhân mất một electron nên điện tích hạt nhân giảm 1.”",
      "w": "Thấy electron bay ra khỏi hạt nhân nên nghĩ điện tích hạt nhân giảm.",
      "f": "Một neutron biến thành một proton, đồng thời sinh ra electron và phản nơtrinô. Số proton tăng 1 nên Z tăng 1, số khối A không đổi. Điện tích được bảo toàn: Z = (Z + 1) + (−1)."
    }
  ],
  "MORE": [
    "Hạt nhân quanh sắt và niken (A khoảng 56 đến 62) có năng lượng liên kết riêng lớn nhất, khoảng 8,8 MeV/nucleon. Vì vậy phân hạch hạt nhân rất nặng và tổng hợp hạt nhân rất nhẹ đều tạo ra hạt nhân có ε lớn hơn và toả năng lượng.",
    "Một phân hạch ^{235}_{92}U toả trung bình khoảng 200 MeV (Q ≈ 171 MeV tính từ độ hụt khối của riêng kênh Ba-139 + Kr-94 + 3 neutron; các mảnh còn phân rã β tiếp nên tổng năng lượng lớn hơn). Phân hạch hoàn toàn 1 g urani-235 toả khoảng 8,2×10^{10} J, tương đương nhiệt lượng khi đốt khoảng 2,8 tấn than (nhiệt trị 2,9×10^{7} J/kg).",
    "Mặt Trời bức xạ công suất khoảng 3,8×10^{26} W nhờ tổng hợp hiđro thành heli. Theo E = mc^{2}, khối lượng Mặt Trời giảm khoảng 4×10^{9} kg mỗi giây."
  ]
};
