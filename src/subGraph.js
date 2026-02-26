const subCanvas = document.getElementById("subGraph");
const subCtx = subCanvas.getContext("2d");

let angle = 0;
let subRadius = 7;


// ===============================
// Resize รองรับ Retina + Mobile
// ===============================
function resizeSubCanvas(){

    const ratio = window.devicePixelRatio || 1;
    const rect  = subCanvas.getBoundingClientRect();

    subCanvas.width  = rect.width  * ratio;
    subCanvas.height = rect.height * ratio;

    subCtx.setTransform(1,0,0,1,0,0);
    subCtx.scale(ratio, ratio);
}

resizeSubCanvas();
window.addEventListener("resize", resizeSubCanvas);
window.addEventListener("orientationchange", resizeSubCanvas);


// ===============================
function getSafeScale(r, width, height){
    const padding = 40;
    const maxRadius = Math.min(width, height)/2 - padding;
    return maxRadius / r;
}


// ===============================
function drawSub(){

    const rect = subCanvas.getBoundingClientRect();
    const width  = rect.width;
    const height = rect.height;

    subCtx.clearRect(0,0,width,height);

    const cx = Math.round(width/2);
    const cy = Math.round(height/2);

    const scale = getSafeScale(subRadius, width, height);
    const pixelRadius = subRadius * scale;


    // ===== วงกลม =====
    subCtx.beginPath();
    subCtx.arc(cx,cy,pixelRadius,0,Math.PI*2);
    subCtx.strokeStyle="#00e5ff";
    subCtx.lineWidth=3;
    subCtx.shadowBlur=20;
    subCtx.shadowColor="#00e5ff";
    subCtx.stroke();
    subCtx.shadowBlur=0;


    // ===== เส้นผ่านศูนย์กลาง =====
    subCtx.beginPath();
    subCtx.moveTo(cx-pixelRadius, cy);
    subCtx.lineTo(cx+pixelRadius, cy);
    subCtx.strokeStyle="red";
    subCtx.lineWidth=2;
    subCtx.stroke();

    subCtx.fillStyle="red";
    subCtx.font="16px Arial";
    subCtx.textAlign="center";
    subCtx.fillText("เส้นผ่านศูนย์กลาง", cx, cy - 10);


    // ===== รัศมีหมุน =====
    const x = cx + Math.cos(angle)*pixelRadius;
    const y = cy + Math.sin(angle)*pixelRadius;

    subCtx.beginPath();
    subCtx.moveTo(cx,cy);
    subCtx.lineTo(x,y);
    subCtx.strokeStyle="yellow";
    subCtx.lineWidth=2;
    subCtx.stroke();

    const midX = (cx+x)/2;
    const midY = (cy+y)/2;

    subCtx.fillStyle="yellow";
    subCtx.fillText("รัศมี", midX, midY);


    // ===== เส้นรอบวง (ด้านบน) =====
    subCtx.fillStyle="#00e5ff";
    subCtx.fillText("เส้นรอบวง", cx, cy - pixelRadius - 15);


    // ===== ค่าทางคณิต =====
    const diameter = 2 * subRadius;
    const circumference = 2 * Math.PI * subRadius;

    subCtx.textAlign="left";
    subCtx.fillStyle="white";
    subCtx.font="15px Arial";

    subCtx.fillText(`รัศมี (r) = ${subRadius.toFixed(2)}`, 20, 30);
    subCtx.fillText(`เส้นผ่านศูนย์กลาง (2r) = ${diameter.toFixed(2)}`, 20, 55);
    subCtx.fillText(`เส้นรอบวง = ${circumference.toFixed(2)}`, 20, 80);


    angle += 0.02;
    requestAnimationFrame(drawSub);
}


// ===============================
function drawSubCircle(r){
    subRadius = r;
}

drawSub();