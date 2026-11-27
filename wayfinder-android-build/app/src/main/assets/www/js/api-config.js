// Set this to your deployed Wayfinder backend URL, with no trailing slash.
// Example: https://your-wayfinder-project.vercel.app
window.WAYFINDER_API_BASE = "";
window.wayfinderApiUrl = function (path) {
  return (window.WAYFINDER_API_BASE || "") + path;
};
