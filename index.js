 const gift = document.getElementById("gift");
    const message = document.getElementById("message");
    const hint = document.getElementById("hint");

    // hiệu ứng mở màn (confetti phủ toàn màn hình)
    function startOpeningEffect() {
      for (let i = 0; i < 120; i++) {
        const confetti = document.createElement("div");
        confetti.classList.add("confetti");
        confetti.innerHTML = ["🎉","✨","🎊","💫"][Math.floor(Math.random()*4)];
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.fontSize = Math.random() * 15 + 20 + "px";
        confetti.style.animationDuration = (Math.random() * 2 + 2) + "s";
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
      }
    }

    // chạy hiệu ứng mở màn
    startOpeningEffect();

    // sau 3 giây mới hiện hộp quà + hint
    setTimeout(() => {
      gift.style.display = "block";
      hint.style.display = "block";
    }, 3000);

    gift.addEventListener("click", () => {
      gift.classList.add("open");
      hint.style.display = "none"; // ẩn chữ Ấn để mở
      setTimeout(() => {
        gift.style.display = "none";
        message.style.display = "block";
        startCakes();
        startConfetti();
      }, 1000);
    });

    // thay tim bằng bánh kem
    function startCakes() {
      setInterval(() => {
        const cake = document.createElement("div");
        cake.classList.add("cake");
        cake.innerHTML = "🎂";
        cake.style.left = Math.random() * 100 + "vw";
        cake.style.fontSize = Math.random() * 20 + 25 + "px";
        document.body.appendChild(cake);
        setTimeout(() => cake.remove(), 4000);
      }, 500);
    }

    function startConfetti() {
      for (let i = 0; i < 100; i++) {
        const confetti = document.createElement("div");
        confetti.innerHTML = "🎉";
        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-50px";
        confetti.style.fontSize = Math.random() * 20 + 15 + "px";
        confetti.style.animation = `drop ${Math.random() * 3 + 2}s linear forwards`;
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 5000);
      }
    }