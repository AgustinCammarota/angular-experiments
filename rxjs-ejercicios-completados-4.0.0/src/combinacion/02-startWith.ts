import {startWith} from 'rxjs/operators';
import {ajax} from "rxjs/ajax";



const loadingDiv = document.createElement('div');
const body = document.querySelector('body');

loadingDiv.classList.add('loading');
loadingDiv.innerHTML = 'Cargando...';


ajax.getJSON('https://reqres.in/api/users/2?delay=2')
    .pipe(
        startWith(true),

    )
    .subscribe(response => {
        if (response === true) {
            body.append(loadingDiv);
        } else {
            document.querySelector('.loading').remove();
        }
    })