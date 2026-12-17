const container = document.getElementById("userContainer");
const load = document.getElementById("load");

async function fetchDetails() {

    try {
        load.style.display = "block";

        const details = await fetch("https://jsonplaceholder.typicode.com/users")
        const datas = await details.json();
        console.log(datas);
        
        displayUsers(datas)
        } 
    catch (error) {
        container.innerHTML = "<p>Error Loading Datas...</p>"
        console.log(error);
    }
    finally{
        load.style.display = "none";
    }
}
fetchDetails();

function displayUsers(datas) {

    datas.forEach((data) => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `<h3>${data.name}</h3>
        <p><strong>Email:</strong>${data.email}</p>
        <p><strong>Phone:</strong>${data.phone}</p>
        <p><strong>City:</strong>${data.address.city}</p>
        <p><strong>Company::</strong>${data.company.name}</p>`

        container.appendChild(card);
      
    })
}