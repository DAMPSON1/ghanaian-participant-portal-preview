const form = document.getElementById("demoForm");
const fileInput = document.getElementById("videoFile");
const fileStatus = document.getElementById("fileStatus");
const uploadBox = document.getElementById("uploadBox");
const message = document.getElementById("formMessage");
const successPanel = document.getElementById("successPanel");
const formCard = document.querySelector(".form-card");

fileInput.addEventListener("change", () => {
  const file = fileInput.files && fileInput.files[0];
  if (!file) {
    fileStatus.textContent = "No file selected. File selection is local to this browser preview and will not upload.";
    return;
  }
  const size = (file.size / (1024 * 1024)).toFixed(1);
  fileStatus.textContent = file.name + " · " + size + " MB · Selected locally only; not uploaded.";
  uploadBox.querySelector("strong").textContent = "Video selected";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const checks = [
    [document.getElementById("adult").checked, "Please confirm that you are 18 or older."],
    [document.getElementById("gender").value, "Please select a gender."],
    [document.getElementById("ethnicity").value, "Please select an ethnic group category."],
    [fileInput.files && fileInput.files.length > 0, "Please select a sample video file to preview the upload state."],
    [document.getElementById("consent").checked, "Please tick the sample consent acknowledgement."]
  ];
  const missing = checks.find(item => !item[0]);
  if (missing) {
    message.textContent = missing[1];
    return;
  }
  message.textContent = "";
  formCard.hidden = true;
  successPanel.hidden = false;
  successPanel.scrollIntoView({behavior:"smooth", block:"center"});
});

document.getElementById("backButton").addEventListener("click", () => {
  successPanel.hidden = true;
  formCard.hidden = false;
  formCard.scrollIntoView({behavior:"smooth", block:"start"});
});