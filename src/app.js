// =================================
// สูตรวงกลม
// =================================

function toGeneralForm(h,k,r){
    const A = -2*h;
    const B = -2*k;
    const C = h*h + k*k - r*r;
    return {A,B,C};
}

function radiusFromGeneral(A,B,C){
    const value = (A*A)/4 + (B*B)/4 - C;
    if(value < 0) return 0;
    return Math.sqrt(value);
}

function updateCircleFormula(h,k,r){

    const g = toGeneralForm(h,k,r);
    const calcR = radiusFromGeneral(g.A,g.B,g.C);

    document.getElementById("standardForm").innerHTML =
        `\\[(x-${h})^2+(y-${k})^2=${r*r}\\]`;

    document.getElementById("generalForm").innerHTML =
        `\\[x^2+y^2${g.A>=0?"+":""}${g.A}x${g.B>=0?"+":""}${g.B}y${g.C>=0?"+":""}${g.C}=0\\]`;

    document.getElementById("radiusCalc").innerHTML =
        `\\[r=\\sqrt{(A/2)^2+(B/2)^2-C}=${calcR.toFixed(2)}\\]`;

    if(window.MathJax){
        MathJax.typesetPromise();
    }
}

// =================================
// ระบบอัปเดตหลัก
// =================================

function update(){

    const h = parseFloat(document.getElementById("h").value);
    const k = parseFloat(document.getElementById("k").value);
    const r = parseFloat(document.getElementById("r").value);

    drawMainCircle(h,k,r);
    drawSubCircle(r);

    updateCircleFormula(h,k,r);
}

// =================================
// เริ่มทำงานเมื่อโหลดหน้าเสร็จ
// =================================

document.addEventListener("DOMContentLoaded", function(){

    // โหลดค่าครั้งแรก
    update();

    // ปุ่มอัปเดตกราฟหลัก
    const updateBtn = document.getElementById("updateBtn");
    if(updateBtn){
        updateBtn.addEventListener("click", update);
    }

    // ปุ่มคำนวณจาก A B C
    const calcBtn = document.getElementById("calcBtn");
    if(calcBtn && typeof calculateCenter === "function"){
        calcBtn.addEventListener("click", calculateCenter);
    }

    // Floating buttons
    const floatBtns = document.querySelectorAll(".float-btn");
    floatBtns.forEach(btn=>{
        btn.addEventListener("click", function(){
            if(typeof openPopup === "function"){
                openPopup(this.dataset.type);
            }
        });
    });

    const overlay = document.getElementById("popupOverlay");
    if(overlay){
        overlay.addEventListener("click", function(){
            if(typeof closePopup === "function"){
                closePopup();
            }
        });
    }

    const closeBtn = document.getElementById("closePopup");
    if(closeBtn){
        closeBtn.addEventListener("click", function(){
            if(typeof closePopup === "function"){
                closePopup();
            }
        });
    }

});