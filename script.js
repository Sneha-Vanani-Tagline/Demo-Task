let search = document.querySelector("#search");
let sort = document.querySelector("#sort");
let form = document.querySelector("#frm");
let fname = document.querySelector("#name");
let email = document.querySelector("#email");
let gender = document.querySelectorAll(".gender");
let checkbx = document.querySelectorAll(".check");
let age = document.querySelector("#age");
let state = document.querySelector("#state");
let city = document.querySelector("#city");
let body = document.querySelector("#tblbody");
let submitBtn = document.querySelector("#submitBtn");
let cancelBtn = document.querySelector("#cancelBtn");
let errContainer = document.querySelector("#error");
let sortIndividual = document.querySelectorAll(".SortIndividual");
let sortName = document.querySelector(".sortName");
let sortEmail = document.querySelector(".sortEmail");
let sortGender = document.querySelector(".sortGender");
let sortHobby = document.querySelector(".sortHobby");
let sortAge = document.querySelector(".sortAge");
let sortState = document.querySelector(".sortState");
let sortCity = document.querySelector(".sortCity");

let editIndex = -1;
let errorA = [];


const Data = [
    ['Akshay', 'a@gmail.com', 'Male', ['Reading'], 25, 'Gujarat', 'Surat', '10:10:00'],
    ['Riya', 'r@gmail.com', 'Female', ['Swimming'], 22, 'Gujarat', 'Rajkot', '10:10:00']
]

const stateData = ['Gujarat', 'Maharastra', 'Rajasthan', 'Karnataka']

const cityData = {
    'Gujarat' : ['Surat', 'Rajkot', 'Ahemdabad', 'Bhavnagar'],
    'Maharastra' : ['Mumbai','Pune', 'Nagpur', 'Nashik'],
    'Rajasthan' : ['Jaipur', 'Udaipur', 'Jodhpur', 'Kota'],
    'Karnataka' : ['Bengaluru', 'mysuru', 'Mangaluru', 'Hubballi']
}



// --------------- load event ----------------
window.addEventListener('load', function() {

    loadState();
    displayData();

    // --------------- Load city Dropdown ----------------
    state.addEventListener('change', loadCity);        //"loadCity()" - writting brackets cuases immediate calls the function


    // --------------- Sort ----------------
    sortName.addEventListener('click', function(event) {
        sortString(Number(0));
    });

    sortEmail.addEventListener('click', function(event) {
        sortString(Number(1));
    });

    sortGender.addEventListener('click', function(event) {
        sortString(2);
    });

    sortHobby.addEventListener('click', function(event) {
        sortString(3);
    });

    sortAge.addEventListener('click', function(event) {
        sortString(4);
    });

    sortState.addEventListener('click', function(event) {
        sortString(5);
    });

    sortCity.addEventListener('click', function(event) {
        sortString(6);
    });

    // --------------- Submit Event----------------
    form.addEventListener('submit', function(event) {
  
        event.preventDefault();

        errorA = [];

        validateForm();

        if (errorA.length > 0) {
            errContainer.classList.remove("d-none");
            errContainer.innerHTML = errorA.map(e => `<div>⚠️ ${e}</div>`).join("");
            return; 
        }

        errContainer.classList.add("d-none");
        errContainer.innerHTML = "";
        
        readForm();
    });
        
    // --------------- Sorting Functionality ----------------
    sort.addEventListener('change', function() {
        if (this.value == 'asc') {
            Data.sort(function(a,b) {
                return a[0].localeCompare(b[0]);
            });
        }
        else if (this.value == 'desc') {
            Data.sort(function(a,b) {
                return b[0].localeCompare(a[0]);
            });
        }
        displayData();
    });

    // --------------- Searching Functionality ----------------
    search.addEventListener('input', function() {
        filterData(this.value.toLowerCase());
    });
});

// --------------- Cancel button ----------------
cancelBtn.addEventListener('click', function(event) {

    event.preventDefault();
    form.reset();
    cancelBtn.classList.add("d-none");
    submitBtn.value = "Submit";
    editIndex = -1;
});

// --------------- Reading Form (Insert / Update) ----------------
function readForm() {
    // console.log('readForm FUnction');
    let arr = [];

    arr[0] = fname.value;
    arr[1] = email.value;
    
    for (let gen of gender) {
        if(gen.checked) {
            arr[2] = gen.value;
        }
    }
    let hobbies = [];
    for (let check of checkbx) {
        if(check.checked) {
            hobbies.push(check.value);
        }
    }
    arr[3] = hobbies;       //becuase hobby can be selected more than one
    arr[4] = Number(age.value);
    arr[5] = state.value;
    arr[6] = city.value;

    let now = new Date();
    arr[7] = `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;
    
    if (editIndex === -1) {
        Data.push(arr);
        console.log("Inserted");
    }
    else {
        sameDataError(arr);
        if (errorA.length > 0) {
            errContainer.classList.remove("d-none");
            errContainer.innerHTML = errorA.map(e => `<div>⚠️ ${e}</div>`).join("");
            return;
        }
      
        errContainer.classList.add("d-none");
        errContainer.innerHTML = "";

        Data[editIndex] = arr;
        editIndex = -1;
        // console.log("Edited");
        submitBtn.value = "Submit";
        cancelBtn.classList.add("d-none");
    }

    displayData();
    clearForm();
}

// --------------- Displaying Data ----------------
function displayData(dataArr = Data) {
    // console.log("display function");
    let html = '';

    for (let [i, val] of dataArr.entries()) {
        // console.log(i);

        html += `
            <tr>
                <td>${val[0]}</td>
                <td>${val[1]}</td>
                <td>${val[2]}</td>
                <td>${val[3]}</td>
                <td>${val[4]}</td>
                <td>${val[5]}</td>
                <td>${val[6]}</td>
                <td>${val[7]}</td>
                <td>
                    <button onclick="editData(${i})" class="btn btn-warning">Edit</button>
                    <button onclick="deleteData(${i})" class="btn btn-danger">Delete</button>
                </td>
            </tr>
        `
    }
    body.innerHTML = html;
}

// --------------- Filling the form Fields with existing Data ----------------
function editData(index) {
    submitBtn.value = "Update";
    cancelBtn.classList.remove("d-none");
    editIndex = index;

    fname.value = Data[index][0];
    email.value = Data[index][1];

    gender.forEach( function(r) {
        // console.log("in loop", r)
        if(r.value === Data[index][2]) {
            r.checked = true;
        }
        // console.log("data refilled in form")
    });

    checkbx.forEach( function(c) {
        if(Data[index][3].includes(c.value)) {              //'includes()' - in the hobby, there may be more than one value 
            c.checked = true;
        }
        else {
            c.checked = false;
        }
    })

    age.value = Data[index][4];
  
    // console.log((Data[index][5]));
    state.value = Data[index][5];
    loadCity();
    city.value = Data[index][6];
}

// --------------- Deleting Data ----------------
function deleteData(index) {
    Data.splice(index, 1);
    displayData();
}

// --------------- Reset Form ----------------
function clearForm() {
    fname.value = "";
    email.value = "";
    
    gender.forEach( function(g) {
        g.checked = false;
    })

    checkbx.forEach( function(c) {
        c.checked = false;
    })

    age.value = "";
    state.value = "";
    city.innerHTML = '<option value="">Select a City</option>';
}

// --------------- State Dropdown load function ----------------
function loadState() {
    // console.log("load state function")
    let html = '<option value="">Select a State</option>';

    for (let s of stateData) {
        html += `<option value="${s}">${s}</option>`;
    }
    state.innerHTML = html;

}

// --------------- City Dropdown load function ----------------
function loadCity() {

    let selectedState = state.value;
    let html = '<option value="">Select a City</option>';

    for (let s of cityData[selectedState]) {
        html += `<option value="${s}">${s}</option>`;
    }
    city.innerHTML = html;
}

// --------------- Check form validation ----------------
function validateForm() {
    

    if(fname.value.trim() === "") {
        errorA.push("Name is required");
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(email.value.trim() === "") {
        errorA.push("Email is required");
    }
    else if (!emailPattern.test(email.value.trim())) {
        errorA.push("Invalid Email");
    }

    let genChecked = false; 
    for (let gen of gender) {
        if(gen.checked) {
            genChecked = true;
        }
    }
    if (!genChecked) {
        errorA.push("Gender is required");
    }

    let cbxChecked = false;
    for (let cbx of checkbx) {
        if (cbx.checked) {
            cbxChecked = true;
            break;
        }
    }
    if(!cbxChecked) {
        errorA.push("Hobby is required");
    }

    let enteredAge = age.value.trim();
    if(enteredAge === "") {
        errorA.push("Age is required.");
    }
    else if(enteredAge < 0 || enteredAge > 100) {
        errorA.push("Enter valid Age (0-100)");
    }

    if(state.value.trim() === "") {
        errorA.push("State is required.");
    }

    if(city.value.trim() === "") {
        errorA.push("City is required.");
    }

}

function sameDataError(arr) {

    let sameData = true;
    for (let [i,val] of Data[editIndex].entries()) {
        
        if (i === 7) {
            break;
        }
        else if(i === 3) {
        
            let originalHobbies = Data[editIndex][3];
            let newHobbies = arr[3];

            if (originalHobbies.length !== newHobbies.length) {
                sameData = false;
                break;
            }
            for (let h of originalHobbies) {
                if (!newHobbies.includes(h)) {
                    sameData = false;
                    break;
                }
            }
        }
        else if (val !== arr[i]) {
            
            sameData = false;
        }
    }

    if (sameData) {
            errorA.push("No changes detected. Please modify data before updating.");
    }
    else {
        errorA.length = 0;
    }
}

// --------------- Search Functionality ----------------
function filterData(query) {        

    let filtered = Data.filter(record =>  
        record[0].toLowerCase().includes(query) 
    );
 
    displayData(filtered);
}

function sortString(index) {

    if (index == 3) {
        Data.sort(function(a,b) {
            return a[index][0].localeCompare(b[index][0]);
        });
    }
    else if (index == 4) {
        Data.sort(function(a,b) {
            return a[index] - b[index];
        })
    }
    else {
        Data.sort(function(a,b) {
            return a[index].localeCompare(b[index]);
        });
    }      
        
    displayData();
}

