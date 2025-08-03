import {fromEvent, of} from "rxjs";
import {catchError, exhaustMap, map, mergeMap, pluck, switchMap, tap} from 'rxjs/operators';
import {ajax, AjaxResponse} from "rxjs/ajax";



const form = document.createElement('form');
const inputEmail = document.createElement('input');
const inputPassword = document.createElement('input');
const submitBtn = document.createElement('button');
const body = document.querySelector('body');


inputEmail.type = 'email';
inputEmail.placeholder = 'Email';
inputEmail.value = 'eve.holt@reqres.in';

inputPassword.type = 'password';
inputPassword.placeholder = 'Password';
inputPassword.value = 'cityslicka';

submitBtn.innerText = 'Ingresar';

form.append(inputEmail, inputPassword, submitBtn);
body.append(form);


const submitForm$ = fromEvent<Event>(form, 'submit')
    .pipe(
        tap(event => event.preventDefault()),
        map(event => ({
            email: event.target[0].value,
            password: event.target[1].value
        })),
        exhaustMap(userPass => ajax.post('https://reqres.in/api/login?delay=1', userPass)),
        pluck<AjaxResponse, string>('response', 'token'),
        catchError(err => of(''))
    );

submitForm$.subscribe(token => console.log(token));