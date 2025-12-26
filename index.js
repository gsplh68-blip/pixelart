const axios = require('axios');
const jimp = require('jimp');

module.exports = async (req, res) => {
    const { url } = req.query;
    if (!url) return res.status(400).send("No URL provided");

    try {
        const image = await jimp.read(url);
        image.resize(32, 32); // Resize to Starving Artists grid size

        const pixels = {};
        let count = 1;

        for (let y = 0; y < 32; y++) {
            for (let x = 0; x < 32; x++) {
                const color = jimp.intToRGBA(image.getPixelColor(x, y));
                pixels[count] = [color.r, color.g, color.b];
                count++;
            }
        }
        res.json(pixels);
    } catch (err) {
        res.status(500).send("Error processing image: " .. err.message);
    }
};
