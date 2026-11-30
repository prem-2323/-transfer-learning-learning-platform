const lessons = [
  { id: "why", title: "Why transfer learning?" },
  { id: "explore", title: "Explore a model" },
  { id: "models", title: "Meet the models" },
  { id: "example", title: "Cat vs dog" },
  { id: "playground", title: "Learning lab" }
];

const layerInfo = [
  {
    badge: "INPUT IMAGE",
    title: "Raw 224 x 224 RGB Matrix",
    text: "Computers perceive images as 3D numerical tensors (Height x Width x 3 Color Channels). Each pixel value ranges from 0 to 255. In transfer learning, the backbone network turns these numbers into meaningful geometric visual representations.",
    kernelTitle: '<i class="fa-solid fa-table-cells"></i> 3x3 RGB SAMPLE',
    cells: [
      { v: "R", c: "" }, { v: "G", c: "" }, { v: "B", c: "" },
      { v: "214", c: "pos" }, { v: "182", c: "" }, { v: "149", c: "" },
      { v: "198", c: "pos" }, { v: "167", c: "" }, { v: "132", c: "" }
    ]
  },
  {
    badge: "EARLY LAYERS (FROZEN)",
    title: "Edge, Line, & Gradient Filters",
    text: "Early convolutional layers apply mathematical kernels (like this 3x3 Sobel vertical edge filter) that highlight edges, contrast gradients, and color borders. Because all real-world objects consist of edges, these features are 100% universal across any image dataset.",
    kernelTitle: '<i class="fa-solid fa-border-all"></i> SOBEL EDGE KERNEL',
    cells: [
      { v: "-1", c: "neg" }, { v: "0", c: "" }, { v: "+1", c: "pos" },
      { v: "-2", c: "neg" }, { v: "0", c: "" }, { v: "+2", c: "pos" },
      { v: "-1", c: "neg" }, { v: "0", c: "" }, { v: "+1", c: "pos" }
    ]
  },
  {
    badge: "MIDDLE LAYERS (FROZEN)",
    title: "Textures, Arcs, & Component Shapes",
    text: "Middle layers combine edges using multi-channel kernels (such as Laplacian texture extractors) to detect curves, circular eye shapes, whiskers, and fur textures. Freezing these layers preserves deep visual knowledge learned from ImageNet.",
    kernelTitle: '<i class="fa-solid fa-shapes"></i> LAPLACIAN TEXTURE',
    cells: [
      { v: "-1", c: "neg" }, { v: "-1", c: "neg" }, { v: "-1", c: "neg" },
      { v: "-1", c: "neg" }, { v: "+8", c: "pos" }, { v: "-1", c: "neg" },
      { v: "-1", c: "neg" }, { v: "-1", c: "neg" }, { v: "-1", c: "neg" }
    ]
  },
  {
    badge: "NEW CLASSIFIER HEAD (TRAINED)",
    title: "Grad-CAM Attention & Softmax Head",
    text: "We discard the original 1,000-class ImageNet output layer and attach a new Dense head. Notice in the heatmap how the model focuses strongly on ears, eyes, and snout to output exact probabilities for Cat vs Dog.",
    kernelTitle: '<i class="fa-solid fa-bullseye"></i> SOFTMAX LOGITS',
    cells: [
      { v: "CAT", c: "pos" }, { v: "4.12", c: "pos" }, { v: "98%", c: "pos" },
      { v: "DOG", c: "neg" }, { v: "0.01", c: "neg" }, { v: "2%", c: "neg" },
      { v: "SUM", c: "" }, { v: "e^z", c: "" }, { v: "100%", c: "" }
    ]
  }
];

const modelInfo = {
  MobileNetV2: {
    letter: '<i class="fa-solid fa-mobile-screen"></i>',
    label: "BEST FIT FOR MOBILE & EMBEDDED",
    copy: "is the ideal choice for edge devices, Raspberry Pi, smartphones, and web browser execution. It takes up only 14 MB of storage and runs at over 60 FPS while retaining high accuracy.",
    speed: 95,
    size: 96,
    acc: 78
  },
  ResNet50: {
    letter: '<i class="fa-solid fa-microchip"></i>',
    label: "BEST FIT FOR HIGH ACCURACY",
    copy: "is the workhorse of modern computer vision. Its 50 convolutional layers utilize identity skip connections to solve the vanishing gradient problem, making it exceptionally stable for fine-tuning.",
    speed: 68,
    size: 62,
    acc: 92
  },
  VGG16: {
    letter: '<i class="fa-solid fa-server"></i>',
    label: "BEST FIT FOR EDUCATION & TRANSPARENCY",
    copy: "is an iconic, straightforward convolutional architecture consisting of standard 3x3 filter convolutions stacked sequentially. While large (528 MB), its uniform structure makes it ideal for learning layer mechanisms.",
    speed: 35,
    size: 24,
    acc: 76
  }
};

const pipelineSteps = [
  "Choose a pre-trained backbone model (e.g., MobileNet or ResNet)",
  "Prepare and augment labeled target images (Cats and Dogs)",
  "Freeze the feature extraction backbone weights",
  "Replace the top layer with a new custom classification head",
  "Train the new head and evaluate accuracy on unseen test data"
];

const activeActivityNames = ["Neural network explorer", "Build the pipeline", "Knowledge quiz"];

const quizQuestions = [
  {
    q: "What is the primary advantage of Transfer Learning over training from scratch?",
    options: [
      "It eliminates the need for any mathematical code",
      "It reuses pre-trained visual features, requiring 90% less data and compute",
      "It forces images to be converted into sound waves",
      "It makes neural networks 100% immune to all errors"
    ],
    answer: 1,
    why: "By reusing features already learned from millions of photos, transfer learning achieves high accuracy in minutes with only a fraction of the training data."
  },
  {
    q: "In a transfer learning workflow, which component is replaced first?",
    options: [
      "The input image resolution",
      "The GPU memory chip",
      "The final classification head (output layer)",
      "All convolutional filters in the model"
    ],
    answer: 2,
    why: "The original classification head was trained for 1,000 ImageNet categories. We replace it with a new head matching our target classes (e.g., Cat vs Dog)."
  },
  {
    q: "What visual patterns do early convolutional layers detect?",
    options: [
      "Universal edges, lines, contrast gradients, and textures",
      "The final category name as a string",
      "The file extension of the input image",
      "The exact breed history of the animal"
    ],
    answer: 0,
    why: "Early CNN layers act as spatial edge and gradient detectors, which are universal across virtually all images in the physical world."
  },
  {
    q: "What does 'freezing' a layer mean during training?",
    options: [
      "Cooling down the GPU hardware with liquid nitrogen",
      "Preventing that layer's weights from updating during backpropagation",
      "Deleting the layer from the neural network entirely",
      "Pausing computer execution for 10 seconds"
    ],
    answer: 1,
    why: "Freezing keeps the pre-trained weights static so that initial training of the new head doesn't distort or destroy the pre-trained representations."
  },
  {
    q: "Why must a model be evaluated on a separate, unseen test set?",
    options: [
      "To deliberately make training take longer",
      "To measure how well the model generalizes to new real-world images",
      "Because the training images are automatically deleted",
      "To train the model a second time"
    ],
    answer: 1,
    why: "Testing on unseen data is the only legitimate test of generalization. Testing on training data results in deceptive, overfitted metrics."
  }
];

const storageKey = "transferlabVisualLesson";
const defaultState = { chapters: [], activities: [], quizScore: null, quizDone: false, pipelineOrder: [] };
let state = loadState();
let toastTimer;
let simPlayTimer = null;
let autoTourTimer = null;
let currentQuestion = 0;
let selectedAnswer = null;
let quizAnswers = [];
let storyStep = 0;
let lastFocusedElement = null;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (!saved || typeof saved !== "object") return { ...defaultState };
    return {
      ...defaultState,
      ...saved,
      chapters: Array.isArray(saved.chapters) ? saved.chapters : [],
      activities: Array.isArray(saved.activities)
        ? saved.activities.filter(a => activeActivityNames.includes(a))
        : []
    };
  } catch {
    return { ...defaultState };
  }
}

function saveState() {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch { /* localStorage fallback */ }
  renderProgress();
}

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${message}`;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

function markActivity(name, message = "Activity complete — nice work!") {
  if (!state.activities.includes(name)) {
    state.activities.push(name);
    saveState();
  }
  showToast(message);
}

function renderProgress() {
  const chaptersComplete = Math.min(state.chapters.length, lessons.length);
  const activeDone = state.activities.filter(a => activeActivityNames.includes(a));
  const activitiesComplete = Math.min(activeDone.length, activeActivityNames.length);
  const ratio = (chaptersComplete / lessons.length) * 60 + (activitiesComplete / activeActivityNames.length) * 25 + (state.quizDone ? 15 : 0);
  const percent = Math.round(ratio);
  const percentEl = $("#sidebarPercent");
  const barEl = $("#sidebarProgressBar");
  const textEl = $("#sidebarProgressText");
  if (percentEl) percentEl.textContent = `${percent}%`;
  if (barEl) barEl.style.width = `${percent}%`;
  if (textEl) textEl.textContent = percent >= 100 ? "Course 100% mastered!" : `${chaptersComplete} of ${lessons.length} modules explored`;

  // Render activity completion badges on activities.html
  $$("[data-activity-name]").forEach(card => {
    const name = card.dataset.activityName;
    const isDone = state.activities.includes(name) || (name === "Knowledge quiz" && state.quizDone);
    card.classList.toggle("is-done", isDone);
    const wrap = $(".activity-art-wrap", card);
    if (!wrap) return;
    const existing = $(".activity-done-pill", wrap);
    if (isDone && !existing) {
      const pill = document.createElement("span");
      pill.className = "activity-done-pill";
      pill.innerHTML = '<i class="fa-solid fa-circle-check"></i> Completed';
      wrap.append(pill);
    } else if (!isDone && existing) {
      existing.remove();
    }
  });

  // Render chapter visited badges on index.html
  $$("[data-chapter-card]").forEach(card => {
    const ch = card.dataset.chapterCard;
    const visited = state.chapters.includes(ch) || (ch === "check" && state.quizDone);
    const media = $(".path-card-media", card);
    if (!media) return;
    const existing = $(".path-visited-badge", media);
    if (visited && !existing) {
      const badge = document.createElement("span");
      badge.className = "path-visited-badge";
      badge.innerHTML = '<i class="fa-solid fa-check"></i> Explored';
      media.append(badge);
    } else if (!visited && existing) {
      existing.remove();
    }
  });
}

function markChapter(id) {
  if (!lessons.some(lesson => lesson.id === id) || state.chapters.includes(id)) return;
  state.chapters.push(id);
  saveState();
}

function setActiveNavigation(id) {
  $$(".nav-link").forEach(link => link.classList.toggle("active", link.dataset.section === id));
}

function setupNavigation() {
  const menuButton = $("#menuButton");
  const sidebar = $("#sidebar");
  const currentPage = document.body.dataset.page || "home";
  setActiveNavigation(currentPage === "playground" ? "playground" : currentPage);
  if (currentPage !== "home" && currentPage !== "check") markChapter(currentPage);
  if (menuButton && sidebar) {
    menuButton.addEventListener("click", () => {
      const open = sidebar.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
  }
  $$(".nav-link").forEach(link => link.addEventListener("click", () => {
    const id = link.dataset.section;
    setActiveNavigation(id);
    if (sidebar) sidebar.classList.remove("open");
    if (menuButton) menuButton.setAttribute("aria-expanded", "false");
  }));
}

function setupHeroInteractive() {
  const buttons = $$("[data-hero-sample]");
  if (!buttons.length) return;
  const img = $("#heroInputImg");
  const chip = $("#heroPredictionChip");
  const outCat = $("#heroOutCat");
  const outDog = $("#heroOutDog");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const isCat = btn.dataset.heroSample === "cat";
      buttons.forEach(b => b.classList.toggle("active", b === btn));
      if (img) img.src = isCat ? "assets/cat-photo.jpg" : "assets/dog-photo.jpg";
      if (chip) {
        chip.innerHTML = isCat
          ? '<i class="fa-solid fa-cat"></i> <b>CAT 98.4%</b>'
          : '<i class="fa-solid fa-dog"></i> <b>DOG 99.1%</b>';
      }
      if (outCat) outCat.classList.toggle("active-output-node", isCat);
      if (outDog) outDog.classList.toggle("active-output-node", !isCat);
      showToast(`Live demo switched to real ${isCat ? "Cat" : "Dog"} image`);
    });
  });
}

function setupLayerExplorer() {
  const panel = $("#modelExplorer");
  if (!panel) return;
  const stageCards = $$(".explorer-stage-card", panel);
  const controlButtons = $$(".layer-control");
  const animalButtons = $$("[data-explore-animal]");
  const autoTourBtn = $("#autoTourLayersBtn");
  let currentLayer = 0;

  function selectLayer(index, fromUser = true) {
    currentLayer = index;
    controlButtons.forEach(control => {
      const active = Number(control.dataset.layer) === index;
      control.classList.toggle("active", active);
      control.setAttribute("aria-pressed", String(active));
    });
    panel.dataset.selected = String(index);
    stageCards.forEach((card, idx) => {
      card.classList.toggle("stage-active", idx === index);
    });
    const info = layerInfo[index];
    const detailBadge = $(".detail-badge", panel);
    const detailTitle = $(".explorer-detail h4", panel);
    const detailText = $(".explorer-detail p", panel);
    const kernelBox = $("#kernelPreviewBox");

    if (detailBadge) detailBadge.innerHTML = `<i class="fa-solid fa-circle-info"></i> ${info.badge}`;
    if (detailTitle) detailTitle.textContent = info.title;
    if (detailText) detailText.textContent = info.text;
    if (kernelBox && info.cells) {
      kernelBox.innerHTML = `
        <small>${info.kernelTitle}</small>
        <div class="kernel-grid">
          ${info.cells.map(cell => `<span class="kernel-cell ${cell.c}">${cell.v}</span>`).join("")}
        </div>
      `;
    }
    if (fromUser && index > 0) markActivity("Neural network explorer", "Layer inspected — notice the pattern hierarchy!");
  }

  controlButtons.forEach(button => button.addEventListener("click", () => {
    stopAutoTour();
    selectLayer(Number(button.dataset.layer), true);
  }));

  stageCards.forEach(card => {
    card.addEventListener("click", () => {
      stopAutoTour();
      selectLayer(Number(card.dataset.layer), true);
    });
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        stopAutoTour();
        selectLayer(Number(card.dataset.layer), true);
      }
    });
  });

  // Switch Cat / Dog real CNN maps
  animalButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const isCat = btn.dataset.exploreAnimal === "cat";
      animalButtons.forEach(b => b.classList.toggle("active", b === btn));
      const img0 = $("#stageImg0");
      const img1 = $("#stageImg1");
      const img2 = $("#stageImg2");
      const img3 = $("#stageImg3");
      const overlay = $("#exploreScoreOverlay");

      if (img0) img0.src = isCat ? "assets/cat-photo.jpg" : "assets/dog-photo.jpg";
      if (img1) img1.src = isCat ? "assets/feature-edges.jpg" : "assets/dog-edges.jpg";
      if (img2) img2.src = isCat ? "assets/feature-textures.jpg" : "assets/dog-textures.jpg";
      if (img3) img3.src = isCat ? "assets/cat-heatmap.jpg" : "assets/dog-heatmap.jpg";
      if (overlay) {
        overlay.innerHTML = isCat
          ? '<span class="score-cat"><i class="fa-solid fa-cat"></i> CAT: 98.4%</span><span class="score-dog"><i class="fa-solid fa-dog"></i> DOG: 1.6%</span>'
          : '<span class="score-cat"><i class="fa-solid fa-dog"></i> DOG: 99.1%</span><span class="score-dog"><i class="fa-solid fa-cat"></i> CAT: 0.9%</span>';
      }
      showToast(`Loaded real ${isCat ? "Cat" : "Dog"} CNN feature activation maps`);
    });
  });

  function stopAutoTour() {
    if (autoTourTimer) {
      clearInterval(autoTourTimer);
      autoTourTimer = null;
    }
    if (autoTourBtn) {
      autoTourBtn.classList.remove("playing");
      autoTourBtn.innerHTML = '<i class="fa-solid fa-play"></i> Auto-Tour Layers';
    }
  }

  if (autoTourBtn) {
    autoTourBtn.addEventListener("click", () => {
      if (autoTourTimer) {
        stopAutoTour();
        return;
      }
      autoTourBtn.classList.add("playing");
      autoTourBtn.innerHTML = '<i class="fa-solid fa-pause"></i> Pause Tour';
      let step = (currentLayer + 1) % 4;
      selectLayer(step, true);
      autoTourTimer = setInterval(() => {
        step = (step + 1) % 4;
        selectLayer(step, false);
      }, 2200);
    });
  }
}

function setupModelCards() {
  if (!$("#modelCards")) return;

  function selectModel(name) {
    const detail = modelInfo[name];
    if (!detail) return;
    $$(".model-info-card").forEach(item => {
      const selected = item.dataset.model === name;
      item.classList.toggle("selected", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    $$("[data-model-row]").forEach(row => {
      row.classList.toggle("row-selected", row.dataset.modelRow === name);
    });

    const iconEl = $(".model-detail-icon");
    const labelEl = $(".model-detail-panel .micro-label");
    const copyEl = $(".model-detail-panel p");
    if (iconEl) iconEl.innerHTML = detail.letter;
    if (labelEl) labelEl.textContent = detail.label;
    if (copyEl) copyEl.innerHTML = `<strong>${name}</strong> ${detail.copy}`;

    const gSpeed = $("#gaugeSpeed"), vSpeed = $("#valSpeed");
    const gSize = $("#gaugeSize"), vSize = $("#valSize");
    const gAcc = $("#gaugeAcc"), vAcc = $("#valAcc");
    if (gSpeed) gSpeed.style.width = `${detail.speed}%`;
    if (vSpeed) vSpeed.textContent = `${detail.speed}%`;
    if (gSize) gSize.style.width = `${detail.size}%`;
    if (vSize) vSize.textContent = `${detail.size}%`;
    if (gAcc) gAcc.style.width = `${detail.acc}%`;
    if (vAcc) vAcc.textContent = `${detail.acc}%`;

    markActivity("Meet the models", `Inspected ${name} architecture & benchmarks.`);
  }

  $$(".model-info-card").forEach(card => card.addEventListener("click", () => selectModel(card.dataset.model)));
  $$("[data-recommend]").forEach(btn => btn.addEventListener("click", () => selectModel(btn.dataset.recommend)));
}

function setupSimulator() {
  const slider = $("#epochSlider");
  if (!slider) return;
  const epochVal = $("#epochVal");
  const playBtn = $("#simPlayBtn");
  const scratchAcc = $("#scratchAcc");
  const scratchBar = $("#scratchBar");
  const scratchNote = $("#scratchNote");
  const transferAcc = $("#transferAcc");
  const transferBar = $("#transferBar");
  const transferNote = $("#transferNote");
  const scratchPath = $("#scratchCurvePath");
  const transferPath = $("#transferCurvePath");
  const guideLine = $("#epochGuideLine");
  const scratchDot = $("#scratchDot");
  const transferDot = $("#transferDot");

  function calcScratch(ep) {
    return Math.min(78.5, +(50.0 + (28.5 * (1 - Math.exp(-0.09 * ep)))).toFixed(1));
  }
  function calcTransfer(ep) {
    return Math.min(99.4, +(88.5 + (10.9 * (1 - Math.exp(-0.45 * ep)))).toFixed(1));
  }
  function mapX(ep) {
    return 40 + ((ep - 1) / 19) * 545;
  }
  function mapY(acc) {
    // 50% -> y=125, 100% -> y=20
    return 125 - ((acc - 50) / 50) * 105;
  }

  // Draw full SVG curve paths once
  if (scratchPath && transferPath) {
    let sD = "", tD = "";
    for (let e = 1; e <= 20; e++) {
      const x = mapX(e).toFixed(1);
      const sy = mapY(calcScratch(e)).toFixed(1);
      const ty = mapY(calcTransfer(e)).toFixed(1);
      sD += (e === 1 ? `M${x} ${sy}` : ` L${x} ${sy}`);
      tD += (e === 1 ? `M${x} ${ty}` : ` L${x} ${ty}`);
    }
    scratchPath.setAttribute("d", sD);
    transferPath.setAttribute("d", tD);
  }

  function updateEpoch() {
    const epoch = Number(slider.value);
    if (epochVal) epochVal.textContent = epoch;
    const sAcc = calcScratch(epoch);
    const tAcc = calcTransfer(epoch);

    if (scratchAcc) scratchAcc.textContent = `${sAcc}%`;
    if (scratchBar) scratchBar.style.width = `${sAcc}%`;
    if (transferAcc) transferAcc.textContent = `${tAcc}%`;
    if (transferBar) transferBar.style.width = `${tAcc}%`;

    const gx = mapX(epoch).toFixed(1);
    const sy = mapY(sAcc).toFixed(1);
    const ty = mapY(tAcc).toFixed(1);

    if (guideLine) {
      guideLine.setAttribute("x1", gx);
      guideLine.setAttribute("x2", gx);
    }
    if (scratchDot) {
      scratchDot.setAttribute("cx", gx);
      scratchDot.setAttribute("cy", sy);
    }
    if (transferDot) {
      transferDot.setAttribute("cx", gx);
      transferDot.setAttribute("cy", ty);
    }

    if (scratchNote) {
      scratchNote.textContent = epoch <= 5
        ? "Slow progress: struggling to construct initial basic edge filters from scratch."
        : epoch <= 12
        ? "Mid progress: learning textures slowly, vulnerable to overfitting on small datasets."
        : "Plateau: requires 100+ more epochs and 50,000+ more images to reach 90%.";
    }

    if (transferNote) {
      transferNote.textContent = epoch <= 3
        ? "Fast start: immediate 90%+ accuracy because edge & texture filters are pre-trained!"
        : epoch <= 8
        ? "Optimal convergence: custom head fully tuned for Cat vs Dog discrimination."
        : "State-of-the-art: 99%+ accuracy reached with minimal GPU consumption!";
    }
  }

  function stopSim() {
    if (simPlayTimer) {
      clearInterval(simPlayTimer);
      simPlayTimer = null;
    }
    if (playBtn) playBtn.innerHTML = '<i class="fa-solid fa-play"></i> Simulate Training';
  }

  if (playBtn) {
    playBtn.addEventListener("click", () => {
      if (simPlayTimer) {
        stopSim();
        return;
      }
      if (Number(slider.value) >= 20) slider.value = "1";
      updateEpoch();
      playBtn.innerHTML = '<i class="fa-solid fa-pause"></i> Pause Sim';
      simPlayTimer = setInterval(() => {
        const next = Number(slider.value) + 1;
        if (next > 20) {
          stopSim();
          showToast("Simulation complete — Transfer Learning wins at 99.4%!");
          return;
        }
        slider.value = String(next);
        updateEpoch();
      }, 260);
    });
  }

  slider.addEventListener("input", () => {
    stopSim();
    updateEpoch();
  });
  updateEpoch();
}

function setupStory() {
  const nextButton = $("#storyNext");
  const steps = $$(".story-step");
  if (!nextButton || !steps.length) return;

  function updateStory() {
    steps.forEach((step, index) => step.classList.toggle("active", index === storyStep));
    const label = $("#storyProgressLabel");
    const bar = $("#storyProgressBar");
    if (label) label.textContent = `Step ${storyStep + 1} of 4`;
    if (bar) bar.style.width = `${((storyStep + 1) / 4) * 100}%`;
    nextButton.innerHTML = storyStep === 3
      ? 'Finish the story <i class="fa-solid fa-circle-check"></i>'
      : 'Next step <i class="fa-solid fa-arrow-right"></i>';
  }

  steps.forEach((step, idx) => {
    step.addEventListener("click", () => {
      storyStep = idx;
      updateStory();
    });
    step.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        storyStep = idx;
        updateStory();
      }
    });
  });

  nextButton.addEventListener("click", () => {
    if (storyStep < 3) {
      storyStep += 1;
      updateStory();
      return;
    }
    markActivity("Cat and dog story", "You completed the 4-step workflow journey!");
    storyStep = 0;
    updateStory();
    nextButton.innerHTML = 'Replay the story <i class="fa-solid fa-rotate-right"></i>';
  });
}

function setupSampleToggles() {
  const catBtn = $("#toggleCatBtn");
  const dogBtn = $("#toggleDogBtn");
  const journeyPhoto = $("#journeyPhoto");
  const journeyThumb = $("#journeyThumb");
  const journeyPredictedLabel = $("#journeyPredictedLabel");
  const journeyResultShort = $("#journeyResultShort");
  const journeyMeterBar = $("#journeyMeterBar");
  const jMini1 = $("#jMini1");
  const jMini2 = $("#jMini2");
  const jMini3 = $("#jMini3");
  const jMini4 = $("#jMini4");
  const jMini4Label = $("#jMini4Label");

  if (!catBtn || !dogBtn) return;

  function setSample(type) {
    const isCat = type === "cat";
    catBtn.classList.toggle("active", isCat);
    dogBtn.classList.toggle("active", !isCat);

    const imgSrc = isCat ? "assets/cat-photo.jpg" : "assets/dog-photo.jpg";
    if (journeyPhoto) journeyPhoto.src = imgSrc;
    if (journeyThumb) journeyThumb.src = imgSrc;
    if (jMini1) jMini1.src = imgSrc;
    if (jMini2) jMini2.src = isCat ? "assets/feature-edges.jpg" : "assets/dog-edges.jpg";
    if (jMini3) jMini3.src = isCat ? "assets/feature-textures.jpg" : "assets/dog-textures.jpg";
    if (jMini4) jMini4.src = isCat ? "assets/cat-heatmap.jpg" : "assets/dog-heatmap.jpg";
    if (jMini4Label) jMini4Label.textContent = isCat ? "Cat attention map" : "Dog attention map";

    if (journeyPredictedLabel) {
      journeyPredictedLabel.innerHTML = isCat
        ? '<i class="fa-solid fa-cat"></i> CAT <small>98.4%</small>'
        : '<i class="fa-solid fa-dog"></i> DOG <small>99.1%</small>';
    }
    if (journeyResultShort) {
      journeyResultShort.textContent = isCat ? "Cat: 98.4%" : "Dog: 99.1%";
    }
    if (journeyMeterBar) {
      journeyMeterBar.style.width = isCat ? "98.4%" : "99.1%";
    }

    const scene = $("#transferAnimation");
    if (scene && journeyPhoto) {
      journeyPhoto.style.animation = "none";
      void scene.offsetWidth;
      journeyPhoto.style.animation = "";
    }
    showToast(`Loaded real ${isCat ? "Cat" : "Dog"} sample into forward-pass pipeline`);
  }

  catBtn.addEventListener("click", () => setSample("cat"));
  dogBtn.addEventListener("click", () => setSample("dog"));
}

function openModal(content, trigger) {
  lastFocusedElement = trigger || document.activeElement;
  const modalContent = $("#modalContent");
  if (!modalContent) return;
  modalContent.replaceChildren(content);
  const backdrop = $("#modalBackdrop");
  if (!backdrop) return;
  backdrop.classList.add("show");
  backdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  setTimeout(() => {
    const closeBtn = $("#modalClose");
    if (closeBtn) closeBtn.focus();
  }, 20);
}

function closeModal() {
  const backdrop = $("#modalBackdrop");
  if (!backdrop || !backdrop.classList.contains("show")) return;
  backdrop.classList.remove("show");
  backdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  const modalContent = $("#modalContent");
  if (modalContent) modalContent.replaceChildren();
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") lastFocusedElement.focus();
}

function modalShell(kicker, title, lead) {
  const fragment = document.createDocumentFragment();
  const kickerEl = document.createElement("div");
  kickerEl.className = "modal-kicker";
  kickerEl.innerHTML = `<i class="fa-solid fa-graduation-cap"></i> ${kicker}`;
  const titleEl = document.createElement("h2");
  titleEl.id = "modalTitle";
  titleEl.textContent = title;
  const leadEl = document.createElement("p");
  leadEl.className = "modal-lead";
  leadEl.textContent = lead;
  fragment.append(kickerEl, titleEl, leadEl);
  return fragment;
}

function addModalFooter(parent, primaryText, primaryAction, secondaryText = "Close") {
  const footer = document.createElement("div");
  footer.className = "modal-footer";
  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.className = "button button-muted button-small";
  closeButton.textContent = secondaryText;
  closeButton.addEventListener("click", closeModal);
  const primaryButton = document.createElement("button");
  primaryButton.type = "button";
  primaryButton.className = "button button-purple button-small";
  primaryButton.innerHTML = primaryText;
  primaryButton.addEventListener("click", primaryAction);
  footer.append(closeButton, primaryButton);
  parent.append(footer);
  return primaryButton;
}

function createPipelineModal(trigger) {
  const fragment = document.createDocumentFragment();
  fragment.append(modalShell("ACTIVITY 02 &middot; ENGINEERING PIPELINE", "Build the Learning Pipeline", "Drag or use the arrows to arrange the transfer learning stages in the correct engineering sequence."));
  const list = document.createElement("div");
  list.className = "pipeline-list";
  list.setAttribute("aria-label", "Transfer learning steps. Drag or move to reorder.");
  const shuffled = [pipelineSteps[2], pipelineSteps[4], pipelineSteps[0], pipelineSteps[3], pipelineSteps[1]];
  let dragged = null;

  function renderRows() {
    list.replaceChildren();
    shuffled.forEach((step, index) => {
      const row = document.createElement("div");
      row.className = "pipeline-row";
      row.draggable = true;
      row.dataset.step = step;
      row.addEventListener("dragstart", event => {
        dragged = row;
        row.classList.add("dragging");
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", step);
      });
      row.addEventListener("dragend", () => {
        row.classList.remove("dragging");
        $$(".pipeline-row", list).forEach(item => item.classList.remove("drag-over"));
      });
      row.addEventListener("dragover", event => {
        event.preventDefault();
        row.classList.add("drag-over");
      });
      row.addEventListener("dragleave", () => row.classList.remove("drag-over"));
      row.addEventListener("drop", event => {
        event.preventDefault();
        row.classList.remove("drag-over");
        if (!dragged || dragged === row) return;
        const from = shuffled.indexOf(dragged.dataset.step);
        const to = shuffled.indexOf(step);
        const [moved] = shuffled.splice(from, 1);
        shuffled.splice(to, 0, moved);
        renderRows();
      });

      const handle = document.createElement("span");
      handle.className = "drag-handle";
      handle.innerHTML = '<i class="fa-solid fa-grip-vertical"></i>';
      handle.setAttribute("aria-hidden", "true");
      const num = document.createElement("span");
      num.className = "pipeline-num";
      num.textContent = `0${index + 1}`;
      const text = document.createElement("span");
      text.className = "pipeline-text";
      text.textContent = step;

      const controls = document.createElement("div");
      controls.className = "move-buttons";
      const up = document.createElement("button");
      up.type = "button";
      up.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
      up.setAttribute("aria-label", `Move step up`);
      up.disabled = index === 0;
      up.addEventListener("click", () => movePipelineStep(index, -1));
      const down = document.createElement("button");
      down.type = "button";
      down.innerHTML = '<i class="fa-solid fa-arrow-down"></i>';
      down.setAttribute("aria-label", `Move step down`);
      down.disabled = index === shuffled.length - 1;
      down.addEventListener("click", () => movePipelineStep(index, 1));
      controls.append(up, down);

      row.append(handle, num, text, controls);
      list.append(row);
    });
  }

  function movePipelineStep(index, direction) {
    const destination = index + direction;
    if (destination < 0 || destination >= shuffled.length) return;
    [shuffled[index], shuffled[destination]] = [shuffled[destination], shuffled[index]];
    renderRows();
  }

  renderRows();
  const feedback = document.createElement("div");
  feedback.className = "pipeline-feedback";
  feedback.id = "pipelineFeedback";
  feedback.setAttribute("aria-live", "polite");
  fragment.append(list, feedback);

  const primary = addModalFooter(fragment, 'Check the order <i class="fa-solid fa-arrow-right"></i>', () => {
    const correct = shuffled.every((step, index) => step === pipelineSteps[index]);
    feedback.innerHTML = correct
      ? '<i class="fa-solid fa-circle-check"></i> Correct Sequence! Backbone selection &rarr; Data prep &rarr; Freezing &rarr; Attaching head &rarr; Evaluation.'
      : '<i class="fa-solid fa-circle-xmark"></i> Not quite in order. Remember: Choose pre-trained model &rarr; Prep images &rarr; Freeze backbone &rarr; Replace head &rarr; Train &amp; evaluate.';
    feedback.classList.toggle("success", correct);
    if (correct) {
      primary.innerHTML = 'Completed <i class="fa-solid fa-check"></i>';
      markActivity("Build the pipeline");
    }
  });
  openModal(fragment, trigger);
}

function setupActivities() {
  $$('[data-open="pipeline"]').forEach(button => button.addEventListener("click", () => createPipelineModal(button)));
}

function renderQuizQuestion() {
  selectedAnswer = null;
  const quizArea = $("#quizArea");
  if (!quizArea) return;
  quizArea.replaceChildren();
  const question = quizQuestions[currentQuestion];
  const panel = document.createElement("div");
  panel.className = "quiz-panel";

  const top = document.createElement("div");
  top.className = "quiz-panel-top";
  const count = document.createElement("span");
  count.innerHTML = `<i class="fa-solid fa-question"></i> QUESTION ${currentQuestion + 1} OF ${quizQuestions.length}`;
  const progressText = document.createElement("strong");
  progressText.textContent = `${Math.round((currentQuestion / quizQuestions.length) * 100)}%`;
  top.append(count, progressText);

  const track = document.createElement("div");
  track.className = "quiz-progress-track";
  const bar = document.createElement("span");
  bar.style.width = `${(currentQuestion / quizQuestions.length) * 100}%`;
  track.append(bar);

  const heading = document.createElement("h3");
  heading.textContent = question.q;

  const answers = document.createElement("div");
  answers.className = "quiz-answers";

  const feedback = document.createElement("div");
  feedback.className = "quiz-feedback";
  feedback.hidden = true;
  feedback.setAttribute("aria-live", "polite");

  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "quiz-answer";
    const letter = document.createElement("span");
    letter.className = "answer-letter";
    letter.textContent = String.fromCharCode(65 + index);
    const text = document.createElement("span");
    text.textContent = option;
    button.append(letter, text);
    button.addEventListener("click", () => chooseAnswer(index, button, answers, feedback, question));
    answers.append(button);
  });

  const bottom = document.createElement("div");
  bottom.className = "quiz-panel-bottom";
  const hint = document.createElement("small");
  hint.textContent = "Select an option to test your intuition.";
  const next = document.createElement("button");
  next.type = "button";
  next.className = "button button-purple";
  next.disabled = true;
  next.innerHTML = currentQuestion === quizQuestions.length - 1
    ? 'See my score <i class="fa-solid fa-trophy"></i>'
    : 'Next question <i class="fa-solid fa-arrow-right"></i>';
  next.addEventListener("click", () => {
    if (selectedAnswer === null) return;
    if (currentQuestion < quizQuestions.length - 1) {
      currentQuestion += 1;
      renderQuizQuestion();
    } else renderQuizResult();
  });

  bottom.append(hint, next);
  panel.append(top, track, heading, answers, feedback, bottom);
  quizArea.append(panel);
}

function chooseAnswer(index, button, answers, feedback, question) {
  if (selectedAnswer !== null) return;
  selectedAnswer = index;
  quizAnswers[currentQuestion] = index;
  $$(".quiz-answer", answers).forEach(answer => { answer.disabled = true; });
  button.classList.add(index === question.answer ? "correct" : "incorrect");
  if (index !== question.answer) $$(".quiz-answer", answers)[question.answer].classList.add("correct");
  feedback.hidden = false;
  feedback.replaceChildren();
  const strong = document.createElement("strong");
  strong.innerHTML = index === question.answer
    ? '<i class="fa-solid fa-circle-check"></i> Exactly right! '
    : '<i class="fa-solid fa-circle-xmark"></i> Incorrect. ';
  feedback.append(strong, document.createTextNode(question.why));
  const hintEl = $(".quiz-panel-bottom small");
  if (hintEl) hintEl.textContent = "Explanation unlocked.";
  const nextBtn = $(".quiz-panel-bottom .button");
  if (nextBtn) nextBtn.disabled = false;
}

function renderQuizResult() {
  const correct = quizAnswers.reduce((total, answer, index) => total + (answer === quizQuestions[index].answer ? 1 : 0), 0);
  const score = Math.round((correct / quizQuestions.length) * 100);
  state.quizScore = score;
  state.quizDone = true;
  if (!state.activities.includes("Knowledge quiz")) state.activities.push("Knowledge quiz");
  saveState();
  const quizArea = $("#quizArea");
  if (!quizArea) return;
  const result = document.createElement("div");
  result.className = "quiz-result";

  if (score >= 80) {
    [
      { top: "14%", left: "12%", icon: "fa-star" },
      { top: "18%", right: "14%", icon: "fa-award" },
      { bottom: "20%", left: "16%", icon: "fa-bolt" },
      { bottom: "22%", right: "12%", icon: "fa-star" }
    ].forEach((s, idx) => {
      const spark = document.createElement("span");
      spark.className = "quiz-spark";
      spark.innerHTML = `<i class="fa-solid ${s.icon}"></i>`;
      if (s.top) spark.style.top = s.top;
      if (s.bottom) spark.style.bottom = s.bottom;
      if (s.left) spark.style.left = s.left;
      if (s.right) spark.style.right = s.right;
      spark.style.animationDelay = `${idx * 0.35}s`;
      result.append(spark);
    });
  }

  const icon = document.createElement("div");
  icon.className = "result-award-icon";
  icon.innerHTML = score >= 80
    ? '<i class="fa-solid fa-trophy"></i>'
    : score >= 60
    ? '<i class="fa-solid fa-award"></i>'
    : '<i class="fa-solid fa-graduation-cap"></i>';

  const title = document.createElement("div");
  title.className = "micro-label";
  title.style.justifyContent = "center";
  title.textContent = "EVALUATION SUMMARY";
  const scoreText = document.createElement("h3");
  scoreText.textContent = `${score}% Score`;
  const summary = document.createElement("p");
  summary.textContent = `${correct} of ${quizQuestions.length} correct. ${
    score >= 80
      ? "Outstanding! You have mastered the core principles of Transfer Learning."
      : score >= 60
      ? "Good work! Review any missed items below to reach 100%."
      : "Keep exploring the interactive modules and retake the quiz when ready!"
  }`;

  const reviewList = document.createElement("div");
  reviewList.className = "quiz-review-list";
  quizQuestions.forEach((item, idx) => {
    const isRight = quizAnswers[idx] === item.answer;
    const row = document.createElement("div");
    row.className = `quiz-review-item ${isRight ? "is-right" : "is-wrong"}`;
    row.innerHTML = `
      <i class="fa-solid ${isRight ? "fa-circle-check" : "fa-circle-xmark"}"></i>
      <span><strong>Q${idx + 1}:</strong> ${item.q}</span>
    `;
    reviewList.append(row);
  });

  const retry = document.createElement("button");
  retry.type = "button";
  retry.className = "button button-purple";
  retry.innerHTML = 'Retake evaluation <i class="fa-solid fa-rotate-right"></i>';
  retry.addEventListener("click", startQuiz);

  result.append(icon, title, scoreText, summary, reviewList, retry);
  quizArea.replaceChildren(result);
}

function startQuiz() {
  currentQuestion = 0;
  selectedAnswer = null;
  quizAnswers = [];
  renderQuizQuestion();
  const quizArea = $("#quizArea");
  if (quizArea) quizArea.scrollIntoView({ behavior: "smooth", block: "center" });
}

function setupQuiz() {
  const startButtons = [$("#startQuiz"), $("#startQuizSecondary")].filter(Boolean);
  startButtons.forEach(button => button.addEventListener("click", startQuiz));
}

function setupHelpAndModal() {
  const helpBtn = $("#helpButton");
  if (helpBtn) {
    helpBtn.addEventListener("click", event => {
      const fragment = document.createDocumentFragment();
      fragment.append(modalShell("ABOUT TRANSFER LAB", "Interactive Visual AI for Students", "Transfer Lab is an interactive educational platform designed to make deep learning intuitive."));
      const copy = document.createElement("p");
      copy.className = "help-copy";
      copy.innerHTML = "<strong>DEVELOPED BY:</strong> DR.K.SATHYA, ASP/AIML &middot; <strong>COURSE CODE:</strong> 22ALT61 - TRANSFER LEARNING.<br>Progress is tracked seamlessly across all pages in your browser. Feel free to explore layers, reorder the ML pipeline, and retry the quiz.";
      const points = document.createElement("div");
      points.className = "help-points";
      [
        "Understand why reusing weights saves immense time, data, and compute.",
        "Inspect the mathematical hierarchy of convolutional layers on real photos.",
        "Arrange the ML pipeline steps and test your understanding with instant feedback."
      ].forEach((text, index) => {
        const row = document.createElement("div");
        row.className = "help-point";
        const number = document.createElement("span");
        number.textContent = `0${index + 1}`;
        row.append(number, document.createTextNode(text));
        points.append(row);
      });
      fragment.append(copy, points);
      addModalFooter(fragment, "Got it", closeModal);
      openModal(fragment, event.currentTarget);
    });
  }

  const progressBtn = $("#progressMenuBtn");
  if (progressBtn) {
    progressBtn.addEventListener("click", event => {
      const fragment = document.createDocumentFragment();
      fragment.append(modalShell("STUDENT PROGRESS", "Your Learning Summary", "Track which modules, activities, and evaluations you have completed in this browser."));
      const stats = document.createElement("div");
      stats.className = "help-points";
      const activeDone = state.activities.filter(a => activeActivityNames.includes(a));
      const rows = [
        `Modules explored: ${state.chapters.length} / ${lessons.length}`,
        `Activities completed: ${Math.min(activeDone.length, activeActivityNames.length)} / ${activeActivityNames.length}`,
        `Latest quiz score: ${state.quizDone && state.quizScore !== null ? `${state.quizScore}%` : "Not attempted yet"}`
      ];
      rows.forEach((text, index) => {
        const row = document.createElement("div");
        row.className = "help-point";
        const number = document.createElement("span");
        number.textContent = `0${index + 1}`;
        row.append(number, document.createTextNode(text));
        stats.append(row);
      });
      fragment.append(stats);
      addModalFooter(fragment, '<i class="fa-solid fa-rotate-left"></i> Reset progress', () => {
        state = { ...defaultState, chapters: [], activities: [] };
        saveState();
        closeModal();
        showToast("Course progress reset");
      }, "Close");
      openModal(fragment, event.currentTarget);
    });
  }

  const closeBtn = $("#modalClose");
  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  const backdrop = $("#modalBackdrop");
  if (backdrop) {
    backdrop.addEventListener("click", event => {
      if (event.target === backdrop) closeModal();
    });
  }
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeModal();
  });
}

function setupMotion() {
  const targets = [
    ".page-hero", ".hero-card", ".quick-stat", ".section-heading", ".path-card",
    ".compare-card", ".key-idea", ".analogy-card", ".explorer-card",
    ".layer-explanation-grid article", ".model-info-card", ".model-detail-panel",
    ".scenario-picker", ".model-table-card", ".model-facts-grid article", ".story-card",
    ".activity-card", ".activity-bottom-note", ".quiz-area", ".quiz-start-panel",
    ".finish-card", ".simulator-card"
  ].join(",");
  const elements = $$(targets);

  const replayButton = $("#replayAnimation");
  if (replayButton) {
    replayButton.addEventListener("click", () => {
      const scene = $("#transferAnimation");
      const photo = $("#journeyPhoto");
      const meter = $("#journeyMeterBar");
      if (photo && scene) {
        photo.style.animation = "none";
        if (meter) meter.style.animation = "none";
        void scene.offsetWidth;
        photo.style.animation = "";
        if (meter) meter.style.animation = "";
        showToast("Image inference flow replayed");
      }
    });
  }

  const siblingCounts = new Map();
  elements.forEach(element => {
    element.classList.add("reveal-on-scroll");
    const parent = element.parentElement;
    const count = siblingCounts.get(parent) || 0;
    element.style.setProperty("--motion-delay", `${Math.min(count, 5) * 60}ms`);
    siblingCounts.set(parent, count + 1);
  });

  document.documentElement.classList.add("motion-ready");
  if (!("IntersectionObserver" in window)) {
    elements.forEach(element => element.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -25px 0px" });
  elements.forEach(element => observer.observe(element));
}

// Initialization
setupNavigation();
setupHeroInteractive();
setupLayerExplorer();
setupModelCards();
setupSimulator();
setupStory();
setupSampleToggles();
setupActivities();
setupQuiz();
setupHelpAndModal();
renderProgress();
setupMotion();
