import { createInterface } from "node:readline" ;
import * as dns from "node:dns";
const input = createInterface({
    input: process.stdin,
    output: process.stdout})

input.question("Enter domain:", function(answer: string){
    dns.resolveTxt(answer, function(error, values) {
        if (error) {
            console.error(error)
        } else {
            console.log(values)
        }
    })
})

