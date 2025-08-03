import {asyncScheduler, fromEvent, Observable} from 'rxjs';
import {distinctUntilChanged, pluck, throttleTime} from 'rxjs/operators';


const click$ = fromEvent(document, 'click');


click$
    .pipe(
        throttleTime(3000)
    )
    .subscribe(console.log);


const input = document.createElement('input');
document.querySelector('body').append(input);

const input$: Observable<KeyboardEvent> = fromEvent<KeyboardEvent>(input, 'keyup');

input$
    .pipe(
        throttleTime(1000, asyncScheduler, {
            leading: true,
            trailing: true
        }),
        pluck('target', 'value'),
        distinctUntilChanged()
    )
    .subscribe(console.log);

