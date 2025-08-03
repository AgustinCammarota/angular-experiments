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

const obsGet$ = ajax.get(url, {
    'Content-Type': 'application/json',
    'token': 'ABD231'
}).pipe(catchError(handlerError));


obsGet$.subscribe(console.log)


const obsPost$ = ajax.post(url,
    {
        userId: '3213123123',
        user: 'agus'
    },
    {
        'Content-Type': 'application/json',
        'token': 'ABD231'
    }
).pipe(catchError(handlerError));

obsPost$.subscribe(console.log)


const obsPut$ = ajax.put(url,
    {
        userId: '3213123123',
        user: 'agus'
    },
    {
        'Content-Type': 'application/json',
        'token': 'ABD231'
    }
).pipe(catchError(handlerError));

obsPut$.subscribe(console.log)


const obsDelete$ = ajax.delete(url,
    {
        'Content-Type': 'application/json',
        'token': 'ABD231'
    }
).pipe(catchError(handlerError));

obsDelete$.subscribe(console.log)


const ajax$ = ajax({
    url,
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'token': 'ABD231'
    },
    body: {
        id: '121',
        nanme: 'agus'
    }
}).pipe(catchError(handlerError));

ajax$.subscribe(console.log)