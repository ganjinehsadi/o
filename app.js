// ==================== منطق سایت گنجینه سعدی ====================

// ---------- 1. بخش حکایت روز (فقط در صفحه اصلی) ----------
const hikayatList = [
    "پادشاهی را شنیدم به کشتن اسیری اشارت کرد. بیچاره در آن حالت نومیدی ملک را دشنام دادن گرفت. وزیر نیک‌محضر گفت: ای خداوند، همی‌گوید: والکاظمین الغیظ والعافین عن الناس. ملک را رحمت آمد و از سر خون او درگذشت. (گلستان، باب اول)",
    "یکی از صاحبدلان سر به جیب مراقبت فرو برده بود. گفت: به خاطر داشتم که چون به درخت گل رسم دامنی پر کنم هدیه اصحاب را؛ چون برسیدم بوی گلم چنان مست کرد که دامنم از دست برفت. (گلستان، باب دوم)",
    "یکی از ملوک خراسان محمود سبکتکین را به خواب چنان دید که جمله وجود او ریخته بود و خاک شده، مگر چشمان او که همچنان در چشم‌خانه همی‌گردید. درویشی گفت: هنوز نگران است که ملکش با دگران است. (گلستان، باب سوم)",
    "یکی قطره باران ز ابری چکید / خجل شد چو پهنای دریا بدید / که جایی که دریاست من کیستم / گر او هست حقا که من نیستم. (بوستان، در تواضع)",
    "سخن گرچه دلبند و شیرین بود / سزاوار تصدیق و تحسین بود / چو یک بار گفتی مگو باز پس / که حلوا چو یک بار خوردند بس. (گلستان، باب هشتم)"
];

function showRandomHikayat() {
    const el = document.getElementById("hikayat-text");
    if (!el) return;
    const randomIndex = Math.floor(Math.random() * hikayatList.length);
    el.textContent = hikayatList[randomIndex];
}

// ---------- 2. جستجو در صفحه کتاب‌ها (books.html) ----------
function searchBooks() {
    const input = document.getElementById("search-input");
    const cards = document.querySelectorAll(".book-card");
    if (!input) return;

    input.addEventListener("input", function () {
        const query = input.value.trim();
        cards.forEach(function (card) {
            const title = card.querySelector("h3").textContent;
            if (title.includes(query)) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }
        });
    });
}

// ---------- 3. پنل مدیریت (admin.html) ----------
const defaultAdmin = { username: "saadi", password: "700800" };

function getBooksFromStorage() {
    const data = localStorage.getItem("ganjineh_books");
    if (data) {
        try {
            return JSON.parse(data);
        } catch (e) {
            return [];
        }
    }
    return [
        { title: "گلستان", description: "نثرِ درّافشان و حکایت‌های دل‌انگیز شیخ اجل", file: "pdf/GolestanSaadi_Foroughi.pdf" },
        { title: "بوستان", description: "منظومه‌ای اخلاقی و بی‌همتا در قالب مثنوی", file: "pdf/BoostanSaadi.pdf" }
    ];
}

function saveBooksToStorage(books) {
    localStorage.setItem("ganjineh_books", JSON.stringify(books));
}

function renderBooksTable() {
    const tbody = document.getElementById("books-tbody");
    if (!tbody) return;
    const books = getBooksFromStorage();
    tbody.innerHTML = "";

    books.forEach(function (book, index) {
        const tr = document.createElement("tr");
        tr.innerHTML =
            "<td>" + book.title + "</td>" +
            "<td>" + book.description + "</td>" +
            "<td>" +
                "<button class='btn' onclick='editBook(" + index + ")'>ویرایش</button> " +
                "<button class='btn btn-secondary' onclick='deleteBook(" + index + ")'>حذف</button>" +
            "</td>";
        tbody.appendChild(tr);
    });
}

function addBook() {
    const titleInput = document.getElementById("book-title");
    const descInput = document.getElementById("book-desc");
    const fileInput = document.getElementById("book-file");

    const title = titleInput.value.trim();
    const desc = descInput.value.trim();
    const file = fileInput.value.trim();

    if (!title  !desc  !file) {
        alert("لطفاً همه فیلدها را پر کن.");
        return;
    }

    const books = getBooksFromStorage();
    books.push({ title: title, description: desc, file: file });
    saveBooksToStorage(books);

    titleInput.value = "";
    descInput.value = "";
    fileInput.value = "";

    renderBooksTable();
    showMessage("گوهری تازه به گنجینه افزوده شد.");
}
function deleteBook(index) {
    if (!confirm("آیا از حذف این کتاب مطمئنی؟")) return;
    const books = getBooksFromStorage();
    books.splice(index, 1);
    saveBooksToStorage(books);
    renderBooksTable();
    showMessage("این برگ از دفتر گنجینه برکنده شد.");
}

function editBook(index) {
    const books = getBooksFromStorage();
    const book = books[index];
    if (!book) return;

    const newTitle = prompt("عنوان جدید:", book.title);
    if (newTitle === null) return;
    const newDesc = prompt("توضیح جدید:", book.description);
    if (newDesc === null) return;

    books[index].title = newTitle.trim() || book.title;
    books[index].description = newDesc.trim() || book.description;

    saveBooksToStorage(books);
    renderBooksTable();
    showMessage("برگ از گنجینه آراسته شد.");
}

function showMessage(text) {
    const el = document.getElementById("admin-message");
    if (!el) return;
    el.textContent = text;
    el.style.display = "block";
    setTimeout(function () {
        el.style.display = "none";
    }, 3000);
}

function setupAdmin() {
    const loginBox = document.getElementById("login-box");
    const adminPanel = document.getElementById("admin-panel");
    const loginBtn = document.getElementById("login-btn");
    const logoutBtn = document.getElementById("logout-btn");

    if (!loginBox || !adminPanel) return;

    if (sessionStorage.getItem("ganjineh_admin") === "yes") {
        loginBox.style.display = "none";
        adminPanel.style.display = "block";
        renderBooksTable();
    }

    if (loginBtn) {
        loginBtn.addEventListener("click", function () {
            const user = document.getElementById("login-user").value.trim();
            const pass = document.getElementById("login-pass").value.trim();

            if (user === defaultAdmin.username && pass === defaultAdmin.password) {
                sessionStorage.setItem("ganjineh_admin", "yes");
                loginBox.style.display = "none";
                adminPanel.style.display = "block";
                renderBooksTable();
            } else {
                alert("نام کاربری یا رمز عبور نادرست است.");
            }
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {
            sessionStorage.removeItem("ganjineh_admin");
            loginBox.style.display = "block";
            adminPanel.style.display = "none";
        });
    }

    const addBtn = document.getElementById("add-book-btn");
    if (addBtn) {
        addBtn.addEventListener("click", addBook);
    }
}

// ---------- 4. اجرا در بارگذاری صفحه ----------
document.addEventListener("DOMContentLoaded", function () {
    showRandomHikayat();
    searchBooks();
    setupAdmin();
});