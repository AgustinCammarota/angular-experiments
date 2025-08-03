import {fromEvent, Observable} from "rxjs";
import {debounceTime, mergeMap, pluck, switchMap} from 'rxjs/operators';
import {ajax} from "rxjs/ajax";
import {GitHubUsers, GitHubResponse} from "../interfaces/github-users.interface";

const body = document.querySelector('body');

const textInput = document.createElement('input');
const list = document.createElement('ol');

body.append(textInput, list);


const input$ = fromEvent<KeyboardEvent>(textInput, 'keyup');


const showUsers = (users: GitHubUsers[]) => {
    list.innerHTML = '';

    users.forEach(user => {
        const li = document.createElement('li')
        const img = document.createElement('img');

        img.src = user.avatar_url;

        const anchor = document.createElement('a');
        anchor.href = user.html_url;
        anchor.text = 'Ver';
        anchor.target = '_blank';

        li.append(img);
        li.append(user.login.concat(' '));
        li.append(anchor);
        list.append(li);
    })
};


input$
    .pipe(
        debounceTime<KeyboardEvent>(500),
        pluck<KeyboardEvent, string>('target', 'value'),
        mergeMap<string, Observable<GitHubResponse>>(text => ajax.getJSON(`https://api.github.com/search/users?q=${text}`)),
        pluck<GitHubResponse, GitHubUsers[]>('items')
    )
    //.subscribe(showUsers)


const url2 = 'https://httpbin.org/delay/1?arg=';


input$
    .pipe(
        pluck('target', 'value'),
        switchMap(text => ajax.getJSON(url2 + text))
    )
    .subscribe(console.log);