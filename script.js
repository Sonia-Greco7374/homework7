// Requirement 1: Button changes content
const changeTextBtn = document.getElementById('changeTextBtn');
const message = document.getElementById('message');
 
changeTextBtn.addEventListener('click', function () {
message.textContent =
'The text was successfully updated using JavaScript!';
});
 
 
// Requirement 2: Style changes on input
const colorInput = document.getElementById('colorInput');
const colorText = document.getElementById('colorText');
 
colorInput.addEventListener('input', function () {
const textLength = colorInput.value.length;
 
if (textLength === 0) {
colorText.style.color = 'black';
} else if (textLength < 5) {
colorText.style.color = 'green';
} else if (textLength < 10) {
colorText.style.color = 'orange';
} else {
colorText.style.color = 'red';
}
});
 
 
// Requirement 3: Dynamic list
const addItemBtn = document.getElementById('addItemBtn');
const itemInput = document.getElementById('itemInput');
const itemList = document.getElementById('itemList');
 
addItemBtn.addEventListener('click', function () {
const itemText = itemInput.value.trim();
 
if (itemText === '') {
return;
}
 
// Create list item
const listItem = document.createElement('li');
listItem.textContent = itemText;
 
// Bonus: Remove button
const removeButton = document.createElement('button');
removeButton.textContent = 'Remove';
removeButton.classList.add('remove-btn');
 
removeButton.addEventListener('click', function () {
itemList.removeChild(listItem);
});
 
listItem.appendChild(removeButton);
itemList.appendChild(listItem);
 
itemInput.value = '';
});