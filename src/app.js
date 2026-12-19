import { generatePost, generateBookingPage, SAMPLES } from "./mock-ai.js";

const $ = (id) => document.getElementById(id);

const sampleSelect = $("sample");
sampleSelect.innerHTML =
  '<option value="">— pick a sample shop —</option>' +
  SAMPLES.map((s, i) => `<option value="${i}">${s.label}</option>`).join("");

sampleSelect.addEventListener("change", () => {
  const s = SAMPLES[Number(sampleSelect.value)];
  if (!s) return;
  $("captionJa").value = s.captionJa;
  $("category").value = s.category;
  $("area").value = s.area;
  $("shopName").value = s.shopName;
});

let lastPost = null;
$("makePost").addEventListener("click", () => {
  const result = generatePost({
    captionJa: $("captionJa").value,
    category: $("category").value,
    area: $("area").value,
    shopName: $("shopName").value,
  });
  lastPost = result;
  $("postResult").hidden = false;
  if (!result.ok) {
    $("postText").textContent = result.error;
    $("postTags").textContent = "";
    $("postNote").textContent = "";
    return;
  }
  $("postText").textContent = result.post;
  $("postTags").textContent = result.hashtags.join(" ");
  $("postNote").textContent = result.note;
});

$("copyPost").addEventListener("click", async () => {
  if (!lastPost?.ok) return;
  await navigator.clipboard.writeText(`${lastPost.post}\n\n${lastPost.hashtags.join(" ")}`);
  $("copyPost").textContent = "Copied ✓";
  setTimeout(() => ($("copyPost").textContent = "Copy post + hashtags"), 1500);
});

let lastPageHtml = "";
$("makePage").addEventListener("click", () => {
  const result = generateBookingPage({
    shopName: $("shopName").value,
    category: $("category").value,
    area: $("area").value,
    hours: $("hours").value,
    closedDays: $("closedDays").value,
    bookingNote: $("bookingNote").value,
    highlights: $("highlights").value,
  });
  lastPageHtml = result.html;
  $("pageResult").hidden = false;
  $("pagePreview").srcdoc = result.html;
});

$("downloadPage").addEventListener("click", () => {
  const blob = new Blob([lastPageHtml], { type: "text/html" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "booking-page.html";
  a.click();
  URL.revokeObjectURL(a.href);
});
