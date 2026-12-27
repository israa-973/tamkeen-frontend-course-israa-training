const STORES_API_URL = "/api/v1/vendors";


export function getStores() {
  return fetch(STORES_API_URL)
    .then((res) => {
      if (!res.ok) {
        throw new Error(`Failed to load stores: ${res.status}`);
      }

      return res.json();
    });
}

export function getStoreDetails(slug) {
  return fetch(`/api/v1/vendors/${slug}`)
    .then((res) => {
      if (!res.ok) {
        throw new Error(`Failed to load store details: ${res.status}`);
      }

      return res.json();
    });
}

