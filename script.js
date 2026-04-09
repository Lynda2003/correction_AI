document.addEventListener("DOMContentLoaded", function () {
  function createCard({
    title,
    price,
    period,
    features,
    btnText,
    featured = false,
    outline = false,
  }) {
    // --- Création de l'élément carte ---
    const card = document.createElement("div");
    card.className = "pricing-card" + (featured ? " featured" : "");

    // Badge "Populaire" si featured
    if (featured) {
      const badge = document.createElement("span");
      badge.className = "badge-popular";
      badge.textContent = "⭐ Populaire";
      card.appendChild(badge);
    }

    // --- Titre (FIX 3 : balise correctement fermée) ---
    const cardTitle = document.createElement("h2");
    cardTitle.className = "card-title";
    cardTitle.textContent = title;
    card.appendChild(cardTitle);

    // --- Prix ---
    const cardPrice = document.createElement("p");
    cardPrice.className = "card-price";
    cardPrice.innerHTML = price + " <span>USD</span>";
    card.appendChild(cardPrice);

    // --- Période ---
    const cardPeriod = document.createElement("p");
    cardPeriod.className = "card-period";
    cardPeriod.textContent = period;
    card.appendChild(cardPeriod);

    // --- Liste des fonctionnalités ---
    const ul = document.createElement("ul");
    ul.className = "card-features";

    features.forEach(function (feature) {
      const li = document.createElement("li");
      li.textContent = feature;
      ul.appendChild(li);
    });

    card.appendChild(ul);

    // --- Bouton (FIX 3 + 4 : cursor:pointer et border-radius dans le CSS) ---
    const btn = document.createElement("button");
    btn.className = "card-btn" + (outline ? " outline" : "");
    btn.textContent = btnText;

    // Événement clic : afficher un toast
    btn.addEventListener("click", function () {
      showToast("🎉 Vous avez choisi le plan : " + title);
    });

    card.appendChild(btn);

    return card;
  }

  // DONNÉES DES 3 PLANS

  const plans = [
    {
      title: "Basic",
      price: "$9.99",
      period: "par mois",
      features: [
        "1 Go de stockage",
        "Support de base",
        "Toutes les fonctions principales",
        "1 utilisateur",
      ],
      btnText: "Essai gratuit",
      featured: false,
      outline: true,
    },
    {
      title: "Pro",
      price: "$19.99",
      period: "par mois",
      features: [
        "50 Go de stockage",
        "Support prioritaire",
        "Toutes les fonctions principales",
        "5 utilisateurs",
        "Rapports avancés",
      ],
      btnText: "Commencer",
      featured: true,
      outline: false,
    },
    {
      title: "Enterprise",
      price: "$49.99",
      period: "par mois",
      features: [
        "500 Go de stockage",
        "Support 24/7 dédié",
        "Toutes les fonctions principales",
        "Utilisateurs illimités",
        "Rapports avancés",
        "API personnalisée",
      ],
      btnText: "Nous contacter",
      featured: false,
      outline: false,
    },
  ];

  // INSERTION DES CARTES DANS LE DOM

  const container = document.getElementById("cards-container");

  plans.forEach(function (plan) {
    const cardElement = createCard(plan);
    container.appendChild(cardElement);
  });

  // TOAST NOTIFICATION

  const toast = document.createElement("div");
  toast.className = "toast";
  document.body.appendChild(toast);

  let toastTimer = null;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 3000);
  }
});
