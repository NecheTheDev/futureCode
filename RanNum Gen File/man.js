
const Generate = document.getElementById("button1");
const NumberShow1 = document.getElementById("label1");
const NumberShow2 = document.getElementById("label2");
const NumberShow3 = document.getElementById("label3");
const max = 6
const min = 0

let RandonNum;

Generate.onclick = function () {
    RandonNum = Math.ceil((Math.random() * 6)) + min;
    NumberShow1.textContent = RandonNum;
    
    RandonNum = Math.ceil((Math.random() * 6)) + min;
    NumberShow2.textContent = RandonNum;

    RandonNum = Math.ceil((Math.random() * 6)) + min;
    NumberShow3.textContent = RandonNum;


}
