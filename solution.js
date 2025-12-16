// 1st Solution;
function SubString(str, substr) {
    return str.includes(substr);
}
console.log(SubString("abcd", "cd"));
//  //  //
// 1st Solution;
function isSubString(str, substr) {
    for (let i = 0; i <= str.length -  substr.length; i++) {
      let match = true;
      
      for(let j = 0; j < substr.length; j++) {
        if(str[i + j] !== substr[j]){
            match = false;
            break;
        }
      }
      if(match) return true;
    }
    return false;
}
console.log(isSubString("abcd", "cd"));


// 2nd Solution;
function indexOfSubString(str, substr) {
    for (let i = 0; i <= str.length -  substr.length; i++) {
      let match = true;
      
      for(let j = 0; j < substr.length; j++) {
        if(str[i + j] !== substr[j]){
            match = false;
            break;
        }
      }
      if(match) return i;
    }
    return -1;
}
console.log(indexOfSubString("abcd", "ac"));