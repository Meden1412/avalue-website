export type ArticleSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  table?: { head: string[]; rows: string[][] };
};

export type ServiceArticle = {
  slug: string;
  service: string;
  title: string;
  summary: string;
  sections: ArticleSection[];
  references: string[];
};

export const ARTICLES_UPDATED = "26/12/2026";

const LUAT_GIA = "Luật Giá số 16/2023/QH15, được sửa đổi, bổ sung bởi Luật số 140/2025/QH15.";
const TT30 = "Thông tư 30/2024/TT-BTC: chuẩn mực về đạo đức nghề nghiệp, phạm vi công việc, cơ sở giá trị và hồ sơ thẩm định giá.";
const TT31 = "Thông tư 31/2024/TT-BTC: chuẩn mực về thu thập và phân tích thông tin về tài sản thẩm định giá.";
const TT32 = "Thông tư 32/2024/TT-BTC: chuẩn mực về cách tiếp cận từ thị trường, từ chi phí và từ thu nhập.";
const TT36 = "Thông tư 36/2024/TT-BTC: chuẩn mực về thẩm định giá doanh nghiệp.";
const TT42 = "Thông tư 42/2024/TT-BTC: chuẩn mực về thẩm định giá bất động sản.";

// Thứ tự trùng với services.items trong translations.ts
export const serviceArticles: ServiceArticle[] = [
  {
    slug: "tham-dinh-gia-bat-dong-san",
    service: "Thẩm định giá Bất động sản",
    title: "Thẩm định giá bất động sản: phương pháp, hồ sơ và thời hạn chứng thư",
    summary:
      "Cách thẩm định viên xác định giá trị nhà phố, căn hộ, đất nền và dự án, cùng danh sách giấy tờ khách hàng nên chuẩn bị trước ngày khảo sát.",
    sections: [
      {
        heading: "Khi nào cần chứng thư thẩm định giá bất động sản",
        paragraphs: [
          "Khách hàng thường cần chứng thư khi vay vốn, mua bán, góp vốn bằng nhà đất, chia tài sản hoặc xử lý nợ. Mỗi mục đích có thể dẫn đến một cơ sở giá trị khác nhau, nên mục đích phải được ghi rõ ngay trong hợp đồng.",
          "Theo Điều 55 Luật Giá, chứng thư và báo cáo chỉ có giá trị trong thời hạn hiệu lực, đúng mục đích và đúng tài sản đã ghi trong hợp đồng. Một chứng thư lập để vay ngân hàng vì thế không dùng lại được cho việc góp vốn.",
        ],
      },
      {
        heading: "Phương pháp áp dụng cho từng loại bất động sản",
        paragraphs: [
          "Thông tư 42/2024/TT-BTC cho phép dùng cách tiếp cận từ thị trường, từ chi phí, từ thu nhập hoặc kết hợp các cách này. Thẩm định viên chọn phương pháp theo loại tài sản và lượng dữ liệu thu thập được.",
        ],
        table: {
          head: ["Loại bất động sản", "Phương pháp thường dùng", "Dữ liệu chính"],
          rows: [
            ["Đất ở, nhà phố, căn hộ", "So sánh", "Giao dịch hoặc chào bán của tài sản tương tự"],
            ["Nhà xưởng, công trình trên đất", "Chi phí", "Suất đầu tư, đơn giá xây dựng, mức hao mòn"],
            ["Tòa nhà cho thuê, khách sạn", "Thu nhập", "Giá thuê, tỷ lệ lấp đầy, chi phí vận hành"],
            ["Đất dự án có tiềm năng phát triển", "Thặng dư", "Doanh thu và chi phí phát triển dự kiến"],
          ],
        },
      },
      {
        heading: "Tài sản so sánh được chọn thế nào",
        paragraphs: [
          "Phương pháp so sánh cần ít nhất 3 tài sản so sánh. Thời điểm giao dịch hoặc chào bán của các tài sản đó phải gần thời điểm thẩm định giá và không quá 24 tháng, theo Thông tư 32/2024/TT-BTC.",
          "Thẩm định viên điều chỉnh giá của từng tài sản so sánh theo các khác biệt đo được: vị trí, bề rộng đường, diện tích, hình dáng thửa đất, quy hoạch và tình trạng pháp lý. Giá rao bán thường cao hơn giá giao dịch, nên nguồn giá rao phải được kiểm tra qua điện thoại hoặc khảo sát trước khi đưa vào bảng tính.",
        ],
      },
      {
        heading: "Hồ sơ khách hàng cần chuẩn bị",
        list: [
          "Giấy chứng nhận quyền sử dụng đất, quyền sở hữu nhà ở và tài sản gắn liền với đất.",
          "Giấy phép xây dựng, bản vẽ hoàn công nếu công trình chưa được ghi nhận trên giấy chứng nhận.",
          "Hợp đồng mua bán, biên bản bàn giao với căn hộ chưa có giấy chứng nhận.",
          "Hợp đồng cho thuê đang còn hiệu lực với bất động sản tạo thu nhập.",
          "Quyết định giao đất, quy hoạch chi tiết 1/500 và hồ sơ nghĩa vụ tài chính với dự án.",
          "Tên, số điện thoại của người dẫn khảo sát.",
        ],
      },
      {
        heading: "Ba nguyên nhân làm hồ sơ chậm",
        list: [
          "Diện tích thực tế lệch với giấy chứng nhận mà chưa có bản đo vẽ hiện trạng.",
          "Tài sản nằm trong khu quy hoạch nhưng khách hàng chưa có văn bản cung cấp thông tin quy hoạch.",
          "Người đang ở hoặc đang thuê không cho vào khảo sát bên trong.",
        ],
      },
      {
        heading: "Phân biệt với giá đất của Nhà nước",
        paragraphs: [
          "Thông tư 42/2024/TT-BTC không áp dụng cho việc định giá đất theo pháp luật về đất đai. Bảng giá đất do địa phương ban hành phục vụ các nghĩa vụ mà Luật Đất đai quy định, còn chứng thư thẩm định giá ghi giá trị theo mục đích nêu trong hợp đồng. Hai con số có thể chênh lệch nhau.",
        ],
      },
    ],
    references: [LUAT_GIA, TT30, TT32, TT42],
  },
  {
    slug: "tham-dinh-gia-may-moc-thiet-bi",
    service: "Thẩm định giá Máy móc thiết bị",
    title: "Thẩm định giá máy móc thiết bị: tính hao mòn và chuẩn bị hồ sơ",
    summary:
      "Giá trị của một dây chuyền đã chạy nhiều năm phụ thuộc vào chi phí mua mới, ba loại hao mòn và khả năng bán lại trên thị trường.",
    sections: [
      {
        heading: "Tài sản thuộc nhóm này",
        paragraphs: [
          "Nhóm máy móc thiết bị gồm dây chuyền sản xuất, máy công cụ, thiết bị nâng hạ, trạm điện, xe tải, xe đầu kéo và tàu thuyền. Khách hàng thường cần thẩm định giá để thế chấp, mua sắm, thanh lý, góp vốn hoặc nhập khẩu thiết bị đã qua sử dụng.",
        ],
      },
      {
        heading: "Khảo sát hiện trạng ghi nhận những gì",
        list: [
          "Nhãn máy: hãng sản xuất, model, số sê-ri, năm và nước sản xuất, công suất.",
          "Tình trạng vận hành tại thời điểm khảo sát, số giờ chạy hoặc số km.",
          "Các bộ phận đã thay thế, đại tu và ngày thực hiện.",
          "Vị trí lắp đặt, mức độ gắn liền với nhà xưởng và khả năng tháo dỡ.",
        ],
        paragraphs: [
          "Ảnh nhãn máy là bằng chứng quan trọng nhất của hồ sơ. Khi nhãn đã mờ hoặc mất, khách hàng cần cung cấp hợp đồng, tờ khai hải quan hoặc tài liệu kỹ thuật để xác định đúng chủng loại.",
        ],
      },
      {
        heading: "Hai cách tính giá thường gặp",
        paragraphs: [
          "Cách thứ nhất là so sánh. Xe tải, máy xúc và máy công cụ phổ thông có thị trường mua bán máy cũ, nên thẩm định viên tìm ít nhất 3 tài sản tương tự rồi điều chỉnh theo năm sản xuất, công suất và tình trạng.",
          "Cách thứ hai là chi phí. Dây chuyền đặt hàng riêng hiếm khi có giao dịch để so sánh. Thẩm định viên lấy chi phí tạo ra tài sản thay thế hoặc tái tạo tại thời điểm thẩm định, sau đó trừ tổng giá trị hao mòn.",
        ],
      },
      {
        heading: "Ba loại hao mòn theo Thông tư 32/2024/TT-BTC",
        table: {
          head: ["Loại hao mòn", "Nguyên nhân", "Ví dụ"],
          rows: [
            ["Vật lý", "Thời gian và quá trình vận hành", "Trục chính mòn, khung gỉ, động cơ giảm công suất"],
            ["Chức năng", "Thiết kế hoặc công nghệ lạc hậu", "Máy tốn điện và nhân công hơn đời mới cùng công suất"],
            ["Ngoại biên", "Yếu tố kinh tế hoặc vị trí bên ngoài tài sản", "Sản phẩm đầu ra mất thị trường, nhà máy chạy dưới công suất"],
          ],
        },
        paragraphs: [
          "Tỷ lệ khấu hao kế toán khác với tỷ lệ hao mòn trong thẩm định giá. Một máy đã khấu hao hết trên sổ sách vẫn có giá trị nếu còn chạy tốt và có người mua.",
        ],
      },
      {
        heading: "Hồ sơ khách hàng cần chuẩn bị",
        list: [
          "Danh mục tài sản có tên, model, số lượng, năm sản xuất, năm đưa vào sử dụng.",
          "Hợp đồng mua bán, hóa đơn, biên bản nghiệm thu.",
          "Tờ khai hải quan, vận đơn, chứng nhận xuất xứ với thiết bị nhập khẩu.",
          "Đăng ký và giấy chứng nhận kiểm định với phương tiện vận tải, thiết bị có yêu cầu kiểm định an toàn.",
          "Nhật ký bảo dưỡng, hồ sơ sửa chữa lớn.",
        ],
      },
    ],
    references: [LUAT_GIA, TT30, TT31, TT32],
  },
  {
    slug: "tham-dinh-gia-tai-san-bao-dam",
    service: "Thẩm định giá Tài sản bảo đảm",
    title: "Thẩm định giá tài sản bảo đảm: những điểm ngân hàng và bên vay cần kiểm tra",
    summary:
      "Quy định về định giá tài sản bảo đảm trong Bộ luật Dân sự, các rủi ro cần nêu trong báo cáo và thời điểm nên định giá lại.",
    sections: [
      {
        heading: "Hai thời điểm cần xác định giá trị",
        paragraphs: [
          "Tài sản bảo đảm được định giá lần đầu khi ngân hàng xét cấp tín dụng. Kết quả là một trong các căn cứ để ngân hàng quyết định mức cho vay theo quy định nội bộ của mình.",
          "Lần thứ hai là khi xử lý tài sản để thu hồi nợ. Điều 306 Bộ luật Dân sự 2015 cho phép bên bảo đảm và bên nhận bảo đảm thỏa thuận giá hoặc định giá qua tổ chức định giá. Nếu hai bên không thỏa thuận được, tài sản phải được định giá qua tổ chức định giá.",
        ],
      },
      {
        heading: "Trách nhiệm của tổ chức định giá",
        paragraphs: [
          "Điều 306 yêu cầu việc định giá khách quan và phù hợp với giá thị trường. Tổ chức định giá phải bồi thường nếu có hành vi trái pháp luật gây thiệt hại cho một trong hai bên trong quá trình định giá.",
          "Thẩm định viên cần độc lập với cả người vay và cán bộ tín dụng. Bên vay và ngân hàng có quyền hỏi căn cứ của kết quả, nhưng không được yêu cầu một con số cho trước.",
        ],
      },
      {
        heading: "Những rủi ro báo cáo cần nêu rõ",
        list: [
          "Pháp lý: tranh chấp, kê biên, đồng sở hữu, đất thuê trả tiền hằng năm, công trình chưa hoàn công.",
          "Quy hoạch: đất thuộc diện thu hồi, chỉ giới mở đường, đất trong hành lang an toàn.",
          "Hiện trạng: tài sản khác với giấy tờ, có người thuê dài hạn hoặc người khác đang chiếm giữ.",
          "Thanh khoản: khu vực ít giao dịch, tài sản có giá trị lớn hoặc công năng quá đặc thù.",
          "Thị trường: giá biến động mạnh trong thời gian gần thời điểm thẩm định.",
        ],
      },
      {
        heading: "Giá trị thị trường và giá trị bắt buộc phải bán",
        paragraphs: [
          "Thông tư 30/2024/TT-BTC quy định nhiều cơ sở giá trị, trong đó có giá trị thị trường và giá trị bắt buộc phải bán. Khi tài sản phải bán trong thời gian ngắn hơn thời gian tiếp thị thông thường, số tiền thu được có thể thấp hơn giá trị thị trường.",
          "Ngân hàng nên ghi rõ cơ sở giá trị cần dùng trong yêu cầu thẩm định. Nếu cần cả hai mức giá để lập phương án xử lý nợ, yêu cầu này phải có ngay từ hợp đồng.",
        ],
      },
      {
        heading: "Khi nào nên định giá lại",
        paragraphs: [
          "Chứng thư có hiệu lực tối đa 6 tháng kể từ ngày phát hành, theo Thông tư 30/2024/TT-BTC. Trong thời gian vay, ngân hàng định giá lại theo chu kỳ của quy định nội bộ. Các sự kiện sau là lý do để định giá lại sớm hơn:",
        ],
        list: [
          "Tài sản bị cháy, hư hỏng hoặc thay đổi kết cấu.",
          "Quy hoạch khu vực thay đổi.",
          "Khoản vay được cơ cấu lại hoặc chuyển sang nhóm nợ xấu.",
          "Bên vay xin rút bớt, đổi hoặc bổ sung tài sản bảo đảm.",
        ],
      },
    ],
    references: [
      "Bộ luật Dân sự số 91/2015/QH13, Điều 306.",
      "Nghị định 21/2021/NĐ-CP về bảo đảm thực hiện nghĩa vụ.",
      LUAT_GIA,
      TT30,
    ],
  },
  {
    slug: "tham-dinh-gia-doanh-nghiep",
    service: "Thẩm định giá Doanh nghiệp",
    title: "Thẩm định giá doanh nghiệp theo Thông tư 36/2024/TT-BTC",
    summary:
      "Sáu phương pháp xác định giá trị doanh nghiệp, điều kiện dữ liệu của từng phương pháp và bộ tài liệu cần có trước khi bắt đầu.",
    sections: [
      {
        heading: "Các tình huống cần thẩm định giá doanh nghiệp",
        paragraphs: [
          "Giá trị doanh nghiệp được dùng khi mua bán cổ phần, chuyển nhượng phần vốn góp, gọi vốn, sáp nhập, thoái vốn hoặc giải quyết tranh chấp giữa các thành viên. Hợp đồng cần ghi rõ đối tượng thẩm định: toàn bộ doanh nghiệp, vốn chủ sở hữu hay một tỷ lệ cổ phần cụ thể.",
        ],
      },
      {
        heading: "Sáu phương pháp và điều kiện dữ liệu",
        table: {
          head: ["Cách tiếp cận", "Phương pháp", "Điều kiện chính"],
          rows: [
            ["Thị trường", "Tỷ số bình quân", "Ít nhất 3 doanh nghiệp so sánh"],
            ["Thị trường", "Giá giao dịch", "Ít nhất 3 giao dịch thành công của chính doanh nghiệp trong vòng 1 năm"],
            ["Chi phí", "Tài sản", "Xác định được giá trị từng tài sản và nợ phải trả"],
            ["Thu nhập", "Chiết khấu dòng tiền tự do của doanh nghiệp (FCFF)", "Dự báo dòng tiền tối thiểu 3 năm"],
            ["Thu nhập", "Chiết khấu dòng tiền tự do vốn chủ sở hữu (FCFE)", "Dự báo dòng tiền tối thiểu 3 năm"],
            ["Thu nhập", "Chiết khấu dòng cổ tức", "Dự báo được dòng cổ tức"],
          ],
        },
        paragraphs: [
          "Các tỷ số thị trường thường gặp gồm P/E, P/B, P/S và EV/EBITDA. Khi dùng từ hai phương pháp trở lên, giá trị vốn chủ sở hữu được tính bình quân gia quyền theo mức độ tin cậy của từng phương pháp.",
        ],
      },
      {
        heading: "Tài sản phi hoạt động",
        paragraphs: [
          "Tiền nhàn rỗi, khoản đầu tư tài chính ngắn hạn, khu đất chưa khai thác là những tài sản không tạo ra doanh thu của ngành kinh doanh chính. Với cách tiếp cận từ thu nhập, thẩm định viên tính riêng nhóm này rồi cộng vào giá trị của phần tài sản hoạt động.",
          "Phương pháp chiết khấu dòng cổ tức có một ngoại lệ: tiền mặt và tương đương tiền không được cộng thêm.",
        ],
      },
      {
        heading: "Ba giả định ảnh hưởng nhiều đến kết quả",
        list: [
          "Tốc độ tăng trưởng dài hạn sau giai đoạn dự báo.",
          "Chi phí vốn, trong đó có hệ số beta và cơ cấu nợ.",
          "Biên lợi nhuận và nhu cầu đầu tư tài sản cố định trong các năm dự báo.",
        ],
        paragraphs: [
          "Người đọc báo cáo nên yêu cầu bảng phân tích độ nhạy cho các giả định này. Bảng cho biết giá trị thay đổi bao nhiêu khi chi phí vốn tăng hoặc giảm 1 điểm phần trăm.",
        ],
      },
      {
        heading: "Tài liệu doanh nghiệp cần cung cấp",
        list: [
          "Đăng ký doanh nghiệp, điều lệ, danh sách cổ đông hoặc thành viên góp vốn.",
          "Báo cáo tài chính các năm gần nhất, ưu tiên bản đã kiểm toán hoặc soát xét.",
          "Kế hoạch kinh doanh, hợp đồng lớn đang thực hiện, danh sách khách hàng chính.",
          "Danh mục tài sản cố định, bất động sản, tài sản vô hình.",
          "Hợp đồng vay, bảo lãnh, các khoản nợ tiềm tàng và tranh chấp.",
          "Các giao dịch chuyển nhượng vốn trong 12 tháng gần nhất.",
        ],
        paragraphs: [
          "Nếu số liệu chưa được kiểm toán, hạn chế này phải được nêu trong báo cáo và chứng thư theo Thông tư 36/2024/TT-BTC.",
        ],
      },
    ],
    references: [LUAT_GIA, TT30, TT32, TT36],
  },
  {
    slug: "tu-van-gia-tri-tai-san",
    service: "Tư vấn giá trị tài sản",
    title: "Tư vấn giá trị tài sản: giữ, bán, cho thuê hay đầu tư thêm",
    summary:
      "Cách phân loại một danh mục tài sản và so sánh các phương án bằng số liệu, trước khi doanh nghiệp quyết định bán hoặc đầu tư.",
    sections: [
      {
        heading: "Tư vấn khác với chứng thư ở điểm nào",
        paragraphs: [
          "Chứng thư thẩm định giá ghi giá trị của tài sản tại một thời điểm, cho một mục đích đã xác định. Tư vấn giá trị trả lời câu hỏi của chủ tài sản: nên làm gì với tài sản đó và mỗi phương án đem lại bao nhiêu tiền.",
          "Báo cáo tư vấn phục vụ quyết định nội bộ. Khi giao dịch hoặc thủ tục yêu cầu chứng thư, khách hàng cần ký hợp đồng thẩm định giá riêng.",
        ],
      },
      {
        heading: "Bước 1: lập danh mục và phân nhóm",
        paragraphs: [
          "Mỗi tài sản cần có tối thiểu năm thông tin: vị trí, tình trạng pháp lý, giá trị ước tính, thu nhập hằng năm và chi phí nắm giữ. Từ bảng này, tài sản được chia thành bốn nhóm.",
        ],
        table: {
          head: ["Nhóm", "Đặc điểm", "Hướng xử lý thường xét đến"],
          rows: [
            ["Đang dùng cho hoạt động chính", "Khó thay thế, gắn với sản xuất", "Giữ, bảo trì theo kế hoạch"],
            ["Đang tạo thu nhập", "Có hợp đồng thuê", "So giá thuê với thị trường, đàm phán lại khi gia hạn"],
            ["Khai thác dưới tiềm năng", "Bỏ trống hoặc công năng chưa phù hợp", "Cải tạo, đổi công năng, hợp tác khai thác"],
            ["Không còn nhu cầu", "Tốn chi phí nắm giữ", "Bán, hoán đổi hoặc góp vốn"],
          ],
        },
      },
      {
        heading: "Bước 2: so sánh các phương án",
        paragraphs: [
          "Các phương án được đưa về cùng một thước đo là giá trị hiện tại của dòng tiền. Ví dụ, một tòa nhà văn phòng bỏ trống có ba phương án: bán ngay, cho thuê nguyên trạng, hoặc cải tạo rồi cho thuê. Mỗi phương án có dòng tiền, thời gian và rủi ro riêng.",
          "Chi phí nắm giữ hay bị bỏ sót. Các khoản thường gặp là thuế đất, tiền thuê đất, bảo vệ, bảo trì, bảo hiểm và lãi vay.",
        ],
      },
      {
        heading: "Bước 3: xử lý vướng mắc trước khi bán",
        list: [
          "Hoàn tất hoàn công, cập nhật tài sản trên giấy chứng nhận.",
          "Rà soát hợp đồng thuê: thời hạn còn lại, điều khoản chấm dứt, tiền đặt cọc.",
          "Xin thông tin quy hoạch bằng văn bản.",
          "Giải chấp hoặc thống nhất với ngân hàng về phương thức thanh toán.",
        ],
        paragraphs: [
          "Người mua thường trừ giá cho mỗi vướng mắc pháp lý còn lại. Chủ tài sản nên so mức giảm giá đó với chi phí và thời gian tự xử lý.",
        ],
      },
      {
        heading: "Câu hỏi nên chuẩn bị cho buổi làm việc đầu tiên",
        list: [
          "Doanh nghiệp cần tiền vào thời điểm nào và cần bao nhiêu?",
          "Tài sản nào đang thế chấp và dư nợ còn lại là bao nhiêu?",
          "Ai có quyền quyết định bán, cho thuê hoặc đầu tư thêm?",
          "Mức giá thấp nhất chủ tài sản chấp nhận dựa trên căn cứ nào?",
        ],
      },
    ],
    references: [LUAT_GIA, TT30, TT32],
  },
  {
    slug: "ra-soat-kiem-soat-chat-luong",
    service: "Rà soát & Kiểm soát chất lượng",
    title: "Rà soát chứng thư thẩm định giá: những lỗi cần tìm trước khi sử dụng",
    summary:
      "Danh sách kiểm tra về chữ ký, thời hạn, dữ liệu so sánh và phép tính, dành cho ngân hàng, doanh nghiệp và người đọc báo cáo.",
    sections: [
      {
        heading: "Vì sao người dùng chứng thư cần tự kiểm tra",
        paragraphs: [
          "Luật Giá quy định trách nhiệm cho cả khách hàng. Điều 7 cấm khách hàng cung cấp thông tin sai lệch về tài sản và cấm dùng chứng thư đã hết hiệu lực hoặc sai mục đích. Vì vậy ngày phát hành, thời hạn và mục đích là ba mục phải đọc đầu tiên.",
        ],
      },
      {
        heading: "Kiểm tra hình thức",
        list: [
          "Chứng thư có chữ ký, số thẻ của thẩm định viên, chữ ký của người đại diện theo pháp luật hoặc người đứng đầu chi nhánh, và dấu của doanh nghiệp.",
          "Báo cáo thẩm định giá đi kèm chứng thư. Theo Điều 55 Luật Giá, hai văn bản này không tách rời nhau.",
          "Thời hạn hiệu lực được ghi rõ và không quá 6 tháng kể từ ngày phát hành.",
          "Tên tài sản, diện tích, số lượng, số giấy chứng nhận khớp giữa hợp đồng, báo cáo và chứng thư.",
          "Người ký thay phải có văn bản ủy quyền và là thẩm định viên tại doanh nghiệp.",
        ],
      },
      {
        heading: "Kiểm tra nội dung",
        table: {
          head: ["Mục", "Câu hỏi kiểm tra", "Dấu hiệu cần làm rõ"],
          rows: [
            ["Cơ sở giá trị", "Có phù hợp với mục đích thẩm định?", "Mục đích xử lý nợ nhưng không giải thích cơ sở giá trị"],
            ["Tài sản so sánh", "Có đủ 3 tài sản, còn trong 24 tháng?", "Không có nguồn, số điện thoại hoặc ảnh"],
            ["Tỷ lệ điều chỉnh", "Có căn cứ cho từng yếu tố?", "Điều chỉnh lớn nhưng không giải thích"],
            ["Phương pháp", "Có nêu lý do chọn và lý do loại?", "Chỉ có một phương pháp, không nói vì sao"],
            ["Hạn chế", "Có nêu phần chưa kiểm tra được?", "Không khảo sát bên trong nhưng báo cáo không ghi"],
          ],
        },
      },
      {
        heading: "Lỗi tính toán thường gặp",
        list: [
          "Nhầm đơn vị giữa triệu đồng/m² và đồng/m².",
          "Dùng diện tích xây dựng thay cho diện tích sàn.",
          "Cộng trùng giá trị công trình đã nằm trong giá đất của tài sản so sánh.",
          "Số tiền bằng số khác số tiền bằng chữ.",
          "Sao chép báo cáo cũ và còn sót địa chỉ, tên khách hàng hoặc ngày của hồ sơ trước.",
        ],
      },
      {
        heading: "Quy trình rà soát nên có ít nhất hai người",
        paragraphs: [
          "Người lập báo cáo khó tự nhìn ra lỗi của mình. Bước kiểm soát cần giao cho một người khác, có danh sách kiểm tra bằng văn bản và quyền trả lại hồ sơ. Mỗi lần trả lại cần ghi lý do, để doanh nghiệp thống kê được lỗi nào lặp lại nhiều nhất.",
        ],
      },
      {
        heading: "Khi phát hiện sai sót",
        paragraphs: [
          "Người dùng nên gửi câu hỏi bằng văn bản cho đơn vị phát hành và tạm dừng việc dùng chứng thư cho đến khi có trả lời. Điều 56 Luật Giá cho khách hàng quyền yêu cầu thay thẩm định viên khi có căn cứ vi phạm và quyền đòi bồi thường thiệt hại.",
        ],
      },
    ],
    references: [LUAT_GIA, TT30, TT32],
  },
  {
    slug: "phan-tich-thi-truong",
    service: "Phân tích thị trường",
    title: "Phân tích thị trường bất động sản: đọc dữ liệu giá cho đúng",
    summary:
      "Nguồn dữ liệu, cách làm sạch và các chỉ số nên theo dõi khi dùng báo cáo giá theo khu vực để ra quyết định.",
    sections: [
      {
        heading: "Báo cáo cần trả lời câu hỏi cụ thể",
        paragraphs: [
          "Một báo cáo thị trường dùng được phải bắt đầu từ câu hỏi: giá đất ở mặt tiền tại phường A thay đổi bao nhiêu trong 12 tháng, hoặc giá thuê kho ở xã B đang ở mức nào. Phạm vi địa lý, loại tài sản và khoảng thời gian phải được chốt trước khi thu thập số liệu.",
        ],
      },
      {
        heading: "Các nguồn dữ liệu và giới hạn của chúng",
        table: {
          head: ["Nguồn", "Ưu điểm", "Giới hạn"],
          rows: [
            ["Tin rao bán", "Nhiều, cập nhật nhanh", "Là giá chào, có tin trùng và tin ảo"],
            ["Giao dịch đã xác minh", "Gần giá thị trường nhất", "Số lượng ít, mất công kiểm chứng"],
            ["Giá trên hợp đồng công chứng", "Có văn bản", "Có thể khác giá thanh toán thực tế"],
            ["Kết quả đấu giá", "Công khai, có biên bản", "Chịu ảnh hưởng của điều kiện từng phiên"],
            ["Bảng giá đất địa phương", "Đầy đủ theo tuyến đường", "Phục vụ quản lý đất đai, có thể khác giá giao dịch"],
          ],
        },
      },
      {
        heading: "Làm sạch dữ liệu trước khi tính",
        list: [
          "Gộp các tin rao cùng một tài sản, chỉ giữ bản mới nhất.",
          "Loại tin thiếu diện tích hoặc vị trí.",
          "Tách riêng đất ở, đất nông nghiệp, nhà trong hẻm và nhà mặt tiền.",
          "Quy về cùng một đơn vị giá trên mét vuông.",
          "Kiểm tra lại các giá trị quá cao hoặc quá thấp, sau đó mới quyết định giữ hay loại.",
        ],
      },
      {
        heading: "Dùng trung vị cho khu vực ít giao dịch",
        paragraphs: [
          "Giá trung bình dễ bị kéo lệch bởi một vài tài sản đắt. Giả sử năm lô đất có giá 40, 42, 45, 47 và 126 triệu đồng/m². Trung bình là 60 triệu đồng/m², trong khi trung vị là 45 triệu đồng/m². Con số 45 mô tả khu vực này sát hơn.",
          "Báo cáo nên ghi kèm số mẫu. Mức tăng 10% tính từ 4 giao dịch có độ tin cậy thấp hơn nhiều so với mức tăng tính từ 200 giao dịch.",
        ],
      },
      {
        heading: "Chỉ số nên theo dõi",
        list: [
          "Giá trung vị theo từng loại tài sản và từng tuyến đường.",
          "Khoảng cách giữa giá chào và giá chốt.",
          "Thời gian rao bán trước khi có giao dịch.",
          "Số lượng tin rao mới và số giao dịch trong tháng.",
          "Tỷ suất cho thuê: tiền thuê cả năm chia cho giá trị tài sản.",
        ],
      },
      {
        heading: "Ai dùng báo cáo thị trường",
        paragraphs: [
          "Ngân hàng dùng số liệu khu vực để rà soát danh mục tài sản bảo đảm. Nhà đầu tư dùng để chọn thời điểm và mức giá mua. Doanh nghiệp dùng khi đàm phán lại hợp đồng thuê mặt bằng. Báo cáo thị trường không thay cho chứng thư khi giao dịch yêu cầu giá trị của một tài sản cụ thể.",
        ],
      },
    ],
    references: [TT31, TT32, TT42],
  },
  {
    slug: "giai-phap-cong-nghe-tham-dinh-gia",
    service: "Giải pháp công nghệ",
    title: "Công nghệ trong thẩm định giá: phần nào giao cho máy, phần nào do thẩm định viên",
    summary:
      "Cách phần mềm hỗ trợ quản lý hồ sơ, ảnh khảo sát, dữ liệu giá và kiểm tra lỗi, cùng ranh giới trách nhiệm của người ký chứng thư.",
    sections: [
      {
        heading: "Bốn khâu phù hợp để số hóa",
        table: {
          head: ["Khâu", "Phần mềm làm", "Người làm"],
          rows: [
            ["Tiếp nhận", "Cấp mã hồ sơ, kiểm tra giấy tờ còn thiếu", "Xác định mục đích và phạm vi công việc"],
            ["Khảo sát", "Gắn thời gian, tọa độ, mã hồ sơ vào ảnh", "Quan sát, đánh giá hiện trạng"],
            ["Phân tích", "Gợi ý tài sản so sánh, tính bảng điều chỉnh", "Chọn dữ liệu, quyết định tỷ lệ điều chỉnh"],
            ["Kiểm soát", "Dò sai lệch số liệu giữa các văn bản", "Kết luận giá trị, ký và chịu trách nhiệm"],
          ],
        },
      },
      {
        heading: "Quản lý hồ sơ và thời hạn",
        paragraphs: [
          "Mỗi hồ sơ cần một mã duy nhất, một người phụ trách và một thời hạn trả kết quả. Khi các mốc này nằm trên cùng hệ thống, quản lý thấy được hồ sơ nào sắp trễ và đang chờ ai. Bảng theo dõi trên giấy hoặc tin nhắn không làm được việc này khi có hàng chục hồ sơ cùng lúc.",
        ],
      },
      {
        heading: "Ảnh khảo sát có tọa độ",
        paragraphs: [
          "Avalue có ứng dụng CameraMark để ghi thời gian, vị trí GPS và mã hồ sơ lên ảnh khảo sát. Người kiểm soát đối chiếu được ảnh với vị trí tài sản và ngày khảo sát ghi trong báo cáo.",
          "Sai số GPS có thể lên đến nhiều mét ở khu nhà cao tầng hoặc trong hẻm nhỏ. Tọa độ trên ảnh vì vậy cần đối chiếu thêm với bản đồ thửa đất và giấy chứng nhận.",
        ],
      },
      {
        heading: "AI kiểm tra được gì",
        list: [
          "Diện tích trong báo cáo khác với giấy chứng nhận.",
          "Tổng tiền không khớp với đơn giá nhân diện tích.",
          "Số tiền bằng chữ khác số tiền bằng số.",
          "Ngày khảo sát sau ngày phát hành chứng thư.",
          "Tài sản so sánh nằm quá xa hoặc quá thời hạn 24 tháng.",
        ],
        paragraphs: [
          "AI cũng có thể đọc sai ảnh chụp giấy tờ hoặc đưa ra lý do nghe hợp lý nhưng không có căn cứ. Mọi cảnh báo và gợi ý đều cần người kiểm tra lại với tài liệu gốc.",
        ],
      },
      {
        heading: "Ranh giới trách nhiệm",
        paragraphs: [
          "Luật Giá yêu cầu chứng thư có chữ ký của thẩm định viên và của người đại diện theo pháp luật hoặc người đứng đầu chi nhánh. Phần mềm không ký thay được và không chịu trách nhiệm về kết quả.",
          "Một mức giá do mô hình tự động đưa ra là số liệu tham khảo. Nó chưa phải kết quả thẩm định giá theo Luật Giá.",
        ],
      },
      {
        heading: "Câu hỏi trước khi chọn giải pháp",
        list: [
          "Dữ liệu khách hàng được lưu ở đâu và ai được xem?",
          "Hệ thống có lưu lịch sử sửa đổi của từng hồ sơ không?",
          "Có xuất được toàn bộ dữ liệu khi đổi nhà cung cấp không?",
          "Nhân viên khảo sát có dùng được khi mất kết nối mạng không?",
        ],
      },
    ],
    references: [LUAT_GIA, TT30, TT31, TT32],
  },
];

export const articleHref = (slug: string) => `/dich-vu/${slug}`;
