document.addEventListener("DOMContentLoaded", function () {
  // Inisialisasi Sidenav dari kanan
  const sidenavEl = document.querySelector(".sidenav");
  const sidenavInstance = M.Sidenav.init(sidenavEl, {
    edge: "right",
    draggable: true,
    onOpenStart: () => {
      document.getElementById("sidenav-backdrop").style.display = "block";
      sidenavEl.classList.add("open");
    },
    onCloseEnd: () => {
      document.getElementById("sidenav-backdrop").style.display = "none";
      sidenavEl.classList.remove("open");
    },
  });

  // Klik backdrop untuk menutup sidenav
  const backdrop = document.getElementById("sidenav-backdrop");
  backdrop.addEventListener("click", () => {
    sidenavInstance.close();
  });

  // Inisialisasi Slider
  const sliders = document.querySelectorAll(".slider");
  M.Slider.init(sliders, {
    indicators: false,
    height: 500,
    duration: 600,
    interval: 4000,
  });

  // Inisialisasi Parallax
  const parallax = document.querySelectorAll(".parallax");
  M.Parallax.init(parallax);

  // Inisialisasi Materialbox
  const materialbox = document.querySelectorAll(".materialboxed");
  M.Materialbox.init(materialbox);

  // Inisialisasi ScrollSpy
  const scrollspy = document.querySelectorAll(".scrollspy");
  M.ScrollSpy.init(scrollspy, {
    scrollOffset: 50,
  });

  // Efek scroll pada navbar
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });
});
