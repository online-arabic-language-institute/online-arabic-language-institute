// Online Arabic Language Institute — small, dependency-free scripts.
(function () {
  "use strict";

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
  }

  // Current year in footer
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Blog category filter
  var filterBtns = document.querySelectorAll(".filter-btn");
  var cards = document.querySelectorAll("[data-category]");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var wanted = btn.getAttribute("data-filter");
      cards.forEach(function (card) {
        var show = wanted === "All" || card.getAttribute("data-category") === wanted;
        card.classList.toggle("hidden-card", !show);
      });
    });
  });

  // Pre-select a course on the admission form (?course=...)
  var courseSelect = document.getElementById("selected-course");
  if (courseSelect) {
    var params = new URLSearchParams(window.location.search);
    var wanted = params.get("course");
    if (wanted) {
      for (var i = 0; i < courseSelect.options.length; i++) {
        if (courseSelect.options[i].value === wanted) courseSelect.selectedIndex = i;
      }
    }
  }

  // Forms that genuinely send through WhatsApp (no fake storage).
  document.querySelectorAll("form[data-whatsapp-form]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var number = form.getAttribute("data-whatsapp-number");
      var heading = form.getAttribute("data-whatsapp-heading") || "New message";
      var lines = [heading, ""];
      form.querySelectorAll("[data-label]").forEach(function (field) {
        var value = (field.value || "").trim();
        if (value) lines.push(field.getAttribute("data-label") + ": " + value);
      });
      var url = "https://wa.me/" + number + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
    });
  });

  // Interactive quizzes
  document.querySelectorAll("[data-quiz]").forEach(function (quiz) {
    var button = quiz.querySelector("[data-quiz-check]");
    var result = quiz.querySelector("[data-quiz-result]");
    if (!button) return;
    button.addEventListener("click", function () {
      var questions = quiz.querySelectorAll("[data-question]");
      var score = 0;
      questions.forEach(function (q) {
        var correct = q.getAttribute("data-correct");
        var chosen = q.querySelector("input[type=radio]:checked");
        q.querySelectorAll("label").forEach(function (label) {
          label.classList.remove("correct", "wrong");
          var input = label.querySelector("input");
          if (input && input.value === correct) label.classList.add("correct");
          else if (chosen && input === chosen) label.classList.add("wrong");
        });
        if (chosen && chosen.value === correct) score++;
        var explanation = q.querySelector(".explanation");
        if (explanation) explanation.classList.add("show");
      });
      if (result) {
        result.textContent = "You scored " + score + " out of " + questions.length + "." +
          (score === questions.length ? " Excellent — أحسنت!" : " Review the explanations and try again.");
      }
    });
  });
})();
