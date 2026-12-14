/* ============================================================
   NỘI DUNG BÀI 24: CÔNG NGHIỆP HẠT NHÂN · VẬT LÍ 12
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL12-B24",
  "title": "Bài 24: Công nghiệp hạt nhân",
  "grade": "Vật lí 12 · Chương 4. Vật lí hạt nhân",
  "yccd": [
    "Đánh giá được vai trò của một số ngành công nghiệp hạt nhân trong đời sống."
  ],
  "cond": "MÔ HÌNH ĐƠN GIẢN HOÁ, chỉ định tính, cho lò nước nhẹ: k = 1,30 × (0,50 + 0,50·m/100) × (1 − 0,50·r/100), với r là mức cắm thanh điều khiển, m là mức chất làm chậm. Các hệ số chỉ là giả định để minh hoạ, không phải số liệu của lò thật. Nơtron của thế hệ 0 lấy là N_{0}; coi k ≈ 1 khi |k − 1| ≤ 0,02.",
  "closer": "Lò hạt nhân sống bằng nghệ thuật giữ thăng bằng: k cứ nhích quanh 1 là êm ru.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Dự đoán: một lò phản ứng đang chạy ổn định (k = 1). Người vận hành cắm sâu thêm các thanh điều khiển vào lõi lò. Số nơtron qua từng thế hệ sẽ thế nào?",
      "o": [
        "Giảm dần, phản ứng dây chuyền yếu đi",
        "Giữ nguyên vì thanh chỉ làm lò mát hơn",
        "Tăng dần vì lõi lò có thêm vật liệu mới",
        "Tăng lên rồi giảm vì nơtron bị chậm lại"
      ],
      "c": 0,
      "h": "Thanh điều khiển làm bằng bo hoặc cađimi: các nguyên tố này “nuốt” nơtron rất mạnh.",
      "e": "Thanh điều khiển hấp thụ nơtron nên mỗi nơtron sinh ra có ít cơ hội gây phân hạch tiếp: k nhỏ hơn 1 và số nơtron giảm dần.",
      "r": {
        "t": "Vì sao thanh điều khiển làm hệ số nhân nơtron k giảm?",
        "o": [
          "Vì thanh chứa bo hoặc cađimi hấp thụ nơtron nên còn ít nơtron để gây phân hạch",
          "Vì thanh làm nơtron chuyển động nhanh hơn nên không còn gây phân hạch được",
          "Vì thanh chặn dòng nước làm mát nên nhiên liệu urani không còn nóng lên",
          "Vì thanh biến hạt nhân urani thành chất không có khả năng phân hạch nữa"
        ],
        "c": 0
      }
    },
    {
      "t": "Một phân hạch của urani 235 xảy ra theo phương trình ^{1}_{0}n + ^{235}_{92}U → ^{144}_{56}Ba + ^{89}_{36}Kr + x^{1}_{0}n. Giá trị của x là bao nhiêu và x cho biết điều gì?",
      "o": [
        "x = 3: ba nơtron mới có thể gây thêm phân hạch",
        "x = 2: hai nơtron mới có thể gây thêm phân hạch",
        "x = 4: bốn nơtron mới có thể gây thêm phân hạch",
        "x = 1: một nơtron mới có thể gây thêm phân hạch"
      ],
      "c": 0,
      "h": "Số khối hai vế bằng nhau; nhớ tính cả nơtron bắn vào hạt nhân urani.",
      "e": "Số khối: 1 + 235 = 236 = 144 + 89 + x nên x = 3. Điện tích: 92 = 56 + 36 nên cân bằng. Các nơtron mới tiếp tục gây phân hạch, tạo nên phản ứng dây chuyền."
    },
    {
      "t": "Muốn xảy ra phản ứng nhiệt hạch giữa hai hạt nhân đơteri và triti, người ta phải đưa hỗn hợp lên nhiệt độ rất cao. Lí do chính là gì?",
      "o": [
        "Để hạt nhân có động năng đủ lớn thắng lực đẩy tĩnh điện và lại gần nhau",
        "Để nơtron chậm lại và dễ bị hạt nhân nhẹ hấp thụ hơn",
        "Để hạt nhân bị tách trước thành các prôtôn và nơtron riêng lẻ",
        "Để khối lượng các hạt nhân giảm xuống làm năng lượng liên kết tăng"
      ],
      "c": 0,
      "h": "Hai hạt nhân đều mang điện dương: giữa chúng có lực gì khi chúng ở gần nhau?",
      "e": "Hai hạt nhân cùng mang điện dương nên đẩy nhau. Chỉ khi chuyển động nhiệt đủ mạnh (hàng chục triệu độ trở lên) chúng mới tiến lại gần để lực hạt nhân phát huy tác dụng; vì vậy gọi là phản ứng nhiệt hạch."
    },
    {
      "t": "Một kĩ thuật viên phải làm việc gần một nguồn phóng xạ phát tia γ. Cách nào phù hợp để giảm liều bức xạ nhận phải?",
      "o": [
        "Rút ngắn thời gian làm việc, đứng xa nguồn và dùng lớp chì hoặc bê tông che chắn",
        "Mặc áo vải dày và đeo khẩu trang y tế là đủ để chặn gần hết tia γ",
        "Che nguồn bằng một tấm nhựa mỏng rồi làm việc thật lâu ở sát nguồn",
        "Đứng càng gần nguồn càng tốt vì khi đó tia γ yếu đi nhanh hơn"
      ],
      "c": 0,
      "h": "Ba nguyên tắc của an toàn bức xạ: thời gian, khoảng cách, che chắn.",
      "e": "Liều nhận phải tăng khi ở lâu, ở gần nguồn và không có che chắn. Tia γ xuyên sâu nên cần che bằng chì hoặc bê tông dày; áo vải, khẩu trang hay tấm nhựa mỏng không chặn được."
    }
  ],
  "MS": [
    {
      "t": "Nhiệm vụ 1: Lò đang có k = 1,30 (thanh điều khiển rút hết, nước đầy lõi), số nơtron tăng nhanh qua các thế hệ. Hãy kéo để lò chạy ổn định: số nơtron mỗi thế hệ giữ nguyên (k nằm trong khoảng 0,98 đến 1,02).",
      "h": "Cần cắm thanh điều khiển vào khoảng nửa lõi khi nước còn đầy.",
      "d": "Khi k ≈ 1, các cột trên biểu đồ gần như bằng nhau: lò ổn định.",
      "k": "Phản ứng dây chuyền: k là tỉ số số nơtron của hai thế hệ liên tiếp. k = 1 thì phản ứng tự duy trì ổn định; lò phản ứng được điều khiển (bằng thanh điều khiển) để giữ k ≈ 1."
    },
    {
      "t": "Nhiệm vụ 2: Giữ thanh điều khiển gần như rút hết (cắm không quá 10%). Chỉ bằng cách giảm chất làm chậm, hãy làm phản ứng tắt dần (k nhỏ hơn 0,95).",
      "h": "Nước vừa là chất làm chậm; ít nước thì nơtron vẫn nhanh và ít gây phân hạch U-235. Cần giảm tới khoảng một nửa lượng nước hoặc hơn.",
      "d": "Dù thanh điều khiển rút ra, thiếu chất làm chậm thì k vẫn giảm xuống dưới 1.",
      "k": "Chất làm chậm (nước, nước nặng, graphit) làm nơtron nhanh sinh ra từ phân hạch chậm lại; nơtron chậm gây phân hạch U-235 dễ hơn nhiều. Thiếu chất làm chậm thì k giảm."
    },
    {
      "t": "Nhiệm vụ 3: Xuất phát từ lò đang tắt dần (thanh điều khiển cắm hết). Hãy kéo để phản ứng dây chuyền phát triển nhanh: mỗi thế hệ số nơtron tăng ít nhất 15% (k lớn hơn hoặc bằng 1,15). Nhìn các cột trên biểu đồ.",
      "h": "Cần rút thanh điều khiển ra gần hết và để nhiều nước trong lõi.",
      "d": "Các cột tăng nhanh theo cấp số nhân, vượt cả giới hạn của biểu đồ.",
      "k": "Khi k > 1, số nơtron tăng theo cấp số nhân (N_{n} = N_{0}k^{n}); nếu không có thanh điều khiển can thiệp thì phản ứng dây chuyền thành không kiểm soát được, như trong bom hạt nhân. Lò thật chỉ để k lớn hơn 1 chút trong thời gian ngắn khi tăng công suất, rồi cắm thanh điều khiển đưa k về 1."
    }
  ],
  "TF": [
    {
      "t": "Câu 1. Xét phản ứng dây chuyền phân hạch trong lò phản ứng hạt nhân với hệ số nhân nơtron k:",
      "s": [
        {
          "t": "Nếu k nhỏ hơn 1 thì số nơtron giảm dần qua các thế hệ và phản ứng dây chuyền tắt dần.",
          "v": true,
          "e": "Đúng: mỗi thế hệ có k lần số nơtron của thế hệ trước, nhỏ hơn 1 lần nên giảm dần rồi tắt."
        },
        {
          "t": "Khi k = 1, phản ứng dây chuyền dừng hẳn vì mỗi thế hệ không có thêm nơtron nào.",
          "v": false,
          "e": "Sai: k = 1 nghĩa là số nơtron mỗi thế hệ không đổi (mỗi nơtron sinh ra đúng một nơtron kế tiếp), phản ứng tự duy trì ổn định. Đây là chế độ làm việc bình thường của lò."
        },
        {
          "t": "Rút các thanh điều khiển ra khỏi lõi thì k tăng, vì có ít nơtron bị hấp thụ hơn.",
          "v": true,
          "e": "Đúng: thanh điều khiển (bo, cađimi) hấp thụ nơtron; rút ra thì nhiều nơtron hơn còn lại để gây phân hạch."
        },
        {
          "t": "Chất làm chậm trong lò (nước, graphit) có tác dụng chính là hấp thụ nơtron để giảm công suất lò.",
          "v": false,
          "e": "Sai: chất làm chậm làm nơtron nhanh mất động năng sau các va chạm thành nơtron chậm, dễ gây phân hạch U-235. Việc hấp thụ nơtron để giảm công suất là của thanh điều khiển."
        }
      ]
    },
    {
      "t": "Câu 2. Về phản ứng nhiệt hạch, nhà máy điện hạt nhân và an toàn phóng xạ:",
      "s": [
        {
          "t": "Phản ứng tổng hợp hạt nhân xảy ra dễ ở nhiệt độ phòng vì hạt nhân nhẹ có điện tích nhỏ.",
          "v": false,
          "e": "Sai: hạt nhân nhẹ vẫn mang điện dương và đẩy nhau. Phải có nhiệt độ cỡ hàng chục triệu độ trở lên để chúng đủ động năng lại gần nhau."
        },
        {
          "t": "Phản ứng ^{2}_{1}H + ^{3}_{1}H → ^{4}_{2}He + ^{1}_{0}n toả khoảng 17,6 MeV; trên cùng khối lượng nhiên liệu, năng lượng này lớn hơn của phân hạch U-235.",
          "v": true,
          "e": "Đúng: 17,6/5 ≈ 3,5 MeV cho mỗi đơn vị số khối, còn phân hạch 200/235 ≈ 0,85 MeV, nên nhiệt hạch gấp khoảng 4 lần."
        },
        {
          "t": "Đồng vị phóng xạ được dùng trong y học: I-131 để điều trị bệnh tuyến giáp, tia γ của Co-60 để xạ trị ung thư.",
          "v": true,
          "e": "Đúng: iốt tập trung ở tuyến giáp nên I-131 chiếu xạ tại chỗ; chùm tia γ của Co-60 được tập trung vào khối u."
        },
        {
          "t": "Chỉ cần che nguồn tia γ bằng một tấm nhựa mỏng là người đứng gần đã an toàn.",
          "v": false,
          "e": "Sai: tia γ xuyên rất sâu, cần lớp chì hoặc bê tông dày; ngoài ra còn phải rút ngắn thời gian và tăng khoảng cách."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Bẫy 1: “Nhà máy điện hạt nhân có thể nổ như bom hạt nhân.”",
      "w": "Nghe cùng chữ “hạt nhân” nên dễ đánh đồng hai thứ.",
      "f": "Nhiên liệu lò điện chỉ chứa khoảng 3–5% U-235, thanh điều khiển luôn giữ k ≈ 1, nên không thể nổ kiểu bom. Điều cần đề phòng là sự cố nhiệt (mất làm mát làm nóng chảy lõi) và rò rỉ phóng xạ, nên lò có nhiều lớp bảo vệ."
    },
    {
      "t": "Bẫy 2: “Thanh điều khiển làm nơtron chậm lại.”",
      "w": "Nhầm thanh điều khiển với chất làm chậm vì cả hai đều đặt trong lõi lò.",
      "f": "Thanh điều khiển (bo, cađimi) hấp thụ nơtron để giảm k. Chất làm chậm (nước, graphit) làm nơtron nhanh chậm lại bằng va chạm để dễ gây phân hạch U-235, tức là giúp duy trì phản ứng."
    },
    {
      "t": "Bẫy 3: “Cắm hết thanh điều khiển thì lò nguội ngay, không cần làm mát nữa.”",
      "w": "Tưởng phản ứng dừng thì nhiệt cũng hết.",
      "f": "Cắm thanh làm k nhỏ hơn 1, phản ứng dây chuyền dừng. Nhưng các sản phẩm phân hạch vẫn phóng xạ và toả nhiệt (nhiệt dư, ban đầu cỡ vài phần trăm công suất cũ), nên lò vẫn phải được làm mát trong nhiều ngày."
    },
    {
      "t": "Bẫy 4: “Thực phẩm chiếu xạ bằng tia γ sẽ trở nên có tính phóng xạ.”",
      "w": "Nghĩ rằng bị phóng xạ “chiếu vào” là nhiễm phóng xạ.",
      "f": "Tia γ của nguồn như Co-60 chỉ truyền năng lượng để diệt vi khuẩn, côn trùng, không biến các hạt nhân trong thực phẩm thành hạt nhân phóng xạ. Thực phẩm chiếu xạ đúng quy định không phát ra phóng xạ."
    }
  ],
  "MORE": [
    "Urani tự nhiên chỉ chứa khoảng 0,72% U-235 (phần còn lại hầu hết là U-238). Nhiên liệu cho lò nước nhẹ thường được làm giàu đến khoảng 3–5% U-235.",
    "Mỗi phân hạch U-235 toả khoảng 200 MeV, nên 1 kg U-235 phân hạch hết toả khoảng 8,2×10^{13} J. Với nhiệt lượng cháy của than đá cỡ 2,9×10^{7} J/kg, lượng năng lượng ấy tương đương đốt khoảng 2800 tấn than. Nhà máy điện công suất 1000 MW (hiệu suất khoảng 33%) tiêu thụ cỡ 3 kg U-235 mỗi ngày.",
    "Việt Nam có lò phản ứng hạt nhân nghiên cứu ở Đà Lạt (công suất 500 kW), hoạt động trở lại từ năm 1984, dùng để sản xuất đồng vị phóng xạ, phân tích kích hoạt nơtron và nghiên cứu.",
    "Trong lò thật, một phần nhỏ nơtron phân hạch (cỡ 0,65% với U-235) là nơtron trễ, xuất hiện chậm hơn vài giây. Nhờ đó việc điều khiển k quanh giá trị 1 đủ chậm để thanh điều khiển kịp tác dụng.",
    "Năng lượng nhiệt hạch là nguồn năng lượng của Mặt Trời. Trên Trái Đất, người ta đang nghiên cứu thiết bị giam giữ plasma để thu năng lượng nhiệt hạch có điều khiển; hiện chưa có nhà máy điện nhiệt hạch thương mại."
  ]
};
