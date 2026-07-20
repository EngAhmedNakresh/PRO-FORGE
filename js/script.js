// هنا بق عشان اتنقل لما ادوس علي الرئيسيه تعرضهالي ادوس علي المتجر يعرضه كدا يعني 
let link_main = document.getElementById("link-main");
let link_members = document.getElementById("link-members");
let link_store = document.getElementById("link-store");
let link_settings = document.getElementById("link-settings");

let sec_main = document.getElementById("sec-main");
let sec_members = document.getElementById("sec-members");
let sec_store = document.getElementById("sec-store");
let sec_settings = document.getElementById("sec-settings");

let state = localStorage.getItem("state") || "main";
set_state(state);
function set_state(state) {
    link_members.classList.remove("active");
    link_main.classList.remove("active");
    link_store.classList.remove("active");
    link_settings.classList.remove("active");

    sec_main.classList.add("hidden");
    sec_store.classList.add("hidden");
    sec_settings.classList.add("hidden");
    sec_members.classList.add("hidden");

    localStorage.setItem("state", state);

    if (state == "main") {
        link_main.classList.add("active");
        sec_main.classList.remove("hidden");
        localStorage.setItem("state", "main");
    } else if (state == "member") {
        link_members.classList.add("active");
        sec_members.classList.remove("hidden");
        localStorage.setItem("state", "member");
    } else if (state == "store") {
        link_store.classList.add("active");
        sec_store.classList.remove("hidden");
        localStorage.setItem("state", "store");
    } else if (state == "setting") {
        link_settings.classList.add("active");
        sec_settings.classList.remove("hidden");
        localStorage.setItem("state", "setting");
    }
};

link_main.addEventListener("click", () => {
    set_state("main");
});

link_members.addEventListener("click", () => {
    set_state("member");
});

link_store.addEventListener("click", () => {
    set_state("store");
});

link_settings.addEventListener("click", () => {
    set_state("setting");
});
// ==================================================================================
// هنا كداا بتاكد ان المستخدم الي هيدخل عندي تمام مسجل وعامل كل الشروط 
// ==================================================================================
let auth_error = document.getElementById("auth-error");
let session = localStorage.getItem("session");
if (session !== "true") {
    location.href = "auth.html";
};
// ==================================================================================
// دا زرار اللوج اوت لما يضغط عليه يرجعني لصفحه التسجيل تاني 
// ==================================================================================
let logout_btn = document.getElementById("logout-btn");
logout_btn.addEventListener("click", () => {
    localStorage.setItem("session", "false");
    location.href = "auth.html";
});
// ==================================================================================
// دا كدااا تغير الاسماء في السايد بار والعنوان الكبير 
// ==================================================================================
let name_under_sidebar = document.getElementById("logged-user-name");
let name_title = document.getElementById("name_title");
let current_name = localStorage.getItem("currentName") || "User";
let user_avatar = document.getElementById("user-avatar");
let litter_avatar = current_name[0].toUpperCase();
name_under_sidebar.textContent = current_name;
name_title.textContent = current_name;
user_avatar.textContent = litter_avatar;
// ==================================================================================
// التاريخ الي موجود فوق في الصفحه 
// ==================================================================================
let days = [
    "الأحد",
    "الاثنين",
    "الثلاثاء",
    "الأربعاء",
    "الخميس",
    "الجمعة",
    "السبت"
];

let months = [
    "يناير",
    "فبراير",
    "مارس",
    "أبريل",
    "مايو",
    "يونيو",
    "يوليو",
    "أغسطس",
    "سبتمبر",
    "أكتوبر",
    "نوفمبر",
    "ديسمبر"
];

let now = new Date();
let day = days[now.getDay()];
let month = months[now.getMonth()];
let N_day = now.getDate();
let Year = now.getFullYear();
let D = document.getElementById("day");
let num_day = document.getElementById("num_day");
let M = document.getElementById("MON");
let Y = document.getElementById("Y");
D.textContent = day;
M.textContent = month + " ";
Y.textContent = Year + " ";
num_day.textContent = N_day + " ";
// ==================================================================================
// دا كدا الاضافه العمليات علي الانبت والاتشك والاضافه في اللوكال استوردج وكلو تمام 
// ==================================================================================
let master_save_btn = document.getElementById("master-save-btn");

let m_name = document.getElementById("m-name");
let m_weight = document.getElementById("m-weight");
let m_target = document.getElementById("m-target");
let m_plan = document.getElementById("m-plan");
let m_sales = document.getElementById("m-sales");
let m_expiry_date = document.getElementById("m-expiry-date");
let m_active = document.getElementById("m-active");

let err_txt = document.getElementById("err_txt");
let au_error = document.getElementById("auth-error");

let box = JSON.parse(localStorage.getItem("member") || "[]");
let edit_id = Number(localStorage.getItem("edit_id") || "0");
let mode = "add";

master_save_btn.addEventListener("click", (e) => {
    e.preventDefault();

    let N = m_name.value.trim();
    let W = m_weight.value.trim();
    let T = m_target.value.trim();
    let P = m_plan.value.trim();
    let S = m_sales.value.trim();
    let D = m_expiry_date.value.trim();
    let active = m_active.checked;

    if (N == "") {
        au_error.classList.remove("hidden");
        err_txt.textContent = "من فضلك ادخل اسمك اولا.";
        return;
    }

    if (W == "") {
        au_error.classList.remove("hidden");
        err_txt.textContent = "من فضلك ادخل وزنك اولا.";
        return;
    }

    if (T == "") {
        au_error.classList.remove("hidden");
        err_txt.textContent = "من فضلك ادخل الوزن المستهدف اولا.";
        return;
    }

    if (D == "") {
        au_error.classList.remove("hidden");
        err_txt.textContent = "من فضلك ادخل تاريخ اليوم اولا.";
        return;
    }
    au_error.classList.add("hidden");

    if (mode == "add") {
        box.push({
            id: Date.now(),
            name: N,
            weight: W,
            target: T,
            plan: P,
            sales: S,
            date: D,
            isActive: active
        })

        finished();
        localStorage.setItem("member", JSON.stringify(box));
        show(container);
        with_number();

    } else if (mode == "update") {
        box_update = box.find(x => x.id == edit_id);

        box_update.id = box_update.id;
        box_update.name = N;
        box_update.weight = W;
        box_update.target = T;
        box_update.plan = P;
        box_update.sales = S;
        box_update.date = D;
        box_update.isActive = active;

        finished();
        localStorage.setItem("member", JSON.stringify(box));
        show(container);
        with_number();
        mode = "add";

        cancel_btn.classList.add("hidden");
        master_save_btn.textContent = "اعتماد الحفظ بالنظام"
    }

    m_name.value = "";
    m_weight.value = "";
    m_target.value = "";
    m_plan.value = "Regular";
    m_sales.value = 0;
    m_expiry_date.value = "";
    m_active.checked = true;

});
// ==================================================================================
// هنا كدا عشان لما يعدي شهر علي الاشتراك ابق عارف انه خلص 
// ==================================================================================
function finished() {
    let m = Number(now.getMonth()) + 1;
    let q = N_day < 10 ? "0" + N_day : N_day;
    let z = m < 10 ? "0" + m : m;
    let check = Year + "-" + z + "-" + q;

    for (let x of box) {
        if (x.date == check) {
            x.isActive = false;
        }
    }
}
finished();
// ==================================================================================
// دا الجزء المسؤل عن العرض في الجدول 
// ==================================================================================
let container = box;
let t_body = document.getElementById("master-table-body")
function show(container) {
    let cartona = "";
    for (let x of container) {
        cartona += ` <tr>
                        <td>${x.id}</td>
                        <td>${x.name}</td>
                        <td>${x.target} كجم / ${x.weight} كجم</td>
                        <td>${x.plan}</td>
                        <td>${x.sales} ج.م</td>
                        <td>${x.date}</td>
                        <td>
                          ${x.isActive ? `<span class="badge active">نشط</span>` : `<span class="badge inactive">منتهي</span>`}
                        </td>
                        <td>
                            <button class="btn-action edit-btn" data-id=${x.id}>تعديل</button>
                            <button class="btn-action delete-btn" data-id=${x.id}>حذف</button>
                        </td>
                    </tr>`
    }
    t_body.innerHTML = cartona;
}
show(container);
// ==================================================================================
// هنا كدا التعامل مع الارقام والاعداد وعرضها وكدا
// ==================================================================================
let total_members = document.getElementById("dash-total-members");
let active_members = document.getElementById("dash-active-members");
let inactive_members = document.getElementById("inactive_members");
let net_profit = document.getElementById("dash-net-profit");
let store_sales = document.getElementById("dash-store-sales");
function act_inact(){
    let all_member = box.length;
    total_members.textContent = all_member;

    let active_member = box.filter(x => x.isActive == true);
    active_members.textContent = active_member.length;

    let inactive_member = box.filter(x => x.isActive == false);
    inactive_members.textContent = inactive_member.length;
}
function with_number() {
    act_inact();
    let member_price = 0;
    for (let MP of box) {
        if (MP.plan == "Regular") {
            member_price += 300;
        } else if (MP.plan == "VIP") {
            member_price += 500;
        } else if (MP.plan == "VIP_Plus") {
            member_price += 700;
        }

        member_price += Number(MP.sales)
    }
    store_sales.textContent = member_price;
    net_profit.textContent = member_price;
    
}
with_number();
// ==================================================================================
// دول كدا الايديت والديليت الي موجودين في الجدول بتاعنا
// ==================================================================================
t_body.addEventListener("click", (e) => {
    if (e.target.classList.contains("edit-btn")) {
        mode = "update";

        edit_id = Number(e.target.dataset.id);

        let single = box.find(x => x.id === edit_id);

        m_name.value = single.name;
        m_weight.value = single.weight;
        m_target.value = single.target;
        m_plan.value = single.plan;
        m_sales.value = single.sales;
        m_expiry_date.value = single.date;
        m_active.checked = single.isActive;

        cancel_btn.classList.remove("hidden");
        master_save_btn.textContent = "اعتماد التعديل";
    } else if (e.target.classList.contains("delete-btn")) {
        del_id = Number(e.target.dataset.id)

        let new_arr = box.filter(x => x.id !== del_id);
        box = new_arr;
        localStorage.setItem("member", JSON.stringify(box));
        container = new_arr;
        show(container);
        act_inact();
    }

});
// ==================================================================================
// زرار الغاء التعديل الي بيظهر بعد ما ادوس تعديل لو عايز الغي بلغي وخلاص 
// ==================================================================================
let cancel_btn = document.getElementById("master-cancel-btn");
cancel_btn.addEventListener("click", () => {
    m_name.value = "";
    m_weight.value = "";
    m_target.value = "";
    m_plan.value = "Regular";
    m_sales.value = 0;
    m_expiry_date.value = "";
    m_active.checked = true;

    cancel_btn.classList.add("hidden");
    master_save_btn.textContent = "اعتماد الحفظ بالنظام"
});
// ==================================================================================
// دا البحث في الجدول 
// ==================================================================================
let live_search = document.getElementById("live-search");
live_search.addEventListener("input", () => {
    let search_val = live_search.value.trim().toUpperCase();

    let result = box.filter(x =>
        x.name.toUpperCase().includes(search_val) ||
        x.plan.toUpperCase().includes(search_val)
    );

    show(result);
});
// ==================================================================================
// عمليه الفلتره كدا تمام 
// ==================================================================================
let live_filter = document.getElementById("live-filter");
live_filter.addEventListener("change", () => {
    let filter_val = live_filter.value;
    let filter = [];

    for (let x of box) {
        if (filter_val === "all") {
            filter.push(x);
        } else if (filter_val === "active" && x.isActive) {
            filter.push(x);
        } else if (filter_val === "inactive" && !x.isActive) {
            filter.push(x);
        }
    }

    show(filter);
});
// ==================================================================================
// زرار حذف اللوكال استوردج 
// ==================================================================================
let cancel_all = document.getElementById("cancel_all");
cancel_all.addEventListener("click" , ()=>{
    localStorage.removeItem("member");
    location.reload();
})



