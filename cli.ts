#!/usr/bin/env node
const { Command } = require("commander");
const axios = require("axios");
const program = new Command();

program.command("greet <name>")
    .description("Greet a person")
    .action((name) => { console.log(`Hello ${name}`) });

program.command("add <num1> <num2>")
    .description("Add two numbers")
    .action((num1, num2) => { console.log(Number(num1) + Number(num2)) });



program.command("sub <num1> <num2>")
    .description("Subtract two numbers")
    .action((num1, num2) => { console.log(Number(num1) - Number(num2)) });

program.command("mul <num1> <num2>")
    .description("Multiply two numbers")
    .action((num1, num2) => { console.log(Number(num1) * Number(num2)) });

program.command("div <num1> <num2>")
    .description("Divide two numbers")
    .action((num1, num2) => {
        if (Number(num2) == 0) {
            console.log("Cannot divide by zero");
        } else {
            console.log(Number(num1) / Number(num2))
        }
    });

program.command("joke")
    .description("Haso ge !!")
    .action(async () => {
        try {
            const response = await axios.get("https://official-joke-api.appspot.com/random_joke");
            console.log(response.data.setup);
            console.log(response.data.punchline);

        } catch (err) {
            console.log("Something went wrong", err);

        }
    })
program.command("weather")
    .description("mausam janana hai !!")
    .action(async () => {
        try {
            const response = await axios.get("https://wttr.in/London?format=j1");
            console.log(response.data);

        } catch (err) {
            console.log("Something went wrong", err);

        }
    })
program.command("pokemon")
    .description("pokemon janana hai !!")
    .action(async () => {
        try {
            const response = await axios.get("https://pokeapi.co/api/v2/pokemon/pikachu");
            console.log(response.data);

        } catch (err) {
            console.log("Something went wrong", err);

        }
    })
program.command("country")
    .description("country janana hai !!")
    .action(async () => {
        try {
            const response = await axios.get("https://restcountries.com/v3.1/name/india");
            console.log(response.data);

        } catch (err) {
            console.log("Something went wrong", err);

        }
    })

program.parse();