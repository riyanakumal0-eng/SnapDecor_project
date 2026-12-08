// Shared LocalStorage functions for SnapDecor.
const SNAPDECOR_STORAGE_KEY = "snapdecor_saved_designs";

function getSavedDesigns() {
  try {
    return JSON.parse(localStorage.getItem(SNAPDECOR_STORAGE_KEY)) || [];
  } catch (error) {
    console.error("Could not read saved designs:", error);
    return [];
  }
}

function saveDesignToStorage(design) {
  const designs = getSavedDesigns();
  designs.unshift(design);
  localStorage.setItem(SNAPDECOR_STORAGE_KEY, JSON.stringify(designs));
}

function updateSavedDesign(design) {
  const designs = getSavedDesigns();
  const index = designs.findIndex(function (item) {
    return item.id === design.id;
  });

  if (index === -1) {
    designs.unshift(design);
  } else {
    designs[index] = design;
  }

  localStorage.setItem(SNAPDECOR_STORAGE_KEY, JSON.stringify(designs));
}

function deleteSavedDesign(id) {
  const remainingDesigns = getSavedDesigns().filter(function (design) {
    return design.id !== id;
  });
  localStorage.setItem(SNAPDECOR_STORAGE_KEY, JSON.stringify(remainingDesigns));
}
