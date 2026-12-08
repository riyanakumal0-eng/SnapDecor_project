// SnapDecor room designer
const roomUpload = document.getElementById("roomUpload");
const roomImage = document.getElementById("roomImage");
const roomPlaceholder = document.getElementById("roomPlaceholder");
const roomColor = document.getElementById("roomColor");
const colourOverlay = document.getElementById("colourOverlay");
const colourValue = document.getElementById("colourValue");
const furnitureContainer = document.getElementById("furnitureContainer");
const saveButton = document.getElementById("saveDesign");
const clearButton = document.getElementById("clearFurniture");
const resetButton = document.getElementById("resetRoom");
const statusMessage = document.getElementById("statusMessage");
const roomCanvas = document.getElementById("roomCanvas");

let furnitureItems = [];
let selectedItemId = null;
let uploadedImageData = "";
let currentDesignId = null;
let dragState = null;

function showMessage(message) {
  statusMessage.textContent = message;
}

function createId() {
  return "item-" + Date.now() + "-" + Math.floor(Math.random() * 10000);
}

function uploadRoom(file) {
  if (!file) return;

  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
  if (!allowedTypes.includes(file.type)) {
    showMessage("Please choose a JPG, PNG, or WEBP image.");
    roomUpload.value = "";
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    showMessage("Image is too large. Please choose an image under 5 MB.");
    roomUpload.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = function (event) {
    uploadedImageData = event.target.result;
    roomImage.onload = function () {
      roomImage.style.display = "block";
      roomPlaceholder.hidden = true;
      showMessage("Room photo uploaded successfully.");
    };
    roomImage.src = uploadedImageData;
  };

  reader.onerror = function () {
    showMessage("Sorry, this image could not be read. Try another one.");
  };

  reader.readAsDataURL(file);
}

function updateColour() {
  colourOverlay.style.backgroundColor = roomColor.value;
  colourValue.textContent = roomColor.value.toUpperCase();
}

function addFurniture(emoji) {
  if (!uploadedImageData) {
    showMessage("Upload a room photo before adding furniture.");
    return;
  }

  const newItem = {
    id: createId(),
    emoji: emoji,
    x: 50 + Math.round((Math.random() * 10) - 5),
    y: 55 + Math.round((Math.random() * 10) - 5)
  };

  furnitureItems.push(newItem);
  selectedItemId = newItem.id;
  renderFurniture();
  showMessage("Furniture added. Drag it to move it.");
}

function renderFurniture() {
  furnitureContainer.innerHTML = "";

  furnitureItems.forEach(function (item) {
    const element = document.createElement("div");
    element.className = "furniture-item";
    element.textContent = item.emoji;
    element.dataset.id = item.id;
    element.style.left = item.x + "%";
    element.style.top = item.y + "%";
    element.setAttribute("role", "button");
    element.setAttribute("aria-label", "Move or select furniture");

    if (item.id === selectedItemId) {
      element.classList.add("selected");
    }

    element.addEventListener("pointerdown", function (event) {
      event.preventDefault();
      selectedItemId = item.id;
      renderSelection();
      dragState = {
        id: item.id,
        pointerId: event.pointerId
      };
      element.setPointerCapture(event.pointerId);
    });

    element.addEventListener("pointermove", function (event) {
      if (!dragState || dragState.id !== item.id || dragState.pointerId !== event.pointerId) return;

      const bounds = roomCanvas.getBoundingClientRect();
      const x = ((event.clientX - bounds.left) / bounds.width) * 100;
      const y = ((event.clientY - bounds.top) / bounds.height) * 100;

      item.x = Math.max(4, Math.min(96, x));
      item.y = Math.max(5, Math.min(95, y));

      element.style.left = item.x + "%";
      element.style.top = item.y + "%";
    });

    function stopDragging(event) {
      if (dragState && dragState.id === item.id) {
        dragState = null;
      }
    }

    element.addEventListener("pointerup", stopDragging);
    element.addEventListener("pointercancel", stopDragging);
    furnitureContainer.appendChild(element);
  });
}

function renderSelection() {
  document.querySelectorAll(".furniture-item").forEach(function (element) {
    element.classList.toggle("selected", element.dataset.id === selectedItemId);
  });
}

function clearFurniture() {
  furnitureItems = [];
  selectedItemId = null;
  renderFurniture();
  showMessage("Furniture cleared.");
}

function resetRoom() {
  if (!confirm("Reset the room and remove the current photo and furniture?")) return;

  uploadedImageData = "";
  furnitureItems = [];
  selectedItemId = null;
  currentDesignId = null;
  roomUpload.value = "";
  roomImage.removeAttribute("src");
  roomImage.style.display = "none";
  roomPlaceholder.hidden = false;
  roomColor.value = "#d9c4ad";
  updateColour();
  renderFurniture();
  showMessage("Room has been reset.");
}

function saveCurrentDesign() {
  if (!uploadedImageData) {
    showMessage("Please upload a room photo before saving.");
    return;
  }

  const designName = prompt("Give your room design a name:", "My Dream Room");
  if (designName === null) return;

  const cleanName = designName.trim();
  if (!cleanName) {
    showMessage("Please enter a name for your design.");
    return;
  }

  const design = {
    id: currentDesignId || createId(),
    name: cleanName,
    image: uploadedImageData,
    colour: roomColor.value,
    items: furnitureItems,
    createdAt: new Date().toISOString()
  };

  try {
    updateSavedDesign(design);
    currentDesignId = design.id;
    showMessage("Design saved! Open My Designs to view it.");
  } catch (error) {
    console.error(error);
    showMessage("Storage is full. Try a smaller room image.");
  }
}

function loadDesignForEditing() {
  const editId = localStorage.getItem("snapdecor_edit_id");
  if (!editId) return;

  const design = getSavedDesigns().find(function (item) {
    return item.id === editId;
  });

  localStorage.removeItem("snapdecor_edit_id");
  if (!design) return;

  currentDesignId = design.id;
  uploadedImageData = design.image;
  roomImage.onload = function () {
    roomImage.style.display = "block";
    roomPlaceholder.hidden = true;
  };
  roomImage.src = design.image;
  roomColor.value = design.colour || "#d9c4ad";
  furnitureItems = Array.isArray(design.items) ? design.items.map(function (item) {
    return { ...item };
  }) : [];
  updateColour();
  renderFurniture();
  showMessage("Saved design loaded. You can edit it now.");
}

roomUpload.addEventListener("change", function () {
  uploadRoom(this.files[0]);
});

roomColor.addEventListener("input", updateColour);

document.querySelectorAll(".furniture-btn").forEach(function (button) {
  button.addEventListener("click", function () {
    addFurniture(this.dataset.furniture);
  });
});

clearButton.addEventListener("click", clearFurniture);
resetButton.addEventListener("click", resetRoom);
saveButton.addEventListener("click", saveCurrentDesign);

document.addEventListener("keydown", function (event) {
  if ((event.key === "Delete" || event.key === "Backspace") && selectedItemId) {
    furnitureItems = furnitureItems.filter(function (item) {
      return item.id !== selectedItemId;
    });
    selectedItemId = null;
    renderFurniture();
    showMessage("Selected furniture removed.");
  }
});

updateColour();
loadDesignForEditing();
