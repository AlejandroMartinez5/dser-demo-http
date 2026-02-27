const urlBase = "localhost:3000";

document.getElementById('fetchProduct').addEventListener('click', () => {
    const lastModified = localStorage.getItem('product-last-modified');

    fetch(`http://${urlBase}/product`, {
        method: 'GET',
        headers: lastModified ? { 'If-Modified-Since': lastModified } : {}
    })
    .then(response => {
        if (response.status === 304) {
            console.log('Producto en caché, no ha cambiado.');
            return null;
        }

        return response.json().then(product => {
            const newLastModified = response.headers.get('Last-Modified');
            if (newLastModified) {
                localStorage.setItem('product-last-modified', newLastModified);
                console.log('Nueva fecha guardada:', newLastModified);
            }
            return product;
        });
    })
    .then(product => {
        if (!product) return;

        const container = document.getElementById('productContainer');
        container.innerHTML = `
            <h3>${product.name}</h3>
            <p>Precio: $${product.price}</p>
        `;
    })
    .catch(error => {
        console.error('Error fetching product:', error);
    });
});