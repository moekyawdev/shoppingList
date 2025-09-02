const inputTag = document.getElementById("itemInput");
const parentDiv = document.querySelector(".parent");

let productId = 0;
const handelChange = (event) => {
  const inputValue = event.target.value;
  const listDiv = document.createElement("div");
  listDiv.classList.add("list-group");
  parentDiv.append(listDiv);
  const spanItem = document.createElement("span");
  listDiv.append(spanItem);
  productId += 1;
  const product = productId.toString() + ". " + inputValue;
  const trashIcon = document.createElement("i");
  trashIcon.classList.add("fi", "fi-sr-trash", "trash-icon");
  spanItem.append(product);
  listDiv.append(spanItem, trashIcon);
  event.target.value = "";
  spanItem.classList.add("span-group-item");

  trashIcon.addEventListener("click", () => {
    listDiv.remove();
  });

  spanItem.addEventListener("click", function () {
    const classExist = spanItem.classList.contains("purchased");
    if (classExist) {
      spanItem.classList.remove("purchased");
    } else {
      spanItem.classList.add("purchased");
    }
  });
};
inputTag.addEventListener("change", handelChange);
