const toggler = document.querySelector(".btn");
if(toggler){
    toggler.addEventListener('click', () => {
        document.querySelector("#sidebar").classList.toggle("collapsed");
    });        
}

document.addEventListener("DOMContentLoaded", () => {
        const links = document.querySelectorAll(".sidebar-nav a");
        const contentArea = document.getElementById("contentArea");

        links.forEach(link => {
            link.addEventListener("click", (event) => {
                event.preventDefault();
                const page = event.target.getAttribute("data-page");

                // Fetch and load the content dynamically
                fetch(page)
                    .then(response => {
                        if (!response.ok) {
                            throw new Error("Page not found");
                        }
                        return response.text();
                    })
                    .then(data => {
                        contentArea.innerHTML = data;
                    })
                    .catch(error => {
                        contentArea.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
                    });
            });
        });
    });