document.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-copy]");
  if (!button) return;
  const source = button.matches(".code-copy")
    ? button
    : button.closest(".cmd, .block").querySelector("[data-copy-source]");
  const text = source.textContent.trim();

  let copied = false;
  try {
    await navigator.clipboard.writeText(text);
    copied = true;
  } catch {
    // Some in-app browsers (Instagram on Android) block the clipboard API.
    const area = document.createElement("textarea");
    area.value = text;
    area.readOnly = true;
    area.style.cssText = "position:fixed;top:0;left:0;opacity:0;font-size:16px";
    document.body.append(area);
    area.select();
    area.setSelectionRange(0, text.length);
    copied = document.execCommand("copy");
    area.remove();
  }
  if (!copied) getSelection().selectAllChildren(source);

  if (!button.matches(".code-copy")) button.textContent = copied ? "Copied" : "Selected";
  button.classList.toggle("done", copied);
  clearTimeout(button.timer);
  button.timer = setTimeout(() => {
    if (!button.matches(".code-copy")) button.textContent = "Copy";
    button.classList.remove("done");
  }, 1800);
});
