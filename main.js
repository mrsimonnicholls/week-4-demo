async function loadData() {

    const response = await fetch("./data.json");

    console.log(response);

    const data = await response.json();

    document.querySelector("#output").innerHTML = `
        <p>First Name: ${data.first_name}</p>
        <p>Age: ${data.age}</p>
        <p>Enrolled: ${data.enrolled}</p>
        <p>Grade: ${data.grade}</p>
        <p>Course: ${data.course}</p> 

    `;


}


loadData();