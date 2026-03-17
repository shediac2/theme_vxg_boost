// slick slider
var $carousel = $('.slider');

var settings = {
  dots: false,
  // arrows: true,
  slide: '.slick-slideshow__slide',
  slidesToShow: 5,
  centerMode: true,
  centerPadding: '60px',
};

function setSlideVisibility() {
  var visibleSlides = $carousel.find('.slick-slideshow__slide[aria-hidden="false"]');
  //Make sure all of the visible slides have an opacity of 1
  $(visibleSlides).each(function() {
    $(this).css('opacity', 1);
  });

  //Set the opacity of the first and last partial slides.
  $(visibleSlides).first().prev().css('opacity', 0);
}

$carousel.slick(settings);
$carousel.slick('slickGoTo', 1);
setSlideVisibility();

$carousel.on('afterChange', function() {
  setSlideVisibility();
});


// Toggle Button overlay
document.getElementById('toggleBtn').addEventListener('click', function() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');
  sidebar.classList.toggle('open');
  overlay.classList.toggle('show');
});

document.getElementById('overlay').addEventListener('click', function() {
  this.classList.remove('show');
  document.getElementById('sidebar').classList.remove('open');
});

document.getElementById('closeBtn').addEventListener('click', function() {
  document.getElementById('overlay').classList.remove('show');
  document.getElementById('sidebar').classList.remove('open');
});

// Add this code to handle the active class and closing the sidebar
document.querySelectorAll('.sidebar-menu-link').forEach(link => {
  link.addEventListener('click', function() {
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
  anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);

      const headerHeight = document.querySelector('header').offsetHeight;
      const extraSpace = 50; // Add 50 pixels of extra space

      window.scrollTo({
          top: targetElement.offsetTop - headerHeight - extraSpace,
          behavior: 'smooth'
      });
  });
});

