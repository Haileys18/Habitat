  const aside = document.querySelector("aside");
  const toggleBtn = document.createElement("button");

  toggleBtn.textContent = "Toggle Community Info";
  toggleBtn.style.marginTop = "10px";
  toggleBtn.style.padding = "10px";
  toggleBtn.style.backgroundColor = "#be454f";
  toggleBtn.style.color = "#fff";
  toggleBtn.style.border = "none";
  toggleBtn.style.cursor = "pointer";

  aside.prepend(toggleBtn);

  toggleBtn.addEventListener("click", () => {
    const content = aside.querySelectorAll("img, p");

    content.forEach(el => {
      el.style.display = el.style.display === "none" ? "block" : "none";
    });
  });

  const audioPlayers = document.querySelectorAll("audio");

  audioPlayers.forEach(player => {
    player.addEventListener("play", () => {
      audioPlayers.forEach(otherPlayer => {
        if (otherPlayer !== player) {
          otherPlayer.pause();
        }
      });
    });
  });

});
