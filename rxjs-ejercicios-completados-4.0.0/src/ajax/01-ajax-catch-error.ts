import {ajax, AjaxError} from 'rxjs/ajax';
import {catchError, pluck} from 'rxjs/operators';
import {of} from "rxjs";


const url = 'https://api.github.com/users?per_page=5';

const handlerError = (response: Response) => {
    if (!response.ok) {
        throw new Error(response.statusText);
    }

    return response;
};

const handlerErrorAjax = (err: AjaxError) => {
    return of(err.status);
};

const fetchPromise = fetch(url);

// fetchPromise
//     .then(handlerError)
//     .then(resp => resp.json())
//     .then(console.log)
//     .catch(err => console.log('error:', err));


ajax(url)
    .pipe(
        pluck('response'),
        catchError(err => of(err))
    )
    .subscribe(console.log)