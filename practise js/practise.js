// calculate sum 1 to 5
// let sum =0;
// let n =100
// for(let i=1; i<=n; i++){
//    sum = sum +i;
// }
// console.log("sum=",sum);



//print 1 to 5
// for(let i = 1; i<=5; i++){
//    console.log("i=",i);
// }


//while loop
//print 1 to 5

// let i=1;
// while(i<=5){
//    console.log("i=",i);
//    i++;
// }


// let i =20;
// do{
//    console.log("apna college");
//    i++;
// }while(i<=10);


//print 1 to 5
// let i=1;
// do{
//    console.log("i=",i);
// }while(i<=5);




// // for-of-loop
// let str = "ApnaCollege";
// let size = 0
// for(let val of str){
//    console.log("val=",val);
// }



//for-in-loop(object)
// let student ={
//    name:"rahul kumar",
//    age:20,
//    cgpa:7.5,
//    isPass:true
// };


// for(let key in student){
//    console.log("key=",key, " value=",student[key]);
// }


// print all even numbers from 0 to 100
// for(num=0; num<=100;num++){
//    if(num%2===0){
//       console.log("num=",num);
//    }
// }




// create a game where you start with any random game number. Ask the user to keep guessing the game number untill the  user enters correct value.
// let gameNum = 25;
// let userNum = prompt("Guess the game number");
// while(userNum != gameNum){
//  userNum =prompt("you entered wrong number. Guess again");
// }

// console.log("congratulations,you entered the right number");



//string(how to write)
// let str ="ApnaCollege";
// console.log(str[9]);


//Template Literals in js
//  let sentence =`this is a template literals`;
//  console.log( typeof sentence);

 //example
//  let obj={
//     item:"pen",
//     price:10,
//  };
//   console.log("the cost of",obj.item,"is",obj.price,"rupees");   OR
// let output =`the cost of ${obj.item} is ${obj.price} rupees`;
// console.log(output);

//example 2
// let specialString = `this is a template literal ${1+2+3+4+5+6+7+8+9+10}`;
// console.log(specialString);


//escape character
// console.log("Apna \tCollege");
// console.log("Apna \nCollege");
// let str="Apna\tCollege";
// console.log(str.length);



//string methods in js
//toLowercase
// let str="TanmaySharma";
// str = str.toLowerCase();
// console.log(str);


//toUpperCase
// let sss="tanmaysharma";
// sss = str.toUpperCase();
// console.log(sss);

// //trim
// let ttt ="   Tushar Sharma     ";
// console.log(ttt.trim());


//prompt the user to enter their full name. Generate a username for them based on the input. Start username with @.followed y their full name and ending with the fullname length.
//  let fullName = prompt("enter your fullname without spaces");
//  let username ="@" + fullName + fullName.length;
// console.log(username);


//includes
// console.log("javascript".includes("java"));

// //split
// console.log("a,b,c".split(","));











//ARRAY(how to write)
// let marks =[92,83,82,78,50,19];
// console.log(marks);
// console.log(marks.length);




//LOOPING OVER AN ARRAY
//EXAMPLE
//print all element of an array

// let heroes = ["ironman","thor","hulk","shaktiman","spiderman","antman"];
//  for (let idx = 0; idx < heroes.length; idx++){
//     console.log(heroes[idx]);
//  }


 //FOR - OF -LOOP

// let heroes = ["ironman","thor","hulk","shaktiman","spiderman","antman"];
// for(let hero of heroes){
//     console.log(hero);
// }

// let cities = ["delhi","pune","mumbai","hyderabd","gurgaon"];

// for(let city of cities){
//     console.log(city.toUpperCase());
// }


// for a given array with marks of student ->[85,97,44,37,76,60]
//find the average marks of the entire class.



// let arr =[85,97,44,37,76,60];
// let sum =0;
// for(let val of arr){
//     sum = sum+val;
// }
// let avg = sum/arr.length;
// console.log(`avg marks of the class = ${avg}`);




// for a given array with rices of 5 items ->[250,645,300,900,50]
//all items have an offer of 10 % OFF on them. Change the array to store to store final price after aplying offer.
// let items =[250,645,300,900,50];
//  let idx = 0;
//  for(let val of items){
//     let offer = val/10;
//     items[idx] = items[idx]-offer;
//     console.log(`value after offer=${items[idx]}`);
//     idx++;
//  }

//OR
// for(let i=0; i<items.length; i++){
//     let offer = items[i]/10;
//     items[i]= items[i]-offer;

// }
// console.log(items);



//tostring
let foodItems =["potato","apple","litchi","tomato"];
console.log(foodItems);
console.log(foodItems.toString());

//concat
let singer =["abs","abb","asp","ppp"];
let dancer =["hhh","kkk","jjj","uuu"];
let celebrities = singer.concat(dancer);
console.log(celebrities);

//slice
let singe =["abs","abb","asp","ppp"];
console.log(singe.slice(1,4));


//splice
// let arr = [1,2,3,4,5,6];
// arr.splice(4,3,101,102,103);




//function
function myfunction(){
console.log("welcome to apna college");
console.log("we are learning js");
}
myfunction();


//parameter vs argument
function myfunction(msg){
    console.log(msg);
}
myfunction("i love js");



function add (a,b){
    return a+b;
}
console.log(add(2,4));




//arrow function
const multiplication= (a,b)=>{
   console.log(a*b);
}



//create a function using the "function" keyword that takes a string as an argument & return the number of vowels in the string.
function countvowel(str){
    let count =0;
    for(const char of str){
        if(char==="a"||char==="e"||char==="i"||char==="o"||char==="u"
         ) { 
        count++;
       }
    }

return count;}


//create an arrow function to perform the same task.
const countvow = (str) =>{
    let count =0;
    for(const char of str){
        if(char==="a"||char==="e"||char==="i"||char==="o"||char==="u"
         ) { 
        count++;
       }
    }

return count;}


//forEach 
// let arr =[1,2,3,4,5];
// arr.forEach(function printval(val){
//     console.log(val);
// });


// let arr =["delhi","pune","mumbai"];
// arr.forEach((val,idx,arr)=>{
//     console.log(val.toUpperCase(),idx,arr);
// });


let num =[1,2,3,4,5];
num.forEach((num)=>{
    console.log(num*num);
});



