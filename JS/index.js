var inputFuulName = document.getElementById("fullName");
var inputNumber = document.getElementById("phoneNumber");
var inputEmail = document.getElementById("email")
var inputAddress = document.getElementById("address");
var inputSelector = document.getElementById("group");
var inputNotes = document.getElementById("notes");
var inputImage = document.getElementById("photo")
var iconActionStarr = document.getElementById("iconActionStarr")
var iconActionHeart = document.getElementById("iconActionHeart")
var addContacts = document.getElementById("addContacts")
var favoriteCheckbox = document.getElementById("favoriteCheckbox");
var emergencyCheckbox = document.getElementById("emergencyCheckbox");
var displayFovarite = document.getElementById('displayFovarite');
var searchContacts = document.getElementById('searchContacts')
var contcatsList=[];
var contactFav=[];
var contactEmarg=[]
if (JSON.parse(localStorage.getItem('contact')) ) {
    contcatsList = JSON.parse(localStorage.getItem('contact'));
    getFav();
    getEmarg();
    didplayContact();
    updateTotalContacts();
    updateTotalFavorit();
    updateTotalEmergancy();
    console.log(contcatsList);
    console.log(contactFav);
    console.log(contactEmarg);
}
function addContact(){
    if(validatName(),validatNumber(),validatEmail()){

        var contacts = {
        name:inputFuulName.value,
        number:inputNumber.value,
        email:inputEmail.value,
        address:inputAddress.value,
        Selectior:inputSelector.value,
        notes:inputNotes.value,
        image:`Images/${inputImage.files[0].name}`,
        favorite: favoriteCheckbox.checked,
        emargency:emergencyCheckbox.checked
    }
    contcatsList.push(contacts)
    getFav()
    getEmarg()
    didplayContact();
     clearInputs();
     updateTotalContacts()
     updateTotalEmergancy()
     updateTotalFavorit()
    localStorage.setItem('contact',JSON.stringify(contcatsList))
   
    console.log(contcatsList);
    Swal.fire({
    position: "top-end",
    icon: "success",
    title: "Added",
    showConfirmButton: false,
    timer: 1500
    });

    }

    
}
    function didplayContact(){
        var box = '';
        for(var i=0; i<contcatsList.length;i++){
            box+=`
            <div class="col-md-6">
                                        <div class="ineer border rounded-4  my-contact">
                                            <div class="info d-flex p-3">
                                                <div id="actionIcon" class="image-info align-self-center position-relative">
                                                    <img src="${contcatsList[i].image}" class="w-100 rounded-2" alt="">
                                                    ${contcatsList[i].favorite?`<span id="actionStar" class="image-icon-1  position-absolute rounded-circle"><i class=" fa-solid fa-star"></i></span>`:``}
                                                    ${contcatsList[i].emargency?`<span class="image-icon-2 position-absolute rounded-circle "><i class="rounded-circle fa-solid fa-heart-pulse"></i></span>`:``}
                                                    
                                                </div>
                                                <div class="name ms-3">
                                                    <h3 class="mb-1 h5 ms-2">${contcatsList[i].name}</h3>
                                                    <span class="ms-1 text-secondary fs-6"><i class="p-2 rounded-2 fa-solid fa-phone"></i> 01124008315</span>
                                                </div>
                                            </div>
                                            <div class="info-2 p-3">
                                                <div class="email d-flex mt-2">
                                                    <div class="icon-email">
                                                        <span><i class="p-2 rounded-2 fa-solid fa-envelope"></i></span>
                                                    </div>
                                                    <div class="text-email ms-3">
                                                        <p class="fs-6 lead">${contcatsList[i].email}</p>
                                                    </div>
                                                </div>
                                                <div class="location d-flex mt-1">
                                                    <div class="icon-location">
                                                        <span><i class="p-2 rounded-2 fa-solid fa-location-dot"></i></span>
                                                    </div>
                                                    <div class="text-email ms-3">
                                                        <p class="fs-6 lead">${contcatsList[i].address}</p>
                                                    </div>
                                                </div>
                                                <div class="group mt-1">
                                                    <span class="rounded-2 p-1 px-2">${contcatsList[i].Selectior}</span>
                                                </div>
                                            </div>
                                            <div class="actions mt-2 d-flex justify-content-between">
                                                <div class="actions-1 p-2">
                                                    <span class="me-3 action-icon-1"><i class="rounded-2 p-2 fa-solid fa-phone"></i></span>
                                                    <span class="action-icon"><i class="p-2 rounded-2 fa-solid fa-envelope"></i></span>
                                                </div>
                                                <div class="actions-2 me-2 align-self-center">
                                                ${contcatsList[i].favorite? `<span onclick='actionFav(${i})' class=" star"><i style="color:yellow;" class="p-2 rounded-2 fa-solid fa-star"></i></span>`: `<span onclick='actionFav(${i})' class=" star"><i class="p-2 rounded-2 fa-regular fa-star"></i></span>`}
                                                ${contcatsList[i].emargency? `<span onclick="actionEmarg(${i})" class="mx-3  hart"><i style="color:red;" class="p-2 rounded-2 fa-solid fa-heart"></i></span>`: `<span onclick="actionEmarg(${i})" class="mx-3  hart"><i class="p-2 rounded-2 fa-regular fa-heart"></i></span>`}
                                                    
                                                    
                                                    <span  onclick='setUpdateContact(${i})' data-bs-toggle="modal" data-bs-target="#myModal" class=" pen"><i class="p-2 rounded-2 fa-solid fa-pen"></i></span>
                                                    <span onclick="deleteContact()" class="mx-3  trach"><i class="p-2 rounded-2 fa-solid fa-trash"></i></span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
            
            `
        }
        document.getElementById('rowDate').innerHTML = box ;
        
    }
function getFav(){
    contactFav=[]
    for(var i=0;i<contcatsList.length;i++){
        if(contcatsList[i].favorite){
            contactFav.push(contcatsList[i])
        }
    }
    box='';
    for(var i=0;i<contactFav.length;i++){
        box+=`
        <div class="fav-info p-2 d-flex justify-content-between">
                                <div class="fav-imag d-flex" >
                                    <img src="Images/avatar-2.jpg" class="w-100 rounded-3" alt="">
                                    <div class="num ms-2">
                                    <h5 class="mb-0 h6 fw-bold">${contactFav[i].name}</h5>
                                    <p class="mb-0  fw-medium">${contactFav[i].number}</p>
                                    </div>
                                </div>
                                <div class="contant-icon align-self-center me-2">
                                <span><i class="p-2 rounded-2 fa-solid fa-phone"></i></span>
                            </div>
                            </div>
        `
    }
    document.getElementById('my').innerHTML= box;
}
function getEmarg(){
    contactEmarg=[]
    for(var i=0;i<contcatsList.length;i++){
        if(contcatsList[i].emargency){
            contactEmarg.push(contcatsList[i])
        }
    }
    box='';
    for(var i=0;i<contactEmarg.length;i++){
        box+=`
        <div class="fav-info-2 p-2 d-flex justify-content-between">
                                <div class="fav-imag d-flex" >
                                    <img src="Images/avatar-2.jpg" class="w-100 rounded-3" alt="">
                                    <div class="num ms-2">
                                    <h5 class="mb-0 h6 fw-bold">${contactEmarg[i].name}</h5>
                                    <p class="mb-0  fw-medium">${contactEmarg[i].number}</p>
                                    </div>
                                </div>
                                <div class="contant-icon-2 align-self-center me-2">
                                <span><i class="p-2 rounded-2 fa-solid fa-phone"></i></span>
                            </div>
                            </div>
        `
    }
    document.getElementById('emarg').innerHTML = box;
}
function actionFav(index){
contcatsList[index].favorite=!contcatsList[index].favorite
    getFav()
    didplayContact();
    localStorage.setItem('contact',JSON.stringify(contcatsList))
}

function actionEmarg(index){
contcatsList[index].emargency=!contcatsList[index].emargency
    getEmarg()
    didplayContact();
    localStorage.setItem('contact',JSON.stringify(contcatsList))
}
function deleteContact(indexDelete){
    Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!"
    }).then((result) => {
    if (result.isConfirmed) {
        Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success"
        });
    }
    });
contcatsList.splice(indexDelete,1)
didplayContact()
updateTotalContacts()
updateTotalEmergancy()
updateTotalFavorit()
localStorage.setItem('contact',JSON.stringify(contcatsList))

}
function clearInputs(){
    inputFuulName.value = null;
    inputNumber.value = null;
    inputEmail.value = null;
    inputAddress.value = null;
    inputSelector.value = null;
    inputNotes.value = null;
    favoriteCheckbox.checked = false; 
    emergencyCheckbox.checked = false; 
}
function searchContact(searchIndex){
    var searchContacts = document.getElementById("searchContacts")
    searchIndex = searchContacts.value;
    box = "";
    for(var i=0; i<contcatsList.length;i++){
        if(contcatsList[i].name.toLowerCase().includes(searchIndex.toLowerCase()) == true){
            box+=`
            <div class="col-md-6">
                                        <div class="ineer border rounded-4  my-contact">
                                            <div class="info d-flex p-3">
                                                <div id="actionIcon" class="image-info align-self-center position-relative">
                                                    <img src="${contcatsList[i].image}" class="w-100 rounded-2" alt="">
                                                    ${contcatsList[i].favorite?`<span id="actionStar" class="image-icon-1  position-absolute rounded-circle"><i class=" fa-solid fa-star"></i></span>`:``}
                                                    ${contcatsList[i].emargency?`<span class="image-icon-2 position-absolute rounded-circle "><i class="rounded-circle fa-solid fa-heart-pulse"></i></span>`:``}
                                                    
                                                </div>
                                                <div class="name ms-3">
                                                    <h3 class="mb-1 h5 ms-2">${contcatsList[i].name}</h3>
                                                    <span class="ms-1 text-secondary fs-6"><i class="p-2 rounded-2 fa-solid fa-phone"></i> 01124008315</span>
                                                </div>
                                            </div>
                                            <div class="info-2 p-3">
                                                <div class="email d-flex mt-2">
                                                    <div class="icon-email">
                                                        <span><i class="p-2 rounded-2 fa-solid fa-envelope"></i></span>
                                                    </div>
                                                    <div class="text-email ms-3">
                                                        <p class="fs-6 lead">${contcatsList[i].email}</p>
                                                    </div>
                                                </div>
                                                <div class="location d-flex mt-1">
                                                    <div class="icon-location">
                                                        <span><i class="p-2 rounded-2 fa-solid fa-location-dot"></i></span>
                                                    </div>
                                                    <div class="text-email ms-3">
                                                        <p class="fs-6 lead">${contcatsList[i].address}</p>
                                                    </div>
                                                </div>
                                                <div class="group mt-1">
                                                    <span class="rounded-2 p-1 px-2">${contcatsList[i].Selectior}</span>
                                                </div>
                                            </div>
                                            <div class="actions mt-2 d-flex justify-content-between">
                                                <div class="actions-1 p-2">
                                                    <span class="me-3 action-icon-1"><i class="rounded-2 p-2 fa-solid fa-phone"></i></span>
                                                    <span class="action-icon"><i class="p-2 rounded-2 fa-solid fa-envelope"></i></span>
                                                </div>
                                                <div class="actions-2 me-2 align-self-center">
                                                ${contcatsList[i].favorite? `<span onclick='actionFav(${i})' class=" star"><i style="color:yellow;" class="p-2 rounded-2 fa-solid fa-star"></i></span>`: `<span onclick='actionFav(${i})' class=" star"><i class="p-2 rounded-2 fa-regular fa-star"></i></span>`}
                                                ${contcatsList[i].emargency? `<span onclick="actionEmarg(${i})" class="mx-3  hart"><i style="color:red;" class="p-2 rounded-2 fa-solid fa-heart"></i></span>`: `<span onclick="actionEmarg(${i})" class="mx-3  hart"><i class="p-2 rounded-2 fa-regular fa-heart"></i></span>`}
                                                    
                                                    
                                                    <span  onclick='setUpdateContact(${i})' data-bs-toggle="modal" data-bs-target="#myModal" class=" pen"><i class="p-2 rounded-2 fa-solid fa-pen"></i></span>
                                                    <span onclick="deleteContact()" class="mx-3  trach"><i class="p-2 rounded-2 fa-solid fa-trash"></i></span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
            `;
        }
    }
    document.getElementById("rowDate").innerHTML = box
}

function setUpdateContact(index){
    updateIndex = index;   // ⭐ مهم جدًا

    var btnUpdate = document.getElementById("btnUpdate");
    var btnAdd = document.getElementById("btnAdd");

    inputFuulName.value = contcatsList[index].name;
    inputNumber.value = contcatsList[index].number;
    inputEmail.value = contcatsList[index].email;
    inputAddress.value = contcatsList[index].address;
    inputSelector.value = contcatsList[index].Selectior;
    inputNotes.value = contcatsList[index].notes;
    favoriteCheckbox.checked = contcatsList[index].favorite;
    emergencyCheckbox.checked = contcatsList[index].emargency;

    btnUpdate.classList.remove('d-none');
    btnAdd.classList.add('d-none');
}

function updateContact(){
    contcatsList[updateIndex].name = inputFuulName.value;
    contcatsList[updateIndex].number = inputNumber.value;
    contcatsList[updateIndex].email = inputEmail.value;
    contcatsList[updateIndex].address = inputAddress.value;
    contcatsList[updateIndex].Selectior = inputSelector.value;
    contcatsList[updateIndex].notes = inputNotes.value;
    contcatsList[updateIndex].favorite = favoriteCheckbox.checked;
    contcatsList[updateIndex].emargency = emergencyCheckbox.checked;

    localStorage.setItem('contact', JSON.stringify(contcatsList));
    didplayContact();
    Swal.fire({
    title: "Updated",
    icon: "success",
    draggable: true
    });
}
function updateTotalContacts(){
    document.getElementById('totalContacts').innerHTML = contcatsList.length;
}
function updateTotalFavorit(){
    document.getElementById('totalFavorit').innerHTML = contactFav.length;
}
function updateTotalEmergancy(){
    document.getElementById('totalEmergency').innerHTML = contactEmarg.length;
}
function validatName(){
    var validatName = inputFuulName.value;
    var errorName =document.getElementById("errorName");
    var regex = /^[A-Za-z][A-Za-z ]{3,12}[0-9]{0,5}$/;
    // console.log(regex.test(validatName));
    
    if(regex.test(validatName)){
        inputFuulName.classList.add('is-valid');    
        inputFuulName.classList.remove('is-invalid');
        errorName.classList.add('d-none');
        return true;
    }else{
        inputFuulName.classList.add('is-invalid');
        inputFuulName.classList.remove('is-valid');
        errorName.classList.remove('d-none');
        return false;
    }
}
function validatNumber(){
    var validatNumber = inputNumber.value;
    var errorNumber =document.getElementById("errorNumber");
    var regex = /^01[0125][0-9]{8}$/;
    // console.log(regex.test(validatNumber));
    
    if(regex.test(validatNumber)){
        inputNumber.classList.add('is-valid');    
        inputNumber.classList.remove('is-invalid');
        errorNumber.classList.add('d-none');
        return true;
    }else{
        inputNumber.classList.add('is-invalid');
        inputNumber.classList.remove('is-valid');
        errorNumber.classList.remove('d-none');
        return false;
    }
}
function validatEmail(){
    var validatEmail = inputEmail.value;
    var errorEmail =document.getElementById("errorEmail");
    var regex = /^[a-zA-Z0-9]+(\.[a-zA-Z0-9]+)*@gmail\.com$/;
    // console.log(regex.test(validatEmail));
    
    if(regex.test(validatEmail)){
        inputEmail.classList.add('is-valid');    
        inputEmail.classList.remove('is-invalid');
        errorEmail.classList.add('d-none');
        return true;
    }else{
        inputEmail.classList.add('is-invalid');
        inputEmail.classList.remove('is-valid');
        errorEmail.classList.remove('d-none');
        return false;
    }
}
