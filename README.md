# Esercizio
Dati i voti e i nomi degli studenti, stampa chi ha la sufficienza e chi no.


## Ragionamento
- dichiara una lista di voti 
- dichiara una lista di studenti 
- PER ciascun voto 
    - SE il voto è maggiore di 5 
        - stampa "Sei stato promosso"
    - ALTRIMENTI 
        - stampa "Sei stato bocciato"
## Codifica
``` js
const nomi = ["Sara", "Marco", "Anna", "Pietro"];
const voti = [3, 7, 10, 6];
for (let i = 0; i < voti.length; i++) {

    if (voti[i] > 5) {
        console.log(nomi[i],"Promosso");

    } else {
        console.log(nomi[i],"Bocciato");

    }

}

```
