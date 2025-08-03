import {fromEvent, Observable} from "rxjs";
import {debounceTime, map, mergeAll, pluck} from 'rxjs/operators';
import {ajax} from "rxjs/ajax";
import {GitHubResponse, GitHubUsers} from "../interfaces/github-users.interface";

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
        map<string, Observable<GitHubResponse>>(text => ajax.getJSON(`https://api.github.com/search/users?q=${text}`)),
        mergeAll<GitHubResponse>(),
        pluck<GitHubResponse, GitHubUsers[]>('items')
    )
    .subscribe(showUsers)