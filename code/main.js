const modal = document.getElementById("userModal");
const openBtn = document.getElementById("openModalBtn");
const closeBtn = document.getElementById("closeModalBtn");
const saveBtn = document.getElementById("saveUserBtn");
const table = document.getElementById("userTable");

openBtn.addEventListener("click", () => {
    modal.style.display = "block";
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

saveBtn.addEventListener("click", () => {

    const username = document.getElementById("username").value;
    const fullname = document.getElementById("fullname").value;
    const age = document.getElementById("age").value;
    const phone = document.getElementById("phone").value;
    const address = document.getElementById("address").value;

    if (!username || !fullname) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    const newRow = `
        <tr>
            <td>${username}</td>
            <td>${fullname}</td>
            <td>${age}</td>
            <td>${phone}</td>
            <td>${address}</td>
        </tr>
    `;

    table.innerHTML += newRow;

    modal.style.display = "none";

    // clear input
    document.querySelectorAll(".modal-content input").forEach(input => input.value = "");
});