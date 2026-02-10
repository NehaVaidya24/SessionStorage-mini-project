//Session Storage
function storeData() {
  //Access key and key's value
  let getKey = document.getElementById("key").value;

  //Access value and its value
  let getVal = document.getElementById("val").value;

  //Store data
  let storeDatas = sessionStorage.setItem(getKey, getVal);

  //Access Span
  let span = document.getElementById("parent");

  span.innerHTML = "Data Store successfully";
  span.style.color = "white";
  span.style.fontWeight = 600;
  span.style.fontSize = "16px";
  span.style.marginTop = "10px";
}

function retrieveData() {
  //Access val
  let getVal = document.getElementById("val");
  getVal.readOnly = true;

  //Access key and its value
  let getKey = document.getElementById("key").value;

  //Access span
  let span = document.getElementById("parent");

  //Retrieve data
  let retrieveDatas = sessionStorage.getItem(getKey);

  if (retrieveDatas !== null) {
    span.innerHTML = "Data Retrieve " + retrieveDatas;
    span.style.color = "white";
    span.style.fontWeight = 600;
    span.style.fontSize = "16px";
    span.style.marginTop = "10px";
  } else {
    span.innerHTML = "Data not found";
    span.style.color = "red";
    span.style.fontWeight = 600;
    span.style.fontSize = "16px";
    span.style.marginTop = "10px";
  }
}

function removeData() {
  //Access val
  let getVal = document.getElementById("val");
  getVal.readOnly = true;

  //Access key and its value
  let getKey = document.getElementById("key").value;

  //Access span
  let span = document.getElementById("parent");

  if (sessionStorage.getItem(getKey) !== null) {
    sessionStorage.removeItem(getKey);
    span.innerHTML = "Data remove successfully";
    span.style.color = "white";
    span.style.fontWeight = 600;
    span.style.fontSize = "16px";
    span.style.marginTop = "10px";
  } else {
    span.innerHTML = "Data not found";
    span.style.color = "rec";
    span.style.fontWeight = 600;
    span.style.fontSize = "16px";
    span.style.marginTop = "10px";
  }
}

function clearAll() {
  sessionStorage.clearAll();

  document.getElementById("key").value = "";
  document.getElementById("val").value = "";

  let span = document.getElementById("parent");
  span.innerHTML = "Data Cleared";
  span.style.color = "white";
  span.style.fontWeight = 600;
  span.style.fontSize = "16px";
  span.style.marginTop = "10px";
}
