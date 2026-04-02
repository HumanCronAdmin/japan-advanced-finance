// Decision Tree Engine
(function () {
  const toolEl = document.getElementById("tool");
  const treeContainer = document.getElementById("tree-container");
  const casesSection = document.getElementById("cases");
  let history = [];

  function renderQuestion(nodeId) {
    const node = decisionTree[nodeId];
    if (!node) return;
    history.push(nodeId);

    const step = history.length;
    const total = 5;

    let html = `<div class="mb-2 text-sm text-gray-400">Question ${step} of ~${total}</div>`;
    html += `<div class="w-full bg-gray-700 rounded-full h-2 mb-6"><div class="bg-purple-500 h-2 rounded-full transition-all" style="width:${(step / total) * 100}%"></div></div>`;
    html += `<h3 class="text-xl md:text-2xl font-bold text-white mb-6">${node.question}</h3>`;
    html += `<div class="flex flex-col gap-3">`;

    node.options.forEach((opt, i) => {
      html += `<button class="tree-btn w-full text-left px-5 py-4 rounded-lg bg-gray-800 border border-gray-700 text-gray-200 hover:bg-purple-900 hover:border-purple-500 transition-colors font-medium text-base min-h-[44px]" data-node="${nodeId}" data-opt="${i}">${opt.label}</button>`;
    });

    html += `</div>`;
    if (history.length > 1) {
      html += `<button id="back-btn" class="mt-4 text-sm text-gray-400 hover:text-white transition-colors min-h-[44px] px-3">&larr; Back</button>`;
    }

    treeContainer.innerHTML = html;

    treeContainer.querySelectorAll(".tree-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        const nId = this.getAttribute("data-node");
        const oIdx = parseInt(this.getAttribute("data-opt"));
        handleChoice(nId, oIdx);
      });
    });

    const backBtn = document.getElementById("back-btn");
    if (backBtn) {
      backBtn.addEventListener("click", goBack);
    }
  }

  function handleChoice(nodeId, optIndex) {
    const node = decisionTree[nodeId];
    const opt = node.options[optIndex];

    if (opt.result) {
      showResults(opt.result);
    } else if (opt.next) {
      renderQuestion(opt.next);
    }
  }

  function goBack() {
    if (history.length <= 1) return;
    history.pop();
    const prev = history.pop();
    renderQuestion(prev);
  }

  function showResults(caseIds) {
    let html = `<div class="text-center mb-6">`;
    html += `<div class="inline-flex items-center gap-2 px-4 py-2 bg-green-900/50 border border-green-700 rounded-full text-green-300 text-sm font-medium mb-4"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg> Analysis Complete</div>`;
    html += `<h3 class="text-xl md:text-2xl font-bold text-white mb-2">Your Relevant Topics</h3>`;
    html += `<p class="text-gray-400">Based on your answers, these guides are most relevant to you:</p>`;
    html += `</div><div class="flex flex-col gap-3">`;

    caseIds.forEach((id) => {
      const cs = caseStudies.find((c) => c.id === id);
      if (!cs) return;
      html += `<a href="#${cs.anchor}" class="block px-5 py-4 rounded-lg bg-purple-900/40 border border-purple-600 text-white hover:bg-purple-800/60 transition-colors font-semibold text-base min-h-[44px] result-link" data-case="${cs.id}">${cs.title}</a>`;
    });

    html += `</div>`;
    html += `<button id="restart-btn" class="mt-6 text-sm text-gray-400 hover:text-white transition-colors min-h-[44px] px-3">Start Over</button>`;

    treeContainer.innerHTML = html;

    // Highlight relevant case cards
    document.querySelectorAll(".case-card").forEach((card) => {
      card.classList.remove("ring-2", "ring-purple-500", "highlighted-card");
    });
    caseIds.forEach((id) => {
      const card = document.getElementById("card-" + id);
      if (card) {
        card.classList.add("ring-2", "ring-purple-500", "highlighted-card");
      }
    });

    // Scroll to case on click
    treeContainer.querySelectorAll(".result-link").forEach((link) => {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        const caseId = this.getAttribute("data-case");
        const card = document.getElementById("card-" + caseId);
        if (card) {
          card.scrollIntoView({ behavior: "smooth", block: "center" });
          card.classList.add("ring-animate");
          setTimeout(() => card.classList.remove("ring-animate"), 2000);
        }
      });
    });

    document.getElementById("restart-btn").addEventListener("click", restart);
  }

  function restart() {
    history = [];
    document.querySelectorAll(".case-card").forEach((card) => {
      card.classList.remove("ring-2", "ring-purple-500", "highlighted-card");
    });
    renderQuestion("start");
  }

  // Build case study cards
  function renderCases() {
    const container = document.getElementById("cases-container");
    let html = "";

    caseStudies.forEach((cs) => {
      html += `<article id="card-${cs.id}" class="case-card bg-gray-800 rounded-xl p-6 border border-gray-700 transition-all duration-300">`;
      html += `<p class="text-xs text-gray-500 mb-3 leading-relaxed italic">${DISCLAIMER}</p>`;
      html += `<h3 class="text-xl font-bold text-white mb-3" id="${cs.anchor}">${cs.title}</h3>`;
      html += `<p class="text-purple-300 font-medium mb-4">${cs.problem}</p>`;
      html += `<ul class="space-y-3 mb-4">`;
      cs.keyFacts.forEach((f) => {
        html += `<li class="text-gray-300 text-sm leading-relaxed pl-4 border-l-2 border-purple-700">${f}</li>`;
      });
      html += `</ul>`;
      html += `<p class="text-xs text-gray-500 mb-3">Sources: ${cs.sources}</p>`;
      if (cs.cta) {
        html += `<a href="${cs.cta.href}" target="_blank" rel="noopener" class="inline-block mt-2 px-5 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-colors min-h-[44px] text-sm">${cs.cta.text}</a>`;
      }
      html += `</article>`;
    });

    container.innerHTML = html;
  }

  // Build cross-links
  function renderCrossLinks() {
    const container = document.getElementById("crosslinks-container");
    let html = "";

    crossLinks.forEach((cl) => {
      html += `<a href="${cl.href}" target="_blank" rel="noopener" class="block bg-gray-800 rounded-xl p-5 border border-gray-700 hover:border-purple-500 transition-colors min-h-[44px]">`;
      html += `<h4 class="text-white font-semibold mb-1">${cl.title}</h4>`;
      html += `<p class="text-gray-400 text-sm">${cl.description}</p>`;
      html += `</a>`;
    });

    container.innerHTML = html;
  }

  // Init
  renderCases();
  renderCrossLinks();
  renderQuestion("start");

  // CTA scroll
  const ctaBtn = document.getElementById("cta-start");
  if (ctaBtn) {
    ctaBtn.addEventListener("click", function (e) {
      e.preventDefault();
      document.getElementById("tool").scrollIntoView({ behavior: "smooth" });
    });
  }
})();
