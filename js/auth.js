let auth_btn = document.getElementById("auth-btn");
// دول كدا لما ادوس علي الزرار الي فاخر الفورم بتاع التسجيل احول تسجيل دخول او انشاء حساب 
let name_group = document.getElementById("name-group");
let switch_auth = document.getElementById("switch-auth-mode");
let switch_ = false;
switch_auth.addEventListener("click", () => {
    if (!switch_) {
        name_group.classList.remove("hidden");
        switch_auth.textContent = "تسجيل الدخول";
        auth_btn.textContent = "انشاء الحساب";
        switch_ = true;
    } else {
        name_group.classList.add("hidden");
        switch_auth.textContent = "انشاء حساب جديد";
        auth_btn.textContent = "دخول آمن للوحة";
        switch_ = false;
    }
})
// هنا بق التسجيل واللوكال استوردج وكل حوارات التسجيل تمام 
let auth_name = document.getElementById("auth-name");
let auth_email = document.getElementById("auth-email");
let auth_pass = document.getElementById("auth-pass");
let auth_error = document.getElementById("auth-error");

let new_member = JSON.parse(localStorage.getItem("New_Member") || "[]");
let session = localStorage.getItem("session");

auth_btn.addEventListener("click", (event) => {
    event.preventDefault();

    let N = auth_name.value.trim();
    if (switch_) {
        if (N == "") {
            auth_error.textContent = "⚠️ من فضلك ادخل الاسم كامل اولا";
            auth_error.style.display = "block";
            return;
        }
    }

    let E = auth_email.value.trim();
    let P = auth_pass.value.trim();


    if (E == "") {
        auth_error.textContent = "⚠️ من فضلك ادخل الايميل اولا";
        auth_error.style.display = "block";
        return;
    }

    if (!E.includes("@")) {
        auth_error.textContent = "⚠️ من فضلك ادخل  ايميل بصيغه صحيحة";
        auth_error.style.display = "block";
        return;
    }

    if (P == "") {
        auth_error.textContent = "⚠️ من فضلك ادخل الباسورد اولا";
        auth_error.style.display = "block";
        return;
    }

    let passPattern = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

    if (!passPattern.test(P)) {
        auth_error.textContent = "⚠️ الباسورد يجب أن يحتوي على 8 أحرف على الأقل، وحرف ورقم.";
        auth_error.style.display = "block";
        return;
    }

    auth_error.style.display = "none";

    if (switch_) {
        new_member.push({
            id: Date.now(),
            name: N,
            email: E,
            password: P
        });
        localStorage.setItem("New_Member", JSON.stringify(new_member));
        localStorage.setItem("currentName", N);
        localStorage.setItem("session", "true");
        location.href = "index.html";
    } else {
        let found = false;

        for (let x of new_member) {
            if (x.email == E && x.password == P) {
                found = true;

                localStorage.setItem("currentName", x.name);
                
                break;
            }
        }
        
        if (found) {
            localStorage.setItem("session", "true");
            location.href = "index.html";
        } else {
            localStorage.setItem("session", "false");
            auth_error.textContent = "من فضلك ادخل بيانات صحيحة";
            auth_error.style.display = "block";
        }
    }
})












