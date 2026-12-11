export function readScoreRecords() {
  try {
    const records = JSON.parse(localStorage.getItem("questMarks") || "[]");
    return Array.isArray(records) ? records : [];
  } catch {
    return [];
  }
}

export function writeScoreRecords(records) {
  localStorage.setItem("questMarks", JSON.stringify(records));
}

export function startBrowserSession(role, username) {
  sessionStorage.clear();
  sessionStorage.setItem("questAuthenticated", "true");
  sessionStorage.setItem("questUserRole", role);
  sessionStorage.setItem("questUsername", username);
}

export function endBrowserSession() {
  sessionStorage.clear();
}

export function getBrowserSession() {
  return {
    authenticated: sessionStorage.getItem("questAuthenticated") === "true",
    role: sessionStorage.getItem("questUserRole"),
    username: sessionStorage.getItem("questUsername") || ""
  };
}
