// class AddCommand {
//     program;
//     constructor(program) {
//         this.program = program;
//     }
//     register() {
//         this.program.command("add <num1> <num2>")
//             .description("Add two numbers")
//             .action((num1, num2) => { console.log(this.add(num1, num2)) });
//     }
//     add(num1, num2) {
//         return Number(num1) + Number(num2);
//     }

// }