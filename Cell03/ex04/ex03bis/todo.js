const list = document.getElementById("ft_list");
const newButton = document.getElementById("new-task");
const cookieName = "cell03_todos";

function readTasks() {
  const entry = document.cookie
    .split("; ")
    .find((part) => part.startsWith(cookieName + "="));

  if (!entry) return [];

  try {
    const value = entry.slice(cookieName.length + 1);
    const tasks = JSON.parse(decodeURIComponent(value));
    return Array.isArray(tasks)
      ? tasks.filter((task) => typeof task === "string")
      : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  const tasks = [...list.children].map((item) => item.textContent);
  const value = encodeURIComponent(JSON.stringify(tasks));
  document.cookie = `${cookieName}=${value}; max-age=31536000; path=/; SameSite=Lax`;
}

function addTask(text, save = true) {
  const item = document.createElement("div");
  item.className = "todo-item";
  item.textContent = text;

  item.addEventListener("click", () => {
    if (window.confirm("ต้องการลบงานนี้หรือไม่?")) {
      item.remove();
      saveTasks();
    }
  });

  list.prepend(item);

  if (save) saveTasks();
}

newButton.addEventListener("click", () => {
  const text = window.prompt("พิมพ์งานที่ต้องการเพิ่ม:");

  if (text !== null && text.trim() !== "") {
    addTask(text.trim());
  }
});

for (const task of readTasks()) {
  addTask(task, false);
}