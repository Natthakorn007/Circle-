// เปิด/ปิด panel
function togglePanel(){
    const content = document.getElementById("panelContent");
    const icon = document.getElementById("toggleIcon");

    if(content.style.display === "none"){
        content.style.display = "block";
        icon.innerHTML = "▲";
    } else {
        content.style.display = "none";
        icon.innerHTML = "▼";
    }
}

// คำนวณรัศมีจากรูปทั่วไป
function calculateFromGeneral(){

    const A = parseFloat(document.getElementById("inputA").value);
    const B = parseFloat(document.getElementById("inputB").value);
    const C = parseFloat(document.getElementById("inputC").value);

    const value = (A*A)/4 + (B*B)/4 - C;

    if(value < 0){
        document.getElementById("extraResult").innerHTML =
            "ไม่สามารถคำนวณรัศมีได้ (ค่าติดลบ)";
        return;
    }

    const r = Math.sqrt(value);

    document.getElementById("extraResult").innerHTML =
        `r = √((A/2)² + (B/2)² - C) = ${r.toFixed(2)}`;
}