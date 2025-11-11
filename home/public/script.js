const tourForm = document.getElementById("tourForm");
const tourTableBody = document.getElementById("tourTableBody");

let tours = [];

tourForm.addEventListener("submit", function (e) {
  e.preventDefault();

  // Lấy dữ liệu từ form
  const name = document.getElementById("tourName").value;
  const destination = document.getElementById("destination").value;
  const price = document.getElementById("price").value;
  const startDate = document.getElementById("startDate").value;

  // Tạo đối tượng tour mới
  const newTour = {
    id: Date.now(),
    name,
    destination,
    price,
    startDate
  };

  // Thêm vào danh sách
  tours.push(newTour);

  // Cập nhật giao diện
  renderTours();

  // Reset form
  tourForm.reset();
});

function renderTours() {
  tourTableBody.innerHTML = "";
  tours.forEach((tour, index) => {
    const row = `
      <tr>
        <td>${index + 1}</td>
        <td>${tour.name}</td>
        <td>${tour.destination}</td>
        <td>${parseInt(tour.price).toLocaleString()} ₫</td>
        <td>${tour.startDate}</td>
        <td><button class="delete-btn" onclick="deleteTour(${tour.id})">Xóa</button></td>
      </tr>
    `;
    tourTableBody.innerHTML += row;
  });
}

function deleteTour(id) {
  tours = tours.filter(t => t.id !== id);
  renderTours();
}
