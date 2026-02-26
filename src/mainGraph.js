const mainCanvas = document.getElementById("mainGraph");
const mainCtx = mainCanvas.getContext("2d");


// ===============================
// Resize รองรับ Retina + หมุนจอ
// ===============================
function resizeCanvas(){

    const ratio = window.devicePixelRatio || 1;
    const rect  = mainCanvas.getBoundingClientRect();

    mainCanvas.width  = rect.width  * ratio;
    mainCanvas.height = rect.height * ratio;

    mainCtx.setTransform(1,0,0,1,0,0);
    mainCtx.scale(ratio, ratio);
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);
window.addEventListener("orientationchange", resizeCanvas);


// ===============================
let current = { h:0, k:0, r:3 };
let target  = { h:0, k:0, r:3 };


// ===============================
function getViewRange(h,k,r){
    const farthest = Math.max(
        Math.abs(h)+r,
        Math.abs(k)+r,
        10
    );
    return farthest * 1.2;
}


// ===============================
function getNiceStep(range){

    const rough = range / 8;
    const magnitude = Math.pow(10, Math.floor(Math.log10(rough)));
    const residual = rough / magnitude;

    let nice;
    if(residual < 1.5) nice = 1;
    else if(residual < 3) nice = 2;
    else if(residual < 7) nice = 5;
    else nice = 10;

    return nice * magnitude;
}


// ===============================
function formatNumber(n){
    return Math.abs(n) >= 1000 ? n.toLocaleString() : n;
}


// ===============================
function drawScene(h,k,r){

    const rect = mainCanvas.getBoundingClientRect();
    const width  = rect.width;
    const height = rect.height;

    mainCtx.clearRect(0,0,width,height);

    const range = getViewRange(h,k,r);
    const step  = getNiceStep(range);

    const scale = Math.min(
        width/(range*2),
        height/(range*2)
    );

    const centerX = Math.round(width/2) + 0.5;
    const centerY = Math.round(height/2) + 0.5;

    const toX = x => centerX + x * scale;
    const toY = y => centerY - y * scale;


    // ===== GRID =====
    mainCtx.strokeStyle = "#1f3b57";
    mainCtx.lineWidth   = 1;

    const startX = Math.floor(-range/step)*step;
    const endX   = Math.ceil(range/step)*step;

    for(let x=startX; x<=endX; x+=step){
        mainCtx.beginPath();
        mainCtx.moveTo(toX(x),0);
        mainCtx.lineTo(toX(x),height);
        mainCtx.stroke();
    }

    const startY = Math.floor(-range/step)*step;
    const endY   = Math.ceil(range/step)*step;

    for(let y=startY; y<=endY; y+=step){
        mainCtx.beginPath();
        mainCtx.moveTo(0,toY(y));
        mainCtx.lineTo(width,toY(y));
        mainCtx.stroke();
    }


    // ===== AXIS =====
    mainCtx.strokeStyle = "white";
    mainCtx.lineWidth   = 2;

    mainCtx.beginPath();
    mainCtx.moveTo(0,centerY);
    mainCtx.lineTo(width,centerY);
    mainCtx.stroke();

    mainCtx.beginPath();
    mainCtx.moveTo(centerX,0);
    mainCtx.lineTo(centerX,height);
    mainCtx.stroke();


    // ===== NUMBERS =====
    mainCtx.fillStyle="white";
    mainCtx.font="12px Arial";

    for(let x=startX; x<=endX; x+=step){
        mainCtx.fillText(formatNumber(x), toX(x)+4, centerY+15);
    }

    for(let y=startY; y<=endY; y+=step){
        if(y!==0){
            mainCtx.fillText(formatNumber(y), centerX+6, toY(y)-4);
        }
    }


    // ===== CIRCLE =====
    mainCtx.beginPath();
    mainCtx.arc(
        toX(h),
        toY(k),
        r*scale,
        0,
        Math.PI*2
    );

    mainCtx.strokeStyle="#00e5ff";
    mainCtx.lineWidth=3;
    mainCtx.shadowBlur=20;
    mainCtx.shadowColor="#00e5ff";
    mainCtx.stroke();
    mainCtx.shadowBlur=0;


    // ===== CENTER POINT =====
    mainCtx.beginPath();
    mainCtx.arc(toX(h),toY(k),6,0,Math.PI*2);
    mainCtx.fillStyle="gold";
    mainCtx.fill();
}


// ===============================
function animate(){
    current.h += (target.h-current.h)*0.08;
    current.k += (target.k-current.k)*0.08;
    current.r += (target.r-current.r)*0.08;

    drawScene(current.h,current.k,current.r);
    requestAnimationFrame(animate);
}

function drawMainCircle(h,k,r){
    target={h,k,r};
}

animate();