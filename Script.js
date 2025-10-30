// Tombol utama - alert motivasi
document.getElementById("mulaiBtn").addEventListener("click", function() {
  alert("Bagus! Mari mulai kebiasaan ramah lingkunganmu hari ini! 🌿");
});

// Validasi sederhana form kontak
document.getElementById("kirimBtn").addEventListener("click", function() {
  const nama = document.getElementById("nama").value.trim();
  const pesan = document.getElementById("pesan").value.trim();

  if (nama === "" || pesan === "") {
    alert("Harap isi semua kolom sebelum mengirim pesan.");
  } else {
    alert(`Terima kasih, ${nama}! Pesanmu telah dikirim.`);
    document.getElementById("contactForm").reset();
  }
});
