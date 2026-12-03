(function () {
  "use strict";

  /* ---------- Theme toggle ---------- */
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  var icon = document.getElementById("theme-icon");

  function storedTheme() {
    try { return localStorage.getItem("theme"); } catch (e) { return null; }
  }
  function saveTheme(value) {
    try { localStorage.setItem("theme", value); } catch (e) { /* storage blocked */ }
  }
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    var dark = theme === "dark";
    toggle.setAttribute("aria-pressed", String(dark));
    toggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    icon.textContent = dark ? "☀" : "☾";
  }

  var initial = storedTheme();
  if (initial !== "dark" && initial !== "light") {
    initial = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  applyTheme(initial);

  toggle.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    saveTheme(next);
  });

  /* ---------- Posts ---------- */
  var posts = [
    {
      title: "Why my first sourdough was a brick",
      date: "2026-11-22",
      summary: "A starter, a lot of optimism, and a loaf you could use as a doorstop.",
      body: [
        "Three weeks ago I decided I was finally a sourdough person. I had a jar, a bag of flour and a lot of YouTube confidence. I named my starter Gerald and fed him every morning like a very needy pet.",
        "On the big day I mixed, folded, shaped and waited. The dough looked fine. It smelled fine. Then it went into the oven and came out as something between a rock and a hockey puck. My brother knocked on it and it sounded like a door.",
        "So what went wrong? After a lot of reading and a little crying, I think Gerald simply wasn't ready. A starter should double within a few hours of feeding, and mine had barely moved. I was so eager to bake that I ignored the signs.",
        "The fix was boring: patience. I fed Gerald twice a day for another week, kept him somewhere warm, and only baked once he doubled before lunch. Loaf number two rose, had a crackly crust, and even had those holey insides everyone brags about.",
        "My lesson is that bread is mostly waiting, and the waiting is the recipe. If your first loaf is a brick, you're in excellent company. Keep the brick, though. It makes a great bookend."
      ]
    },
    {
      title: "Three oven mistakes I keep making",
      date: "2026-11-02",
      summary: "My oven lies about its temperature, and I believed it for years.",
      body: [
        "First, I trusted the dial. Ovens are often off by 15 to 25 degrees. A cheap oven thermometer taught me mine runs hot.",
        "Second, I opened the door too much. Every peek lets out heat and can make cakes sink. Now I use the light.",
        "Third, I forgot to rotate the tray. Mine has a hot back corner, so I turn everything halfway through baking. Even golden cookies, finally."
      ]
    },
    {
      title: "Cinnamon rolls for a rainy Sunday",
      date: "2026-10-12",
      summary: "Soft, gooey, and worth the overnight rise.",
      body: [
        "Make the dough the night before and let it rise slowly in the fridge. The flavor gets deeper, and morning-you only has to roll and bake.",
        "Spread soft butter, then a thick layer of brown sugar and cinnamon. Be generous. Roll tight, cut with dental floss for clean slices, and bake until just golden.",
        "Top with cream cheese frosting while still warm. Eat one standing up at the counter, as tradition demands."
      ]
    },
    {
      title: "What I learned from the cookie swap",
      date: "2026-09-28",
      summary: "A dozen friends, a dozen cookies, and one very clear winner.",
      body: [
        "Hosting a swap is easy: everyone bakes one kind of cookie and brings a dozen for each guest to take home.",
        "The big lesson was packaging. Cookies that travel well, like shortbread and ginger snaps, beat delicate ones every time.",
        "The winner was a salted chocolate chip that a neighbor swore was 'nothing special.' It was gone in ten minutes."
      ]
    },
    {
      title: "Butter, and why it matters",
      date: "2026-09-05",
      summary: "Cold, soft, melted: the same butter does very different jobs.",
      body: [
        "Cold butter makes flaky crusts because small pieces melt in the oven and leave little pockets of steam.",
        "Soft butter creams with sugar to trap air, which gives light cakes and tender cookies.",
        "Melted butter gives chewy brownies. Same ingredient, three personalities. Check the recipe for which one it wants."
      ]
    },
    {
      title: "My very first pie crust",
      date: "2026-08-14",
      summary: "It shrank, it cracked, and my family ate every crumb.",
      body: [
        "My first crust shrank away from the pan and looked like a sad little hat. I had stretched the dough instead of letting it rest.",
        "Now I chill it twice: once after mixing and again after lining the pan. The crust holds its shape and stays tender.",
        "Everyone still ate the sad pie, which proves that flavor beats looks. Mostly."
      ]
    }
  ];

  var featured = document.getElementById("featured");
  var list = document.getElementById("post-list");
  var currentIndex = 0;

  function formatDate(iso) {
    var parts = iso.split("-");
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  }

  function renderFeatured(index, moveFocus) {
    var post = posts[index];
    currentIndex = index;
    featured.textContent = "";

    var h = document.createElement("h3");
    h.textContent = post.title;
    featured.appendChild(h);

    var date = document.createElement("p");
    date.className = "post-date";
    date.textContent = formatDate(post.date);
    featured.appendChild(date);

    post.body.forEach(function (text) {
      var p = document.createElement("p");
      p.textContent = text;
      featured.appendChild(p);
    });

    var buttons = list.querySelectorAll(".post-btn");
    buttons.forEach(function (btn, i) {
      if (i === index) { btn.setAttribute("aria-current", "true"); }
      else { btn.removeAttribute("aria-current"); }
    });

    if (moveFocus) {
      featured.focus();
      featured.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  posts.forEach(function (post, i) {
    var li = document.createElement("li");
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "post-btn";

    var name = document.createElement("span");
    name.className = "post-name";
    name.textContent = post.title;

    var meta = document.createElement("span");
    meta.className = "post-meta";
    meta.textContent = formatDate(post.date) + " — " + post.summary;

    btn.appendChild(name);
    btn.appendChild(meta);
    btn.addEventListener("click", function () { renderFeatured(i, true); });

    li.appendChild(btn);
    list.appendChild(li);
  });

  renderFeatured(0, false);

  /* ---------- Contact form (simulated) ---------- */
  var form = document.getElementById("contact-form");
  var errorBox = document.getElementById("form-error");
  var thanks = document.getElementById("form-thanks");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    errorBox.hidden = true;

    var firstInvalid = null;
    var fields = form.querySelectorAll("input, textarea");
    fields.forEach(function (field) {
      if (!field.checkValidity() || !field.value.trim()) {
        if (!firstInvalid) { firstInvalid = field; }
      }
    });

    if (firstInvalid) {
      errorBox.textContent = "Please fill in your name, a valid email and a message.";
      errorBox.hidden = false;
      firstInvalid.focus();
      return;
    }

    /* Nothing is sent anywhere. This is only a demo. */
    form.hidden = true;
    thanks.hidden = false;
    thanks.focus();
  });
})();
