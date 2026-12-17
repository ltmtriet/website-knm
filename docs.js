/* Hai trang tài liệu: #/hop-dong và #/ke-hoach. Sửa nội dung ngay tại đây. */
const tbl = (head, rows, cls = "") =>
  `<div class="doc-scroll"><table class="doc-table ${cls}"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const ul = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join("")}</ul>`;

const DOCS = {
  "hop-dong": {
    title: "Hợp đồng thành lập nhóm",
    sub: "Môn Thực hành kỹ năng mềm · Lớp 26C11 · Nhóm 5",
    html: () => `
    <h2>I. Danh sách thành viên</h2>
    ${tbl(["STT", "MSSV", "Họ tên", "Vai trò", "Tỷ lệ"], MEMBERS_CONTRACT.map((r, i) => [i + 1, ...r, "100%"]))}

    <h2>II. Vai trò chính</h2>
    <div class="doc-cards">
      <div><h3>Trưởng nhóm</h3>${ul(["Nghiên cứu yêu cầu, định hướng nội dung, phân công việc", "Lên kế hoạch và việc cần chuẩn bị cho mỗi buổi họp", "Ghi lại dặn dò và đánh giá của giảng viên", "Quyết định cuối cùng khi có nhiều ý kiến, chịu trách nhiệm về quyết định đó", "Bầu luân phiên, ưu tiên xung phong; nhiều người xung phong thì bỏ phiếu; không ai xung phong thì bốc ngẫu nhiên bằng đua vịt"])}</div>
      <div><h3>Phó nhóm</h3>${ul(["Lên timeline sau khi trưởng nhóm lên kế hoạch", "Nhắc cập nhật tiến độ định kỳ và nhắc thời gian làm bài tại lớp", "Cố định, có thể đổi nếu làm không tốt; tiêu chí: có trách nhiệm, quản lý thời gian tốt"])}</div>
      <div><h3>Thư ký</h3>${ul(["Ghi biên bản họp và đăng lên Drive chung", "Cố định; tiêu chí: muốn học cách ghi chép, tổng hợp, trình bày văn bản"])}</div>
    </div>
    <p class="muted">Cả ba vai trò đều phải nhận ít nhất một nhiệm vụ trong bài tập. Các thành viên còn lại có trách nhiệm như nhau trong việc hoàn thành bài.</p>

    <h2>III. Quy tắc làm việc nhóm</h2>
    <h3>1. Thái độ làm việc</h3>
    ${ul(["Tôn trọng nhau, tiếp thu ý kiến xây dựng, không ngắt lời.", "Trao đổi thẳng thắn, lịch sự, đúng trọng tâm; không im lặng rồi đổ lỗi.", "Góp ý phải kèm lý do và hướng cải thiện cụ thể.", "Chia việc công bằng, minh bạch, phù hợp năng lực; ghi nhận đúng đóng góp.", "<strong>Quiet hours 22:00–8:00:</strong> tin nhắn sau 22:00 xử lý từ 8:00 hôm sau; hạn chế @everyone, gắn thẻ hoặc đòi phản hồi tức thì trong khung giờ này.", "Có việc đột xuất thì báo vào nhóm Zalo ít nhất 6 giờ trước.", "Biểu quyết: mọi người đều phải bình chọn, tối thiểu 24 giờ, gia hạn tối đa 48 giờ; nêu ưu nhược điểm, không gây sức ép. Nhiều phiếu nhất thắng; hòa phiếu thì thảo luận và bỏ phiếu lại, vẫn hòa thì trưởng nhóm điều phối."])}
    <h3>2. Họp nhóm</h3>
    ${ul(["Họp qua kênh thoại Discord, giờ bắt đầu có thể đổi nếu cả nhóm biểu quyết đồng ý.", "Trước họp trưởng nhóm gửi <strong>prework</strong> (kết quả việc được giao, vướng mắc, đề xuất). Cần hoàn thành ít nhất 70% nhiệm vụ, làm tròn xuống (ví dụ 11 nhiệm vụ thì cần 7).", "Họp dài tối thiểu 1 tiếng, họp ngắn tối thiểu 15 phút.", "Tắt mic khi không phát biểu, hạn chế phát biểu qua chat trừ khi đã báo việc cá nhân.", "Vào sớm trong 5 phút, muộn nhất 2–3 phút. Vắng không phép là không vào họp và không báo trước ít nhất 1 tiếng."])}
    <h3>3. Cập nhật tiến độ</h3>
    ${ul(["Dự án 1–2 tháng: cập nhật 2 ngày/lần. Dự án từ 3 tháng: 7 ngày/lần, dùng bảng OPPM.", "Màu tiến độ: xanh lá là đúng tiến độ, vàng là chậm, đỏ là không thực hiện."])}
    <h3>4. Trao đổi thông tin và dữ liệu</h3>
    ${ul(["Thông báo và bàn luận chỉ trên một kênh Zalo.", "Họp online chỉ qua một kênh Discord.", "Tài liệu online chỉ lưu trong một thư mục Google Drive."])}

    <h2>IV. Thang điểm đóng góp</h2>
    <p>Mọi thành viên bắt đầu ở mức 100%. Điểm cộng và trừ được công khai, cập nhật vào Chủ nhật hằng tuần. Lỗi nhẹ chỉ nhắc ở lần đầu, từ lần hai mới trừ.</p>
    <h3>Điểm cộng</h3>
    ${tbl(["Tiêu chí", "Mỗi lần", "Tối đa", "Minh chứng"], [
      ["Vai trò trưởng nhóm", "+10%", "", "Điều phối, chịu trách nhiệm tổng thể"],
      ["Vai trò phó nhóm", "+5%", "", "Theo dõi tiến độ, nhắc deadline"],
      ["Vai trò thư ký", "+5%", "", "Ghi biên bản, báo cáo tiến độ"],
      ["Vào họp đúng giờ", "+5%", "+10%", "Bảng điểm danh"],
      ["Hoàn thành đúng hạn, đạt yêu cầu", "+5%", "+10%", "Checklist công việc"],
      ["Cập nhật tiến độ đầy đủ, trung thực", "+5%", "+15%", "Báo cáo tiến độ"],
      ["Đóng góp ý tưởng được ghi nhận", "+5%", "+15%", "Biên bản họp"]])}
    <h3>Điểm trừ</h3>
    ${tbl(["Nhóm", "Hành vi", "Trừ"], [
      ["Họp", "Trễ ≤ 15 phút (lỗi nhẹ)", "−5%/lần"], ["Họp", "Trễ > 15 phút (lỗi nhẹ)", "−10%/lần"],
      ["Họp", "Vắng có phép (báo trước 6 giờ)", "−5%/lần"], ["Họp", "Vắng không phép", "−15%/lần"],
      ["Họp", "Làm việc riêng, mất tập trung (bị nhắc 2 lần, trừ từ lần 3)", "−5%/buổi"],
      ["Họp", "Tham dự nhưng không đóng góp (lỗi nhẹ)", "−5%/buổi"],
      ["Công việc", "Không làm prework", "−5%/lần"], ["Công việc", "Prework sơ sài (lỗi nhẹ)", "−5%/lần"],
      ["Công việc", "Trễ deadline ≤ 24 giờ", "−10%/lần"], ["Công việc", "Trễ deadline > 24 giờ", "−15%/lần"],
      ["Công việc", "Không nộp sản phẩm, người khác làm thay", "−20%/lần"], ["Công việc", "Sản phẩm không đạt, phải làm lại", "−10%/lần"],
      ["Giao tiếp", "Không cập nhật tiến độ đúng hạn (lỗi nhẹ)", "−10%/lần"], ["Giao tiếp", "Cập nhật sai sự thật hoặc qua loa", "−10%/lần"],
      ["Giao tiếp", "Mất liên lạc trên 48 giờ giai đoạn nước rút, không báo", "−20%/lần"],
      ["Thái độ", "Thiếu tôn trọng, ngắt lời, công kích cá nhân", "−15%/lần"], ["Thái độ", "Đổ lỗi, gây xung đột kéo dài", "−15%/lần"],
      ["Thái độ", "Gian lận, sao chép, khai gian đóng góp", "−20%/lần"],
      ["Thái độ", "Tự ý bỏ nhóm hoặc lâu không đóng góp", "Báo giảng viên xử lý"]])}`
  },

  "ke-hoach": {
    title: "Kế hoạch thực hiện đồ án",
    sub: "Tuần 3 đến tuần 10 · Dự án Chiếc đồng hồ ngược · Lập ngày 22/10/2026",
    html: () => `
    <h2>Mục tiêu</h2>
    ${ul(["Video 7–10 phút, tiếng Việt. Kịch bản đúng 7 phút nên khi dựng phải chừa dư (tiêu đề, dòng chữ kết, bữa cơm cuối).", "Nộp đủ 5 phần: video 30%, báo cáo 30%, báo cáo tiến độ 20%, poster 10%, website 10%.", "Quay xong trong tuần 6 (2 buổi chính), nửa đầu tuần 7 dành quay bổ sung.", "Dùng đồ mượn và đồ có sẵn để chi phí gần như bằng không."])}

    <h2>Công việc theo tuần</h2>
    <p class="muted">Tuần 3–4 tiền kỳ, tuần 5 chuẩn bị, tuần 6 quay, tuần 7 quay bổ sung và dựng thô, tuần 8 hậu kỳ, tuần 9 hoàn thiện, tuần 10 kiểm tra và nộp.</p>
    ${tbl(["Tuần", "Công việc", "Phụ trách"], [
      ["3", "Họp chốt kịch bản Final; phân vai, xếp lịch quay; tạo thư mục Drive, rà hợp đồng nhóm", "Cả nhóm, Nam"],
      ["4", "Dựng khung báo cáo; học và tập thoại phân đoạn 1–5; mượn đạo cụ, trang phục; phác thảo poster (2 hướng)", "Nam, Trí, Triết, cả nhóm"],
      ["5", "Lập bảng kiểm đạo cụ; thiết kế poster bản chính; dựng khung website và đăng thông tin thành viên; viết phần Đặt vấn đề, Tóm tắt, Kịch bản", "An, Triết, Trí, Nam"],
      ["6", "Quay buổi 1 và buổi 2; xem lại cảnh quay, ghi danh sách cận còn thiếu; chốt cảnh cần quay lại", "Tài, Phúc, diễn viên, Nam"],
      ["7", "Quay bổ sung; dựng thô, kiểm tra thời lượng 7–10 phút; chốt poster; viết Kế hoạch, Phụ lục; thêm trang biên bản, quy tắc lên website", "Tài, Phúc, Khoa, An, Triết, Nam, Trí"],
      ["8", "Lồng âm thanh; chỉnh màu, thêm tiêu đề và dòng chữ kết; hoàn thiện báo cáo; đánh giá chéo thành viên", "Khoa, An, Nam, cả nhóm"],
      ["9", "Chiếu nội bộ, lấy góp ý bằng Google Form; sửa theo góp ý, xuất Final Cut; in poster và báo cáo; hoàn tất website", "Nam, Khoa, An, Triết, Trí"],
      ["10", "Kiểm tra toàn bộ bằng checklist; trình chiếu và nộp sản phẩm cho giảng viên", "Nam, cả nhóm"]])}

    <h2>Kế hoạch quay</h2>
    <p>Hai buổi chính trong tuần 6 (ở 2 ngày khác nhau) và một buổi dự phòng ở tuần 7, xếp theo ánh sáng trong ngày để khỏi quay lại.</p>
    ${tbl(["Buổi", "Cảnh", "Ánh sáng", "Địa điểm"], [
      ["1 (tuần 6)", "Phân đoạn 3: hành lang, phòng họp", "Ban ngày, đèn trắng", "Hành lang hoặc cầu thang, phòng khách nhà Trí"],
      ["1 (tuần 6)", "Phân đoạn 4: phòng họp", "Chiều muộn, nắng qua cửa sổ", "Phòng khách hoặc phòng ăn nhà Trí"],
      ["1 (tuần 6)", "Phân đoạn 1: văn phòng", "Chiều muộn, sau phân đoạn 4", "Phòng học nhà Trí"],
      ["2 (tuần 6)", "Phân đoạn 5: chạy về, hiên nhà", "Hoàng hôn, quay đầu buổi", "Hẻm gần nhà, sân và hiên nhà Trí"],
      ["2 (tuần 6)", "Phân đoạn 2: sạp đồng hồ", "Chạng vạng, đèn đường vừa bật", "Vỉa hè gần nhà (xin phép nếu cần)"],
      ["2 (tuần 6)", "Cảnh bếp cắt xen và bữa cơm cuối", "Buổi tối, đèn trong nhà", "Bếp nhà Trí"],
      ["3 (tuần 7)", "Quay bổ sung hoặc quay lại", "Theo cảnh", "Theo danh sách đã chốt"]])}
    <h3>Đạo cụ cần mượn xong trước tuần 6</h3>
    ${ul(["Galaxy Watch, 1 đồng hồ kim, 5–6 đồng hồ cũ cho sạp.", "Khăn đỏ, đèn bàn hoặc đèn pin, bìa cứng viết biển “Thời Gian”.", "Trang phục: sơ mi trắng, cà vạt, quần tây (Trí); gile hoặc áo khoác cũ (lão Nam); áo thun hoặc áo len cũ (ông Triết).", "Laptop, tài liệu in, tai nghe, áo len đan dở, cốc nước, hộp thuốc huyết áp rỗng."])}

    <h2>Kế hoạch tài chính</h2>
    <p>Chi phí chủ yếu là in poster, in và đóng báo cáo, đồ ăn ngày quay, lấy từ quỹ nhóm chia đều.</p>
    ${tbl(["Hạng mục", "Chi phí", "Nguồn"], [
      ["Đạo cụ, trang phục", "0", "Mượn người nhà"], ["Galaxy Watch, laptop, điện thoại quay", "0", "Có sẵn của thành viên"],
      ["Phần mềm (Watch Face Studio, Google Sites, Drive, dựng phim)", "0", "Tự cài"],
      ["Đồ ăn ngày quay, nồi cá bống kho tiêu", "Điền sau khi mua", "Quỹ nhóm"],
      ["In poster, in và đóng báo cáo", "Chờ báo giá (hỏi 2–3 tiệm trước tuần 8)", "Quỹ nhóm"],
      ["Đi lại, nước uống ngày quay", "Điền sau khi quay", "Quỹ nhóm"]])}

    <h2>Họp, báo cáo tiến độ và chia sẻ tài liệu</h2>
    ${ul(["Họp mỗi tuần ít nhất 1 buổi, thông báo trước 24 giờ qua nhóm chat, mỗi người nhắn xác nhận đã đọc.", "Mỗi buổi có biên bản họp (Biểu mẫu 2) và báo cáo tiến độ kèm minh chứng (Biểu mẫu 4). Nam tổng hợp thành một bản của nhóm.", "Minh chứng gồm ảnh buổi họp, ảnh buổi quay, bản nháp, link Drive.", "Drive do Nam làm chủ, mọi người xem và sửa được; tên file kèm số tuần và ngày."])}`
  }
};

const MEMBERS_CONTRACT = [
  ["26127010", "Trần Duy An", "Thành viên"], ["26127221", "Nguyễn Đăng Khoa", "Thành viên"],
  ["26127297", "Điền Nhật Nam", "Trưởng nhóm"], ["26127362", "Đoàn Nguyên Phúc", "Phó nhóm"],
  ["26127396", "Nguyễn Chí Tài", "Thư ký"], ["26127477", "Trương Đức Trí", "Thành viên"],
  ["26127479", "Lê Trần Minh Triết", "Thành viên"]
];

function renderDoc(id) {
  const d = DOCS[id];
  const other = id === "hop-dong" ? "ke-hoach" : "hop-dong";
  $("#member-detail").innerHTML = `
    <a class="back-link" href="#hoat-dong">Quay lại hoạt động nhóm</a>
    <div class="doc">
      <h1>${d.title}</h1>
      <p class="role">${d.sub}</p>
      ${d.html()}
      <p class="doc-next"><a href="#/${other}">Xem tiếp: ${DOCS[other].title}</a></p>
    </div>`;
  document.title = `${d.title} – Nhóm 5`;
}
