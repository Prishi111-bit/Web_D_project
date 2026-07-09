

// Wait for the page to fully load before running any code

document.addEventListener("DOMContentLoaded", function () {

 
  // 1. STICKY NAVBAR - add shadow when we scroll down
  
  var navbar = document.getElementById("navbar");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 20) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });


 
  // 2. MOBILE MENU - open/close on hamburger click

  var hamburger = document.getElementById("hamburger");
  var navLinks = document.getElementById("navLinks");

  hamburger.addEventListener("click", function () {
    navLinks.classList.toggle("open");
  });

  // close the menu after clicking a link
  var allNavLinks = document.querySelectorAll(".nav-link");
  for (var i = 0; i < allNavLinks.length; i++) {
    allNavLinks[i].addEventListener("click", function () {
      navLinks.classList.remove("open");
    });
  }


 
  // 3. SMOOTH SCROLLING for all # links
  var allLinks = document.querySelectorAll('a[href^="#"]');
  for (var j = 0; j < allLinks.length; j++) {
    allLinks[j].addEventListener("click", function (e) {
      var targetId = this.getAttribute("href");
      var targetSection = document.querySelector(targetId);
      if (targetSection) {
        e.preventDefault();
        targetSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }


  
  // 4. DARK / LIGHT MODE TOGGLE
  var themeToggle = document.getElementById("themeToggle");
  var body = document.body;

  // check if a theme was saved before, otherwise use light mode
  var savedTheme = localStorage.getItem("theme") || "light";
  body.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle.addEventListener("click", function () {
    var current = body.getAttribute("data-theme");
    var newTheme = current === "dark" ? "light" : "dark";

    body.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    updateThemeIcon(newTheme);
  });

  function updateThemeIcon(theme) {
    if (theme === "dark") {
      themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
      themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
  }



  // 5. TYPING EFFECT in the hero heading
  var typedTextEl = document.getElementById("typedText");
  var words = ["Expert Instructors", "Real Projects", "Flexible Learning", "Career Growth"];
  var wordIndex = 0;
  var letterIndex = 0;
  var isDeleting = false;

  function typeEffect() {
    var currentWord = words[wordIndex];

    if (isDeleting) {
      // remove one letter
      letterIndex--;
      typedTextEl.textContent = currentWord.substring(0, letterIndex);
    } else {
      // add one letter
      letterIndex++;
      typedTextEl.textContent = currentWord.substring(0, letterIndex);
    }

    var typingSpeed = isDeleting ? 45 : 90;

    // full word typed - wait, then start deleting
    if (!isDeleting && letterIndex === currentWord.length) {
      isDeleting = true;
      typingSpeed = 1500;
    }

    // word fully deleted - move to next word
    if (isDeleting && letterIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(typeEffect, typingSpeed);
  }
  typeEffect();


  
  // 6. COURSE SEARCH
  var searchInput = document.getElementById("searchInput");
  var searchBtn = document.getElementById("searchBtn");
  var courseCards = document.querySelectorAll(".course-card");
  var noResults = document.getElementById("noResults");

  function searchCourses() {
    var query = searchInput.value.toLowerCase().trim();
    var matchCount = 0;

    for (var k = 0; k < courseCards.length; k++) {
      var card = courseCards[k];
      var title = card.getAttribute("data-title").toLowerCase();
      var category = card.getAttribute("data-category").toLowerCase();

      if (title.indexOf(query) !== -1 || category.indexOf(query) !== -1) {
        card.style.display = "block";
        matchCount++;
      } else {
        card.style.display = "none";
      }
    }

    // show a message if nothing was found
    noResults.hidden = matchCount !== 0;

    document.getElementById("courses").scrollIntoView({ behavior: "smooth" });
  }

  searchBtn.addEventListener("click", searchCourses);

  searchInput.addEventListener("keyup", function (e) {
    if (e.key === "Enter") {
      searchCourses();
    }
  });


  // 7. CATEGORY CARDS - clicking one searches for it
  var categoryCards = document.querySelectorAll(".category-card");
  for (var c = 0; c < categoryCards.length; c++) {
    categoryCards[c].addEventListener("click", function () {
      var categoryName = this.querySelector("h3").textContent;
      searchInput.value = categoryName;
      searchCourses();
    });
  }



  // 8. ENROLL BUTTON 
  var enrollButtons = document.querySelectorAll(".enroll-btn");
  for (var e2 = 0; e2 < enrollButtons.length; e2++) {
    enrollButtons[e2].addEventListener("click", function () {
      var courseCard = this.closest(".course-card");
      var courseName = courseCard.getAttribute("data-title");

      this.textContent = "Enrolled ✓";
      this.disabled = true;

      showToast('You have enrolled in "' + courseName + '"');
    });
  }

  // simple function to show a message at the bottom right for a few seconds
  function showToast(message) {
    var toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    document.body.appendChild(toast);

    // small delay so the CSS transition can play
    setTimeout(function () {
      toast.classList.add("show");
    }, 100);

    // remove the toast after 2.5 seconds
    setTimeout(function () {
      toast.classList.remove("show");
      setTimeout(function () {
        toast.remove();
      }, 300);
    }, 2500);
  }


 
  // 9. FAQ ACCORDION
  var faqQuestions = document.querySelectorAll(".faq-question");
  for (var f = 0; f < faqQuestions.length; f++) {
    faqQuestions[f].addEventListener("click", function () {
      var parentItem = this.parentElement;
      var isOpen = parentItem.classList.contains("active");

      // close every FAQ item first
      var allFaqItems = document.querySelectorAll(".faq-item");
      for (var g = 0; g < allFaqItems.length; g++) {
        allFaqItems[g].classList.remove("active");
      }

      // open this one only if it was closed before
      if (!isOpen) {
        parentItem.classList.add("active");
      }
    });
  }


  
  // 10. TESTIMONIAL SLIDER
  var track = document.getElementById("testimonialTrack");
  var slides = document.querySelectorAll(".testimonial-card");
  var dotsContainer = document.getElementById("sliderDots");
  var prevBtn = document.getElementById("prevTestimonial");
  var nextBtn = document.getElementById("nextTestimonial");
  var currentSlide = 0;

  // create one dot per slide
  for (var d = 0; d < slides.length; d++) {
    var dot = document.createElement("span");
    dot.className = "dot";
    if (d === 0) {
      dot.className = "dot active";
    }
    dot.setAttribute("data-index", d);
    dot.addEventListener("click", function () {
      var index = Number(this.getAttribute("data-index"));
      goToSlide(index);
    });
    dotsContainer.appendChild(dot);
  }
  var dots = document.querySelectorAll(".dot");

  function goToSlide(index) {
    currentSlide = index;
    track.style.transform = "translateX(-" + (currentSlide * 100) + "%)";

    for (var h = 0; h < dots.length; h++) {
      dots[h].classList.remove("active");
    }
    dots[currentSlide].classList.add("active");
  }

  nextBtn.addEventListener("click", function () {
    var next = currentSlide + 1;
    if (next >= slides.length) next = 0;
    goToSlide(next);
  });

  prevBtn.addEventListener("click", function () {
    var prev = currentSlide - 1;
    if (prev < 0) prev = slides.length - 1;
    goToSlide(prev);
  });

  // change slide automatically every 5 seconds
  setInterval(function () {
    var next = currentSlide + 1;
    if (next >= slides.length) next = 0;
    goToSlide(next);
  }, 5000);


  
  // 11. ANIMATED COUNTERS (statistics section)
  var counters = document.querySelectorAll(".counter");
  var statsSection = document.getElementById("stats");
  var countersStarted = false;

  function startCounters() {
    for (var m = 0; m < counters.length; m++) {
      animateCounter(counters[m]);
    }
  }

  function animateCounter(counter) {
    var target = parseInt(counter.getAttribute("data-target"));
    var current = 0;
    var step = Math.ceil(target / 100); // how much to add every tick

    var counterInterval = setInterval(function () {
      current += step;
      if (current >= target) {
        counter.textContent = target;
        clearInterval(counterInterval);
      } else {
        counter.textContent = current;
      }
    }, 20);
  }

  // check on every scroll if the stats section is visible yet
  window.addEventListener("scroll", function () {
    if (countersStarted) return;

    var sectionTop = statsSection.getBoundingClientRect().top;
    var windowHeight = window.innerHeight;

    if (sectionTop < windowHeight - 100) {
      startCounters();
      countersStarted = true;
    }
  });


  
  // 12. SCROLL TO TOP BUTTON
  var scrollTopBtn = document.getElementById("scrollTopBtn");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add("show");
    } else {
      scrollTopBtn.classList.remove("show");
    }
  });

  scrollTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });


 
  // 13. CONTACT FORM VALIDATION
  var contactForm = document.getElementById("contactForm");
  var successMsg = document.getElementById("successMsg");

  function isValidEmail(email) {
    return email.indexOf("@") > 0 && email.indexOf(".") > 0;
  }

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    var name = document.getElementById("name");
    var email = document.getElementById("email");
    var subject = document.getElementById("subject");
    var message = document.getElementById("message");

    var nameError = document.getElementById("nameError");
    var emailError = document.getElementById("emailError");
    var subjectError = document.getElementById("subjectError");
    var messageError = document.getElementById("messageError");

    var formIsValid = true;

    // check name
    if (name.value.trim().length < 2) {
      name.classList.add("invalid");
      nameError.textContent = "Please enter your full name.";
      formIsValid = false;
    } else {
      name.classList.remove("invalid");
      nameError.textContent = "";
    }

    // check email
    if (!isValidEmail(email.value.trim())) {
      email.classList.add("invalid");
      emailError.textContent = "Please enter a valid email address.";
      formIsValid = false;
    } else {
      email.classList.remove("invalid");
      emailError.textContent = "";
    }

    // check subject
    if (subject.value.trim().length < 3) {
      subject.classList.add("invalid");
      subjectError.textContent = "Subject must be at least 3 characters.";
      formIsValid = false;
    } else {
      subject.classList.remove("invalid");
      subjectError.textContent = "";
    }

    // check message
    if (message.value.trim().length < 10) {
      message.classList.add("invalid");
      messageError.textContent = "Message should be at least 10 characters.";
      formIsValid = false;
    } else {
      message.classList.remove("invalid");
      messageError.textContent = "";
    }

    // if everything is correct show the success message
    if (formIsValid) {
      successMsg.hidden = false;
      contactForm.reset();

      setTimeout(function () {
        successMsg.hidden = true;
      }, 4000);
    } else {
      successMsg.hidden = true;
    }
  });


  
  // 14. LOGIN MODAL
  var modalOverlay = document.getElementById("modalOverlay");
  var modalClose = document.getElementById("modalClose");
  var loginBtn = document.getElementById("loginBtn");
  var registerBtn = document.getElementById("registerBtn");
  var loginTab = document.getElementById("loginTab");
  var registerTab = document.getElementById("registerTab");
  var loginForm = document.getElementById("loginForm");
  var registerForm = document.getElementById("registerForm");
  var modalNote = document.getElementById("modalNote");

  function openModal(showRegisterForm) {
    modalOverlay.classList.add("active");
    modalNote.hidden = true;

    if (showRegisterForm) {
      switchTab("register");
    } else {
      switchTab("login");
    }
  }

  function closeModal() {
    modalOverlay.classList.remove("active");
  }

  function switchTab(tabName) {
    if (tabName === "login") {
      loginTab.classList.add("active");
      registerTab.classList.remove("active");
      loginForm.hidden = false;
      registerForm.hidden = true;
    } else {
      registerTab.classList.add("active");
      loginTab.classList.remove("active");
      registerForm.hidden = false;
      loginForm.hidden = true;
    }
  }

  loginBtn.addEventListener("click", function () {
    openModal(false);
  });

  registerBtn.addEventListener("click", function () {
    openModal(true);
  });

  modalClose.addEventListener("click", closeModal);

  // close the modal when clicking outside the white box
  modalOverlay.addEventListener("click", function (e) {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  loginTab.addEventListener("click", function () {
    switchTab("login");
  });

  registerTab.addEventListener("click", function () {
    switchTab("register");
  });

  // this is a front-end only demo so we just show a success note
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    modalNote.hidden = false;
    modalNote.textContent = "Logged in successfully! Welcome back.";
    setTimeout(closeModal, 1500);
  });

  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    modalNote.hidden = false;
    modalNote.textContent = "Account created successfully!";
    setTimeout(closeModal, 1500);
  });

  // allow closing the modal with the Escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeModal();
    }
  });

});