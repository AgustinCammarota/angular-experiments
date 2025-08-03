import {fromEvent, Observable} from 'rxjs';
import {debounceTime, distinctUntilChanged, pluck} from 'rxjs/operators';


const click$ = fromEvent(document, 'click');


click$
    .pipe(
        debounceTime(3000)
    )
    .subscribe(console.log);


const input = document.createElement('input');
document.querySelector('body').append(input);

const input$: Observable<KeyboardEvent> = fromEvent<KeyboardEvent>(input, 'keyup');

input$
    .pipe(
        debounceTime(1000),
        pluck('target', 'value'),
        distinctUntilChanged()
    )
    .subscribe(console.log);

