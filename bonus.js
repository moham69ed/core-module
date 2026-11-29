/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */

var findKthPositive = function(arr, k) {
let number=0;
for(let i=1;k>0;i++){
   if(!arr.includes(i)){
      number=i;
      k--;
   }
}
return number;
}
console.log(findKthPositive([2,3,4,7,11],5));