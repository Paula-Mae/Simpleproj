let sidebar = document.querySelector(".sidebar");
  let closeBtn = document.querySelector("#btn");
  let searchBtn = document.querySelector(".bx-search");
  closeBtn.addEventListener("click", ()=>{
    sidebar.classList.toggle("open");
    menuBtnChange();//calling the function(optional)
  });
  searchBtn.addEventListener("click", ()=>{ // Sidebar open when you click on the search iocn
    sidebar.classList.toggle("open");
    menuBtnChange(); //calling the function(optional)
  });
  // following are the code to change sidebar button(optional)
  function menuBtnChange() {
   if(sidebar.classList.contains("open")){
     closeBtn.classList.replace("bx-menu", "bx-menu-alt-right");//replacing the iocns class
   }else {
     closeBtn.classList.replace("bx-menu-alt-right","bx-menu");//replacing the iocns class
   }
  }
  const body = document.querySelector("body"), // Selects the body element
      nav = document.querySelector("nav"), // Selects the nav (navigation) element
      modeToggle = document.querySelector(".dark-light"), // Selects the dark-light toggle button
      searchToggle = document.querySelector(".searchToggle"), // Selects the search toggle button
      sidebarOpen = document.querySelector(".sidebarOpen"), // Selects the sidebar open button
      siderbarClose = document.querySelector(".siderbarClose"); // Selects the sidebar close button
// Check the current mode (dark or light) stored in localStorage
let getMode = localStorage.getItem("mode");
if(getMode && getMode === "dark-mode"){
    // If the stored mode is "dark-mode", apply the dark mode class to the body
    body.classList.add("dark");
}
// JavaScript code to toggle between dark and light modes
modeToggle.addEventListener("click" , () => {
    // Toggles the active class on the modeToggle button
    modeToggle.classList.toggle("active");
    // Toggles the "dark" class on the body element to switch between dark and light modes
    body.classList.toggle("dark");
    // JavaScript code to save the user's selected mode in localStorage, even after page refresh or file reopen
    if(!body.classList.contains("dark")){
        // If dark mode is not active, store "light-mode" in localStorage
        localStorage.setItem("mode" , "light-mode");
    } else {
        // If dark mode is active, store "dark-mode" in localStorage
        localStorage.setItem("mode" , "dark-mode");
    }
});

