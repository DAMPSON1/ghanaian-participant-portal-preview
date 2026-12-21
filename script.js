const consentStage = document.getElementById("consentStage");
const participantStage = document.getElementById("participantStage");
const consentConfirmedPanel = document.getElementById("consentConfirmedPanel");
const declinedPanel = document.getElementById("declinedPanel");
const consentMessage = document.getElementById("consentMessage");
const form = document.getElementById("demoForm");
const fileInput = document.getElementById("videoFile");
const fileStatus = document.getElementById("fileStatus");
const uploadBox = document.getElementById("uploadBox");
const message = document.getElementById("formMessage");
const successPanel = document.getElementById("successPanel");

document.getElementById("printConsent").addEventListener("click", () => {
  window.print();
});

document.getElementById("agreeButton").addEventListener("click", () => {
  consentMessage.textContent = "";
  consentStage.hidden = true;
  consentConfirmedPanel.hidden = false;
  consentConfirmedPanel.scrollIntoView({ behavior: "smooth", block: "center" });
});

document.getElementById("continueAfterConsent").addEventListener("click", () => {
  consentConfirmedPanel.hidden = true;
  participantStage.hidden = false;
  participantStage.scrollIntoView({ behavior: "smooth", block: "start" });
});

document.getElementById("declineButton").addEventListener("click", () => {
  consentMessage.textContent = "";
  consentStage.hidden = true;
  declinedPanel.hidden = false;
  declinedPanel.scrollIntoView({ behavior: "smooth", block: "center" });
});

fileInput.addEventListener("change", () => {
  const file = fileInput.files && fileInput.files[0];
  if (!file) {
    fileStatus.textContent = "No file selected. File selection is local to this browser preview and will not upload.";
    uploadBox.querySelector("strong").textContent = "Choose a video file";
    return;
  }
  const size = (file.size / (1024 * 1024)).toFixed(1);
  fileStatus.textContent = file.name + " · " + size + " MB · Selected locally only; not uploaded.";
  uploadBox.querySelector("strong").textContent = "Video selected";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const checks = [
    [document.getElementById("adult").checked, "Please confirm that you are a Ghanaian adult aged 18 or older."],
    [document.getElementById("sex").value, "Please select your sex at birth."],
    [document.getElementById("ethnicity").value, "Please select your ethnic group category."],
    [fileInput.files && fileInput.files.length > 0, "Please select a sample video file to preview the submission."]
  ];
  const missing = checks.find(item => !item[0]);
  if (missing) {
    message.textContent = missing[1];
    return;
  }
  message.textContent = "";
  participantStage.hidden = true;
  successPanel.hidden = false;
  successPanel.scrollIntoView({ behavior: "smooth", block: "center" });
});

document.getElementById("backButton").addEventListener("click", () => {
  successPanel.hidden = true;
  participantStage.hidden = false;
  participantStage.scrollIntoView({ behavior: "smooth", block: "start" });
});