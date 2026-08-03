    let user_name = prompt("Como te llamas?");
    const user_birthday = parseInt(prompt("En que año naciste?"));
    let user_course = prompt("Que curso estás realizado actualmente?");
    let first_number = parseFloat(prompt("Podrías decirme un número?"));
    let second_number = parseFloat(prompt("Podrías decirme otro número?"));

    console.log("Hola " + user_name + ", bienvenido al curso de " + user_course);
    console.log("Este año deberías tener o cumplir " + (2026 - user_birthday) + " verdad?");
    console.log("Sabías que si sumas esos números el resultado es: " + (first_number + second_number) + " !!");
