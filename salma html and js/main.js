// Utility helper to write text nicely to <pre> areas
const write = (id, value) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (typeof value === "string") {
    el.textContent = value;
  } else {
    el.textContent = JSON.stringify(value, null, 2);
  }
};

// Global inline handler (used by inline onclick in HTML)
window.inlineHello = () => {
  write("mouseOutput", "Inline handler fired (onclick attribute).");
};

document.addEventListener("DOMContentLoaded", () => {
  // --- Chapter 7: Objects ---
  const baseStudent = {
    name: "Salma Student",
    id: "c5240007",
    phone: "619381058",
    email: "salma.student@example.com",
    skills: ["JS", "HTML", "CSS"],
    greet() {
      return `Hi, I'm ${this.name} (ID: ${this.id}).`;
    },
  };

  document.getElementById("createObjectBtn").addEventListener("click", () => {
    const student = { ...baseStudent };
    const dot = student.name;
    const bracket = student["email"];
    write(
      "objectAccessOutput",
      `Created object:\n${JSON.stringify(student, null, 2)}\n\nDot notation: student.name = ${dot}\nBracket notation: student["email"] = ${bracket}`
    );
  });

  document.getElementById("modifyObjectBtn").addEventListener("click", () => {
    const student = { ...baseStudent };
    student.phone = "+252-61-7654321"; // modify existing
    student.city = "Mogadishu"; // add new property
    student.addSkill = function (skill) {
      this.skills.push(skill);
    };
    student.addSkill("DOM");
    write(
      "objectModifyOutput",
      `Modified phone, added city + method addSkill:\n${JSON.stringify(student, null, 2)}`
    );
  });

  document.getElementById("methodObjectBtn").addEventListener("click", () => {
    const student = { ...baseStudent, hobby: "Chess" };
    const greeting = student.greet();
    let loop = "";
    for (const key in student) {
      loop += `${key}: ${student[key]}\n`;
    }
    write("objectMethodOutput", `${greeting}\n\nfor...in loop:\n${loop.trim()}`);
  });

  document.getElementById("kveBtn").addEventListener("click", () => {
    const student = { ...baseStudent, city: "Hargeisa" };
    const keys = Object.keys(student);
    const values = Object.values(student);
    const entries = Object.entries(student);
    write(
      "kveOutput",
      `Object.keys:\n${JSON.stringify(keys)}\n\nObject.values:\n${JSON.stringify(
        values
      )}\n\nObject.entries:\n${JSON.stringify(entries, null, 2)}`
    );
  });

  document.getElementById("jsonParseBtn").addEventListener("click", () => {
    const jsonString = '{"course":"JavaScript","score":95,"passed":true}';
    const parsed = JSON.parse(jsonString);
    write(
      "jsonParseOutput",
      `JSON string:\n${jsonString}\n\nAfter JSON.parse():\n${JSON.stringify(
        parsed,
        null,
        2
      )}`
    );
  });

  document.getElementById("jsonStringifyBtn").addEventListener("click", () => {
    const obj = {
      project: "Final JS Project",
      deadline: "Wednesday",
      tasks: ["Objects", "DOM", "Events"],
      approved: false,
    };
    const asString = JSON.stringify(obj, null, 2);
    write("jsonStringifyOutput", asString);
  });

  // --- Chapter 8: DOM selection ---
  const domSummary = [];
  const byId = document.getElementById("sample-list");
  domSummary.push(`document.getElementById: found list with ${byId.children.length} children`);

  const byTag = document.getElementsByTagName("li");
  domSummary.push(`document.getElementsByTagName('li'): ${byTag.length} matches`);

  const byClass = document.getElementsByClassName("dom-item");
  domSummary.push(`document.getElementsByClassName('dom-item'): ${byClass.length} matches`);

  const firstSpecial = document.querySelector(".special");
  domSummary.push(`document.querySelector('.special'): ${firstSpecial?.textContent || "none"}`);

  const allItems = document.querySelectorAll("#sample-list li");
  domSummary.push(`document.querySelectorAll('#sample-list li'): ${allItems.length} matches`);

  write("domResults", domSummary.join("\n"));

  // --- Chapter 9: Events ---
  const mouseBtn = document.getElementById("mouseBtn");
  const mouseOutput = document.getElementById("mouseOutput");
  let hoverCount = 0;
  mouseBtn.addEventListener("click", () => {
    write("mouseOutput", "Button clicked via addEventListener (click).");
  });
  mouseBtn.addEventListener("mouseover", () => {
    hoverCount += 1;
    mouseOutput.textContent = `Mouseover count: ${hoverCount}`;
  });

  const keyboardOutput = document.getElementById("keyboardOutput");
  const keyboardInput = document.getElementById("keyboardInput");
  keyboardInput.addEventListener("keydown", (e) => {
    keyboardOutput.textContent = `Last keydown: ${e.key}`;
  });

  const focusInput = document.getElementById("focusInput");
  focusInput.addEventListener("focus", () => {
    keyboardOutput.textContent = "Focus gained on focusInput.";
  });
  focusInput.addEventListener("blur", () => {
    keyboardOutput.textContent = "Focus lost (blur).";
  });

  const form = document.getElementById("demoForm");
  const formOutput = document.getElementById("formOutput");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    formOutput.textContent = `Submit event (prevented). Name: ${data.get("fullName")}, Email: ${data.get("email")}, Course: ${data.get("course")}`;
  });
  form.course.addEventListener("change", (e) => {
    formOutput.textContent = `Change event on select: ${e.target.value}`;
  });
  form.fullName.addEventListener("input", (e) => {
    formOutput.textContent = `Input event: length ${e.target.value.length}`;
  });
});