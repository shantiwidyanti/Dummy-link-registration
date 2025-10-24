
// ambil elemen form
const form = document.getElementById('form')

// ambil elemen didalem form
const nama = document.getElementById('name').value
const password = document.getElementById('password').value
const email = document.getElementById('email').value
const confirmpassword = document.getElementById('confirm-password').value
const gender = document.querySelector('input[name="gender"]:checked');
const country = document.getElementById('country').value
const agree = document.getElementById('agree').value

// ambil span error
const errorname = document.getElementById("errorname"); 
const erroremail = document.getElementById("erroremail");
const errorpassword = document.getElementById("errorpassword"); 
const errorconfirmpassword = document.getElementById("errorconfirmpassword"); 
const errorgender = document.getElementById("errorGender"); 
const errorCountry = document.getElementById("errorCountry");
const erroragree = document.getElementById('erroragree')

// biar formulir bisa disubmit
form.addEventListener("submit", function(event) {
  event.preventDefault();
});

// reset biar semua pesen error ga numpuk

errorname.textContent = ""
erroremail.textContent = ""
errorpassword.textContent = ""
errorconfirmpassword.textContent = ""
errorgender.textContent = ""
errorCountry.textContent = ""
erroragree.textContent = ""

// buat tanda semua valid dulu

const valid = true 

// cek nama 

if(nama === '') {
    errorname.textContent = "nama tidak boleh kosong!"
    valid = false
}

if(nama.length < 4) {
    errorname.textContent = "nama tidak boleh kurang dari 4!"
    valid = false

}
// cek email
  if (email === "") {
    errorEmail.textContent = "Email tidak boleh kosong!";
    valid = false;
  }

  // regex validasi email sederhana (tanpa spasi, harus ada @ dan . setelahnya)
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email !== "" && !emailPattern.test(email)) {
    errorEmail.textContent = "Format email tidak valid! (contoh: user@domain.com)";
    valid = false;
  }

  // cek password
  if (password === "") {
    errorPassword.textContent = "Password tidak boleh kosong!";
    valid = false;
  }
  if (password.length < 6) {
    errorPassword.textContent = "Password minimal 6 karakter!";
    valid = false;
  }

  // cek confirm password
  if (confirmPassword === "") {
    errorConfirm.textContent = "Konfirmasi password tidak boleh kosong!";
    valid = false;
  }
  if (password !== confirmPassword && confirmPassword !== "") {
    errorConfirm.textContent = "Password dan konfirmasi tidak sama!";
    valid = false;
  }

  // cek gender
  if (!gender) {
    errorGender.textContent = "Pilih salah satu gender!";
    valid = false;
  }

  // cek country
  if (country === "") {
    errorCountry.textContent = "Pilih country!";
    valid = false;
  }

  // cek agree
  if (!agree) {
    errorAgree.textContent = "Kamu harus menyetujui Terms & Conditions!";
    valid = false;
  }

  // kalo all valid
  if (valid) {
    alert("Form berhasil dikirim!");
    form.reset();
  }
