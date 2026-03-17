
$(document).ready(function () {
  function initializeSlider(selector, settings) {
    var $carousel = $(selector);

    function setSlideVisibility() {
      var visibleSlides = $carousel.find('.slick-slideshow__slide[aria-hidden="false"]');
      // Ensure all visible slides have an opacity of 1
      $(visibleSlides).each(function () {
        $(this).css('opacity', 1);
      });

      // Set the opacity of the first and last partial slides.
      $(visibleSlides).first().prev().css('opacity', 0);
    }

    $carousel.slick(settings);
    $carousel.slick('slickGoTo', 1);
    setSlideVisibility();

    $carousel.on('afterChange', function () {
      setSlideVisibility();
    });
  }

  // Initialize Courses Slider
  initializeSlider('.courses-slider', {
    dots: false,
    slidesToShow: 4,           // Number of slides to show fully
    slidesToScroll: 1,
    // centerMode: true,          // Enable center mode to show partial slides
    // centerPadding: '40px',     // Adjust padding to control how much of the surrounding slides are visible
    focusOnSelect: true,
    responsive: [
      {
        breakpoint: 1200, // For screens less than 1200px width
        settings: {
          slidesToShow: 4
        }
      },
      {
        breakpoint: 992,  // For screens less than 992px width
        settings: {
          slidesToShow: 3
        }
      },
      {
        breakpoint: 768,  // For screens less than 768px width
        settings: {
          slidesToShow: 2
        }
      },
      {
        breakpoint: 576,  // For screens less than 576px width
        settings: {
          slidesToShow: 1
        }
      }
    ]
  });

  // Initialize Team Slider
  initializeSlider('.team-slider', {
    dots: false,
    slidesToShow: 6,           // Number of slides to show fully
    slidesToScroll: 1,
    // centerMode: true,          // Enable center mode to show partial slides
    // centerPadding: '20px',     // Adjust padding as needed
    focusOnSelect: true,
    responsive: [
      {
        breakpoint: 1200, // For screens less than 1200px width
        settings: {
          slidesToShow: 4
        }
      },
      {
        breakpoint: 992,  // For screens less than 992px width
        settings: {
          slidesToShow: 4
        }
      },
      {
        breakpoint: 768,  // For screens less than 768px width
        settings: {
          slidesToShow: 1
        }
      },
      {
        breakpoint: 576,  // For screens less than 576px width
        settings: {
          slidesToShow: 1
        }
      }
    ]
  });
});


// Toggle Button overlay
document.getElementById('toggleBtn').addEventListener('click', function () {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');
  sidebar.classList.toggle('open');
  overlay.classList.toggle('show');
});

document.getElementById('overlay').addEventListener('click', function () {
  this.classList.remove('show');
  document.getElementById('sidebar').classList.remove('open');
});

document.getElementById('closeBtn').addEventListener('click', function () {
  document.getElementById('overlay').classList.remove('show');
  document.getElementById('sidebar').classList.remove('open');
});

// Add this code to handle the active class and closing the sidebar
document.querySelectorAll('.sidebar-menu-link').forEach(link => {
  link.addEventListener('click', function () {
    // Remove 'active' class from all menu items
    document.querySelectorAll('.sidebar-menu-item').forEach(item => {
      item.classList.remove('active');
    });

    // Add 'active' class to the clicked menu item
    this.parentElement.classList.add('active');

    // Close the sidebar and overlay
    document.getElementById('overlay').classList.remove('show');
    document.getElementById('sidebar').classList.remove('open');
  });
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();

    const targetId = this.getAttribute('href').substring(1);
    const targetElement = document.getElementById(targetId);

    const headerHeight = document.querySelector('header').offsetHeight;
    const extraSpace = 0; // Add 50 pixels of extra space

    window.scrollTo({
      top: targetElement.offsetTop - headerHeight - extraSpace,
      behavior: 'smooth'
    });
  });
});

