const categorySelector = document.getElementById("categories");
function filterDishes() {
    const selectedCategory = categorySelector.value;
    const dishCards = document.getElementsByClassName('dish-card');
    for (let i = 0; i < dishCards.length; i++) {
        const dishCategory = dishCards[i].dataset.category;

        if (selectedCategory === "all" || dishCategory === selectedCategory) {
            dishCards[i].style.display = "";
        } else {
            dishCards[i].style.display = "none";

        }
    }
}
categorySelector.addEventListener("change", filterDishes);
