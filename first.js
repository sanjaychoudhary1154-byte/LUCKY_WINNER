// var a = 45;
// let b = 80;


// console.log(a);
// console.log(b);


// let b;  //variable declreation kiya hai 
// let a = 45; //hamne vaireable declear bhi kiya hai or hamne value assign (initalisation) bhi ki hai.

// let a = 56;
// console.log(a)
// a = 67;
// console.log(a)

// let a = 56;
// let b = a;


// const a = 56;
// a=57
// console.log(a)

// let fullname = "sanjay choudhary";
// // let fullname = "ABC"  we can't create variable
// fullname = "sc"

// const clgname = "ABCD";   
// // clgname = "EFGH";       value update ni hoga
// console.log(fullname);
// console.log(clgname);






// let a = 56;
// console.log(a++)

// console.log(++a)
// console.log(a)

/* pre inc phl value ko update karega then value 
ko update karega */

/* post inc variable ki value ko pehle 
print karega then memory me value ko update karega*/




// 2. comp. op ---> jab bhi opretor evaluate hoga to ye true ya 
// false me hi ruselt ko print karega 




// <  less than
// > greter than 



// let a = "67";
// let b = 67;
// console.log(a!==b)
// note == double equals to sirf
//  value check krte hai wo data type check ni krta hai



// ===  value ke sath value ka deta type bhi check krta hai




// != sirf value ko conpare karke result deta hai 
//  !== value ke sath value ke deta 
// type ko compare krte huye result print karega



// const  groom = "sanjay";
// let bride = "?";
// groom = "D";

// console.log(groom, "weds", bride)



// let a = 45;
// // a+=56 //a=+56;

// a-=5;
// a**=2


// // console.log(a)




// let a = 45;
// let b = 56;


// console.log((a<b && a===b  || a>=b));



// let a = 95

// if ( a<75)
// {
//     console.log("if ka code chalega kyuki condition ture hai")
// }
// else
// {
//     console.log("agr condition true ni hogi to else chalega")
// }
// // else stetment bina if ke ni chal sakta
// // lekin bina else ke aap if wali stetment likh sakte hai 


// // note ---> note ke andar wali code tb hi execute hoga jab 
// //       if ke undar ki condition true ho






// let kurkure;

// kurkure = "red"

// if(kurkure==="red")
// {
// console.log("pahle isko lekar aana hai");
// }
// else if(kurkure==="green")
// {
//     console.log("agar red na mile toh isko lekar aana");
// }
// else if(kurkure==="yellow")
// {
//     console.log("agar red aur green na mile toh isko lekar aana");
// }
// else
// {
//     console.log("koi bhi kurkure nahi mila toh ghar jao");
// }



// agar condition ek se jada ho to hum phele condition ko if ma dalege or baki ki condition ko else if mai dalenge.


// prompt hamesha value sring me deta hai 

// let age ;
// age = Number(prompt("Enter your age"));

// if (age>=18)
// {
//     console.log("vote dal sakta hai");
// }
// else if (age>=22)
// {
//     console.log("shadi kar sakta hai ");
// }
// else if (age>=60)
// {
//     console.log("ritire ho jata hai")
// }
// esle 
// {
//     console.log("bo insan hi ni hai")
// }




// conditional / control flow statement 

// agar condition true huaa to if ke ankar wali code exicute hogi 
// or agr condition false hua to always code else wali chalegi...


// for good practice agr ek sai jada condition huaa  to ham else if () ke undar condition ko likhenge 


// if (condition)
// {
//     your code;
// }
// else{
//     your code;
// }


// let a = 67;
// if(a<56)
// {
//     console.log("kya likh du?")
// }
// else{
//     console.log("kuch bhi ni")
// }


// bina if ke koi bhi else stetment ni chala sakte ya ni likh sakte 


// lekin bina else ke aap if wali stetment likh sakte hai



// //  agr jis me i/c ko koi bhi case ki value true mil gai or usko break 
// keyword nni mila to wo uss case ke niche jtna bhi case stetment hai wo
// true samaj kr sARE value ko exicute ker dega


// agar apne do true condition banaya or dono same/true hi condition to i/c sirf 
// pehli wali line ko exicute krkre terminete ho jayegi



// let abc = 39 ;

// if (abc > 9)
// {
//     console.log("hello");
// }

// else if (abc >= 9)
// {
//     console.log("hello2");
// }




// for (start, encodeURI, inc/dec)


// for(let kuchbhi=1; kuchbhi<=10; kuchbhi++)
// {
//     console.log(kuchbhi);
// }

// for (let i = 1; i<=10; i++ )
// {

//     console.log(i*2)
// }


 // while loop


//  while(condition)
//  {
//     code;
//     i++;
//  }

//  jab hame pana no ki user kab start karega or kab end karega tab ham while loop ka use karenge 


// let i = 0;
// let a = Number(prompt("enter the num for a:"));
// while(i<=a)
// {
//     console.log("hahaha");
//     i++;
// }


// while loop i par dipend karega ki loop kab false hoga 


// prompt ---> ye user se input lene me help karta hai
// note---> ye fuonction input ko always string me dete hai or agar hame no. chahiye to hame type casting karna padega 
// like Number() ---> 

// let i = 0;
// do 
// {
//     console.log("hm garib hai gaddar ni hai prdhan ji");
//     i++;
// }
// while(i <= 10);


// do while loop me interpriter ya compiler code ko pehle print karega 
// bina condition chack kiye or code do ke andar wala print hoga


//agar code one time print ho jaye to while loop work karega 
//while loop tab tak chalega , jab tak i false na ho jaye



// for ( i =0; i<=10; console.log("hello",2*i++))
// {

// }





// Q.1

// for (i =1; i<=10; console.log(i++)){}






// Q.2

// let sum = 0;
// for (let i =1; i<=10; i++)
// {
//     sum = sum + i;
//    console.log("sum",sum);
// }


 



// Q.3

// let i=10
// while(i>=1)
// {
//     console.log(i);
//     i--;
// }






// Q.4

// Q.3

// let i=1
// while(i<=10)
// {
//     console.log(i*2);
//     i++;
// }




// Q.5

// let i=1
// while(i<=10)
// {
//     console.log("i*5");
//     i++;
// }





// // jab ham java script me String ko banate hai to use primitive kehte hai or yah set of corecttor hota hai


// // let a = "Sanjay";
// // let b = 'Sanjay';

// // let c = `sanjay`;  String literal 



//  // string collection / set of charector are called string 
//  //string is a primitive data type in a java script ;

// //note ---> ham strng me array to nahi banate lekin ham iske undar ke 
// // sare charector ko by using index ek ek charctor ko print karwa sakte hai




// // pirmitive me ham agar pirmitive dada ka copy banaye to ye hame real copy bana ke dega


// //or copy data mai koi bhi change kare to real data me koi bhi change nahi hota hai


// //non- pirimtive --> mai ham agar non primitive data ka copy banye to ye hame data refrence bana ke dega


// //or copy data me koi bhi change kare to real data me bhi change ho jayega 


// //example ----> (git hub me collaboration , canva ka templete ki share ki gayi link)



// // let firstName = "Sanjay";
// // let lastname = 'Choudhary';


// // template literal ${} ---> dynamic value pass kr sakta ho 
// // kisi bhi variable ke through
// // console.log(`${firstName}`);
// // console.log(firstName);


// // let name = "sanjay"

// // let strlength = name.length;
// // for (let i = 0; i <strlength; i++)
// // {
// //     if(name.charAt(i) === "@")
// //     {
// //        console.log("@ hai isme")
// //     }
// //     else{
// //     console.log("@ ni mila")
// //     }
// // }
// // console.log(name.charAt(0));
// // console.log(name.charAt(1));



// let a = '   SANJAY   ';
// console.log(a.length);

// let trimData = a.trim();
// console.log(trimData.length);


// // // console.log(a.toUpperCase());
// // // console.log(name.charAt(0));


// // console.log(a.trim());
// // console.log(a.length);
// // let trimData = a.trimEnd();
// // console.log(trimData.length);






// ARRAY



// ye multiple data type ko bhi store kr sakta ha
// eh hi vairiaval mai jo ki other language 
// like ---- c, c++, java, nai kr sakta..


// index---> ek number hota hia , jo array ka undar ki 
// value /element ko acces krne mai help karta hai 
// or index alway string with 0

// array non primitivi data type h
// and it store multiple group of data/value in a signle vairiable/memory

// let a = ["sanjay",34,67,90,60];

// a[0] = "heeee";

// let length = a.length;

// for (let i = 0; i<length; i++)
// {
//     console.log(a[i]);
// }



// push() ----> Array me element add hoga lekin end mai
// pop() ----> 
// Push(),pop(),shift(),unshift()


// let a = ["sanjay",34,67,90,60];
// a.pop();

// console.log(a[5])


// undefined is a primitive data type 
// agar hamne koi bhi declear kiya to uska koi bhi value 
// hamne initialise nahi kiya to i/c undefined return karega

// example

// let ekVar;
// console.log(ekVar);

// let length = a.length;
// console.log(length);

// a.push("global");
// let length2 = a.length;
// console.log(length2);


// console.log(a[5]);


// shift ----> ye  apne array ke undar pehle ke index se 
// element ko delete karke jo new element ko dal deta hai


// let arr = [47,74,87,49,24];
// arr.shift()
// console.log(arr[0]);


// arr.unshift(74);
// console.log(arr[0]);


// let a = [39,34,40,58,38,73,]






const naam = prompt("Enter your name");
let luckyNum = [10, 22, 9, 4, 18,];

let userNum = Math.floor(Math.random()*19);
console.log("Juwari Name : " , naam.toUpperCase());
console.log("luckyNum : ", userNum);

if (userNum === luckyNum[0])
{
 console.log("you win 1 cr.");
}
else if(userNum === luckyNum[1])
{
console.log("you win 1 rupees");
}
else if(userNum === luckyNum[2])
{
    console.log("150 rupiya dega");
}
else if(userNum === luckyNum[3])
{
      console.log("chocho milega bhaya bo bhi athanni wala");
}
else
{
    console.log("try luck next time");
}