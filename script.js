const intro = document.getElementById("intro");
const mainPage = document.getElementById("mainPage");
const homePage = document.getElementById("homePage");
const glassesPage = document.getElementById("glassesPage");
const finalPage = document.getElementById("finalPage");

const profileBtn = document.getElementById("profileBtn");
const profileOverlay = document.getElementById("profileOverlay");
const closeProfile = document.getElementById("closeProfile");

const navNumbers = document.querySelectorAll(".nav-number");
const navLine = document.querySelector(".nav-line");

let startX = 0;
let endX = 0;

function forceReplayAnimation(selector) {
  const elements = document.querySelectorAll(selector);

  elements.forEach((el) => {
    el.style.animation = "none";
    void el.offsetWidth;
    el.style.animation = "";
  });
}

function restartPageMotion(targetPage) {
  mainPage.classList.remove("page-motion");
  homePage.classList.remove("page-motion");
  glassesPage.classList.remove("page-motion");

  void mainPage.offsetWidth;

  mainPage.classList.add("page-motion");

  if (targetPage === "home") {
    homePage.classList.add("page-motion");
  }

  if (targetPage === "glasses") {
    glassesPage.classList.add("page-motion");
  }
}

function showSubPage(pageNumber) {
  if (pageNumber === 1) {
    glassesPage.classList.remove("sub-2");

    forceReplayAnimation(`
      .glasses-stand,
      .glasses-img,
      .glasses-line,
      .glasses-line span,
      .glasses-copy
    `);

    if (!mainPage.classList.contains("final-mode")) {
      mainPage.classList.remove("nav-hide-left");
      mainPage.classList.add("nav-show-right");
    }
  }

  if (pageNumber === 2) {
    glassesPage.classList.add("sub-2");

    forceReplayAnimation(`
      .slide2-lamp,
      .perfume-img,
      .bag-img,
      .tray-line,
      .tray-line span,
      .tray-copy,
      .bag-line,
      .bag-line span,
      .bag-copy
    `);

    if (!mainPage.classList.contains("final-mode")) {
      mainPage.classList.remove("nav-show-right");
      mainPage.classList.add("nav-hide-left");
    }
  }
}

function showHomePage() {
mainPage.classList.remove("final-mode", "final-nav-open", "final-go-visible", "active-mode");
  homePage.classList.remove("hide");
  glassesPage.classList.remove("show");
  glassesPage.classList.remove("sub-2");
  finalPage.classList.remove("show");

  mainPage.classList.remove("nav-hide-left", "nav-show-right");

  showSubPage(1);
  restartPageMotion("home");
}

function showGlassesPage() {
mainPage.classList.remove("final-mode", "final-nav-open", "final-go-visible", "active-mode");
  homePage.classList.add("hide");
  glassesPage.classList.add("show");
  finalPage.classList.remove("show");

  mainPage.classList.remove("nav-hide-left", "nav-show-right");

  showSubPage(1);
  restartPageMotion("glasses");
}

function showFinalPage() {
  homePage.classList.add("hide");
  glassesPage.classList.remove("show");
  glassesPage.classList.remove("sub-2");
  finalPage.classList.add("show");

  mainPage.classList.remove("nav-hide-left", "nav-show-right");
  mainPage.classList.add("final-mode");
  mainPage.classList.remove("final-nav-open", "final-go-visible");
}

setTimeout(() => {
  intro.classList.add("hide");
  mainPage.classList.add("show");
  showHomePage();
}, 1500);

const linePositions = [14, 124, 234];

navNumbers.forEach((button, index) => {
  button.addEventListener("mouseenter", () => {
    navLine.style.top = `${linePositions[index]}px`;
  });

  button.addEventListener("mouseleave", () => {
    const activeIndex = [...navNumbers].findIndex(btn =>
      btn.classList.contains("active")
    );

    navLine.style.top = `${linePositions[activeIndex]}px`;
  });

  button.addEventListener("click", () => {
    navNumbers.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    navLine.style.top = `${linePositions[index]}px`;

    if (index === 0) {
      showHomePage();
    }

    if (index === 1) {
      showGlassesPage();
    }

    if (index === 2) {
      showFinalPage();
    }
  });
});

glassesPage.addEventListener("pointerdown", (e) => {
  startX = e.clientX;
});

glassesPage.addEventListener("pointerup", (e) => {
  endX = e.clientX;
  const diff = endX - startX;

  if (diff < -80) {
    showSubPage(2);
  }

  if (diff > 80) {
    showSubPage(1);
  }
});

glassesPage.addEventListener("wheel", (e) => {
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
    if (e.deltaX > 30) {
      showSubPage(2);
    }

    if (e.deltaX < -30) {
      showSubPage(1);
    }
  }
});

document.addEventListener("mousemove", (e) => {
  if (!mainPage.classList.contains("final-mode")) return;

  if (e.clientX < 320) {
    mainPage.classList.add("final-nav-open");
  } else {
    mainPage.classList.remove("final-nav-open");
  }

  if (
    e.clientX > window.innerWidth - 520 &&
    e.clientY > window.innerHeight - 320
  ) {
    mainPage.classList.add("final-go-visible");
  } else {
    mainPage.classList.remove("final-go-visible");
  }
});

profileBtn.addEventListener("click", () => {
  profileOverlay.classList.add("show");
});

closeProfile.addEventListener("click", () => {
  profileOverlay.classList.remove("show");
});
const goSlider = document.getElementById("goSlider");

goSlider.addEventListener("click", () => {
  mainPage.classList.toggle("active-mode");

  const sliderText = goSlider.querySelector("span");

  if (mainPage.classList.contains("active-mode")) {
    sliderText.textContent = "Active";
  } else {
    sliderText.textContent = "On the Go";
  }
});