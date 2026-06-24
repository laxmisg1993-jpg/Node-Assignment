const fs = require("fs");
const path = require("path");

function getTasks() {
    return new Promise((resolve, reject) => {
        const filePath = path.join(__dirname, "data.json");

        // Read file asynchronously
        fs.readFile(filePath, "utf-8", (err, data) => {
            if (err) {
                reject(err);
            } else {
                console.log("Raw Data:", data);
                resolve(JSON.parse(data));
            }
        });
    });
}

// Export module
module.exports = getTasks;
