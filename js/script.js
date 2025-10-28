console.log("ciao, mondo");

//Consegna:
//Scrivi un programma che stampi i numeri da 1 a 100,
//ma per i multipli di 3 stampi “Fizz” al posto del numero e per i multipli di 5 stampi Buzz.
//Per i numeri che sono sia multipli di 3 che di 5 stampi FizzBuzz.

//Prima di partire a scrivere codice poniamoci qualche domanda:
//Come faccio a sapere se un numero è divisibile per?
//Abbiamo visto qualcosa di particolare che possiamo usare?

//Consigli del giorno:
//scriviamo sempre prima dei commenti in italiano per capire cosa vogliamo fare
//proviamo ad immaginare le operazioni che vogliamo far svolgere al nostro programma così come lo faremmo "a mano"


//Iterazione da 1 a 100 ----> "FOR"
//Stampare "Fizz" per i multipli di 3 al posto del numero --- numero % 3 === 0 ----> numero è divisible per 3
//Stampare "Buzz" per i multipli di 5 al posto del numero --- numero % 5 === 0 ----> numero è divisible per 5
//Stampare "FizzBuzz" per i multipli di 3 e 5

//Esecusione Logica:
// 1.Stampa numeri da 1 a 1000
// 2.Mettere la condizione più specifica
// 3.Mettere la condizione per i multipli di 3
// 4.Mettere la condizione per i multipli di 5
// 5.Stapa del numero stesso



for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {  //Se il numero e multipli di 3 e 5 stampa "FizzBuzz" ---- condizione più specifica
        console.log("FizzBuzz");
    }
    else if (i % 3 === 0) {           //Se il numero e multipli di 3 stampa "Fizz" 
        console.log("Fizz");
    }
    else if (i % 5 === 0) {           //Se il numero e multipli di 5 stampa "Buzz" 
        console.log("Buzz");
    } else {                          //Altrimenti stampa il numero stesso
        console.log(i);
    }
}