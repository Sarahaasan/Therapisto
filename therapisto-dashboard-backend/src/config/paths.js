const path = require("path");

// Doctors' documents live here. This folder is NOT public:
// only an admin can open the files through the API.
const UPLOAD_DIR = path.join(__dirname, "..", "..", "uploads");

module.exports = { UPLOAD_DIR };
