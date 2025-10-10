const socket = io("http://localhost:3500");

const uploadForm = document.getElementById("uploadForm");
const gallery = document.getElementById("gallery");

uploadForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const fileInput = uploadForm.querySelector("input[type=file]");
  if (!fileInput.files.length) return alert("Моля, избери изображение!");

  const formData = new FormData();
  formData.append("image", fileInput.files[0]);

  try {
    const res = await fetch("/upload", {
      method: "POST",
      body: formData,
    });

    if (!res.ok) throw new Error("Грешка при качване на изображението");

    const data = await res.json();
    console.log("Качено изображение:", data.url);
  } catch (err) {
    console.error(err);
    alert("Неуспешно качване на изображение.");
  }
});

// Когато някой качи ново изображение го добавяме в галерията
socket.on("newImage", (url) => {
  const img = document.createElement("img");
  img.src = url;
  img.width = 200;
  img.loading = "lazy";
  img.style.margin = "10px";
  img.style.borderRadius = "10px";
  img.style.boxShadow = "0 2px 6px rgba(0,0,0,0.2)";
  gallery.appendChild(img);
});


const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatList = document.getElementById("chatList");

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const message = chatInput.value.trim();
  if (!message) return;

  socket.emit("message", message);
  chatInput.value = "";
  chatInput.focus();
});

socket.on("message", (data) => {
  const li = document.createElement("li");
  li.textContent = data;
  chatList.appendChild(li);
});