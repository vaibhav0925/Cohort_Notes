const axios = require("axios")

async function main() {
    const response = await axios.post("https://httpdump.app/dumps/17ef46c7-b8b3-4df4-8fd8-5892391f9da5", {
        username: "Vaibhav",
        password: "123456789",
    },
    {
        headers:{
            Authorization: "Bear123",
        },
    }
    );

    console.log(response.data)
}


main()











// axios vs fetch
/*
function main() {
    fetch("https://sum-server.100xdevs.com/todos", {
    method: "GET",
    headers: {
        Authorization: "Bear123"
    }
    })
    .then(async response => {
        const json = await response.json();
        console.log(json.todos.length);
    })
}

main()

*/