// Get users from storage
function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

// Save users
function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

// Add user 
const form = document.getElementById("userForm");
if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();

        let users = getUsers();

        const newUser = {
            id: users.length + 1,
            first: document.getElementById("first").value,
            last: document.getElementById("last").value,
            gender: document.getElementById("gender").value,
            age: document.getElementById("age").value
        };

        users.push(newUser);
        saveUsers(users);

        window.location.href = "list.html"; // redirect
    });
}

// Display user in table
const table = document.getElementById("userTable");
if (table) {
    const users = getUsers();

    users.forEach(u => {
        let row = table.insertRow();

        row.insertCell(0).innerHTML = `<a href="show.html?id=${u.id}">${u.id}</a>`;
        row.insertCell(1).innerText = u.first;
        row.insertCell(2).innerText = u.last;
    });
}

// Show user details
const info = document.getElementById("userInfo");
if (info) {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    const users = getUsers();
    const user = users.find(u => u.id == id);

    if (user) {
        info.innerHTML = `
            <p>First: ${user.first}</p>
            <p>Last: ${user.last}</p>
            <p>Gender: ${user.gender}</p>
            <p>Age: ${user.age}</p>
        `;
    }
}