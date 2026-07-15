let lastScrollTop = 0;
const header = document.querySelector(".navbar");

window.addEventListener("scroll", function(){
   let currentScroll = window.pageYOffset || document.documentElement.scrollTop;
   
   if (currentScroll > lastScrollTop) {
      // سكرول لأسفل
      header.classList.add("header-hidden");
   } else {
      // سكرول لأعلى
      header.classList.remove("header-hidden");
   }
   
   lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
});