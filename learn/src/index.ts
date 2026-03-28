
interface addr {
    street: string,
    city: string
}


interface User{
    name : string,
    age : number,
    address ?: addr
}

//interfaces in ts help us implement data models like classes in cpp or pydantic models in python

//to make any field optional just add a question mark next to the field

let user : User = {
    name : "adi",
    age : 23,
    address : {
        street : "idhar hi",
        city : "Pune"
    }
}


//interfaces can also use other interfaces

//intodicing address as a new interface 


function isLegal (user : User) : boolean{
    return user.age >= 18; 
}

//return type set as Boolean


//interfaces and abstract classes and can be used in ts to implement those


interface People {
    name : string,
    age : number
}


let peeps : People  = {
    name : "adi",
    age : 33,

}

//classes and their respective objects can be used to implement the interfaces


class Manager implements People {
    name : string;
    age : number;

    constructor(name: string, age:number){
        this.name = name
        this.age = age
    }
}

let man : Manager = new Manager("John Doe", 22)


// class Manager implements interface People

// as of now interface and type do the same thing

//but interface can be implemnted by other classes and types cant

//types provide UNIONS and INTERSECTIONS



type GoodUser =  {
    name : string;
    n_gifts : number;
    
}

type BadUser = {
    name : string,
    ip : string 
}

type user = GoodUser | BadUser;

// here user is written as is either 
// a GoodUser or BadUser; so in here user var can be either goodUser or 
// BadUser or both also

// console.log(user.ip); even though IP is in BadUser; user may not always have type Baduser



//or can be also used for operating on primitive data types


interface useer {
    age : number | string
}

// ARRAYS IN TS

function getMax(nums: number[]): number {
    if (nums.length === 0) {
        throw new Error("Array is empty");
    }

    let max = nums[0]; // TS still thinks: number | undefined

    for (let i = 1; i < nums.length; i++) {
        const curr = nums[i]; // number | undefined

        if (curr > max) {
            max = curr;
        }
    }

    return max!;
}


let users : User[] = [ {name : "Adi", age : 23}, {name : "ggg", age : 18 }] 


function legalUsers (users: User[]) {
    users.filter((useeer)=> useeer.age > 19)
}

console.log(legalUsers(users))

// console.log(getMax([2, 3, 4, 5]));


//in an interface; primitive data types cannot use union or intersection; like

// interface numberofstr {
//     string | number
// }

//this is not allowed


// wherein type numberorstr  = string | number can be done 



// typescript "pick" API

// pick helps u filter some attributes from exisitng data model


type updateUser = Pick<User, "name" | "age">

//updateUser only has name and age


//PARTIAL API; allows all attributes of the API to be optional 


type updateUserOptional = Partial<updateUser>
//now while making an updateUserOptional Object u dont need to specify all of its attributes




//READONLY 

//ts and js both let to change attributes of const objects 

const useeeer = {
    name : "adi"

}


useeeer.name = "hary"
console.log(useeeer.name)

// we use readonly here


interface Config {
    readonly endpoint: string
    readonly apikey : string 
}


const cfg : Readonly<Config> = {
    endpoint : "api/v1/status",
    apikey : "djhduhd"
}


// cfg.endpoint = "dhdh" cannot be done becoause now it is readonly 


