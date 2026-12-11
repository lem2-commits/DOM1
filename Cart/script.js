
// Sélectionner tous les produits
const products = document.querySelectorAll(".product");

// Sélectionner le total
const totalElement = document.getElementById("total");

// Fonction pour calculer le total
function updateTotal() {
    let total = 0;

    document.querySelectorAll(".product").forEach(product => {
        const price = Number(
            product.querySelector(".unit-price").textContent
        );

        const quantity = Number(
            product.querySelector(".quantity").textContent
        );

        total += price * quantity;
    });

    totalElement.textContent = total;
}

// Parcourir chaque produit
products.forEach(product => {

    // Bouton +
    const plusButton = product.querySelector(".plus");

    plusButton.addEventListener("click", function() {
        const quantityElement = product.querySelector(".quantity");

        let quantity = Number(quantityElement.textContent);

        quantity++;

        quantityElement.textContent = quantity;

        updateTotal();
    });

    // Bouton -
    const minusButton = product.querySelector(".minus");

    minusButton.addEventListener("click", function() {
        const quantityElement = product.querySelector(".quantity");

        let quantity = Number(quantityElement.textContent);

        if (quantity > 0) {
            quantity--;

            quantityElement.textContent = quantity;
        }

        updateTotal();
    });

    // Bouton supprimer
    const deleteButton = product.querySelector(".delete");

    deleteButton.addEventListener("click", function() {
        product.remove();

        updateTotal();
    });

    // Bouton Like
    const likeButton = product.querySelector(".like");

    likeButton.addEventListener("click", function() {
        likeButton.classList.toggle("liked");
    });

});

// Calcul initial
updateTotal();
