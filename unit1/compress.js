const fs = require("fs");
const zlib = require("zlib");
const { pipeline } = require("stream");

// Compress
pipeline(
    fs.createReadStream("data.txt"),
    zlib.createGzip(),
    fs.createWriteStream("data.txt.gz"),
    (err) => {
        if (err) return console.log("Compression error:", err);
        console.log("Compression done!");

        // Decompress automatically after compression
        pipeline(
            fs.createReadStream("data.txt.gz"),
            zlib.createGunzip(),
            fs.createWriteStream("data_unzipped.txt"),
            (err) => {
                if (err) console.log("Decompression error:", err);
                else console.log("Decompression done!");
            }
        );
    }
);
