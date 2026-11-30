# Transfer Lab — Interactive Visual Deep Learning Platform for Students

**DEVELOPED BY:** DR.K.SATHYA, ASP/AIML  
**COURSE CODE:** 22ALT61 - TRANSFER LEARNING

A responsive, interactive educational web platform designed for students to master **Transfer Learning** in deep learning and computer vision.

## Features & Student Learning Enhancements

1. **100% Real Images:**
   - Real high-definition photography across all chapters (cats, dogs, supercomputers, GPU microchips, edge devices, servers, and real convolutional feature activation maps).
   - Real-world bicycle vs. scooter intuition analogy with actual photography.
2. **Font Awesome 6 Iconography (No Emojis):**
   - Clean, professional engineering vector icons (`fa-brain`, `fa-layer-group`, `fa-microchip`, `fa-sliders`, `fa-flask`, etc.) replaced all legacy emojis across all HTML pages, modals, and dynamic JavaScript alerts.
3. **Interactive Visualizers & Simulations:**
   - **Epoch & Accuracy Simulator (`why.html`):** Real-time slider comparing *Training from Scratch* vs. *Transfer Learning* convergence curves.
   - **Hierarchical Layer Inspector (`explore.html`):** Visualizes how raw pixels transform through low-level edge filters, mid-level textures/shapes, and task-specific classification heads.
   - **Backbone Technical Benchmark Matrix (`models.html`):** Side-by-side comparison of MobileNetV2, ResNet50, and VGG16 (parameters, model size, ImageNet Top-1 accuracy, and latency).
   - **Inference Pipeline & Sample Switcher (`example.html`):** Toggle between live Cat and Dog test images to trace data forward-passes with glowing animation tracks.
   - **Learning Lab (`activities.html`):** Neural network layer inspector, interactive drag-and-drop Pipeline Sequencer, and Mastery Quiz link.
   - **Mastery Quiz (`quiz.html`):** 5-question evaluation with comprehensive engineering rationales and dynamic score calculations.

## Run Locally

Open `index.html` in any modern web browser. No compilation or dependencies required.
All student progress is automatically saved to browser `localStorage`.

## Deploy to Vercel

This repository is pre-configured for zero-build static hosting on Vercel via `vercel.json`:

1. Import `https://github.com/prem-2323/-transfer-learning-learning-platform` in the Vercel dashboard.
2. Leave **Root Directory** as `./` and **Framework Preset** as `Other` (configured in `vercel.json`).
3. Click **Deploy** — clean URLs (`/why`, `/explore`, `/models`, `/example`, `/activities`, `/quiz`), custom `404.html`, asset caching, and security headers are applied automatically.
