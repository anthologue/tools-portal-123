// Robot Arm Reach: finds and draws the tip of a two-part robot arm.
(function () {
  const START = { upper: 100, fore: 80, shoulder: 30, elbow: 60 };
  const arm = { ...START };

  const byId = (id) => document.getElementById(id);
  const cos = (degrees) => Math.cos((degrees * Math.PI) / 180);
  const sin = (degrees) => Math.sin((degrees * Math.PI) / 180);

  // --- The math ---

  // Lengths in cm, angles in degrees. The shoulder is at (0, 0) and y points up.
  function findArm({ upper, fore, shoulder, elbow }) {
    const direction = shoulder + elbow;
    const elbowPoint = { x: upper * cos(shoulder), y: upper * sin(shoulder) };
    const forePart = { x: fore * cos(direction), y: fore * sin(direction) };
    const tip = { x: elbowPoint.x + forePart.x, y: elbowPoint.y + forePart.y };
    return { direction, elbowPoint, forePart, tip };
  }

  // --- Showing numbers ---

  // Uses a real minus sign, and never shows "-0.0".
  function show(number, decimals) {
    const text = Math.abs(number).toFixed(decimals);
    return number < 0 && Number(text) !== 0 ? "−" + text : text;
  }

  // Puts brackets around a negative number that follows a plus sign.
  function showAdded(number, decimals, unit = "") {
    const text = show(number, decimals) + unit;
    return text.startsWith("−") ? "(" + text + ")" : text;
  }

  // --- The drawing ---

  function setAttributes(element, values) {
    for (const name in values) element.setAttribute(name, values[name]);
  }

  function addToGrid(tag, values, text) {
    const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
    setAttributes(element, values);
    if (text) element.textContent = text;
    byId("grid").append(element);
  }

  function drawGrid() {
    for (let cm = -300; cm <= 300; cm += 100) {
      const kind = cm === 0 ? "axis" : "";
      addToGrid("line", { x1: cm, y1: -320, x2: cm, y2: 320, class: kind });
      addToGrid("line", { x1: -320, y1: cm, x2: 320, y2: cm, class: kind });
      if (Math.abs(cm) === 100 || Math.abs(cm) === 200) {
        addToGrid("text", { x: cm + 4, y: 28 }, show(cm, 0));
        addToGrid("text", { x: 6, y: -cm - 5 }, show(cm, 0));
      }
    }
    addToGrid("text", { x: 298, y: -8 }, "x");
    addToGrid("text", { x: 8, y: -296 }, "y");
  }

  const circlePath = (r) =>
    `M ${-r} 0 A ${r} ${r} 0 1 0 ${r} 0 A ${r} ${r} 0 1 0 ${-r} 0 Z`;

  // In an SVG drawing y points down, so every y is flipped here.
  function drawArm({ elbowPoint, tip }) {
    const elbowEnd = { x: elbowPoint.x, y: -elbowPoint.y };
    const tipEnd = { x: tip.x, y: -tip.y };

    for (const line of document.querySelectorAll(".upper-arm")) {
      setAttributes(line, { x2: elbowEnd.x, y2: elbowEnd.y });
    }
    setAttributes(byId("forearm"), {
      x1: elbowEnd.x, y1: elbowEnd.y, x2: tipEnd.x, y2: tipEnd.y,
    });
    setAttributes(byId("elbow-joint"), { cx: elbowEnd.x, cy: elbowEnd.y });
    setAttributes(byId("tip"), { cx: tipEnd.x, cy: tipEnd.y });
    setAttributes(byId("guides"), {
      d: `M ${tipEnd.x} 0 V ${tipEnd.y} H 0`,
    });

    // The reachable area is a ring: farthest with the elbow straight,
    // nearest with the elbow bent as far as it goes.
    const mostBent = Number(byId("elbow-slider").max);
    const nearest = findArm({ ...arm, elbow: mostBent }).tip;
    setAttributes(byId("reach"), {
      d: circlePath(arm.upper + arm.fore) +
        circlePath(Math.hypot(nearest.x, nearest.y)),
    });
  }

  // --- Updating the page ---

  function sumText(name, wave, part1, part2, total, direction) {
    return (
      `${name} = ${arm.upper} × ${wave}(${show(arm.shoulder, 0)}°)` +
      ` + ${arm.fore} × ${wave}(${show(direction, 0)}°)` +
      ` = ${show(part1, 1)} + ${showAdded(part2, 1)} = ${show(total, 1)} cm`
    );
  }

  function update() {
    const found = findArm(arm);
    const { direction, elbowPoint, forePart, tip } = found;
    drawArm(found);

    const x = show(tip.x, 1) + " cm";
    const y = show(tip.y, 1) + " cm";
    byId("result-x").textContent = x;
    byId("result-y").textContent = y;
    byId("drawing").setAttribute(
      "aria-label", `Drawing of the robot arm. Tip at x = ${x}, y = ${y}`
    );
    byId("step-direction").textContent =
      `${show(arm.shoulder, 0)}° + ${showAdded(arm.elbow, 0, "°")}` +
      ` = ${show(direction, 0)}°`;
    byId("step-x").textContent =
      sumText("x", "cos", elbowPoint.x, forePart.x, tip.x, direction);
    byId("step-y").textContent =
      sumText("y", "sin", elbowPoint.y, forePart.y, tip.y, direction);
  }

  // --- Sliders and number boxes ---

  for (const name in START) {
    const slider = byId(name + "-slider");
    const box = byId(name + "-number");
    const min = Number(slider.min);
    const max = Number(slider.max);

    slider.addEventListener("input", function () {
      arm[name] = Number(slider.value);
      box.value = arm[name];
      update();
    });

    // While typing, only use the number once it is one the arm allows.
    box.addEventListener("input", function () {
      const typed = Number(box.value);
      if (box.value === "" || !Number.isInteger(typed) || typed < min || typed > max) return;
      arm[name] = typed;
      slider.value = typed;
      update();
    });

    // When done typing, round and move the number to the nearest limit.
    // An empty box goes back to the last good number.
    box.addEventListener("change", function () {
      if (box.value !== "") {
        arm[name] = Math.min(max, Math.max(min, Math.round(Number(box.value))));
      }
      box.value = arm[name];
      slider.value = arm[name];
      update();
    });
  }

  byId("controls").addEventListener("submit", (event) => event.preventDefault());

  // The browser puts the sliders and boxes back to their starting values itself.
  byId("controls").addEventListener("reset", function () {
    Object.assign(arm, START);
    update();
  });

  drawGrid();
  update();
})();
