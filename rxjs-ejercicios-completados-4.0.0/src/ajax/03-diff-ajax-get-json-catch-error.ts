import {of} from "rxjs";
import {ajax, AjaxError} from 'rxjs/ajax';
import {catchError} from 'rxjs/operators';

const url = 'https://httpbin.org/delay/1';


const handlerError = (resp: AjaxError) => {
    console.warn('error', resp.message);

    return of({
        ok: false,
        users: []
    });
};

const obs$ = ajax.getJSON(url, {
    'Content-Type': 'application/json',
    'token': 'ABD231'
})
    .pipe(
        catchError(handlerError)
    );

const obs$2 = ajax(url);

obs$.subscribe(data => console.log('data', data));


obs$2
    .pipe(
        catchError(handlerError)
    )
    .subscribe({
    next: val => console.log('next', val),
    error: err => console.warn('error', err),
    complete: () => console.log('complete')
});