// whatsapp booking form submission
      const bookingForm = document.querySelector(".booking-form");
      bookingForm.addEventListener("submit", function (event) {
        event.preventDefault();
        
        const name = document.getElementById("name").value;
        const phone = document.getElementById("phone").value;
        const serviceSelect = document.getElementById("service");
        const service = serviceSelect.options[serviceSelect.selectedIndex].text;
        const date = document.getElementById("date").value;
        const time = document.getElementById("time").value;

        // Create a WhatsApp link with the booking details
        const shopNumber = "233555492547"; //Pablo Cutz WhatsApp number

        const message =
        `Hello PABLO CUTZ , I would like to book an appointment:\n\n` +
        `*NAME:* ${name}\n` +
        `*PHONE:* ${phone}\n` +
        `*SERVICE:* ${service}\n` +
        `*DATE:* ${date}\n` +
        `*TIME:* ${time}`;

        const whatsappURL = `https://wa.me/${shopNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappURL, "_blank");

      });

      //next
