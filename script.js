const shopNumber = "4917672758021";

document.getElementById("bookingForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const barber = document.getElementById("barber").value;
  const service = document.getElementById("service").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

 const message =
  `Hallo, ich möchte einen Termin buchen:\n\n` +
  `Name: ${name}\n` +
  `Telefon: ${phone}\n` +
  `Friseur: ${barber}\n` +
  `Service: ${service}\n` +
  `Datum: ${date}\n` +
  `Uhrzeit: ${time}\n\n` +
  `Bitte Termin bestätigen oder ablehnen.`;

  window.open(`https://wa.me/${shopNumber}?text=${encodeURIComponent(message)}`, "_blank");
});

const currentUrl = window.location.href;
document.getElementById("qrCode").src =
  `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(currentUrl)}`;
