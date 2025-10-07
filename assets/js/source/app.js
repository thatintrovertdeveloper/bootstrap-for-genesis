import "bootstrap/dist/js/bootstrap.bundle.min.js";

// Vanilla JavaScript equivalent
document.addEventListener("DOMContentLoaded", function () {
	// Remove <br> tags from galleries
	document.querySelectorAll(".gallery br").forEach(function (br) {
		br.remove();
	});
});
