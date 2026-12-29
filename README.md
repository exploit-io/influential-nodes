# Laplacian Gravity Centrality — Interactive Academic Presentation

Interactive, animated, bilingual (**English / Persian with full LTR/RTL switching**) 10-slide classroom presentation based on:

> **Q. Zhang, B. Shuai, and M. Lü**, *"A novel method to identify influential nodes in complex networks based on gravity centrality"*, **Information Sciences**, Vol. 618 (2022), pp. 98–117. DOI: `10.1016/j.ins.2022.10.070`

## Features

- **10 Interactive Animated Slides** covering the Cluster Trap, Laplacian Energy node-removal derivation, LGC gravitational decay & truncation horizon, 21-node ARPA walkthrough (Table 1 & Table 2), live SIR epidemic propagation sandbox, 10-network Kendall's $\tau$ explorer (Table 4), $\beta/\beta_{th}$ sensitivity sweeps & scale-free random networks (Table 6), $O(n)$–$O(n^3)$ scalability calculator, and 2D topological regime map.
- **Full English & Persian (RTL/LTR)** toggle directly in the bottom control bar.
- **Spoken Presentation Transcript & PDF Export** with slide-by-slide speaker narration, live demo cues, transitions, and downloadable formatted PDFs in English, Persian, or Bilingual layouts.
- **Dockerized Static Deployment** using a multi-stage Node + Nginx Alpine container.

## Run with Docker Compose (Recommended)

```bash
docker compose up --build -d
```

Then open [http://localhost:8080](http://localhost:8080) in your browser.

To stop the container:

```bash
docker compose down
```

## Run Locally with Node.js

```bash
npm install
npm run dev
```

The development server starts on [http://localhost:3000](http://localhost:3000).
