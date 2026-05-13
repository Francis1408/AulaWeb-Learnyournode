const fs = require('fs');

function countNewLine() {
    fs.readFile(process.argv[2], 'utf-8', function(err, data) {
        const str =  data.toString().split('\n');
        console.log(str.length - 1);
    })
}

countNewLine();