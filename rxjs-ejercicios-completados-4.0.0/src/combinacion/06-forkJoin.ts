import {forkJoin, interval, of} from "rxjs";
import {delay, take} from "rxjs/operators";



const numbers$ = of(1,2,3,4);
const interval$ = interval().pipe(take(3));
const letters$ = of('a', 'b', 'c').pipe(delay(3000));


forkJoin(numbers$, interval$, letters$).subscribe(console.log);

forkJoin({
    num: numbers$,
    int: interval$,
    let: letters$
}).subscribe(console.log);