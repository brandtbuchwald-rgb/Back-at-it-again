const buildBtn = document.getElementById("build");
const resetBtn = document.getElementById("reset");
const canvas = document.getElementById("infographic");
const ctx = canvas.getContext("2d");

buildBtn.addEventListener("click", () => {
  // Example base values (later we’ll make inputs)
  const atk = 550;
  const def = 550;
  const crit = 35;
  const atkspd = 12;
  const eva = 16;

  canvas.width = 450;
  canvas.height = 600;

  // Background
  ctx.fillStyle = "#111";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Title
  ctx.fillStyle = "#fff";
  ctx.font = "bold 18px Arial";
  ctx.fillText("Hunter Gear Infographic", 90, 30);

  // Hunter placeholder (circle)
  ctx.beginPath();
  ctx.arc(225, 200, 40, 0, 2 * Math.PI);
  ctx.fillStyle = "#4444ff";
  ctx.fill();

  // Gear slot placeholders
  const gearSlots = [
    [115, 80], [225, 60], [335, 80],  // top row
    [115, 200], [335, 200],           // mid row
    [115, 320], [225, 340], [335, 320] // bottom row
  ];
  ctx.fillStyle = "#663399";
  gearSlots.forEach(([x, y]) => {
    ctx.fillRect(x, y, 50, 50);
  });

  // Stats section
  ctx.fillStyle = "#fff";
  ctx.font = "16px Arial";
  ctx.fillText(`ATK: ${atk}`, 50, 420);
  ctx.fillText(`DEF: ${def}`, 50, 450);
  ctx.fillText(`CRIT: ${crit}%`, 50, 480);
  ctx.fillText(`ATK SPD: ${atkspd}%`, 50, 510);
  ctx.fillText(`Evasion: ${eva}%`, 50, 540);
});

resetBtn.addEventListener("click", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});
