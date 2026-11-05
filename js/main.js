// フッターの年を自動で入れる
document.getElementById("year").textContent = new Date().getFullYear();

// 画像がまだ無いときは「準備中」の枠を表示する
document.querySelectorAll("img[data-placeholder]").forEach((img) => {
  const showPlaceholder = () => {
    const box = document.createElement("div");
    box.className = "placeholder";
    box.setAttribute("role", "img");
    box.setAttribute("aria-label", img.alt);
    box.textContent = img.dataset.placeholder;
    img.replaceWith(box);
  };
  if (img.complete && img.naturalWidth === 0) {
    showPlaceholder();
  } else {
    img.addEventListener("error", showPlaceholder, { once: true });
  }
});
