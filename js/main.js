
var siteName = document.getElementById("siteName");
var siteURL = document.getElementById("siteURL");
var addBtn = document.getElementById("addBtn");
var tableBody = document.getElementById("tableBody");

var bookmarks = [];

if (localStorage.getItem("bookmarksList")) {
  bookmarks = JSON.parse(localStorage.getItem("bookmarksList"));
  displayBookmarks();
}

addBtn.onclick = function () {
  if (validateInputs()) {
    var bookmark = {
      name: siteName.value.trim(),
      url: siteURL.value.trim()
    };

    bookmarks.push(bookmark);
    localStorage.setItem("bookmarksList", JSON.stringify(bookmarks));
    displayBookmarks();
    clearInputs();
  } else {
    alert("❌ Please enter a valid site name and URL!");
  }
};

function displayBookmarks() {
  var rows = "";
  for (var i = 0; i < bookmarks.length; i++) {
    rows += `
      <tr>
        <td>${i + 1}</td>
        <td>${bookmarks[i].name}</td>
        <td><a href="${bookmarks[i].url}" target="_blank" class="btn btn-primary">Visit</a></td>
        <td><button onclick="deleteBookmark(${i})" class="btn btn-danger">Delete</button></td>
      </tr>
    `;
  }
  tableBody.innerHTML = rows;
}

function clearInputs() {
  siteName.value = "";
  siteURL.value = "";
}

function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  localStorage.setItem("bookmarksList", JSON.stringify(bookmarks));
  displayBookmarks();
}


function validateInputs() {
  var nameValid = siteName.value.trim() !== "";
  var urlValid = /^https?:\/\/[\w\-]+(\.[\w\-]+)+[/#?]?.*$/.test(siteURL.value.trim());
  return nameValid && urlValid;
}
