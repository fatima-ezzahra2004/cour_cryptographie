  const slides = document.querySelectorAll(".slide");
      const prevBtn = document.getElementById("prevBtn");
      const nextBtn = document.getElementById("nextBtn");
      const counter = document.getElementById("counter");
      let index = 0;

      function showSlide(i) {
        slides.forEach((s, idx) => s.classList.toggle("active", idx === i));
        counter.textContent = `Diapositive ${i + 1} / ${slides.length}`;
        prevBtn.disabled = i === 0;
        nextBtn.disabled = i === slides.length - 1;
      }

      prevBtn.onclick = () => index > 0 && showSlide(--index);
      nextBtn.onclick = () => index < slides.length - 1 && showSlide(++index);

      showSlide(index);