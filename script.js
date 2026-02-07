// Arrays
let patients = JSON.parse(localStorage.getItem("patients")) || [];
let doctors = JSON.parse(localStorage.getItem("doctors")) || [];
let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
let messages = JSON.parse(localStorage.getItem("messages")) || [];

// Show section
function showSection(sectionId){
  document.querySelectorAll(".section").forEach(s => s.style.display="none");
  document.getElementById(sectionId).style.display="block";
}

// ------------------ PATIENTS ------------------
function addPatient(){
  const name = document.getElementById("patientName").value;
  const age = document.getElementById("patientAge").value;
  const disease = document.getElementById("patientDisease").value;
  const photoInput = document.getElementById("patientPhoto");

  if(!name || !age || !disease) return alert("Fill all fields");

  if(photoInput.files && photoInput.files[0]){
    const reader = new FileReader();
    reader.onload = function(e){
      const photo = e.target.result; // Base64 string
      patients.push({name, age, disease, photo});
      localStorage.setItem("patients", JSON.stringify(patients));
      renderPatients();
    }
    reader.readAsDataURL(photoInput.files[0]);
  } else {
    patients.push({name, age, disease, photo:"assets/patient.png"});
    localStorage.setItem("patients", JSON.stringify(patients));
    renderPatients();
  }

  document.getElementById("patientName").value="";
  document.getElementById("patientAge").value="";
  document.getElementById("patientDisease").value="";
  photoInput.value="";
}
}
}
function renderPatients(){
  const tbody = document.getElementById("patientsTable").querySelector("tbody");
  tbody.innerHTML = "";
  patients.forEach((p,i)=>{
    tbody.innerHTML+=`<tr>
      <td>${i+1}</td>
      <td><img src="${p.photo}"></td>
      <td>${p.name}</td>
      <td>${p.age}</td>
      <td>${p.disease}</td>
      <td><button class="btn-delete" onclick="deletePatient(${i})">Delete</button></td>
    </tr>`;
  });
}
function deletePatient(i){
  patients.splice(i,1);
  localStorage.setItem("patients",JSON.stringify(patients));
  renderPatients();
}

// ------------------ DOCTORS ------------------

  function addDoctor(){
  const name=document.getElementById("doctorName").value;
  const specialty=document.getElementById("doctorSpecialty").value;
  const photoInput=document.getElementById("doctorPhoto");

  if(!name || !specialty) return alert("Fill all fields");

  if(photoInput.files && photoInput.files[0]){
    const reader = new FileReader();
    reader.onload = function(e){
      const photo = e.target.result; // Base64 string
      doctors.push({name, specialty, photo});
      localStorage.setItem("doctors", JSON.stringify(doctors));
      renderDoctors();
    }
    reader.readAsDataURL(photoInput.files[0]);
  } else {
    doctors.push({name, specialty, photo:"assets/doctor.png"});
    localStorage.setItem("doctors", JSON.stringify(doctors));
    renderDoctors();
  }

  document.getElementById("doctorName").value="";
  document.getElementById("doctorSpecialty").value="";
  photoInput.value="";
}
}
}
function renderDoctors(){
  const tbody=document.getElementById("doctorsTable").querySelector("tbody");
  tbody.innerHTML="";
  doctors.forEach((d,i)=>{
    tbody.innerHTML+=`<tr>
      <td>${i+1}</td>
      <td><img src="${d.photo}"></td>
      <td>${d.name}</td>
      <td>${d.specialty}</td>
      <td><button class="btn-delete" onclick="deleteDoctor(${i})">Delete</button></td>
    </tr>`;
  });
  updateAppointmentSelects();
}
function deleteDoctor(i){
  doctors.splice(i,1);
  localStorage.setItem("doctors",JSON.stringify(doctors));
  renderDoctors();
}

// ------------------ APPOINTMENTS ------------------
function updateAppointmentSelects(){
  const patientSelect=document.getElementById("appointmentPatient");
  const doctorSelect=document.getElementById("appointmentDoctor");
  patientSelect.innerHTML="";
  doctorSelect.innerHTML="";
  patients.forEach((p,i)=>patientSelect.innerHTML+=`<option value="${p.name}">${p.name}</option>`);
  doctors.forEach((d,i)=>doctorSelect.innerHTML+=`<option value="${d.name}">${d.name}</option>`);
}
function addAppointment(){
  const patient=document.getElementById("appointmentPatient").value;
  const doctor=document.getElementById("appointmentDoctor").value;
  <td><span class="badge badge-confirmed">${a.date}</span></td>
<td>${a.time}</td>
  localStorage.setItem("appointments",JSON.stringify(appointments));
  renderAppointments();
}
function renderAppointments(){
  const tbody = document.getElementById("appointmentsTable").querySelector("tbody");
  tbody.innerHTML = "";

  appointments.forEach((a, i) => {
    // Find patient and doctor objects
    const patient = patients.find(p => p.name === a.patientName) || {photo: "assets/patient.png"};
    const doctor = doctors.find(d => d.name === a.doctorName) || {photo: "assets/doctor.png"};

    tbody.innerHTML += `<tr>
      <td>${i+1}</td>
      <td>${a.patientName}</td>
      <td><img src="${patient.photo}" style="width:40px; height:40px; border-radius:50%; object-fit:cover;"></td>
      <td>${a.doctorName}</td>
      <td><img src="${doctor.photo}" style="width:40px; height:40px; border-radius:50%; object-fit:cover;"></td>
      <td>${a.date}</td>
      <td>${a.time}</td>
      <td><button class="btn-delete" onclick="deleteAppointment(${i})">Delete</button></td>
    </tr>`;
  });
}
}
function deleteAppointment(i){
  appointments.splice(i,1);
  localStorage.setItem("appointments",JSON.stringify(appointments));
  renderAppointments();
}

// ------------------ CONTACT ------------------
function sendMessage(){
  const name=document.getElementById("contactName").value;
  const email=document.getElementById("contactEmail").value;
  const message=document.getElementById("contactMessage").value;
  if(!name||!email||!message) return alert("Fill all fields");
  messages.push({name,email,message});
  localStorage.setItem("messages",JSON.stringify(messages));
  document.getElementById("contactStatus").innerText="✅ Message sent! Thank you, "+name;
  document.getElementById("contactName").value="";
  document.getElementById("contactEmail").value="";
  document.getElementById("contactMessage").value="";
  renderMessages();
}
function renderMessages(){
  const tbody=document.getElementById("messagesTable").querySelector("tbody");
  tbody.innerHTML="";
  messages.forEach((m,i)=>{
    tbody.innerHTML+=`<tr>
      <td>${i+1}</td>
      <td>${m.name}</td>
      <td>${m.email}</td>
      <td>${m.message}</td>
      <td><button class="btn-delete" onclick="deleteMessage(${i})">Delete</button></td>
    </tr>`;
  });
}
function deleteMessage(i){
  messages.splice(i,1);
  localStorage.setItem("messages",JSON.stringify(messages));
  renderMessages();
}

// Render all on page load
renderPatients();
renderDoctors();
renderAppointments();
renderMessages();
updateAppointmentSelects();
// Sidebar active highlight
document.querySelectorAll('.sidebar ul li').forEach(li => {
  li.addEventListener('click', () => {
    document.querySelectorAll('.sidebar ul li').forEach(i => i.classList.remove('active'));
    li.classList.add('active');
  });
});
// Show default section
showSection("patients");
// Click to highlight a table row
document.querySelectorAll("table tbody").forEach(tbody => {
  tbody.addEventListener("click", e => {
    if(e.target.tagName === "TD"){
      tbody.querySelectorAll("tr").forEach(r => r.classList.remove("selected"));
      e.target.parentElement.classList.add("selected");
    }
  });
});function searchAppointments(){
  const term = document.getElementById("appointmentSearch").value.toLowerCase();
  const rows = document.querySelectorAll("#appointmentsTable tbody tr");
  rows.forEach(row => {
    const patientName = row.children[1].innerText.toLowerCase();
    const doctorName = row.children[3].innerText.toLowerCase();
    const date = row.children[5].innerText.toLowerCase();
    row.style.display = (patientName.includes(term) || doctorName.includes(term) || date.includes(term)) ? "" : "none";
  });
}function exportData(data, filename){
  const csv = [
    Object.keys(data[0]).join(','), // header row
    ...data.map(row => Object.values(row).join(','))
  ].join('\n');

  const blob = new Blob([csv], {type: 'text/csv'});
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}// Export patients
exportData(patients, 'patients.csv');
// Export doctors
exportData(doctors, 'doctors.csv');
function clearAll(){
  if(confirm("Are you sure you want to delete all data?")){
    localStorage.clear();
    patients = [];
    doctors = [];
    appointments = [];
    renderPatients();
    renderDoctors();
    renderAppointments();
    alert("All data cleared!");
  }
}