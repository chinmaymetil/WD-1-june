// // Floating Guide Loading & Toggle Logic
// let isWebGuideOpen = false;
// let isWebGuideLoading = false;

// function startGuideLoading() {
//   const infoBox = document.getElementById("guideInfoBox");
//   const circle = document.getElementById("loadingCircle");
//   const icon = document.getElementById("guideIcon");
  
//   // जर आधीच ओपन असेल तर बंद करा
//   if (infoBox.classList.contains("show")) {
//     infoBox.classList.remove("show");
//     circle.style.strokeDashoffset = 163.36; // सर्कल रीसेट करा
//     icon.className = "fas fa-comment-dots"; // आयकॉन नॉर्मल करा
//     return;
//   }
  
//   if (isWebGuideLoading) return; // आधीच लोडिंग सुरू असेल तर थांबवा
//   isWebGuideLoading = true;
  
//   icon.className = "fas fa-spinner fa-spin"; // आयकॉन फिरणारा करा
  
//   let currentOffset = 163.36;
//   const totalOffset = 163.36;
//   const duration = 1500; // १.५ सेकंद लोडिंग चालेल
//   const intervalTime = 20;
//   const steps = duration / intervalTime;
//   const stepAmount = totalOffset / steps;

//   const loadingInterval = setInterval(() => {
//     currentOffset -= stepAmount;
//     if (currentOffset <= 0) {
//       currentOffset = 0;
//       clearInterval(loadingInterval);
      
//       // लोडिंग पूर्ण झाल्यावर बॉक्स दाखवा
//       infoBox.classList.add("show");
//       icon.className = "fas fa-times"; // बंद करण्यासाठी 'X' आयकॉन दाखवा
//       isWebGuideLoading = false;
//     }
//     circle.style.strokeDashoffset = currentOffset;
//   }, intervalTime);
// }

// function toggleGuide() {
//   const infoBox = document.getElementById("guideInfoBox");
//   const circle = document.getElementById("loadingCircle");
//   const icon = document.getElementById("guideIcon");
  
//   infoBox.classList.remove("show");
//   circle.style.strokeDashoffset = 163.36;
//   icon.className = "fas fa-comment-dots";
// }
