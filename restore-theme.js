// Runs before the first paint on both the game and the static artboard.
try {
  if (localStorage.getItem("fullmoon.theme") === "night") {
    document.documentElement.dataset.theme = "night";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", "#0b1922");
  }
} catch {
  // The default palette also works when storage is unavailable.
}
