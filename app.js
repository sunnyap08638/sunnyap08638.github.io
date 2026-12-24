const details={
  "mneme": {
    "category": "AI + EDUCATION",
    "title": "Mneme",
    "description": "A self-hosted study app built around notes, flashcards, and spaced repetition.",
    "points": [
      "Import Anki decks and track review schedules in a Python and SQLite application on K3s.",
      "Draft flashcards from PDFs and slides with a local Ollama model, then review and edit them before saving.",
      "Wake the GPU worker on demand with Wake-on-LAN while browsing and reviewing on the always-on server."
    ],
    "stack": [
      "Python",
      "SQLite",
      "Ollama",
      "K3s"
    ],
    "url": "https://github.com/sunnyap08638/homelab-study"
  },
  "olympus": {
    "category": "SYSTEMS + INFRASTRUCTURE",
    "title": "Mount Olympus",
    "description": "A dashboard for understanding and managing my Linux homelab.",
    "points": [
      "Monitor CPU, memory, storage, and service health from a single Python dashboard.",
      "Control Docker Compose services and scale the Mneme K3s deployment.",
      "Use Tailscale for private HTTPS access, alongside self-hosted services including Immich, Jellyfin, and Samba."
    ],
    "stack": [
      "Python",
      "JavaScript",
      "Linux",
      "Docker",
      "Tailscale"
    ],
    "url": "https://github.com/sunnyap08638/mount-olympus"
  },
  "clio": {
    "category": "VIDEO + AI",
    "title": "Clio",
    "description": "A workflow for discovering, captioning, and publishing short video clips.",
    "points": [
      "Select source moments with Gemini and render them with FFmpeg and Whisper captions.",
      "Persist resumable YouTube uploads and handle channel limits and shared API quota.",
      "Schedule work per channel and use channel analytics to review performance.",
      "Render narrated previews with portrait framing, timed captions, and checks against the original media hash."
    ],
    "stack": [
      "Python",
      "Docker",
      "FFmpeg",
      "Whisper",
      "Gemini"
    ],
    "url": "https://github.com/sunnyap08638/clio-public-docs",
    "label": "Read public project docs"
  },
  "research": {
    "category": "DATA SCIENCE + RESEARCH",
    "title": "SignalDesk",
    "description": "A local financial news and stock research application.",
    "points": [
      "Store timestamped source evidence in SQLite and analyze company-specific news with local Qwen models.",
      "Compare models with walk-forward validation, calibration checks, and simulated trading costs.",
      "Document data limitations and keep exploratory results separate from claims of a proven trading edge."
    ],
    "stack": [
      "Python",
      "SQLite",
      "Qwen",
      "scikit-learn"
    ]
  },
  "hestia": {
    "category": "WEB APPLICATION + DATA",
    "title": "Hestia",
    "description": "A private property-management pilot built with Django and PostgreSQL.",
    "points": [
      "Manage properties, leases, and rent records and generate PDF invoices and receipts.",
      "Use MFA, database transactions, row locks, and idempotency keys to protect payment records.",
      "Preserve auditable ledger history; recording a payment does not move funds.",
      "Enroll invited family members with device-verified passkeys and scope their workspace access.",
      "Keep encrypted source documents with immutable originals and checked download integrity."
    ],
    "stack": [
      "Django",
      "PostgreSQL",
      "Python",
      "ReportLab"
    ]
  },
  "relic": {
    "category": "MULTIPLAYER GAME \u00b7 PRIVATE BETA",
    "title": "Retrieve a Relic Tycoon",
    "description": "A Roblox game currently in private beta.",
    "points": [
      "Server-validated progression, leaderboards, and persistent player save slots.",
      "Friends-only party lobbies with host controls and readiness checks.",
      "Session leases and migration support preserve existing saves as the game changes."
    ],
    "stack": [
      "Luau",
      "Roblox",
      "DataStore"
    ]
  },
  "court": {
    "category": "SPORTS DATA \u00b7 RESEARCH PROTOTYPE",
    "title": "Court",
    "description": "A private sports-analysis prototype with Python pipelines and browser dashboards.",
    "points": [
      "NBA, NFL, and soccer data pipelines with timestamped source and context records.",
      "Separate training and calibration from later-game replay evaluation.",
      "Compare forecasts with Brier-score baselines and inspect historical results in JavaScript dashboards."
    ],
    "stack": [
      "Python",
      "JavaScript",
      "Model evaluation"
    ]
  },
  "oakfall": {
    "category": "ROBLOX RPG PROTOTYPE",
    "title": "Are You Satisfied?",
    "description": "A locally tested Roblox RPG prototype set in Oakfall.",
    "points": [
      "Create characters with allocated attributes and multiple save slots.",
      "Complete server-controlled quests and talk with town residents.",
      "Save character progress to SQLite for local Studio playtests.",
      "Resolve weapon clashes, guard breaks, projectile spells, and healing through server combat rules."
    ],
    "stack": [
      "Luau",
      "Roblox Studio",
      "Python",
      "SQLite"
    ]
  }
};
const filters=document.querySelectorAll('.filter');
filters.forEach(button=>button.addEventListener('click',()=>{let count=0;filters.forEach(item=>{const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active));});document.querySelectorAll('.project').forEach(project=>{const show=button.dataset.filter==='all'||project.dataset.category===button.dataset.filter;project.hidden=!show;if(show)count++;});document.querySelector('#project-count').textContent=`${count} project${count===1?'':'s'}`;}));
const dialog=document.querySelector('#project-dialog');
document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>{const project=details[button.dataset.project];document.querySelector('#dialog-category').textContent=project.category;document.querySelector('#dialog-title').textContent=project.title;document.querySelector('#dialog-description').textContent=project.description;const points=document.querySelector('#dialog-points');points.replaceChildren(...project.points.map(text=>{const li=document.createElement('li');li.textContent=text;return li;}));const stack=document.querySelector('#dialog-stack');stack.replaceChildren(...project.stack.map(text=>{const span=document.createElement('span');span.textContent=text;return span;}));const repo=document.querySelector('#dialog-repo');repo.hidden=!project.url;if(project.url){repo.href=project.url;repo.textContent=project.label||'View on GitHub ↗';}dialog.showModal();}));
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const bounds=dialog.getBoundingClientRect();if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)dialog.close();});
