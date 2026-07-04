const config = window.ZAFANTIUM_CONFIG || {};
const launchButtons = document.querySelectorAll("[data-graphtrace-launch]");
const repoLinks = document.querySelectorAll("[data-graphtrace-repo]");
const statusEls = document.querySelectorAll("[data-graphtrace-status]");
const appUrl = config.GRAPH_TRACE_ONLINE_URL || "";
const repoUrl = config.GRAPH_TRACE_REPO_URL || "";
const isConfigured = appUrl && !appUrl.includes("YOUR_GRAPHTRACE_ONLINE_APP_URL");
launchButtons.forEach((btn) => {
  if (isConfigured) {
    btn.setAttribute("href", appUrl);
    btn.setAttribute("target", "_blank");
    btn.setAttribute("rel", "noopener");
    btn.textContent = "Launch GraphTrace Online";
  } else {
    btn.setAttribute("href", "contact.html");
    btn.textContent = "Request early access";
  }
});
repoLinks.forEach((a) => {
  if (repoUrl) a.setAttribute("href", repoUrl);
});
statusEls.forEach((el) => {
  el.textContent = isConfigured
    ? "GraphTrace Online opens in a separate product workspace."
    : "GraphTrace Online URL is not configured yet. Public visitors can request early access.";
});
