import { from } from 'rxjs';


const array$ = from([10, 20, 30, 40, 50]);


array$.subscribe(console.log)