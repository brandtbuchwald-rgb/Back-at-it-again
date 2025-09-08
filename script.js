const buildBtn = document.getElementById("build");
const resetBtn = document.getElementById("reset");
const canvas = document.getElementById("infographic");
const ctx = canvas.getContext("2d");

// gear slot positions
const gearSlots = {
  helmet: [225, 60],
  armor: [115, 200],
  weapon: [335, 200],
  gloves: [115, 320],
  boots: [335, 320],
  ring: [115, 80],
  necklace: [335, 80],
  accessory: [225, 340]
};

let gearImages = {};

function loadGearImage(slot, file) {
  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.src = e.target.result;
    gearImages[slot] = img;
  };
  reader.readAsDataURL(file);
}

// Hook up file inputs
Object.keys(gearSlots).forEach(slot => {
  document.getElementById(slot).addEventListener("change", e => {
    if (e.target.files[0]) {
      loadGearImage(slot, e.target.files[0]);
    }
  });
});

buildBtn.addEventListener("click", () => {
  const atk = document.getElementById("atk").value || 550;
  const def = document.getElementById("def").value || 550;
  const crit = document.getElementById("crit").value || 10;
  const atkspd = document.getElementById("atkspd").value || 5;
  const eva = document.getElementById("eva").value || 5;

  canvas.width = 450;
  canvas.height = 600;

  // Background
  ctx.fillStyle = "#111";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Title
  ctx.fillStyle = "#fff";
  ctx.font = "bold 18px Arial";
  ctx.fillText("Hunter Gear Infographic", 90, 30);

  // Hunter placeholder (circle in center)
  ctx.beginPath();
  ctx.arc(225, 200, 40, 0, 2 * Math.PI);
  ctx.fillStyle = "#4444ff";
  ctx.fill();

  // Draw gear if uploaded
  Object.keys(gearSlots).forEach(slot => {
    const [x, y] = gearSlots[slot];
    if (gearImages[slot]) {
      ctx.drawImage(gearImages[slot], x - 25, y - 25, 50, 50);
    } else {
      // fallback box
      ctx.fillStyle = "#663399";
      ctx.fillRect(x - 25, y - 25, 50, 50);
    }
  });

  // Stats
  ctx.fillStyle = "#fff";
  ctx.font = "16px Arial";
  ctx.fillText(`ATK: ${atk}`, 50, 420);
  ctx.fillText(`DEF: ${def}`, 50, 450);
  ctx.fillText(`CRIT: ${crit}%`, 50, 480);
  ctx.fillText(`ATK SPD: ${atkspd}%`, 50, 510);
  ctx.fillText(`Evasion: ${eva}%`, 50, 540);
});

resetBtn.addEventListener("click", () => {
  document.getElementById("atk").value = 550;
  document.getElementById("def").value = 550;
  document.getElementById("crit").value = 10;
  document.getElementById("atkspd").value = 5;
  document.getElementById("eva").value = 5;
  gearImages = {};
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});
