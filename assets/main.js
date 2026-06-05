console.log("js caricato");

const nomi = ["Sara", "Marco", "Anna", "Pietro"];
const voti = [3, 7, 10, 6];
for (let i = 0; i < voti.length; i++) {

    if (voti[i] > 5) {
        console.log(nomi[i], "Promosso");

    } else {
        console.log(nomi[i], "Bocciato");

    }

}