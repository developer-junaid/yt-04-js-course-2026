// Variables (let, const)
    let person = "Junaid";
    const PERSON = "Shahryar";

    person = "Bilal";

    // console.log(person);
    // console.log(PERSON);

    // Types (string, number, boolean, null, undefined)
    const variableString = "this is a string";
    // console.log(variableString);
    // console.log(typeof variableString);

    const variableNumber = 10;
    // console.log(variableNumber);
    // console.log(typeof variableNumber);

    const variableBoolean = true;
    // console.log(variableBoolean);
    // console.log(typeof variableBoolean);

    const variableNull = null;
    // console.log(variableNull);
    // console.log(typeof variableNull);

    const variableUndefined = undefined;
    // console.log(variableUndefined);
    // console.log(typeof variableUndefined);

    // Operators (Arithmetic (+, -, *, /) Comparison (==, ===, >, <), Logical (&&, ||, !))

    // Arithmetic
    // console.log("Plus: ", 1 + 2);
    // console.log("Minus: ", 3 - 2);
    // console.log("Multiply: ", 5 * 2);
    // console.log("Divide: ", 30 / 2);

    // Comparison
    // console.log("Equals to: ", 2 == 2);
    // console.log("3 is Greater than 10: ", 3 > 10);
    // console.log("4 is less than 10", 4 < 10);

    // Logical
    // console.log("Logical Or: ", 2 || 1);

    // Conditionals
    // if (true) {
    //   console.log("Pehli condition chaladyn !");
    // } else if (true) {
    //   console.log("Dusri condition chaladyn !");
    // } else {
    //   console.log("Saari false hain !");
    // }

    // Small app (Age based conditions)
    // 1. if age less than 7, he is infant
    // 2. if age greater than 7, and less than 14, he is a kid
    // 3. if age is greater than 14 and less than 40, he is an adult
    // 4. if age is greater than 40, he is old man

    const age = 1;

    function respondToUser(message) {
      console.log(message);
      console.log("Your age is : ", age);
      console.log("You are a great person");
      console.log("Thank you for using this app");
    }

    // Conditions
    // if (age < 7) {
    //   console.log("You are an infant !");
    //   respondToUser("This is junaid's message");
    // } else if (age > 7 && age < 14) {
    //   console.log("You are an kid !");
    //   respondToUser("This is farhan's message");
    //   respondToUser();
    // } else if (age > 14 && age < 40) {
    //   console.log("You are an adult !");
    //   respondToUser();
    // } else if (age > 40 && age < 100) {
    //   console.log("You are an old man !");
    //   respondToUser();
    // } else {
    //   console.log("You are an ghost !");
    //   respondToUser();
    // }

    // Arrays
    const counting = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    const namesArray = ["junaid", "ali", "qureshi"];
    // console.log(namesArray);
    // console.log(namesArray.length);
    // console.log(counting[4]);

    // Loop
    // for (let i = 0; i < 5; i++) {
    //   console.log(i + 1);
    // }

    // Object
    const names = {
      name: "Junaid",
      age: 30,
      location: "Pakistan",
    };

    console.log(names.name);

    // DOM

    // DOM Manipulation: getElementById, querySelector,
    // innerText, innerHTML, change styles dynamically, show or hide elements
    // Events: (onclick, onchange, oninput, addeventlistener)

    // Get Element by Id
    // const heading = document.getElementById("heading");
    // heading.style.display = "none";
    // const paras = document.querySelector(".paras");

    // heading.innerText = "Text has been changed !";
