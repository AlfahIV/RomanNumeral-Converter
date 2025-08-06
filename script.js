// const input = document.getElementById('input').value.trim();
// const result = document.getElementById('result');

// const convert = document.getElementById('convert').addEventListener('click', convertToRoman);

// // function convertToRoman(){

//     const number = Number(input);
//     if(number < 1 || number > 3999 || isNaN(number)){
//         result.textContent = 'Please enter a number between 1 and 3999.'
//         result.style.color = 'red';
//     }else {
//         result.textContent = `The roman numeral for ${input} is ${convert(number)}`;
//         result.style.color = 'green';
//     }

//     function toRoman(num) {
//     const romanMap = [
//         { value: 1000, numeral: 'M' },
//         { value: 900, numeral: 'CM' },
//         { value: 500, numeral: 'D' },
//         { value: 400, numeral: 'CD' },
//         { value: 100, numeral: 'C' },
//         { value: 90, numeral: 'XC' },
//         { value: 50, numeral: 'L' },
//         { value: 40, numeral: 'XL' },
//         { value: 10, numeral: 'X' },
//         { value: 9, numeral: 'IX' },
//         { value: 5, numeral: 'V' },
//         { value: 4, numeral: 'IV' },
//         { value: 1, numeral: 'I' }
//     ];

//     let result = '';
//     for (let i = 0; i < romanMap.length; i++) {
//         while (num >= romanMap[i].value) {
//             result += romanMap[i].numeral;
//             num -= romanMap[i].value;
//         }
//     }
//     return result;
// }





//Script for Numbers

const inputField = document.getElementById('input');
const result = document.getElementById('result');
const convertBtn = document.getElementById('convert');

convertBtn.addEventListener('click', convertToRoman);

function convertToRoman() {
    const input = inputField.value.trim();
    const number = Number(input);

    if (number < 1 || number > 3999 || isNaN(number)) {
        result.textContent = 'Please enter a number between 1 and 3999.';
        result.style.color = 'red';
    } else {
        const roman = toRoman(number);
        result.textContent = `The Roman numeral for ${number} is ${roman}`;
        result.style.color = 'green';
    }
}

function toRoman(num) {
    const romanMap = [
        { value: 1000, numeral: 'M' },
        { value: 900, numeral: 'CM' },
        { value: 500, numeral: 'D' },
        { value: 400, numeral: 'CD' },
        { value: 100, numeral: 'C' },
        { value: 90, numeral: 'XC' },
        { value: 50, numeral: 'L' },
        { value: 40, numeral: 'XL' },
        { value: 10, numeral: 'X' },
        { value: 9, numeral: 'IX' },
        { value: 5, numeral: 'V' },
        { value: 4, numeral: 'IV' },
        { value: 1, numeral: 'I' }
    ];

    let result = '';
    for (let i = 0; i < romanMap.length; i++) {
        while (num >= romanMap[i].value) {
            result += romanMap[i].numeral;
            num -= romanMap[i].value;
        }
    }
    return result;
}


//Script for Roman Numerals
const inputt = document.getElementById('inputt');
const resultt = document.getElementById('resultt');
const convertt = document.getElementById('convertt');

convertt.addEventListener('click', convertToNumber);

function convertToNumber(){
const input = inputt.value.trim().toUpperCase();




// function toNumb(num){

    const NumMap = {
        M:1000,
        CM:900,
        D:500,
        CD:400,
        C:100,
        XC:90,
        L:50,
        XL:40,
        X:10,
        IX:9,
        V:5,
        IV:4,
        I:1
    }

let i = 0;
let result = 0;

while(i < input.length){
    if(i + 1 < input.length && NumMap[input.substring(i,i + 2)]){
        result += NumMap[input.substring(i, i + 2)];
        i += 2;
    }else{
        result += NumMap[input[i]];
        i += 1
    }
}


// }

resultt.textContent = `Result: ${result}`;
resultt.style.color = 'green'

}



