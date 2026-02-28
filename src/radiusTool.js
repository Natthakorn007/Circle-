document.addEventListener("DOMContentLoaded", function(){

    const openBtn = document.getElementById("openRadiusTool");
    const popup = document.getElementById("radiusToolPopup");
    const closeBtn = document.getElementById("closeRadiusTool");
    const calcBtn = document.getElementById("toolCalcBtn");
    const result = document.getElementById("toolResult");
    const content = document.getElementById("radiusToolContent");

    const floatButtons = document.querySelectorAll(".float-btn");

    if(!popup){
        console.error("Radius tool elements not found");
        return;
    }

    /* =========================
       เปิด Popup
    ========================= */
    if(openBtn){
        openBtn.addEventListener("click", function(){
            popup.classList.add("active");
        });
    }

    /* =========================
       ปิด Popup
    ========================= */
    function closePopup(){
        popup.classList.remove("active");
        result.innerHTML = "";
        if(content) content.innerHTML = "";
    }

    if(closeBtn){
        closeBtn.addEventListener("click", closePopup);
    }

    popup.addEventListener("click", function(e){
        if(e.target === popup){
            closePopup();
        }
    });

    /* =========================
       คำนวณรัศมี
    ========================= */
    if(calcBtn){
        calcBtn.addEventListener("click", function(){

            const A = parseFloat(document.getElementById("toolA").value);
            const B = parseFloat(document.getElementById("toolB").value);
            const C = parseFloat(document.getElementById("toolC").value);

            if(isNaN(A) || isNaN(B) || isNaN(C)){
                alert("กรุณากรอกค่าให้ครบ");
                return;
            }

            const rSquared = (A*A)/4 + (B*B)/4 - C;

            if(rSquared < 0){
                result.innerHTML = "<p style='color:#ff6b6b;'>ค่าใต้รากเป็นลบ → ไม่เป็นวงกลม</p>";
                return;
            }

            const r = Math.sqrt(rSquared);

            result.innerHTML = `
<pre>
r = √((A/2)² + (B/2)² - C)

r = √((${A}/2)² + (${B}/2)² - (${C}))

r = √(${rSquared.toFixed(2)})

r = ${r.toFixed(2)}
</pre>
            `;

            if(window.MathJax){
                MathJax.typesetPromise();
            }

        });
    }
});