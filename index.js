///////////////  STRING   ////////////////////////////////

let str = "we are frontend developer and that we are proud of"

let res = str.indexOf("we",30);
let lres = str.lastIndexOf('we')
console.log(res);
console.log(lres);

/////////////// CONCATENATION     //////////////////////

let str1 = 'abhay is a full stack developer'
let str2 = 'we have to develop several projects'

let str3 = str1 + str2;
console.log(str3);
let result = str3.indexOf('we')
console.log(result);

console.log(str1.concat(' '+ str2));

////////////////    SLICING       ///////////////////////

let string1 = 'hi welcome to cetpa'
let string2 = 'learn MERN from here'
let string3 = string1 + string2
let nslice = string3.slice(11,-2)
 console.log(nslice);
let slicing = string3.slice(15,31);
console.log(slicing);
//  let nslice = string3.slice(11,-30)
//  console.log(nslice);

////////////       SUBSTRING       //////////////////////////

var name = "you will be an amazing developer"
var newMessage = name.substr(7,13);
newMessage = name.substring(7);
console.log(newMessage);

/////////////    REPLACE    ////////////////////////
let rep = 'we are frontend developer and we are full stack develoer'
let out = rep.replace('are','were')
console.log(out);

////------------------------------------------
let another = 'we are frontend develoer and we are full stack debeloepr'
let resh = another.replaceAll(' ','/')
console.log(resh);

////////////           TRIM          /////////////////////////

let tr = '              we are frontend developer and we are Mern developers       ';
let tri = tr.trim();
console.log(tri);                //it removes space from start and end//

///////////               SPLIT       //////////////////////

let spl = 'we are frontend developers and we are full stack developers'
let spout = spl.split('e');
console.log(spout);

////////////         LENGTH       ////////////////////////////////
let len = 'we are frontend developers and we are full stack developers'
// let leng = spl.split('e');
console.log(len.length);





 





