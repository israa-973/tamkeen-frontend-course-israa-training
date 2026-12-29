const API_BASE_URL = "https://dokkan-back.tamkeen-dev.com";

// Categories
export function getCategories(language = "ar") {
  return fetch(`${API_BASE_URL}/api/categories`, {
    headers: {
      "Accept-Language": language,
    },
  }).then((res) => {
    if (!res.ok) {
      throw new Error(`Failed to load categories: ${res.status}`);
    }

    return res.json();
  });
}

// Stores list
export function getStores(language = "ar") {
  return fetch(`${API_BASE_URL}/api/stores`, {
    headers: {
      "Accept-Language": language,
    },
  }).then((res) => {
    if (!res.ok) {
      throw new Error(`Failed to load stores: ${res.status}`);
    }

    return res.json();
  });
}

export function getProducts(language = "ar") {
  return fetch(`${API_BASE_URL}/api/products`, {
  method: 'GET',
  headers: {
    'Accept-Language': language,
  },
}).then((res) => {
  if (!res.ok) {
    throw new Error(`Failed to load products: ${res.status}`)
  }
  return res.json()
})
}

// One store's details
export function getStoreDetails(slugOrId, language = "ar") {
  return fetch(`${API_BASE_URL}/api/stores/${slugOrId}`, {
    headers: {
      "Accept-Language": language,
    },
  }).then((res) => {
    if (!res.ok) {
      throw new Error(`Failed to load store details: ${res.status}`);
    }

    return res.json();
  });
}

export function getGovernorates(language = "ar") {
  return fetch(`${API_BASE_URL}/api/meta`, {
    headers: {
      "Accept-Language": language,
    },
  }).then((res) => {
    if (!res.ok) {
      throw new Error(`Failed to load governorates: ${res.status}`);
    }

    return res.json();
  });
}