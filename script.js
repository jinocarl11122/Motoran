
const motor = document.getElementById("motor");
const paint = document.getElementById("paint");
const mags = document.getElementById("mags");
const total = document.getElementById("total");
const bikeName = document.getElementById("bikeName");
const bikeEmoji = document.getElementById("bikeEmoji");

function calculate() {
  bikeName.textContent = motor.value;

  let price = Number(mags.value);

  document.querySelectorAll(".accessories input:checked")
    .forEach(item => price += Number(item.value));

  total.textContent = "₱" + price.toLocaleString("en-PH");

  bikeEmoji.style.filter =
    `drop-shadow(0 0 18px ${paint.value})`;
}

motor.addEventListener("change", calculate);
paint.addEventListener("input", calculate);
mags.addEventListener("change", calculate);

document.querySelectorAll(".accessories input")
  .forEach(item => item.addEventListener("change", calculate));

function getDesign() {
  return {
    name: motor.value,
    color: paint.value,
    mags: mags.value,
    accessories: [...document.querySelectorAll(
      ".accessories input:checked"
    )].map(item => item.value),
    price: total.textContent
  };
}

function saveDesign() {
  let designs = JSON.parse(
    localStorage.getItem("motoDesigns") || "[]"
  );

  designs.push(getDesign());

  localStorage.setItem(
    "motoDesigns",
    JSON.stringify(designs)
  );

  showDesigns();
  alert("Design Saved Successfully!");
}

function showDesigns() {
  const designs = JSON.parse(
    localStorage.getItem("motoDesigns") || "[]"
  );

  document.getElementById("savedDesigns").innerHTML = "";

  designs.forEach((design, index) => {
    const item = document.createElement("div");
    item.className = "saved-item";

    const title = document.createElement("h3");
    title.textContent = design.name;

    const details = document.createElement("p");
    details.textContent =
      "Color: " + design.color +
      " | Modification: " + design.price;

    const remove = document.createElement("button");
    remove.textContent = "DELETE";
    remove.onclick = () => {
      designs.splice(index, 1);
      localStorage.setItem("motoDesigns",
        JSON.stringify(designs));
      showDesigns();
    };

    item.append(title, details, remove);
    document.getElementById("savedDesigns").append(item);
  });
}

function resetDesign() {
  motor.selectedIndex = 0;
  paint.value = "#ff4500";
  mags.selectedIndex = 0;

  document.querySelectorAll(".accessories input")
    .forEach(item => item.checked = false);

  calculate();
}

calculate();
showDesigns();
