const today = new Date();

const monthNames = [
    "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"
];

const currentMonth = monthNames[today.getMonth()];

document.getElementById("current-month").textContent = currentMonth;

//Show selected book title
const params = new URLSearchParams(window.location.search);
const title = params.get("title");

//Replace H1 text
document.getElementById("selected-title").textContent = title;

//dividing chpters into 4 weeks
  fetch('books.json')
    .then(response => response.json())
    .then(data => {
      // Find the book object
      const book = data.books.find(b => b.title === title);
      if (!book) return console.error("Book not found");

      // Show selected book title
      document.getElementById("selected-title").textContent = book.title;

      // Divide chapters into 4 sections
      const totalChapters = book.chapters;
      const sections = 4;
      const perSection = Math.ceil(totalChapters / sections);

      for (let i = 0; i < sections; i++) {
        const start = i * perSection + 1;
        let end = (i + 1) * perSection;
        if (end > totalChapters) end = totalChapters;

        const div = document.getElementById(`write-chapter-${i+1}`);
        if (div) div.textContent = `Chapter ${start}-${end}`;
      }
    })
    .catch(error => console.error('Error loading books:', error));

 // Take a picture of planner.html and save as image
document.getElementById("save-image").addEventListener("click", function() {
    const plannerDiv = document.getElementById("planner-section");
    html2canvas(plannerDiv).then(function(canvas) {
        const imageData = canvas.toDataURL("image/png");

        // Remove old preview if exists
        const oldPreview = document.getElementById("planner-preview");
        if (oldPreview) oldPreview.remove();

        // Show the image directly on the page
        const img = document.createElement("img");
        img.id = "planner-preview";
        img.src = imageData;
        img.style.width = "100%";
        img.style.display = "block";
        img.style.marginTop = "20px";

        document.body.appendChild(img);

        alert("Planner preview generated. Right-click the image to save it.");
    });
});


