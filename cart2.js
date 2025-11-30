// Exécute le code uniquement après le chargement complet de la page
document.addEventListener('DOMContentLoaded', () => {
    // 1. Déclaration des sélecteurs DOM
    const cartContainer = document.querySelector('.cart-items-section');
    const totalArticlesEl = document.getElementById('total-articles');
    const totalPriceEl = document.getElementById('total-price');

    /**
     * Calcule et met à jour les totaux du panier (nombre d'articles et prix total).
     */
    function updateCartTotals() {
        // Sélectionne toutes les cartes de produit existantes
        const productCards = document.querySelectorAll('.product-card');
        let totalArticles = 0;
        let totalPrice = 0;

        productCards.forEach(card => {
            // Récupère la quantité et le prix de l'article
            const quantityInput = card.querySelector('.quantity-input');
            const price = parseInt(card.dataset.price); // Le prix est stocké dans l'attribut data-price du HTML
            const quantity = parseInt(quantityInput.value);

            // Calcul
            totalArticles += quantity;
            totalPrice += price * quantity;
        });

        // Mise à jour de l'affichage dans le résumé de la commande
        totalArticlesEl.textContent = totalArticles;
        // Formatage du prix total avec le suffixe XAF
        totalPriceEl.textContent = `${totalPrice.toLocaleString('fr-FR')} XAF`;
        
        // Note: Le discount est fixe à 0 XAF pour l'instant (comme dans l'image)
    }

    /**
     * Gère les événements des boutons de quantité (+, -, Supprimer).
     * @param {Event} e - L'objet événement.
     */
    function handleCartInteraction(e) {
        const target = e.target;
        
        // Cible le bouton cliqué ou son parent s'il s'agit de l'icône
        const btn = target.closest('.quantity-btn') || target.closest('.delete-btn');

        if (!btn) return; // Quitte si ce n'est pas un bouton d'interaction

        const productCard = btn.closest('.product-card');
        const quantityInput = productCard ? productCard.querySelector('.quantity-input') : null;

        if (!productCard || !quantityInput) return; // Sécurité

        let currentQuantity = parseInt(quantityInput.value);

        // --- Logique d'ajustement de la quantité ---
        if (btn.classList.contains('plus-btn')) {
            currentQuantity++;
            quantityInput.value = currentQuantity;
            updateProductPriceDisplay(productCard, currentQuantity);

        } else if (btn.classList.contains('minus-btn')) {
            if (currentQuantity > 1) { // La quantité minimum est 1
                currentQuantity--;
                quantityInput.value = currentQuantity;
                updateProductPriceDisplay(productCard, currentQuantity);
            }
        
        // --- Logique de suppression du produit ---
        } else if (btn.classList.contains('delete-btn')) {
            productCard.remove(); // Supprime l'élément du DOM

        }
        
        // Quel que soit le changement, recalcule et met à jour les totaux
        updateCartTotals();
    }
    
    /**
     * Met à jour le prix affiché pour un produit (non obligatoire mais bonne pratique).
     * @param {HTMLElement} card - L'élément .product-card.
     * @param {number} quantity - La nouvelle quantité.
     */
    function updateProductPriceDisplay(card, quantity) {
        const originalPrice = parseInt(card.dataset.price);
        const newPrice = originalPrice * quantity;
        const priceDisplay = card.querySelector('.product-price');
        
        // Afficher le prix total de cette ligne (Qté * Prix unitaire)
        priceDisplay.textContent = `${newPrice.toLocaleString('fr-FR')} XAF`;
        
        // Dans une application réelle, on pourrait vouloir afficher juste le prix unitaire
        // et le laisser comme ça : 10000 XAF, quel que soit la quantité.
        // J'ai choisi d'afficher le total ligne pour plus de clarté.
    }

    // 2. Initialisation des prix affichés (pour le premier chargement)
    const initialCards = document.querySelectorAll('.product-card');
    initialCards.forEach(card => {
        const initialQuantity = parseInt(card.querySelector('.quantity-input').value);
        updateProductPriceDisplay(card, initialQuantity);
    });

    // 3. Écouteur d'événement principal pour toutes les interactions dans le panier
    cartContainer.addEventListener('click', handleCartInteraction);

    // 4. Calcul initial des totaux au chargement de la page
    updateCartTotals();

    // 5. Ajout d'une gestion pour le bouton "Let's go" (simulé)
    document.querySelector('.checkout-btn').addEventListener('click', () => {
        alert('Passer à la caisse ! Prix total : ' + totalPriceEl.textContent);
    });
});