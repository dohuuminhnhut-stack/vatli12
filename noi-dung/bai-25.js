/* ============================================================
   NỘI DUNG BÀI 25: BÀI TẬP VỀ VẬT LÍ HẠT NHÂN · VẬT LÍ 12
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL12-B25",
  "title": "Bài 25: Bài tập về vật lí hạt nhân",
  "grade": "Vật lí 12 · Chương 4. Vật lí hạt nhân",
  "yccd": [
    "Trình bày được nội dung kiến thức của phần Vật lí hạt nhân: Cấu trúc hạt nhân, phóng xạ và ứng dụng công nghiệp hạt nhân.",
    "Áp dụng các nội dung kiến thức để giải các bài tập ví dụ và bài tập."
  ],
  "cond": "Dùng khối lượng HẠT NHÂN làm tròn 5 chữ số thập phân; m_{p} = 1,00728 u, m_{n} = 1,00866 u, 1 u = 931,5 MeV/c². Phản ứng β bỏ qua phản nơtrinô/nơtrinô. Đồ thị ε theo A chỉ gồm 11 hạt nhân trong bảng.",
  "closer": "Bài tập hạt nhân: cân A, cân Z, rồi mới dám cân năng lượng.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Dự đoán: trong ba hạt nhân ^{4}_{2}He, ^{56}_{26}Fe và ^{235}_{92}U, hạt nhân nào có năng lượng liên kết riêng ε lớn nhất?",
      "o": [
        "U-235, vì có nhiều nuclôn nhất nên liên kết mạnh nhất",
        "Fe-56, vì nằm gần đỉnh đường cong ε theo A",
        "He-4, vì là hạt nhân nhẹ rất bền vững",
        "Ba hạt nhân có ε xấp xỉ bằng nhau"
      ],
      "c": 1,
      "h": "Hãy nhớ đường cong ε theo A: tăng nhanh, đạt cực đại, rồi giảm chậm.",
      "e": "Fe-56 có ε ≈ 8,79 MeV/nuclôn; He-4 khoảng 7,07; U-235 khoảng 7,59. Đường cong ε theo A đạt cực đại ở vùng A khoảng 50 đến 60.",
      "r": {
        "t": "U-235 có năng lượng liên kết E_{lk} ≈ 1784 MeV, lớn hơn nhiều Fe-56 (≈ 492 MeV). Vì sao ε của U-235 lại nhỏ hơn?",
        "o": [
          "Vì ε = E_{lk}/A: U-235 có A rất lớn nên mỗi nuclôn chỉ chịu liên kết trung bình nhỏ hơn",
          "Vì ε là năng lượng liên kết riêng của các prôtôn, mà U-235 có ít prôtôn",
          "Vì U-235 có khối lượng lớn hơn nên độ hụt khối của nó nhỏ hơn Fe-56",
          "Vì U-235 là hạt nhân phóng xạ nên không có năng lượng liên kết"
        ],
        "c": 0
      }
    },
    {
      "t": "Hạt nhân ^{218}_{84}Po phóng xạ α, hạt nhân con tạo thành lại phóng xạ β^{-}. Hạt nhân sau cùng có số khối A và số prôtôn Z là bao nhiêu?",
      "o": [
        "A = 214, Z = 82",
        "A = 216, Z = 83",
        "A = 214, Z = 83",
        "A = 214, Z = 81"
      ],
      "c": 2,
      "h": "Phóng xạ α làm A giảm 4, Z giảm 2. Phóng xạ β^{-} giữ A, tăng Z thêm 1.",
      "e": "^{218}_{84}Po → ^{214}_{82}Pb + ^{4}_{2}He, rồi ^{214}_{82}Pb → ^{214}_{83}Bi + ^{0}_{-1}e. Hạt nhân cuối là ^{214}_{83}Bi: A = 214, Z = 83."
    },
    {
      "t": "Một chất phóng xạ có chu kì bán rã 8 ngày. Sau 24 ngày, phần trăm số hạt nhân ban đầu đã phân rã là bao nhiêu?",
      "o": [
        "12,5%",
        "75%",
        "37,5%",
        "87,5%"
      ],
      "c": 3,
      "h": "24 ngày bằng mấy chu kì? Mỗi chu kì số hạt còn lại giảm một nửa; câu hỏi hỏi phần đã phân rã.",
      "e": "24 ngày = 3 chu kì nên còn lại 2^{-3} = 1/8 = 12,5%; đã phân rã 100% − 12,5% = 87,5%."
    },
    {
      "t": "Mỗi phân hạch của U-235 toả khoảng 200 MeV. Lấy 1 MeV = 1,6×10^{-13} J, N_{A} = 6,02×10^{23} mol^{-1}. Năng lượng toả ra khi 1 g U-235 phân hạch hết gần nhất với giá trị nào?",
      "o": [
        "5,1×10^{23} J",
        "8,2×10^{10} J",
        "8,2×10^{4} J",
        "1,9×10^{13} J"
      ],
      "c": 1,
      "h": "Số hạt nhân trong 1 g là (1/235)·N_{A}; nhớ đổi MeV sang J.",
      "e": "Số hạt nhân = 6,02×10^{23}/235 ≈ 2,56×10^{21}. Năng lượng = 2,56×10^{21}×200×1,6×10^{-13} ≈ 8,2×10^{10} J."
    }
  ],
  "MS": [
    {
      "t": "Nhiệm vụ 1: Ở bảng 2, hạt nhân nào bền vững nhất? Kéo thanh “Hạt nhân” tới hạt nhân có năng lượng liên kết riêng ε lớn nhất trong 11 hạt nhân của bảng (nhìn điểm cao nhất trên đồ thị).",
      "h": "Điểm cao nhất của đồ thị nằm ở vùng số khối khoảng 50 đến 60.",
      "d": "Fe-56 có ε ≈ 8,79 MeV/nuclôn, lớn nhất trong bảng.",
      "k": "ε càng lớn thì hạt nhân càng bền vững. Đường cong ε theo A đạt cực đại ở A khoảng 56 đến 60 (Fe, Ni): tổng hợp hạt nhân rất nhẹ hay phân hạch hạt nhân rất nặng đều tạo hạt nhân có ε lớn hơn nên toả năng lượng."
    },
    {
      "t": "Nhiệm vụ 2: Ở bảng 1, hãy chọn phản ứng là phóng xạ β^{-}: hạt nhân con có cùng số khối với hạt nhân mẹ nhưng điện tích Z lớn hơn 1 đơn vị. Đối chiếu Σ A và Σ Z của hai vế.",
      "h": "Trong β^{-} hạt nhân con có A không đổi; hạt phát ra là electron (A = 0, Z = −1).",
      "d": "C-14 phóng xạ β^{-} thành N-14: A giữ nguyên 14, Z từ 6 lên 7.",
      "k": "Mọi phản ứng hạt nhân bảo toàn số khối A và điện tích Z. Phóng xạ α: A giảm 4, Z giảm 2. Phóng xạ β^{-}: A không đổi, Z tăng 1 (một nơtron thành prôtôn). Phóng xạ β^{+}: A không đổi, Z giảm 1."
    },
    {
      "t": "Nhiệm vụ 3: Ở bảng 3, kéo thanh thời gian để số hạt nhân chưa phân rã còn từ 10% đến 15% số ban đầu (khoảng 1/8). Nhìn điểm vàng trên đường cong.",
      "h": "Mỗi chu kì bán rã số hạt còn lại giảm một nửa: 1/2, 1/4, 1/8, ...",
      "d": "Sau khoảng 3 chu kì bán rã còn lại khoảng 12,5%.",
      "k": "Quy luật phóng xạ: N = N_{0}·2^{-t/T}. Sau mỗi chu kì bán rã, số hạt nhân chưa phân rã giảm một nửa; sau 3 chu kì còn 1/8. Đường cong giảm dần nhưng không bao giờ về 0 sau một số nguyên chu kì."
    }
  ],
  "TF": [
    {
      "t": "Câu 1. Xét phản ứng phân hạch ^{1}_{0}n + ^{235}_{92}U → ^{141}_{56}Ba + ^{92}_{36}Kr + 3^{1}_{0}n:",
      "s": [
        {
          "t": "Tổng số khối của hai vế đều bằng 236 và tổng điện tích hai vế đều bằng 92 (tính theo đơn vị điện tích nguyên tố).",
          "v": true,
          "e": "Đúng: 1 + 235 = 141 + 92 + 3×1 = 236 và 0 + 92 = 56 + 36 + 0 = 92."
        },
        {
          "t": "Ba-141 và Kr-92 có ε lớn hơn U-235, nên tổng khối lượng các hạt sau phản ứng lớn hơn trước và phản ứng thu năng lượng.",
          "v": false,
          "e": "Sai ở vế sau: ε lớn hơn nghĩa là bền hơn, tổng khối lượng sau phản ứng nhỏ hơn nên phản ứng toả năng lượng."
        },
        {
          "t": "Phản ứng toả năng lượng vì tổng khối lượng các hạt sau phản ứng nhỏ hơn tổng khối lượng các hạt trước phản ứng.",
          "v": true,
          "e": "Đúng: độ giảm khối lượng Δm chuyển thành năng lượng toả ra theo E = Δm·c²."
        },
        {
          "t": "Đây là phản ứng nhiệt hạch vì nó tạo ra nhiều nơtron hơn số nơtron ban đầu.",
          "v": false,
          "e": "Sai: đây là phản ứng phân hạch (hạt nhân nặng vỡ thành hai hạt nhân trung bình), không phải nhiệt hạch (hạt nhân nhẹ hợp lại)."
        }
      ]
    },
    {
      "t": "Câu 2. Một mẫu Co-60 có chu kì bán rã T = 5,27 năm:",
      "s": [
        {
          "t": "Sau 5,27 năm, số hạt nhân Co-60 chưa phân rã còn một nửa số ban đầu.",
          "v": true,
          "e": "Đúng: đó chính là định nghĩa của chu kì bán rã."
        },
        {
          "t": "Sau 10,54 năm mẫu đã phân rã hết.",
          "v": false,
          "e": "Sai: 10,54 năm là 2 chu kì nên còn lại 1/4 số hạt nhân ban đầu."
        },
        {
          "t": "Hằng số phóng xạ của Co-60 là λ = ln2/T ≈ 0,13 năm^{-1}.",
          "v": true,
          "e": "Đúng: 0,693/5,27 ≈ 0,1315 năm^{-1}."
        },
        {
          "t": "Sau 15,81 năm, độ phóng xạ của mẫu còn 3/8 độ phóng xạ ban đầu.",
          "v": false,
          "e": "Sai: 15,81 năm là 3 chu kì nên H = H_{0}·2^{-3} = H_{0}/8, không phải 3/8."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Bẫy 1: “Hạt nhân có năng lượng liên kết E_{lk} lớn hơn thì bền hơn.”",
      "w": "Thấy E_{lk} lớn là nghĩ liên kết mạnh, quên rằng hạt nhân nặng có nhiều nuclôn hơn.",
      "f": "Độ bền vững do năng lượng liên kết riêng ε = E_{lk}/A quyết định. U-235 có E_{lk} ≈ 1784 MeV lớn hơn Fe-56 (≈ 492 MeV) nhưng ε của U-235 (≈ 7,59 MeV/nuclôn) nhỏ hơn của Fe-56 (≈ 8,79 MeV/nuclôn), nên Fe-56 bền hơn."
    },
    {
      "t": "Bẫy 2: “Sau hai chu kì bán rã, chất phóng xạ đã phân rã hết.”",
      "w": "Nghĩ mỗi chu kì phân rã được một nửa của lượng ban đầu, nên hai chu kì là hết.",
      "f": "Mỗi chu kì chỉ phân rã một nửa lượng còn lại. Sau 1 chu kì còn 1/2, sau 2 chu kì còn 1/4, sau 3 chu kì còn 1/8, và số hạt nhân chưa phân rã giảm dần mà không về 0 sau một số nguyên chu kì."
    },
    {
      "t": "Bẫy 3: “Phản ứng hạt nhân bảo toàn khối lượng.”",
      "w": "Nhớ định luật bảo toàn khối lượng của hoá học.",
      "f": "Phản ứng hạt nhân bảo toàn số khối A, điện tích Z, năng lượng toàn phần và động lượng. Tổng khối lượng nghỉ của các hạt không bảo toàn: độ giảm khối lượng Δm tương ứng với năng lượng toả ra theo E = Δm·c²."
    },
    {
      "t": "Bẫy 4: “Phóng xạ γ biến hạt nhân thành nguyên tố khác.”",
      "w": "Nghĩ mọi tia phóng xạ đều làm đổi hạt nhân như tia α hay β.",
      "f": "Phóng xạ γ không làm đổi A và Z: hạt nhân chỉ chuyển từ mức năng lượng kích thích về mức thấp hơn và phát ra phôtôn năng lượng cao. Tia γ thường đi kèm sau phóng xạ α hoặc β."
    }
  ],
  "MORE": [
    "Hạt nhân có ε lớn nhất thực ra là Ni-62 (khoảng 8,79 MeV/nuclôn), nhỉnh hơn Fe-56 một chút; trong bảng 11 hạt nhân ở bài này Fe-56 là lớn nhất.",
    "Trong phóng xạ β^{-}, một nơtron trong hạt nhân biến thành prôtôn, đồng thời phát ra electron và một phản nơtrinô; bài này bỏ qua phản nơtrinô vì không ảnh hưởng đến việc cân bằng A và Z.",
    "Khi tính độ hụt khối cần dùng khối lượng hạt nhân. Nếu bảng cho khối lượng nguyên tử thì phải trừ khối lượng electron (Z·m_{e}), hoặc dùng khối lượng nguyên tử hiđrô thay cho prôtôn; các cách làm đúng cho cùng kết quả.",
    "Với một bài nhiều bước, nên đi theo trình tự: (1) viết phương trình và cân bằng A, Z; (2) tính độ hụt khối hoặc số chu kì bán rã; (3) đổi đơn vị (u sang MeV, MeV sang J, ngày sang giây); (4) kiểm tra dấu và bậc độ lớn của kết quả."
  ]
};
