function openPopup(type){

    const overlay = document.getElementById("popupOverlay");
    const content = document.getElementById("popupContent");

    if(type === "theory"){
        content.innerHTML = `
            <h2>ทฤษฎีวงกลม</h2>
            <p>สมการวงกลมที่มีจุดศูนย์กลาง (h,k)</p>
            <p>\\[(x-h)^2 + (y-k)^2 = r^2\\]</p>
            <p>ระยะจากจุดศูนย์กลางถึงเส้นรอบวง = r</p>
        `;
    }

    if(type === "formula"){
        content.innerHTML = `
            <h2>สูตรสำคัญ</h2>
            <p>รูปแบบทั่วไป:</p>
            <p>\\[x^2 + y^2 + Ax + By + C = 0\\]</p>
            <p>สูตรหารัศมี:</p>
            <p>\\[r = \\sqrt{(A/2)^2 + (B/2)^2 - C}\\]</p>
        `;
    }

    if(type === "example"){
        content.innerHTML = `
            <h2>ตัวอย่างโจทย์</h2>
            <p>\\[x^2 + y^2 - 4x + 6y - 3 = 0\\]</p>
            <p>A = -4, B = 6, C = -3</p>
            <p>\\[r = \\sqrt{(-4/2)^2 + (6/2)^2 - (-3)}\\]</p>
        `;
    }

    overlay.style.display = "flex";

    if(window.MathJax){
        MathJax.typesetPromise();
    }
}

function closePopup(){
    document.getElementById("popupOverlay").style.display = "none";
}