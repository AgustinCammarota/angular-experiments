import {interval, of} from "rxjs";
import {map, mergeMap, take} from 'rxjs/operators';


const letters = of('a', 'b', 'c');

letters
    .pipe(
        mergeMap((letter) => interval(1000).pipe(
            map(i => letter + 'i'),
            take(3)
        ))
    )
    .subscribe({
        next: (val) => console.log('Next', val),
        complete: () => console.log('Complete')
    });