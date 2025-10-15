document.addEventListener("DOMContentLoaded", () => {
  
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

 
  const form = document.getElementById("contactForm");
  const formMsg = document.getElementById("formMsg");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if (!name || !email || !message) {
        formMsg.style.color = "red";
        formMsg.textContent = "Please fill out all fields.";
        return;
      }
      formMsg.style.color = "green";
      formMsg.textContent = "Message sent successfully!";
      form.reset();
      setTimeout(() => (formMsg.textContent = ""), 3000);
    });
  }

 
  const track = document.getElementById("carousel-track");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");

  if (track && (prevBtn || nextBtn)) {
    function getSlideWidth() {
      const img = track.querySelector("img");
      if (!img) return track.clientWidth;
      const style = getComputedStyle(img);
      const mr = parseFloat(style.marginRight) || 0;
      return img.offsetWidth + mr;
    }

    if (prevBtn)
      prevBtn.addEventListener("click", () => {
        const w = getSlideWidth();
        track.scrollBy({ left: -w, behavior: "smooth" });
      });

    if (nextBtn)
      nextBtn.addEventListener("click", () => {
        const w = getSlideWidth();
        track.scrollBy({ left: w, behavior: "smooth" });
      });

   
    let isDown = false;
    let startX;
    let scrollStart;

    track.addEventListener("mousedown", (e) => {
      isDown = true;
      startX = e.pageX - track.offsetLeft;
      scrollStart = track.scrollLeft;
    });

    track.addEventListener("mouseleave", () => (isDown = false));
    track.addEventListener("mouseup", () => (isDown = false));

    track.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 1.5; 
      track.scrollLeft = scrollStart - walk;
    });
  }
});
