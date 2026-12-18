const projectInfo = {
  "ChronosQ": {
    "repo": "https://github.com/dingra11/ChronosQ",
    "stack": "C++20 · Python · FastAPI",
    "summary": "Deterministic market replay and quantitative execution research. A C++20 price-time FIFO matching core with an independent Python reference model.",
    "note": "Research simulator; no broker connectivity or predictive trading claims. Source: local project README.",
    "figures": [
      [
        "chronosq.webp",
        "Replay dashboard · synthetic order flow"
      ]
    ]
  },
  "DistCache 2.0": {
    "repo": "https://github.com/dingra11/distcache",
    "stack": "C++17 · FastAPI · TCP",
    "summary": "Two primary and replica pairs serve an in-memory cache with LRU eviction and expiry."
  },
  "QuorumDB": {
    "repo": "https://github.com/dingra11/quorumdb",
    "stack": "Go · HTTP/JSON RPC · Docker Compose",
    "summary": "Persistent replicated key-value database demonstrating Raft-style consensus with fixed membership."
  },
  "StreamForge": {
    "repo": "https://github.com/dingra11/streamforge",
    "stack": "Go · WebSocket · Kafka · PostgreSQL",
    "summary": "One-minute event analytics with a local journal or an optional Kafka backend."
  },
  "Bitloom": {
    "repo": "https://github.com/dingra11/bitloom",
    "stack": "GGUF · Python · Ollama · 0.11.0rc2",
    "summary": "Install a published GGUF directly, or try a preview from a prepared registry before downloading the remaining precision."
  },
  "InferFlow": {
    "repo": "https://github.com/dingra11/inferflow",
    "site": "https://inferflow-lziu.onrender.com",
    "stack": "FastAPI · NDJSON · SSE · Transformers",
    "summary": "An HTTP gateway distributes chat requests between two workers and streams tokens back to the client."
  },
  "CodeGraph": {
    "repo": "https://github.com/dingra11/codegraph",
    "site": "https://codegraph-0cad.onrender.com",
    "stack": "Python AST · SQLite · BM25 · RRF",
    "summary": "Search indexed Python symbols and inspect the source excerpts behind a result."
  },
  "Atomic-Claim Evaluation": {
    "stack": "LLM evaluation · Source attribution",
    "summary": "How much of a generated answer can be traced to the evidence it cites?"
  },
  "Sitee": {
    "site": "https://sitee.in",
    "stack": "Generative AI · Full-stack web",
    "summary": "AI-assisted full-stack website generation from natural-language prompts."
  },
  "Brepline": {
    "site": "https://brepline.vercel.app",
    "model": "https://huggingface.co/astrodingra/brepline",
    "stack": "FastAPI · LangGraph · CadQuery · Three.js",
    "summary": "Generate and validate mechanical parts from natural language or a drawn profile.",
    "repo": "https://github.com/dingra11/brepline"
  },
  "Galamo": {
    "site": "https://www.galamo.org",
    "model": "https://huggingface.co/astrodingra/galamo",
    "stack": "Python · Keras · OpenCV · Galaxy morphology",
    "summary": "I co-developed Galamo, an open-source Python package that helps researchers classify galaxy images and study their structure, light and motion.",
    "figures": [
      [
        "sdss_first10_matrix.png",
        "Galaxy morphology classification matrix"
      ]
    ],
    "repo": "https://github.com/dingra11/galamo",
    "sections": [
      [
        "Two-stage classification",
        "The first neural network checks whether an image contains a galaxy. Only images classified as galaxies reach the second network, which assigns a morphological subclass. This keeps the initial detection decision separate from the shape classification."
      ],
      [
        "Working with a survey",
        "Researchers can run the predictor on a single image or a directory, inspect predictions in a grid and export the filename, object type, confidence and morphology to CSV. The confidence score describes the first classification."
      ],
      [
        "Publication",
        "Galamo v1.0.0 was accepted by the Bulletin de la Société Royale des Sciences de Liège. Developed with Hum Chand and Madhu Sudan."
      ]
    ]
  },
  "Galspar & RAGA": {
    "stack": "2025 · FITS · GALFIT · Python",
    "summary": "I developed two tools for studying how light is distributed across galaxies, from measurements of a single image to comparisons across a sample.",
    "sections": [
      [
        "Galspar",
        "Galspar measures brightness and morphology directly from astronomical images stored in FITS format. These measurements describe how much light we observe and how it is distributed across the image."
      ],
      [
        "RAGA",
        "RAGA automates GALFIT modelling so that researchers can compare fitted galaxy structures across a sample. I worked on these tools with Hum Chand and Madhu Sudan."
      ]
    ]
  },
  "vdisp fit": {
    "stack": "2025 · IUCAA · SDSS · MILES",
    "summary": "How fast do stars move relative to one another inside a galaxy? I built vdisp_fit to estimate that spread in velocities from the width of stellar absorption lines.",
    "repo": "https://github.com/dingra11/vdisp_fit",
    "sections": [
      [
        "Spectral fitting",
        "I place the observed SDSS spectrum and stellar templates from the MILES library on a common wavelength grid. For each trial velocity dispersion, the code broadens the template with a Gaussian and fits its scale and the continuum."
      ],
      [
        "Estimating uncertainty",
        "A coarse search finds the lowest χ² region. A finer grid around that minimum gives the dispersion estimate, and the curvature of the fit provides its uncertainty. I developed the pipeline with Gulab Chand Dewangan during my IUCAA visit."
      ]
    ]
  },
  "Active galactic nuclei": {
    "stack": "2025–2026 · COSMOS · PFVG · SDSS",
    "summary": "A galaxy’s stars and its active nucleus contribute to the same measured light. I study how to distinguish the two using variability and observations across wavelengths.",
    "sections": [
      [
        "COSMOS variability",
        "I worked on a pipeline that uses the probabilistic flux variation gradient (PFVG) method. It compares how the brightness in different bands changes over time to separate the variable nuclear light from the steadier host galaxy contribution."
      ],
      [
        "Multiwavelength study",
        "At the Nicolaus Copernicus Astronomical Center in Warsaw, I also studied active galactic nuclei in the Sloan Digital Sky Survey with Marzena Sniegowska and Biswaraj Palit."
      ]
    ]
  },
  "JWST Little Red Dots": {
    "stack": "2026 · IllustrisTNG · IUCAA Pegasus",
    "summary": "What might the compact red sources seen by the James Webb Space Telescope look like today?",
    "figures": [
      [
        "lrd_kinematic_aligned_tau_V.png",
        "Kinematic face-on and edge-on views"
      ],
      [
        "lrd_evolutionary_tracks_fixed.png",
        "Evolutionary tracks: mass, black-hole growth and quenching"
      ]
    ],
    "sections": [
      [
        "Following descendants",
        "I identified simulated galaxies that resemble Little Red Dots (LRDs) and followed their main descendant branches through IllustrisTNG to the present day (z = 0). This lets me compare the growth of each galaxy with that of its central black hole."
      ],
      [
        "Why star formation slows",
        "Galaxies stop forming stars at different times. I aligned their histories at the point when star formation dropped sharply, then combined them to examine how black hole activity changed around that point."
      ],
      [
        "Preliminary findings",
        "The simulated descendants suggest that some LRD analogues could become the brightest galaxies in present-day clusters. The timing of the decline in star formation is consistent with feedback from a rapidly accreting black hole. These are predictions for simulated analogues."
      ],
      [
        "Collaboration",
        "With Hum Chand and Nishikant. The IUCAA Pegasus computing grant supported this work."
      ]
    ]
  },
  "Black hole–galaxy dynamics": {
    "stack": "Seyfert II · LINER · Spectroscopy",
    "summary": "Does the relationship between central black hole mass and stellar velocity dispersion hold in galaxies with obscured nuclei?",
    "sections": [
      [
        "The observational challenge",
        "In Seyfert II galaxies, dust around the nucleus can obscure the central source. The motions of stars in the host galaxy offer a way to study its dynamics even when our view of the nucleus is limited."
      ],
      [
        "The comparison",
        "Madhu Sudan and I studied how black hole mass varies with stellar velocity dispersion (σ) in Seyfert II and LINER galaxies. We examined the Seyfert II population separately to investigate the relation within this obscured class."
      ]
    ]
  },
  "Stellar dynamics": {
    "stack": "2025 · N-body simulation · Runge–Kutta",
    "summary": "I simulated an open star cluster to study how gravitational interactions change stellar orbits and gradually disperse a cluster.",
    "sections": [
      [
        "Numerical model",
        "At each step, the model calculates the gravitational acceleration of each star due to the others. A fourth-order Runge–Kutta integrator updates the positions and velocities using four evaluations over the time step."
      ],
      [
        "Cluster stability",
        "With Suprit Singh at IIT Delhi, I examined individual trajectories alongside the evolution of the whole cluster to study how stars drift away and the cluster loses its structure."
      ]
    ]
  },
  "Crab Pulsar": {
    "stack": "2024 · X-ray timing · 2015–2023",
    "summary": "I used archival X-ray observations from 2015 to 2023 to measure how the Crab Pulsar’s rotation slows over time.",
    "sections": [
      [
        "Long-term rotation",
        "I compared the pulse frequency across observations to estimate the spin-down rate and braking index. The braking index describes how the rate of slowing changes as the pulsar loses rotational energy."
      ],
      [
        "Short-term changes",
        "I also examined departures from the long-term trend, including irregular timing noise and glitches, when the pulsar suddenly spins faster."
      ]
    ]
  }
};