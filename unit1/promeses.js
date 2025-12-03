const fs = require("fs").promises;

async function fileOperations() {
    try {
        // Write
        await fs.writeFile("demo.txt", "Hello async/await!");
        console.log("File written");

        // Read
        const data = await fs.readFile("demo.txt", "utf8");
        console.log("File content:", data);

        // Update
        await fs.appendFile("demo.txt", "\nThis is appended text.");
        console.log("File updated");

        // Read again
        const newData = await fs.readFile("demo.txt", "utf8");
        console.log("Updated file:", newData);

    } catch (err) {
        console.log("Error:", err);
    }
}

fileOperations();
