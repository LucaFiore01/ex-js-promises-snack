// SNACK 1

// https://dummyjson.com/posts/{id}


function getPostTitle(id) {
    return new Promise((resolve, reject) => {
        fetch(`https://dummyjson.com/posts/${id}`)
            .then(res => res.json())
            .then(post => resolve(post.title))
            .catch(reject)
    });
}


getPostTitle(1)
    .then(title => console.log('Titolo del post 1:', title))
    .catch(error => console.error(error));



// SNACK 2

const lanciaDado = () => {
    return new Promise((resolve, reject) => {
        console.log('Sto lanciando il dado...');
        setTimeout(() => {
            const incastrato = Math.random() < 0.2;
            if (incastrato) {
                reject('Il dado si é incastrato! Riprova');
            } else {
                const risultato = Math.floor(Math.random() * 6) + 1;
                resolve(risultato)
            }
        }, 3000);
    });
};

lanciaDado()
    .then(risultato => console.log('Il dado ha lanciato:', risultato))
    .catch(errore => console.error(errore))
