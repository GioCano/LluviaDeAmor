const messages = [
    "Te Amo Muchisimo ❤️",
    "Gracias Por Estar En Mi Vida 🌸",
    "Eres Mi Persona Favorita 💖",
    "Juntos Por Siempre 💍",
    "Tu y Yo, Para Siempre 💑",
    "Tu Sonrisa Me Ilumina ✨",
    "Eres Lo Mejor Que Me Ha Pasado 🌹",
    "Cada Momento Contigo Es Mágico 💫",
    "Siempre Pienso En Ti 🥰",
    "Mi Corazón Es Tuyo 💘",
    'Eres mi lugar favorito en el mundo ❤️',
    'Contigo todo es más bonito ✨',
    'Mi felicidad empieza contigo 😊',
    'Eres mi casualidad más bonita 🌹',
    'A tu lado todo tiene sentido 💫',
    'Mi corazón siempre te elige 💖',
    'Eres mi sueño hecho realidad 🌙',
    'No sabía qué era amar hasta que llegaste tú 💕',
    'Eres mi paz en medio del caos 🕊️',
    'Te quiero hoy, mañana y siempre 💘', 
  ];

  function createTextBubble() {
    const bubble = document.createElement("div")
    bubble.className = "text-bubble";
    bubble.innerText = messages [Math.floor(Math.random() * messages.length)];

    const left = Math.random() * 80 + 10;
    const top = Math.random() * 80 + 10;

    bubble.style.position = "absolute";
    bubble.style.left = left + "vw";
    bubble.style.top  = top + "vh";

    const container = document.getElementById("bubbles-text");
    container.appendChild(bubble);

    setTimeout(() => {
      const rect = bubble.getBoundingClientRect();

      if (rect.right > window.innerWidth) {
        const newLeft = window.innerWidth - rect.width - 10;
        bubble.style.left = '${newLeft}px';
      }

      if (rect.botton > window.innerHeight) {
        const newTop = window.innerHeight - rect.height - 10;
        bubble.style.top = '${newTop}px';
      }

      if (rect.left < 0) {
        bubble.style.left = '10px';
      }

      if (rect.top < 0) {
        bubble.style.top = '10px';
      }
    }, 10);

    setTimeout(() => {
      bubble.remove();
    }, 8000);
}

setInterval(createTextBubble, 500);