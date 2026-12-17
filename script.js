/* =========================================================
   1. CẤU HÌNH: chỉ cần sửa phần này khi có link / nội dung mới
   ========================================================= */
const LINKS = {
  video: "https://youtu.be/RoE_K8cVBJk",        // link YouTube, ví dụ "https://www.youtube.com/watch?v=xxxx"
  videoFile: "",    // hoặc file video đặt trong thư mục web, ví dụ "video/phim.mp4"
  foundingDoc: ""   // biên bản thành lập nhóm
};

// Ảnh thành viên: đặt vào images/members/<id>.jpg (ví dụ images/members/nam.jpg)
const MEMBERS = [
  {
    id: "nam", name: "Điền Nhật Nam", mssv: "26127297", email: "dnnam2602@clc.fitus.edu.vn",
    role: "Trưởng nhóm", leader: true,
    tasks: ["Điều phối nhóm, chủ trì họp, nộp sản phẩm", "Chủ thư mục Google Drive", "Dựng khung và tổng hợp cuốn báo cáo", "Đóng vai lão Nam"],
    bio: "" // TODO: vài câu giới thiệu bản thân
  },
  {
    id: "tai", name: "Nguyễn Chí Tài", mssv: "26127396", email: "nctai2616@clc.fitus.edu.vn",
    role: "Quay phim",
    tasks: ["Quay 2 buổi chính và buổi quay bổ sung", "Ghi danh sách cảnh cận còn thiếu sau mỗi buổi"],
    bio: ""
  },
  {
    id: "phuc", name: "Đoàn Nguyên Phúc", mssv: "26127362", email: "dnphuc2631@clc.fitus.edu.vn",
    role: "Quay phim",
    tasks: ["Quay 2 buổi chính và buổi quay bổ sung", "Đối chiếu, chốt danh sách cảnh quay lại"],
    bio: ""
  },
  {
    id: "khoa", name: "Nguyễn Đăng Khoa", mssv: "26127221", email: "ndkhoa2633@clc.fitus.edu.vn",
    role: "Dựng phim",
    tasks: ["Dựng thô theo kịch bản", "Lồng âm thanh, chỉnh màu", "Xuất bản Final"],
    bio: ""
  },
  {
    id: "an", name: "Trần Duy An", mssv: "26127010", email: "tdan2632@clc.fitus.edu.vn",
    role: "Dựng phim",
    tasks: ["Dựng thô, âm thanh, chỉnh màu", "Lập bảng kiểm đạo cụ cho từng buổi quay"],
    bio: ""
  },
  {
    id: "tri", name: "Trương Đức Trí", mssv: "26127477", email: "tdtri2616@clc.fitus.edu.vn",
    role: "Diễn viên – vai Trí",
    tasks: ["Đóng vai chính Trí", "Làm website nhóm"],
    bio: ""
  },
  {
    id: "triet", name: "Lê Trần Minh Triết", mssv: "26127479", email: "ltmtriet2630@clc.fitus.edu.vn",
    role: "Diễn viên – vai ông Triết",
    tasks: ["Đóng vai ông Triết (bố của Trí)", "Thiết kế poster"],
    bio: ""
  }
];

const SCENES = [
  { title: "Áp lực và sự bận rộn", desc: "Trí gắt với bố, đồng hồ cơ dừng hẳn." },
  { title: "Chuyến ghé thăm bất ngờ", desc: "Lão Nam cho mượn chiếc đồng hồ lạ." },
  { title: "Sự thật về mặt kính", desc: "Con số chỉ chạy ngược khi bố gọi." },
  { title: "Bước ngoặt và lựa chọn", desc: "Tin bố ngất, Trí rời buổi bổ nhiệm." },
  { title: "Trở về đúng lúc", desc: "Trí ôm bố, con số hóa thành ∞." }
];

/* =========================================================
   2. HÀM TIỆN ÍCH
   ========================================================= */
const $ = (sel) => document.querySelector(sel);

// Chữ cái đầu của tên (dùng khi chưa có ảnh): "Điền Nhật Nam" -> "N"
const initial = (name) => name.trim().split(/\s+/).pop()[0];

// Ảnh đại diện; nếu chưa có file ảnh thì hiện chữ cái đầu
function avatarHTML(m, extraClass = "") {
  return `<span class="avatar ${extraClass}">
    <img src="images/members/${m.id}.${m.ext || 'jpg'}" alt="${m.name}"
         onerror="this.replaceWith(document.createTextNode('${initial(m.name)}'))">
  </span>`;
}

function badgeHTML(m) {
  return `<div class="badge">
    <div class="badge-top"><span class="logo" aria-hidden="true"><span class="hand"></span></span> NHÓM 5</div>
    ${avatarHTML(m)}
    <p class="badge-name">${m.name}</p>
    <p class="badge-role">${m.role}</p>
    <p class="badge-id">MSSV ${m.mssv}</p>
  </div>`;
}

/* =========================================================
   3. VẼ NỘI DUNG
   ========================================================= */
function renderTimeline() {
  $("#timeline").innerHTML = SCENES
    .map((s) => `<li><strong>${s.title}</strong><span>${s.desc}</span></li>`)
    .join("");
}

function renderMembers() {
  $("#member-grid").innerHTML = MEMBERS.map((m) => `
    <a class="member-card${m.leader ? " is-leader" : ""}" href="#/thanh-vien/${m.id}">
      ${avatarHTML(m)}
      <div>
        <h3>${m.name}</h3>
        <p>${m.role}</p>
      </div>
    </a>`).join("");

  // Thẻ đeo mẫu ở mục Logo & thẻ đeo: lấy trưởng nhóm
  $("#badge-sample").innerHTML = badgeHTML(MEMBERS[0]) +
    `<p class="muted">Mỗi thành viên có thẻ riêng ở trang cá nhân.</p>`;
}

function renderMemberDetail(id) {
  const m = MEMBERS.find((x) => x.id === id);
  if (!m) { location.hash = "#thanh-vien"; return; }

  $("#member-detail").innerHTML = `
    <a class="back-link" href="#thanh-vien">Quay lại danh sách</a>
    <div class="profile">
      ${avatarHTML(m, "avatar-lg")}
      <div>
        <h1>${m.name}</h1>
        <p class="role">${m.role}</p>
        <table class="info-table">
          <tr><td>MSSV</td><td>${m.mssv}</td></tr>
          <tr><td>Email</td><td><a href="mailto:${m.email}">${m.email}</a></td></tr>
        </table>
        <h3>Phụ trách trong đồ án</h3>
        <ul>${m.tasks.map((t) => `<li>${t}</li>`).join("")}</ul>
        <h3>Giới thiệu</h3>
        <p>${m.bio || '<span class="muted">Chưa có phần giới thiệu.</span>'}</p>
      </div>
      ${badgeHTML(m)}
    </div>`;
  document.title = `${m.name} – Nhóm 5`;
}

function applyLinks() {
  document.querySelectorAll("[data-link]").forEach((a) => {
    const url = LINKS[a.dataset.link];
    if (url) a.href = url;
    else {
      a.classList.add("pending");
      a.removeAttribute("href");
    }
  });

  // Nhúng video YouTube nếu đã có link
  const id = (LINKS.video.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/) || [])[1];
  if (id) {
    $("#video-box").innerHTML =
      `<iframe src="https://www.youtube.com/embed/${id}" title="Phim Chiếc đồng hồ ngược" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
  } else if (LINKS.videoFile) {
    // Phát file video có sẵn trong thư mục web
    // File .mov khai báo như mp4 để Chrome/Edge chịu phát (cùng định dạng chứa, nếu bên trong là H.264)
    const type = /\.mov$/i.test(LINKS.videoFile) ? "video/mp4" : "";
    $("#video-box").innerHTML =
      `<video controls preload="metadata" playsinline>
         <source src="${LINKS.videoFile}"${type ? ` type="${type}"` : ""}>
         Trình duyệt không phát được video này.
       </video>`;
  }
}

/* =========================================================
   4. ĐIỀU HƯỚNG: #/thanh-vien/<id> mở trang cá nhân
   ========================================================= */
function route() {
  const match = location.hash.match(/^#\/thanh-vien\/([\w-]+)/);
  const doc = location.hash.match(/^#\/(hop-dong|ke-hoach)$/);
  const onDetail = Boolean(match || doc);

  $("#main-view").hidden = onDetail;
  $("#member-view").hidden = !onDetail;

  if (onDetail) {
    if (doc) renderDoc(doc[1]); else renderMemberDetail(match[1]);
    window.scrollTo(0, 0);
  } else {
    document.title = "Nhóm 5 – Chiếc đồng hồ ngược";
    const target = location.hash && document.querySelector(location.hash);
    if (target) target.scrollIntoView();
  }
}

/* =========================================================
   5. ĐỒNG HỒ ĐẾM NGƯỢC (18 ngày 05:45:12, như trong phim)
   ========================================================= */
function startCountdown() {
  let remaining = 18 * 86400 + 5 * 3600 + 45 * 60 + 12; // đổi ra giây
  const pad = (n) => String(n).padStart(2, "0");

  const tick = () => {
    const d = Math.floor(remaining / 86400);
    const h = Math.floor((remaining % 86400) / 3600);
    const m = Math.floor((remaining % 3600) / 60);
    const s = remaining % 60;
    $("#countdown").textContent = `${pad(d)}:${pad(h)}:${pad(m)}:${pad(s)}`;
    if (remaining > 0) remaining--;
  };
  tick();
  setInterval(tick, 1000);
}

/* =========================================================
   6. MENU TRÊN ĐIỆN THOẠI
   ========================================================= */
function setupMenu() {
  const btn = $(".nav-toggle");
  const links = $(".nav-links");
  btn.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
  links.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      links.classList.remove("open");
      btn.setAttribute("aria-expanded", false);
    }
  });
}

/* =========================================================
   7. ĐÁNH DẤU MỤC ĐANG XEM TRÊN MENU
   ========================================================= */
function setupScrollSpy() {
  const links = document.querySelectorAll(".nav-links a");
  const io = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e) => {
      links.forEach((a) => {
        if (a.hash === `#${e.target.id}`) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-45% 0px -54% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => io.observe(s));
}

/* Hash đã dùng cho điều hướng nên skip link chuyển focus bằng JS */
function setupSkipLink() {
  $(".skip-link").addEventListener("click", (e) => {
    e.preventDefault();
    const view = $("#main-view").hidden ? $("#member-view") : $("#main-view");
    view.tabIndex = -1;
    view.focus();
  });
}

/* ===== Chạy ===== */
renderTimeline();
renderMembers();
applyLinks();
setupMenu();
setupScrollSpy();
setupSkipLink();
startCountdown();
window.addEventListener("hashchange", route);
route();
