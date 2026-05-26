const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");
const sections = document.querySelectorAll("main section[id]");
const revealItems = document.querySelectorAll(".reveal");
const typewriterText = document.querySelector("#typewriter-text");
const typewriterPhrase = "AI Workflow | 流程優化 | 資料分析 | 自動化整合 | 跨域協作";
const projectButtons = document.querySelectorAll(".case-study-card");
const projectModal = document.querySelector("#project-modal");
const modalCover = document.querySelector("#modal-cover");
const modalCoverImage = document.querySelector("#modal-cover-image");
const modalTitle = document.querySelector("#modal-title");
const modalTime = document.querySelector("#modal-time");
const modalDescription = document.querySelector("#modal-description");
const modalHighlights = document.querySelector("#modal-highlights");
const modalTags = document.querySelector("#modal-tags");
const modalLink = document.querySelector("#modal-link");
const modalCloseButton = document.querySelector(".modal-close");
const skillFlows = document.querySelectorAll(".skill-flow");
const contactForm = document.querySelector(".contact-form");
const contactSubmit = document.querySelector(".contact-submit");
const contactStatus = document.querySelector(".contact-form-status");

const contactSuccessMessage = "已收到你的訊息，謝謝聯繫。";
const contactErrorMessage = "送出失敗，請稍後再試或直接寄 Email 給我。";

const projects = {
  "sales-report": {
    title: "每日自動化業績回報系統｜n8n × GCP VM",
    time: "2026/5 - 2026/5",
    description: "使用 n8n 建立每日自動化 workflow，串接 Google Sheets、CloudConvert 與 Gmail，自動完成資料整理、截圖與 Email 寄送。",
    highlights: [
      "降低人工業績回報成本",
      "在 GCP VM 上使用 Docker 部署 n8n 環境",
      "實際處理 OAuth callback、圖片快取與 workflow timing 等問題",
    ],
    tags: ["n8n", "GCP VM", "Docker", "Google Sheets", "CloudConvert", "Gmail"],
    link: "https://www.canva.com/design/DAHKjcrt3Jk/gaDWqwxiXQakD8PBbzQ8_A/view?utm_content=DAHKjcrt3Jk&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h4021631c0a",
    coverImage: "assets/images/projects/project-01-sales-report.png",
  },
  "human-value": {
    title: "AI 時代下的人類價值探索｜互動式心理測驗網站",
    time: "2026/5 - 2026/5",
    description: "以「AI 時代下的人類價值探索」為主題，設計互動式心理測驗網站，規劃角色分類、測驗流程與互動體驗。",
    highlights: [
      "使用 HTML / CSS / JavaScript 開發靜態網站",
      "利用 Google Cloud Storage 部署靜態網站",
      "透過 AI 協作進行 UI 與前端功能優化",
    ],
    tags: ["HTML", "CSS", "JavaScript", "Google Cloud Storage", "ChatGPT", "Codex"],
    link: "https://www.canva.com/design/DAHKjdS9_UM/O-LO1ZicygogZALiZcJyjA/view?utm_content=DAHKjdS9_UM&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h392d7f20bb",
    coverImage: "assets/images/projects/project-02-human-value.png",
  },
  "pilates-booking": {
    title: "皮拉提斯預約系統｜TidyCal × GitHub Pages",
    time: "2026/1 - 2026/2",
    description: "為小型工作室設計預約頁面，降低顧客預約流程中的溝通成本。",
    highlights: [
      "使用 HTML / CSS 建立 RWD 靜態網站",
      "串接 TidyCal 預約系統",
      "使用 GitHub Pages 部署網站",
      "實際處理 iframe 嵌入、RWD 排版與第三方預約工具整合問題",
    ],
    tags: ["HTML", "CSS", "GitHub Pages", "TidyCal", "RWD"],
    link: "https://www.canva.com/design/DAHKkFVCP2c/Iv0w_KxT6lp0Oq5T4bQlYQ/view?utm_content=DAHKkFVCP2c&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h6bfc4b92dc",
    coverImage: "assets/images/projects/project-03-pilates-booking.png",
  },
  "cafe-chatbot": {
    title: "用 n8n × Gemini 打造智能咖啡廳搜尋 Chatbot",
    time: "2025/9 - 2025/10",
    description: "以 LINE Bot 作為使用者介面，支援自然語言查詢咖啡廳資訊。",
    highlights: [
      "透過 Gemini 解析語意，將自然語言轉為結構化 JSON",
      "使用 n8n 建立 workflow，進行資料整理、條件過濾與結果回傳",
      "利用 Google Sheets 作為資料庫",
      "整合 LINE Messaging API 回傳推薦內容",
    ],
    tags: ["n8n", "Gemini", "LINE Bot", "Google Sheets", "LINE Messaging API"],
    link: "https://www.canva.com/design/DAG6PRPkKx8/HWCwMwRsLY6dEahuOewELg/view?utm_content=DAG6PRPkKx8&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h662021cba6",
    coverImage: "assets/images/projects/project-04-cafe-chatbot.png",
  },
  "churn-model": {
    title: "電信客戶流失預測",
    time: "2025/6 - 2025/7",
    description: "使用 7,000 筆電信客戶資料進行資料清理、特徵工程與流失預測。",
    highlights: [
      "比較 Logistic Regression、Random Forest、XGBoost 與 LightGBM",
      "應用 SHAP 解釋模型，找出關鍵流失因子",
      "使用 Streamlit 製作預測介面",
    ],
    tags: ["Python", "Pandas", "scikit-learn", "XGBoost", "LightGBM", "SHAP", "Streamlit"],
    link: "https://www.canva.com/design/DAGpxls8YCc/YfsIXGEltQwOLB7XgTEwvA/view?utm_content=DAGpxls8YCc&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=ha3aa71e69f",
    coverImage: "assets/images/projects/project-05-churn-model.png",
  },
  "ai-kol": {
    title: "AI KOL 趨勢洞察：從數據發掘五大設計類型",
    time: "2025/4 - 2025/5",
    description: "分析 32,000 筆 AI 生成虛擬角色，探索主流設計與風格分群。",
    highlights: [
      "針對 Age、MBTI、Lifestyle 與 Backstory 進行 K-means 分群",
      "應用 TF-IDF 萃取 Backstory 關鍵字",
      "使用 Tableau 呈現五大設計趨勢",
    ],
    tags: ["Python", "K-means", "TF-IDF", "NLP", "Tableau", "Data Visualization"],
    link: "https://www.canva.com/design/DAGnIJoDuPw/sDsY0Q0nN27vUt1mwemevQ/view?utm_content=DAGnIJoDuPw&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h59616589ea",
    coverImage: "assets/images/projects/project-06-ai-kol.png",
  },
};

let lastFocusedElement = null;

const closeMobileNav = () => {
  navToggle.classList.remove("is-active");
  navToggle.setAttribute("aria-expanded", "false");
  navMenu.classList.remove("is-open");
  document.body.classList.remove("nav-open");
};

const updateHeaderState = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
};

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.classList.toggle("is-active", !isOpen);
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navMenu.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("nav-open", !isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMobileNav);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMobileNav();
    closeProjectModal();
  }
});

const activeSectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const activeLink = document.querySelector(`.nav-menu a[href="#${entry.target.id}"]`);
      navLinks.forEach((link) => link.classList.remove("is-active"));
      if (activeLink) {
        activeLink.classList.add("is-active");
      }
    });
  },
  {
    rootMargin: "-42% 0px -48% 0px",
    threshold: 0,
  }
);

sections.forEach((section) => {
  activeSectionObserver.observe(section);
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  {
    rootMargin: "0px 0px -10% 0px",
    threshold: 0.12,
  }
);

revealItems.forEach((item) => {
  revealObserver.observe(item);
});

const startTypewriter = () => {
  if (!typewriterText) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typewriterText.textContent = typewriterPhrase;
    return;
  }

  let charIndex = 0;
  let isDeleting = false;

  const type = () => {
    typewriterText.textContent = typewriterPhrase.slice(0, charIndex);

    if (!isDeleting && charIndex < typewriterPhrase.length) {
      charIndex += 1;
      window.setTimeout(type, 58);
      return;
    }

    if (!isDeleting && charIndex === typewriterPhrase.length) {
      isDeleting = true;
      window.setTimeout(type, 1400);
      return;
    }

    if (isDeleting && charIndex > 0) {
      charIndex -= 1;
      window.setTimeout(type, 28);
      return;
    }

    isDeleting = false;
    window.setTimeout(type, 360);
  };

  type();
};

const fillList = (listElement, items) => {
  listElement.replaceChildren();
  items.forEach((item) => {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    listElement.append(listItem);
  });
};

const fillTags = (tagElement, tags) => {
  tagElement.replaceChildren();
  tags.forEach((tag) => {
    const tagItem = document.createElement("span");
    tagItem.textContent = tag;
    tagElement.append(tagItem);
  });
};

function openProjectModal(projectId) {
  if (!projectModal) return;

  const project = projects[projectId];
  if (!project) return;

  lastFocusedElement = document.activeElement;
  modalCover.className = "modal-cover project-cover";
  modalCoverImage.src = project.coverImage;
  modalCoverImage.alt = `${project.title} PPT 封面`;
  modalTitle.textContent = project.title;
  modalTime.textContent = project.time;
  modalDescription.textContent = project.description;
  modalLink.href = project.link;
  modalLink.target = "_blank";
  modalLink.rel = "noopener noreferrer";
  fillList(modalHighlights, project.highlights);
  fillTags(modalTags, project.tags);

  projectModal.classList.add("is-open");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modalCloseButton.focus();
}

function closeProjectModal() {
  if (!projectModal || !projectModal.classList.contains("is-open")) return;

  projectModal.classList.remove("is-open");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");

  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

projectButtons.forEach((button) => {
  button.addEventListener("click", () => {
    openProjectModal(button.dataset.projectId);
  });
});

document.querySelectorAll("[data-modal-close]").forEach((element) => {
  element.addEventListener("click", closeProjectModal);
});

modalLink.addEventListener("click", (event) => {
  if (!projectModal.classList.contains("is-open")) {
    event.preventDefault();
    return;
  }

  const projectUrl = modalLink.getAttribute("href");
  const isValidProjectUrl = projectUrl && projectUrl !== "#" && projectUrl !== "undefined";

  if (!isValidProjectUrl) {
    event.preventDefault();
    return;
  }

  event.preventDefault();
  const openedWindow = window.open(projectUrl, "_blank", "noopener,noreferrer");

  if (openedWindow) {
    openedWindow.opener = null;
  }
});

document.querySelectorAll('a[href="#"]:not(#modal-link)').forEach((link) => {
  link.addEventListener("click", (event) => {
    if (link.getAttribute("href") === "#") {
      event.preventDefault();
    }
  });
});

const updateSkillFlowControls = (flow) => {
  const windowElement = flow.querySelector(".skill-flow-window");
  const previousButton = flow.querySelector('[data-skill-direction="-1"]');
  const nextButton = flow.querySelector('[data-skill-direction="1"]');
  if (!windowElement || !previousButton || !nextButton) return;

  const maxScroll = windowElement.scrollWidth - windowElement.clientWidth;
  const isAtStart = windowElement.scrollLeft <= 1;
  const isAtEnd = windowElement.scrollLeft >= maxScroll - 1;
  const canScroll = maxScroll > 1;

  previousButton.classList.toggle("is-disabled", !canScroll || isAtStart);
  nextButton.classList.toggle("is-disabled", !canScroll || isAtEnd);
  previousButton.setAttribute("aria-disabled", String(!canScroll || isAtStart));
  nextButton.setAttribute("aria-disabled", String(!canScroll || isAtEnd));
};

const moveSkillFlow = (flow, direction) => {
  const windowElement = flow.querySelector(".skill-flow-window");
  if (!windowElement) return;

  const maxScroll = windowElement.scrollWidth - windowElement.clientWidth;
  if (maxScroll <= 1) return;

  const scrollDistance = Math.min(windowElement.clientWidth * 0.72, 360);
  windowElement.scrollBy({
    left: scrollDistance * direction,
    behavior: "smooth",
  });
};

const initSkillFlows = () => {
  skillFlows.forEach((flow) => {
    const windowElement = flow.querySelector(".skill-flow-window");
    const arrowButtons = flow.querySelectorAll("[data-skill-direction]");
    if (!windowElement || !arrowButtons.length) return;

    arrowButtons.forEach((button) => {
      button.addEventListener("click", () => {
        if (button.getAttribute("aria-disabled") === "true") return;
        moveSkillFlow(flow, Number(button.dataset.skillDirection));
      });
    });

    windowElement.addEventListener("scroll", () => updateSkillFlowControls(flow), { passive: true });
    windowElement.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        moveSkillFlow(flow, -1);
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        moveSkillFlow(flow, 1);
      }
    });

    updateSkillFlowControls(flow);
  });
};

const updateContactStatus = (message, statusClass = "") => {
  if (!contactStatus) return;

  contactStatus.textContent = message;
  contactStatus.classList.remove("is-success", "is-error");
  if (statusClass) {
    contactStatus.classList.add(statusClass);
  }
};

const handleContactSubmit = async (event) => {
  event.preventDefault();
  if (!contactForm || !contactSubmit) return;

  const formData = new FormData(contactForm);
  const payload = {
    name: formData.get("name")?.toString().trim() || "",
    email: formData.get("email")?.toString().trim() || "",
    message: formData.get("message")?.toString().trim() || "",
    submittedAt: new Date().toISOString(),
  };
  const buttonText = contactSubmit.textContent;

  contactSubmit.disabled = true;
  contactSubmit.textContent = "Sending...";
  contactForm.setAttribute("aria-busy", "true");
  updateContactStatus("");

  try {
    await fetch(contactForm.action, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    contactForm.reset();
    updateContactStatus(contactSuccessMessage, "is-success");
  } catch (error) {
    updateContactStatus(contactErrorMessage, "is-error");
  } finally {
    contactSubmit.disabled = false;
    contactSubmit.textContent = buttonText;
    contactForm.removeAttribute("aria-busy");
  }
};

document.querySelector("#current-year").textContent = new Date().getFullYear();

if (contactForm) {
  contactForm.addEventListener("submit", handleContactSubmit);
}

startTypewriter();
initSkillFlows();
updateHeaderState();
window.addEventListener("scroll", updateHeaderState, { passive: true });
window.addEventListener("resize", () => {
  skillFlows.forEach(updateSkillFlowControls);
});
