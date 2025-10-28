// Load medicine data from local JSON file
fetch('medicines.json')
  .then(response => response.json())
  .then(data => {
    displayMedicines(data);

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', function () {
      const searchTerm = this.value.toLowerCase();
      const filteredMedicines = data.filter(med =>
        med.medicineName.toLowerCase().includes(searchTerm)
      );
      displayMedicines(filteredMedicines);
    });
  })
  .catch(error => console.error('Error loading medicines:', error));

function displayMedicines(medicines) {
  const tableBody = document.getElementById('medicineTableBody');
  tableBody.innerHTML = '';

  const today = new Date();

  medicines.forEach(med => {
    const expiryDate = new Date(med.expiryDate);
    const isExpired = expiryDate < today;

    const row = document.createElement('tr');
    if (isExpired) {
      row.classList.add('expired');
    }

    row.innerHTML = `
      <td>${med.medicineId}</td>
      <td>${med.medicineName}</td>
      <td>${med.category}</td>
      <td>${med.price}</td>
      <td>${med.stockQty}</td>
      <td>${med.expiryDate}</td>
    `;

    tableBody.appendChild(row);
  });
}
