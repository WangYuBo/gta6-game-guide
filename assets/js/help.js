/* Help-page progress stays in this browser. */
(function () {
  "use strict";

  var article = document.querySelector("[data-help-article]");
  if (!article) return;

  var steps = Array.from(article.querySelectorAll("[data-help-step]"));
  var storageKey = "lfg-help:v1:" + article.dataset.helpArticle;
  var storageAvailable = true;
  var status = article.querySelector("[data-progress-status]");
  var feedbackStatus = article.querySelector("[data-feedback-status]");
  var recordedEvents = new Set();
  var pendingEvents = new Set();

  var analyticsAllowed = function () {
    return window.location.hostname === "muguangling.com" && navigator.doNotTrack !== "1";
  };

  var sendEvent = function (name) {
    if (!analyticsAllowed() || recordedEvents.has(name)) return false;
    if (typeof window.umami?.track !== "function") {
      pendingEvents.add(name);
      return false;
    }
    recordedEvents.add(name);
    pendingEvents.delete(name);
    try {
      Promise.resolve(window.umami.track(name)).catch(function () {});
      return true;
    } catch (error) {
      recordedEvents.delete(name);
      return false;
    }
  };

  var showProgress = function () {
    var completed = steps.filter(function (step) { return step.checked; }).length;
    status.textContent = completed + " of " + steps.length + " checks marked. " +
      (storageAvailable ? "Saved in this browser." : "Kept for this page visit. Browser storage is unavailable.");
  };

  try {
    var saved = [];
    try {
      saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    } catch (error) {
      saved = [];
    }
    if (Array.isArray(saved)) {
      steps.forEach(function (step) { step.checked = saved.includes(step.dataset.helpStep); });
    }
    localStorage.setItem(storageKey, JSON.stringify(steps.filter(function (step) {
      return step.checked;
    }).map(function (step) { return step.dataset.helpStep; })));
  } catch (error) {
    storageAvailable = false;
  }

  article.querySelectorAll("[data-step-control], [data-help-tools], [data-help-feedback]").forEach(function (control) {
    control.hidden = false;
  });
  showProgress();

  steps.forEach(function (step) {
    step.addEventListener("change", function () {
      try {
        localStorage.setItem(storageKey, JSON.stringify(steps.filter(function (item) {
          return item.checked;
        }).map(function (item) { return item.dataset.helpStep; })));
      } catch (error) {
        storageAvailable = false;
      }
      showProgress();
      sendEvent("help-check-used");
    });
  });

  article.querySelector("[data-clear-progress]").addEventListener("click", function () {
    steps.forEach(function (step) { step.checked = false; });
    try {
      localStorage.removeItem(storageKey);
    } catch (error) {
      storageAvailable = false;
    }
    showProgress();
  });

  var voteRecorded = false;
  article.querySelectorAll("[data-help-vote]").forEach(function (button) {
    button.addEventListener("click", function () {
      if (voteRecorded) return;
      voteRecorded = true;
      article.querySelectorAll("[data-help-vote]").forEach(function (choice) {
        choice.disabled = true;
        choice.setAttribute("aria-pressed", String(choice === button));
      });
      var trackingStarted = sendEvent("help-feedback-" + button.dataset.helpVote);
      feedbackStatus.textContent = trackingStarted ? "Thanks. Your choice is marked for this visit." :
        (analyticsAllowed() ? "Your choice is marked here. Statistics is currently unavailable." :
          "Your choice is marked here. Statistics is disabled for this visit.");
    });
  });

  var analyticsScript = document.querySelector("script[data-website-id]");
  if (analyticsScript) {
    analyticsScript.addEventListener("load", function () {
      Array.from(pendingEvents).forEach(function (name) { sendEvent(name); });
      if (voteRecorded && analyticsAllowed()) feedbackStatus.textContent = "Thanks. Your choice is marked for this visit.";
    });
    analyticsScript.addEventListener("error", function () {
      if (voteRecorded) feedbackStatus.textContent = "Your choice is marked here. Statistics could not load, so it was not sent.";
    });
  }
})();
