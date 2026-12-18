// Category filter (books.html)
var filter = document.getElementById("categoryFilter");
if (filter) {
    filter.addEventListener("change", function () {
        var rows = document.querySelectorAll(".book-row");
        var shown = 0;
        for (var i = 0; i < rows.length; i++) {
            if (filter.value === "all" || rows[i].classList.contains(filter.value)) {
                rows[i].style.display = "";
                shown = shown + 1;
            } else {
                rows[i].style.display = "none";
            }
        }
        document.getElementById("filterMessage").textContent = "Showing " + shown + " book(s).";
    });
}

// Request form check (request.html)
var form = document.getElementById("requestForm");
if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        var name = document.getElementById("name");
        var email = document.getElementById("email");
        var book = document.getElementById("book");
        var message = document.getElementById("message");
        var output = document.getElementById("formMessage");
        var errors = "";
        if (name.value === "") { errors = errors + "Please enter your name. "; }
        if (email.value === "") {
            errors = errors + "Please enter your email. ";
        } else if (email.matches(":invalid")) {
            errors = errors + "The email format is not valid (example: name@example.com). ";
        }
        if (book.value === "") { errors = errors + "Please choose a book. "; }
        if (message.value === "") { errors = errors + "Please type your question. "; }
        if (errors !== "") {
            output.textContent = errors;
            output.className = "error";
        } else {
            output.textContent = "Thank you, " + name.value + "! Your request has been noted (sample site, nothing is actually sent).";
            output.className = "success";
            form.reset();
        }
    });
}
