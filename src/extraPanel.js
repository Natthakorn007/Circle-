document.addEventListener("DOMContentLoaded", function(){

    // ===== Toggle Panel =====
    const toggle = document.getElementById("panelToggle");
    const content = document.getElementById("panelContent");
    const icon = document.getElementById("toggleIcon");

    if(toggle && content && icon){
        toggle.addEventListener("click", function(){
            if(content.style.display === "none" || content.style.display === ""){
                content.style.display = "block";
                icon.textContent = "▲";
            }else{
                content.style.display = "none";
                icon.textContent = "▼";
            }
        });
    }

    // ===== ปุ่มคำนวณ =====
    const calcBtn = document.getElementById("calcBtn");
    if(calcBtn){
        calcBtn.addEventListener("click", calculateExtra);
    }

});


function calculateExtra(){

    const A = parseFloat(document.getElementById("inputA")?.value);
    const B = parseFloat(document.getElementById("inputB")?.value);
    const C = parseFloat(document.getElementById("inputC")?.value);

    if(isNaN(A) || isNaN(B) || isNaN(C)){
        alert("กรุณากรอกค่า A B C ให้ครบ");
        return;
    }

    const h = -A / 2;
    const k = -B / 2;
    const rSquared = (A*A)/4 + (B*B)/4 - C;

    let radiusText = "";
    let standardText = "";
    let radiusFormulaText = "";

    if(rSquared < 0){

        radiusText = "ไม่มีรัศมีจริง (ค่าใต้รากเป็นลบ)";
        standardText = "-";
        radiusFormulaText = "ค่าใต้รากเป็นลบ จึงไม่เป็นวงกลม";

    }else{

        const r = Math.sqrt(rSquared);

        radiusText = `r = ${r.toFixed(2)}`;

        standardText =
        `(x ${h>=0?"- "+h.toFixed(2):"+ "+Math.abs(h).toFixed(2)})²
         + (y ${k>=0?"- "+k.toFixed(2):"+ "+Math.abs(k).toFixed(2)})²
         = ${rSquared.toFixed(2)}`;

        radiusFormulaText =
`สูตรการหารัศมี
r = √((A/2)² + (B/2)² - C)

แทนค่า
r = √((${A}/2)² + (${B}/2)² - (${C}))

คำนวณค่าใต้ราก
r = √(${rSquared.toFixed(2)})

คำตอบ
r = ${r.toFixed(2)}`;
    }

    // ===== แสดงผลเฉพาะในพื้นที่เพิ่มเติม =====

    const extraGeneral = document.getElementById("extraGeneral");
    const extraCenter = document.getElementById("extraCenter");
    const extraRadius = document.getElementById("extraRadius");
    const extraStandard = document.getElementById("extraStandard");
    const extraRadiusFormula = document.getElementById("extraRadiusFormula");

    if(extraGeneral){
        extraGeneral.innerHTML =
        `<b>สมการทั่วไป</b><br>
         x² + y² ${A>=0?"+":""}${A}x
         ${B>=0?"+":""}${B}y
         ${C>=0?"+":""}${C} = 0`;
    }

    if(extraCenter){
        extraCenter.innerHTML =
        `<b>ศูนย์กลาง</b><br>
         h = ${h.toFixed(2)} , k = ${k.toFixed(2)}`;
    }

    if(extraRadius){
        extraRadius.innerHTML =
        `<b>รัศมี</b><br>${radiusText}`;
    }

    if(extraStandard){
        extraStandard.innerHTML =
        `<b>สมการมาตรฐาน</b><br>${standardText}`;
    }

    if(extraRadiusFormula){
        extraRadiusFormula.innerHTML =
        `<b>การหารัศมีจากสูตร</b><pre>${radiusFormulaText}</pre>`;
    }

    // ===== รีเฟรช MathJax ถ้ามี =====
    if(window.MathJax){
        MathJax.typesetPromise();
    }
}