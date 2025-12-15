const fs = require('fs');

function decodeValue(base, value) {
    return parseInt(value, parseInt(base));
}

function lagrangeInterpolation(points, x = 0) {
    let total = 0;
    const k = points.length;
    
    for (let i = 0; i < k; i++) {
        const [xi, yi] = points[i];
        let term = yi;
        
        for (let j = 0; j < k; j++) {
            if (i !== j) {
                const [xj, ] = points[j];
                term = term * (x - xj) / (xi - xj);
            }
        }
        
        total += term;
    }
    
    return Math.round(total);
}

function findConstantC(jsonData) {
    let data;
    
    
    if (typeof jsonData === 'string') {
        data = JSON.parse(jsonData);
    } else {
        data = jsonData;
    }
    
    const n = data.keys.n;
    const k = data.keys.k;
    const points = [];
    
    console.log(`\n=== Input Parameters ===`);
    console.log(`Total shares (n): ${n}`);
    console.log(`Minimum shares needed (k): ${k}`);
    console.log(`\n=== Decoding Points ===`);
    
    for (const key in data) {
        if (key !== "keys") {
            const x = parseInt(key);
            const base = data[key].base;
            const encodedValue = data[key].value;

            const y = decodeValue(base, encodedValue);
            points.push([x, y]);
            
            console.log(`Point ${key}: x=${x}, y="${encodedValue}" (base ${base}) -> decoded y=${y}`);
            if (points.length === k) {
                break;
            }
        }
    }
    
    console.log(`\n=== Lagrange Interpolation ===`);
    console.log(`Using ${points.length} points to find f(0):\n`);
    const c = lagrangeInterpolation(points, 0);
    
    return c;
}

function processJsonFile(filePath) {
    try {
        console.log(`Reading file: ${filePath}\n`);
        const fileContent = fs.readFileSync(filePath, 'utf8');
        const jsonData = JSON.parse(fileContent);
        const c = findConstantC(jsonData);
        

        console.log(`\n========================================`);
        console.log(`           FINAL RESULT`);
        console.log(`========================================`);
        console.log(`\nThe constant term 'c' = ${c}\n`);
        
        return c;
        
    } catch (error) {
        console.error('\nError processing file:', error.message);
        console.error('\nPlease check:');
        console.error('1. File exists in the current directory');
        console.error('2. File name is spelled correctly');
        console.error('3. JSON format is valid\n');
        return null;
    }
}

if (require.main === module) {
    const filePath = process.argv[2];
    
    if (!filePath) {
        console.log('\nNo input file provided!\n');
        console.log('Usage: node solution.js <path-to-json-file>');
        console.log('Example: node solution.js testcase1.json\n');
        process.exit(1);
    }
    
    processJsonFile(filePath);
}

module.exports = { findConstantC, processJsonFile, decodeValue, lagrangeInterpolation };