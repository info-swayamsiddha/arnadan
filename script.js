document.addEventListener("DOMContentLoaded", () => {
  const donateForm = document.getElementById("donateForm");
  const requestForm = document.getElementById("requestForm");
  const volunteerForm = document.getElementById("volunteerForm");

  // Donate Food Form
  if (donateForm) {
    donateForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const data = {
        name: document.getElementById("donorName").value,
        address: document.getElementById("donorAddress").value,
        contact: document.getElementById("donorContact").value,
        foodType: document.getElementById("foodType").value,
        servings: document.getElementById("servings").value,
        pickupTime: document.getElementById("pickupTime").value,
      };

      try {
        const res = await fetch("http://localhost:5000/api/donate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });

        if (res.ok) {
          alert("Donation submitted successfully!");
          donateForm.reset();
        } else {
          alert("Failed to submit donation. Try again!");
        }
      } catch (err) {
        console.error(err);
        alert("Error connecting to server!");
      }
    });
  }

  // Request Food Form
  if (requestForm) {
    requestForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const data = {
        name: document.getElementById("receiverName").value,
        location: document.getElementById("receiverLocation").value,
        contact: document.getElementById("receiverContact").value,
        peopleCount: document.getElementById("peopleCount").value,
        deliveryTime: document.getElementById("deliveryTime").value,
      };

      try {
        const res = await fetch("http://localhost:5000/api/request", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });

        if (res.ok) {
          alert("Your request has been logged!");
          requestForm.reset();
        } else {
          alert("Failed to log your request. Try again!");
        }
      } catch (err) {
        console.error(err);
        alert("Error connecting to server!");
      }
    });
  }

  // Volunteer Registration Form
  if (volunteerForm) {
    volunteerForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const data = {
        name: document.getElementById("volName").value,
        phone: document.getElementById("volPhone").value,
        area: document.getElementById("volArea").value,
        availability: document.getElementById("volAvail").value,
      };

      try {
        const res = await fetch("http://localhost:5000/api/volunteer", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });

        if (res.ok) {
          alert("Thank you for joining as a volunteer!");
          volunteerForm.reset();
        } else {
          alert("Failed to register. Try again!");
        }
      } catch (err) {
        console.error(err);
        alert("Error connecting to server!");
      }
    });
  }
});
