
const fs = require('fs');
const path = require('path');


function extension(element, ext){
    let extName = path.extname(element);
    return extName === '.' + ext;
}

module.exports = function (direct, fileExt, callback) {
    fs.readdir(direct, (err, data) => {
        if (err) return callback(err);
        
        const files = data.filter(file => extension(file, fileExt));

        callback(null, files);
    })
    }
 

