const DB = 'hrit_ocean_dodoma_v77';

let notes = JSON.parse(localStorage.getItem(DB + 'notes')) || [];
let students = JSON.parse(localStorage.getItem(DB + 'students')) || [];
let results = JSON.parse(localStorage.getItem(DB + 'results')) || [];
let fees = JSON.parse(localStorage.getItem(DB + 'fees')) || [];
let pdfs = JSON.parse(localStorage.getItem(DB + 'pdfs')) || [];
let staff = JSON.parse(localStorage.getItem(DB + 'staff')) || [];

if(students.length == 0){
    students.push({id:1, name:"Head of Department", user:"admin", email:"admin@hrit.com", pass:"1234", role:"admin", level:"", phone:"255712345678"});
    saveData();
}

function saveData(){
    localStorage.setItem(DB + 'students', JSON.stringify(students));
    localStorage.setItem(DB + 'notes', JSON.stringify(notes));
    localStorage.setItem(DB + 'results', JSON.stringify(results));
    localStorage.setItem(DB + 'fees', JSON.stringify(fees));
    localStorage.setItem(DB + 'pdfs', JSON.stringify(pdfs));
    localStorage.setItem(DB + 'staff', JSON.stringify(staff));
}

function toggleSidebar(){document.getElementById("sidebar").classList.toggle("show");document.getElementById("overlay").classList.toggle("show");}
function togglePass(){let x=document.getElementById("pass");x.type=x.type==="password"?"text":"password";}
function toggleRegPass(){let x=document.getElementById("regPass");x.type=x.type==="password"?"text":"password";}

function loadSidebar(role){
    let menu = document.getElementById("sidebarMenu"); menu.innerHTML="";
    let items = role=="admin"?
    [{i:"📊",t:"Dashboard",p:"admin-dash"},{i:"👥",t:"Students",p:"manage-students"},{i:"👨‍🏫",t:"Staff & Modules",p:"manage-staff"},{i:"📤",t:"Notes",p:"upload-notes"},{i:"📝",t:"Results",p:"upload-results"},{i:"💰",t:"Fees",p:"manage-fees"},{i:"📄",t:"PDF",p:"upload-pdf"},{i:"🚪",t:"Logout",p:"logout"}]
    :
    [{i:"📊",t:"Dashboard",p:"student-dash"},{i:"📥",t:"Notes",p:"download-notes"},{i:"📈",t:"Results",p:"my-results"},{i:"💳",t:"Fees",p:"student-fees"},{i:"👨‍🏫",t:"My Lecturers",p:"my-lecturers"},{i:"📄",t:"PDF",p:"my-pdf"},{i:"🚪",t:"Logout",p:"logout"}];
    items.forEach(item=>{menu.innerHTML += `<a onclick="showPage('${item.p}')">${item.i} ${item.t}</a>`;});
}

function showRegister(){document.getElementById("loginBox").style.display="none";document.getElementById("registerBox").style.display="block";}
function backToLogin(){document.getElementById("registerBox").style.display="none";document.getElementById("loginBox").style.display="block";}

function registerStudent(){
    let s={id:Date.now(),name:regName.value,user:regUser.value,email:regEmail.value,pass:regPass.value,role:"student",level:regLevel.value,phone:regPhone.value};
    if(!s.name||!s.user||!s.email||!s.pass||!s.level||!s.phone){alert("Please fill all fields");return;}
    if(students.find(x=>x.user==s.user)){alert("Username already exists");return;}
    students.push(s);saveData();alert("Account Created Successfully!");backToLogin();
}

function login(){
    let student=students.find(s=>s.user==user.value && s.pass==pass.value);
    if(!student){alert("Invalid Username or Password! \n Admin: admin / 1234");return;}
    localStorage.setItem(DB + 'loggedUser',JSON.stringify(student));
    document.getElementById("loginBox").style.display="none";
    document.getElementById("registerBox").style.display="none";
    document.getElementById("dashboard").style.display="block";
    loadSidebar(student.role);
    showPage(student.role=="admin"? 'admin-dash' : 'student-dash');
}

function logout(){localStorage.removeItem(DB + 'loggedUser');location.reload();}

function showPage(page){
    toggleSidebar();let c=document.getElementById("mainContent"); c.innerHTML="";let user=JSON.parse(localStorage.getItem(DB + 'loggedUser'));if(page=='logout'){logout();return;}

    // ADMIN PAGES
    if(page=='admin-dash'){c.innerHTML=`<h1>📊 Admin Dashboard</h1><div class="card"><h3>Total Students: ${students.filter(s=>s.role=='student').length}</h3><h3>Total Staff: ${staff.length}</h3></div>`;}
    if(page=='manage-students'){let list=students.filter(s=>s.role=='student').map(s=>`<tr><td>${s.name}</td><td>L${s.level}</td><td>${s.phone}</td></tr>`).join('');c.innerHTML=`<h1>👥 Manage Students</h1><div class="card"><table><tr><th>Name</th><th>Level</th><th>Phone</th></tr>${list||'<tr><td colspan=3>No Students</td></tr>'}</table></div>`;}

    // STAFF NA SEMESTER
    if(page=='manage-staff'){let list=staff.map((s,i)=>`<tr><td>${s.name}</td><td>${s.module}</td><td>L${s.level}</td><td>Sem${s.semester}</td><td><button onclick="deleteStaff(${i})" class="btn-red">Delete</button></td></tr>`).join('');c.innerHTML=`<h1>👨‍🏫 Staff & Modules</h1><div class="card"><input id="staffName" placeholder="Lecturer Name"><input id="staffModule" placeholder="Module Name e.g HMIS"><select id="staffLevel"><option value="4">Level 4</option><option value="5">Level 5</option><option value="6">Level 6</option></select><select id="staffSemester"><option value="1">Semester 1</option><option value="2">Semester 2</option></select><button onclick="addStaff()" class="btn-green">Add Staff</button></div><div class="card"><table><tr><th>Name</th><th>Module</th><th>Level</th><th>Semester</th><th>Action</th></tr>${list||'<tr><td colspan=5>No Staff</td></tr>'}</table></div>`;}

    // NOTES NA SEMESTER
    if(page=='upload-notes'){let list=notes.map((n,i)=>`<tr><td>L${n.level}</td><td>Sem${n.semester}</td><td>${n.title}</td><td><a href="${n.link}" target="_blank">Download</a></td></tr>`).join('');c.innerHTML=`<h1>📤 Upload Notes PDF</h1><div class="card"><select id="noteLevel"><option value="4">L4</option><option value="5">L5</option><option value="6">L6</option></select><select id="noteSemester"><option value="1">Sem1</option><option value="2">Sem2</option></select><input id="title" placeholder="Subject"><input type="file" id="noteFile" accept=".pdf"><button onclick="addNote()" class="btn-green">Upload Note</button></div><div class="card"><table><tr><th>Level</th><th>Semester</th><th>Subject</th><th>Link</th></tr>${list||'<tr><td colspan=4>No Notes</td></tr>'}</table></div>`;}

    // RESULTS NA SEMESTER
    if(page=='upload-results'){
        let list=results.map((r,i)=>{let stu=students.find(s=>s.id==r.studentId);return `<tr><td>${stu?stu.name:''}</td><td>L${r.level}</td><td>Sem${r.semester}</td><td>${r.subject}</td><td>${r.a1}/${r.a2}/${r.a3}/${r.c1}/${r.c2}/${r.final}</td></tr>`}).join('');
        c.innerHTML=`<h1>📝 Upload Student Results</h1><div class="card"><select id="resLevel"><option value="4">L4</option><option value="5">L5</option><option value="6">L6</option></select><select id="resSemester"><option value="1">Sem1</option><option value="2">Sem2</option></select><select id="resStudent"></select><input id="resSubject" placeholder="Subject"><input id="a1" type="number" placeholder="Assign1"><input id="a2" type="number" placeholder="Assign2"><input id="a3" type="number" placeholder="Assign3"><input id="c1" type="number" placeholder="CUT1"><input id="c2" type="number" placeholder="CUT2"><input id="final" type="number" placeholder="Final"><button onclick="addResult()" class="btn-green">Save Result</button></div><div class="card"><table><tr><th>Name</th><th>Level</th><th>Sem</th><th>Subject</th><th>Scores A1/A2/A3/C1/C2/F</th></tr>${list||'<tr><td colspan=5>No Results</td></tr>'}</table></div>`;
        loadStudentsByLevel(); document.getElementById('resLevel').onchange = loadStudentsByLevel;
    }

    // FEES NA SEMESTER
    if(page=='manage-fees'){
        let options=students.filter(s=>s.role=='student').map(s=>`<option value="${s.id}">${s.name}</option>`).join('');
        let list=fees.map((f,i)=>{let stu=students.find(s=>s.id==f.studentId);let status = f.balance==0? 'Paid' : 'Unpaid';let color = f.balance==0? 'green' : 'red';return`<tr><td>${stu?stu.name:''}</td><td>L${stu?stu.level:''}</td><td>Sem${f.semester}</td><td>Tsh ${f.totalBilled}</td><td style="color:${color};font-weight:800">Tsh ${f.balance}</td><td style="color:${color};font-weight:800">${status}</td></tr>`}).join('');
        c.innerHTML=`<h1>💰 Manage Fees</h1><div style="display:grid;grid-template-columns:1fr 1fr;gap:20px"><div class="card"><h3>Add Bill / Increase Debt</h3><select id="feeStudent">${options}</select><select id="feeSemester"><option value="1">Sem1</option><option value="2">Sem2</option></select><input id="feeAmount" type="number" placeholder="Amount to Bill e.g 40000"><button onclick="addFee()" class="btn-red">Add Bill</button></div><div class="card"><h3>Receive Payment / Reduce Debt</h3><select id="payStudent">${options}</select><select id="paySemester"><option value="1">Sem1</option><option value="2">Sem2</option></select><input id="payAmount" type="number" placeholder="Amount Paid e.g 10000"><button onclick="payFee()" class="btn-green">Record Payment</button></div></div><div class="card"><table><tr><th>Name</th><th>Level</th><th>Sem</th><th>Total Billed</th><th>Balance</th><th>Status</th></tr>${list||'<tr><td colspan=6>No Fee Records</td></tr>'}</table></div>`;
    }

    // STUDENT PAGES
    if(page=='student-dash'){c.innerHTML=`<h1>👨‍🎓 Welcome ${user.name}</h1><div class="card"><p>Level: ${user.level}</p><p>Department: Health Record and Information Technology</p></div>`;}

    // DOWNLOAD NOTES NA SEMESTER
    if(page=='download-notes'){let myNotes=notes.filter(n=>n.level==user.level);c.innerHTML=`<h1>📥 Level ${user.level} Notes</h1><div class="card">${myNotes.map(n=>`<p><b>Sem${n.semester} - ${n.title}</b> - <a href="${n.link}" target="_blank">Download PDF</a></p>`).join('')||'<p>No Notes Uploaded Yet</p>'}</div>`;}

    // MY RESULTS NA SEMESTER
    if(page=='my-results'){
        let myResults=results.filter(r=>Number(r.studentId)==Number(user.id));
        let list=myResults.map(r=>`<tr><td>Sem${r.semester}</td><td>${r.subject}</td><td>${r.a1}</td><td>${r.a2}</td><td>${r.a3}</td><td>${r.c1}</td><td>${r.c2}</td><td><b>${r.final}</b></td></tr>`).join('');
        c.innerHTML=`<h1>📈 My Results</h1><div class="card"><table><tr><th>Sem</th><th>Subject</th><th>A1</th><th>A2</th><th>A3</th><th>CUT1</th><th>CUT2</th><th>Final</th></tr>${list||'<tr><td colspan=8>No Results Uploaded</td></tr>'}</table></div>`;
    }

    // MY LECTURERS NA SEMESTER
    if(page=='my-lecturers'){
        let myStaff = staff.filter(s=>s.level==user.level);
        let list = myStaff.map(s=>`<tr><td>Sem${s.semester}</td><td>${s.name}</td><td>${s.module}</td></tr>`).join('');
        c.innerHTML=`<h1>👨‍🏫 My Lecturers - Level ${user.level}</h1><div class="card"><p>Hawa ndio walimu wako kwa Semester zote</p><table><tr><th>Semester</th><th>Lecturer Name</th><th>Module</th></tr>${list||'<tr><td colspan=3>No Lecturers Assigned</td></tr>'}</table></div>`;
    }

    // STUDENT FEES NA SEMESTER
    if(page=='student-fees'){
        let myFees=fees.filter(f=>Number(f.studentId)==Number(user.id));
        let total=0; let paid=0;
        myFees.forEach(f=>{total+=Number(f.totalBilled); paid+=Number(f.totalBilled)-Number(f.balance);});
        let balance=total-paid;
        let list=myFees.map(f=>`<tr><td>Sem${f.semester}</td><td>Tsh ${f.totalBilled}</td><td>Tsh ${f.balance}</td><td style="color:${f.balance==0?'green':'red'};font-weight:800">${f.balance==0?'Paid':'Unpaid'}</td></tr>`).join('');
        c.innerHTML=`<h1>💳 My Fee Statement</h1><div class="card" style="display:grid;grid-template-columns:repeat(3,1fr);gap:15px;text-align:center"><div><h3>Total Billed</h3><p style="font-size:22px">Tsh ${total}</p></div><div><h3>Total Paid</h3><p style="font-size:22px;color:green">Tsh ${paid}</p></div><div><h3>Balance</h3><p style="font-size:22px;color:red">Tsh ${balance}</p></div></div><div class="card"><table><tr><th>Semester</th><th>Total Billed</th><th>Balance</th><th>Status</th></tr>${list||'<tr><td colspan=4>No Fee Records</td></tr>'}</table></div>`;
    }
}

// FUNCTIONS
function loadStudentsByLevel(){let level = document.getElementById('resLevel').value;let studentList = students.filter(s=>s.role=='student' && s.level==level);document.getElementById('resStudent').innerHTML = studentList.map(s=>`<option value="${s.id}">${s.name}</option>`).join('')||'<option>No Student</option>';}
function addStaff(){staff.push({name:staffName.value,module:staffModule.value,level:staffLevel.value,semester:staffSemester.value});saveData();alert("Staff Added");showPage('manage-staff');}
function deleteStaff(i){staff.splice(i,1);saveData();showPage('manage-staff');}
function addNote(){let file=document.getElementById('noteFile').files[0];if(!file){alert("Select PDF");return;}notes.push({level:noteLevel.value,semester:noteSemester.value,title:title.value,link:URL.createObjectURL(file)});saveData();alert("Note Uploaded");showPage('upload-notes');}
function addResult(){results.push({level:resLevel.value,semester:resSemester.value,studentId:Number(resStudent.value),subject:resSubject.value,a1:a1.value,a2:a2.value,a3:a3.value,c1:c1.value,c2:c2.value,final:final.value});saveData();alert("Result Saved");showPage('upload-results');}

// SMART FEES FUNCTIONS NA SEMESTER
function addFee(){
    let studentId = Number(feeStudent.value);
    let semester = feeSemester.value;
    let amount = Number(feeAmount.value);
    if(!amount || amount<=0){alert("Enter valid amount");return;}
    let existing = fees.find(f=>f.studentId==studentId && f.semester==semester);

    if(existing){
        existing.balance += amount;
        existing.totalBilled += amount;
    }else{
        fees.push({studentId:studentId, semester:semester, totalBilled:amount, balance:amount, payments:[]});
    }
    saveData();alert("Bill Added for Semester " + semester);showPage('manage-fees');
}
function payFee(){
    let studentId = Number(payStudent.value);
    let semester = paySemester.value;
    let amount = Number(payAmount.value);
    let fee = fees.find(f=>f.studentId==studentId && f.semester==semester);

    if(!fee){alert("Student has no bill for this semester");return;}
    if(!amount || amount<=0){alert("Enter valid amount");return;}
    if(amount > fee.balance){alert("Amount is more than balance: Tsh " + fee.balance);return;}

    fee.balance -= amount;
    fee.payments.push({date:new Date().toLocaleDateString(), amount:amount});
    saveData();alert("Payment Recorded for Sem " + semester + ". New Balance: Tsh " + fee.balance);showPage('manage-fees');
}

// AI BOT