const fs = require("fs");
const axios = require("axios");
const FormData = require("form-data");

async function parseSyllabus(filePath) {
  const formData = new FormData();
  formData.append("file", fs.createReadStream(filePath));

  const response = await axios.post("http://localhost:5001/parse", formData, {
    headers: formData.getHeaders(),
  });
  
  return response.data;
}

module.exports = {
  parseSyllabus,
};