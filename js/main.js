 //grabs current page based of the data-page attribute on the body tag
const currentPage = document.body.dataset.page;
//getting elements
const list = document.getElementById("wish-list");
const form = document.getElementById('form');
const input = document.getElementById('wish');
const update = document.getElementById('last-updated');

let familyJson = null;

function saveFamilyData() {
  const putReq = new XMLHttpRequest();

  putReq.onreadystatechange = () => {
    if (putReq.readyState === XMLHttpRequest.DONE) {
      if (putReq.status >= 200 && putReq.status < 300) {
        renderList();
      } else {
        console.error("Failed to update wish list:", putReq.status, putReq.statusText);
      }
    }
  };

  putReq.open("PUT", "https://api.jsonbin.io/v3/b/6b089db43957a11c13b51d2b", true);
  putReq.setRequestHeader("Content-Type", "application/json");
  putReq.setRequestHeader("X-Master-Key", '$2a$10$JNdkBhvAYyuzv1ByZvLuyODWqm3ErmPO.oUJhCG4EMMHwzrYZeP3K');
  putReq.send(JSON.stringify(familyJson));
}

function renderList() {
  list.innerHTML = "";
  //getting the first level of the JSON
    const members = familyJson.FamilyMembers;
    //if members and currentpage match display the list
    const pageContent = members ? members[currentPage] : undefined;

  if (!Array.isArray(pageContent)) return;

  //loop through array until all list items are displayed
     
     pageContent.forEach((item, index) => {
       const li = document.createElement('li');
       const deleteBtn = document.createElement('button');
       deleteBtn.type = 'button';
       deleteBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M232.7 69.9C237.1 56.8 249.3 48 263.1 48L377 48C390.8 48 403 56.8 407.4 69.9L416 96L512 96C529.7 96 544 110.3 544 128C544 145.7 529.7 160 512 160L128 160C110.3 160 96 145.7 96 128C96 110.3 110.3 96 128 96L224 96L232.7 69.9zM128 208L512 208L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 208zM216 272C202.7 272 192 282.7 192 296L192 488C192 501.3 202.7 512 216 512C229.3 512 240 501.3 240 488L240 296C240 282.7 229.3 272 216 272zM320 272C306.7 272 296 282.7 296 296L296 488C296 501.3 306.7 512 320 512C333.3 512 344 501.3 344 488L344 296C344 282.7 333.3 272 320 272zM424 272C410.7 272 400 282.7 400 296L400 488C400 501.3 410.7 512 424 512C437.3 512 448 501.3 448 488L448 296C448 282.7 437.3 272 424 272z"/></svg>`;
       li.textContent = item;

       deleteBtn.addEventListener("click", () => {
        pageContent.splice(index, 1);
        saveFamilyData();
       })
       
       li.appendChild(deleteBtn);
      list.appendChild(li);
     })
}

let req = new XMLHttpRequest();

req.onreadystatechange = () => {
  if (req.readyState == XMLHttpRequest.DONE) {
   
    //parsing the JSON
    familyJson = JSON.parse(req.responseText)
    console.log(familyJson );
    renderList();
    
    // console.log("currentPage:", currentPage);
    // console.log("avaiable keys:", Object.keys(familyJson));
    // console.log("pageContent:", pageContent[currentPage]);
    
  
    
  }
};

req.open("GET", "https://api.jsonbin.io/v3/b/6b089db43957a11c13b51d2b/latest?meta=false", true);
req.setRequestHeader("X-Master-Key", "$2a$10$JNdkBhvAYyuzv1ByZvLuyODWqm3ErmPO.oUJhCG4EMMHwzrYZeP3K");
req.send();



form.addEventListener('submit', (event) =>{
  event.preventDefault();

  const newItem = input.value.trim();
  if (!newItem || !familyJson?.FamilyMembers) return;

  if (!Array.isArray(familyJson.FamilyMembers[currentPage])) {
    familyJson.FamilyMembers[currentPage] = [];
  }

  familyJson.FamilyMembers[currentPage].push(newItem);

saveFamilyData();
input.value = "";
})
