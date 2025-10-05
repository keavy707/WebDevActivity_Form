
const foodMenu = {
    Italian: [
        'Margherita Pizza', 'Spaghetti Carbonara', 'Lasagna', 'Fettuccine Alfredo', 'Tiramisu'
    ],
    Chinese: [
        'Kung Pao Chicken', 'Sweet and Sour Pork', 'Peking Duck', 'Wonton Soup', 'Spring Rolls'
    ],
    Indian: [
        'Chicken Tikka Masala', 'Butter Chicken', 'Naan Bread', 'Vegetable Biryani', 'Samosa'
    ]
};

const deliveryForm = document.getElementById('deliveryForm');
const cuisineSelect = document.getElementById('cuisine');
const foodItemsContainer = document.getElementById('foodItemsContainer');
const confirmationModal = document.getElementById('confirmationModal');
const closeButton = document.querySelector('.close-button');
const confirmationDetails = document.getElementById('confirmationDetails');

const allOrders = [];


function loadFoodItems() {
    const selectedCuisine = cuisineSelect.value;
    foodItemsContainer.innerHTML = '';

    if (selectedCuisine && foodMenu[selectedCuisine]) {
        foodMenu[selectedCuisine].forEach(item => {
            const label = document.createElement('label');
            label.innerHTML = `<input type="checkbox" name="foodItem" value="${item}"> ${item}`;
            foodItemsContainer.appendChild(label);
        });
    }
}


cuisineSelect.addEventListener('change', loadFoodItems);


deliveryForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const selectedFoodItems = Array.from(document.querySelectorAll('input[name="foodItem"]:checked'))
                                 .map(checkbox => checkbox.value);


    const orderData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        cuisine: cuisineSelect.value,
        foodItems: selectedFoodItems,
        deliveryDate: document.getElementById('deliveryDate').value,
        paymentOption: document.querySelector('input[name="paymentOption"]:checked').value,
        orderTime: new Date().toLocaleString() // Add timestamp for tracking
    };


    allOrders.push(orderData);


    console.log('All Orders:', allOrders);
    console.log(`Total Orders Submitted: ${allOrders.length}`);



    confirmationDetails.innerHTML = `
        <p><strong>Full Name:</strong> ${orderData.name}</p>
        <p><strong>Phone Number:</strong> ${orderData.phone}</p>
        <p><strong>Delivery Address:</strong> ${orderData.address}</p>
        <p><strong>Cuisine:</strong> ${orderData.cuisine}</p>
        <p><strong>Selected Food Items:</strong></p>
        <ul>
            ${orderData.foodItems.length > 0 ? orderData.foodItems.map(item => `<li>${item}</li>`).join('') : '<li>No items selected</li>'}
        </ul>
        <p><strong>Preferred Delivery Date:</strong> ${orderData.deliveryDate}</p>
        <p><strong>Payment Option:</strong> ${orderData.paymentOption}</p>
    `;


    confirmationModal.style.display = 'flex';


    deliveryForm.reset();
    foodItemsContainer.innerHTML = '';
});


closeButton.addEventListener('click', () => {
    confirmationModal.style.display = 'none';
});


window.addEventListener('click', (event) => {
    if (event.target === confirmationModal) {
        confirmationModal.style.display = 'none';
    }
});


loadFoodItems();