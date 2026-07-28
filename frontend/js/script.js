let operatingSystems = [];

async function loadOperatingSystems() {

    const response = await fetch("https://os-portfolio-backend-2026.onrender.com/api/operating-systems");
    operatingSystems = await response.json();

    displayOS(operatingSystems);
}

function displayOS(data){

    const container = document.getElementById("os-list");

    container.innerHTML = "";

    data.forEach(os => {

        container.innerHTML += `

        <div class="card">

            <h3>${os.name}</h3>

            <p><strong>Developer:</strong> ${os.developer}</p>

            <p><strong>Released:</strong> ${os.year}</p>

        </div>

        `;

    });

}

function searchOS(){

    const search = document
        .getElementById("search")
        .value
        .toLowerCase();

    const filtered = operatingSystems.filter(os =>
        os.name.toLowerCase().includes(search)
    );

    displayOS(filtered);

}
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        const response = await fetch("http://localhost:3000/api/messages", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                message
            })
        });

        const data = await response.json();

        alert(data.message);

        contactForm.reset();

    });

}

loadOperatingSystems();