const Emname = prompt(" Enter the Employee Name ");
const age = prompt("Enter the Age");
const EmployeeEmail=prompt(" Enter the Email Address ");


function Employee(name, age , EmployeeEmail)
{

    // Name print 
    alert( "Your Name : " + name)
    console.log("Your Name :" + name)

    // Print Age
    alert( "Your Age : " + age)
    console.log("Your Age : " + age)

    // Print Email
    alert( "Your Email : " + EmployeeEmail)
    console.log("Your Email :" + EmployeeEmail)

}

//call in the function in the console
//Employee(Emname, age ,EmployeeEmail);