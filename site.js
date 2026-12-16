(function () {
  var toggle = document.querySelector("[data-menu]");
  var menu = document.querySelector("[data-nav]");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "Close" : "Menu";
    });
  }

  document.querySelectorAll("[data-filter]").forEach(function (button) {
    button.addEventListener("click", function () {
      var value = button.getAttribute("data-filter");
      document.querySelectorAll("[data-filter]").forEach(function (item) {
        item.setAttribute("aria-pressed", item === button ? "true" : "false");
      });
      var shown = 0;
      document.querySelectorAll("[data-category]").forEach(function (card) {
        var match = value === "All" || card.getAttribute("data-category") === value;
        card.hidden = !match;
        if (match) shown += 1;
      });
      var count = document.querySelector("[data-count]");
      if (count) {
        count.textContent = shown + (shown === 1 ? " service" : " services") + (value === "All" ? "" : " in " + value);
      }
    });
  });

  var form = document.querySelector("#brief");
  if (!form) return;
  var params = new URLSearchParams(location.search);
  var preset = params.get("service");
  if (preset && form.service.querySelector('option[value="' + preset + '"]')) form.service.value = preset;
  var error = form.querySelector("[data-error]");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = form.name.value.trim();
    var when = form.when.value.trim();
    var note = form.note.value.trim();
    if (name.length < 2 || when.length < 4) {
      error.hidden = false;
      return;
    }
    error.hidden = true;
    var label = form.service.options[form.service.selectedIndex].text;
    var text = "Hello Dee, my name is " + name + ". I would like to book: " + label + ". Date or time: " + when + "." + (note ? " " + note : "");
    window.open("https://wa.me/27817670154?text=" + encodeURIComponent(text), "_blank", "noopener");
  });
})();
