
// Page Navigation

const navigationButtons = document.querySelectorAll(".nav-button");
const actionButtons = document.querySelectorAll(".action-button");
const pages = document.querySelectorAll(".page");
const pageTitle = document.getElementById("page-title");

function showPage(pageId) {

    // Hide all pages
    pages.forEach(page => {
        page.classList.remove("active");
        page.hidden = true;
    });

    // Display selected page
    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.hidden = false;
        selectedPage.classList.add("active");
    }

    // Update navigation buttons
    navigationButtons.forEach(button => {
        button.classList.remove("active");

        if (button.dataset.page === pageId) {
            button.classList.add("active");
        }
    });

    // Update page title
    if (pageTitle && selectedPage) {
        pageTitle.textContent = pageId === "home"
            ? "Dashboard"
            : selectedPage.querySelector("h1").textContent;
    }

}


// Sidebar Navigation

navigationButtons.forEach(button => {

    button.addEventListener("click", () => {

        const pageId = button.dataset.page;

        showPage(pageId);

    });

});


// Dashboard Action Buttons

actionButtons.forEach(button => {

    button.addEventListener("click", () => {

        const pageId = button.dataset.page;

        showPage(pageId);

    });

});


// SQL Query Buttons

const queryButtons = document.querySelectorAll(".query-button");

const queryDescription = document.getElementById("query-description");
const queryResults = document.getElementById("query-results");

const queryNames = {

    query1: "Customer and Account JOIN",
    query2: "Customer, Account, and Card JOIN",
    query3: "Employee Self-JOIN",
    query4: "Aggregate Query",
    query5: "GROUP BY and HAVING",
    query6: "Customer Name Search (LIKE)",
    query7: "Subquery",
    function: "Stored Function",
    procedure: "Stored Procedure",
    query10: "Additional Database Query"

};

queryButtons.forEach(button => {

    button.addEventListener("click", () => {

        const queryId = button.dataset.query;

        queryDescription.textContent =
            "Selected Query: " + queryNames[queryId];

        queryResults.textContent =
            "This query will be connected to the MySQL database through PHP.";

    });

});


// Customer Search

const customerSearch = document.getElementById("customer-search");
const searchCustomers = document.getElementById("search-customers");
const customerResults = document.getElementById("customer-results");

searchCustomers.addEventListener("click", () => {

    const searchValue = customerSearch.value.trim();

    if (searchValue === "") {

        customerResults.textContent = "Please enter a customer name to search.";

    } else {

        customerResults.textContent =
            "Customer search for '" + searchValue +
            "' will be connected to MySQL through PHP.";

    }

});


// Initial Page

showPage("home");
