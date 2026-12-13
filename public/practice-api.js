
// practice-api.js (Bake Box practice server)

(function () {
  const realFetch = window.fetch.bind(window);

  const wait = (ms) =>
    new Promise((resolve) => setTimeout(resolve, ms));

  function reply(status, body) {
    return {
      ok: status >= 200 && status < 300,
      status: status,
      json: () =>
        wait(30).then(() =>
          JSON.parse(JSON.stringify(body))
        )
    };
  }

  // Load bakery products from products.json
  const productsData = realFetch("/products.json")
    .then((res) => {
      if (!res.ok) {
        throw new Error("Products data not found");
      }

      return res.json();
    });

  window.fetch = function (url, options) {
    const u = new URL(url, window.location.href);

    // Simulate an offline server
    if (u.hostname === "offline.gutech.example") {
      return wait(400).then(() => {
        throw new TypeError("Failed to fetch");
      });
    }

    // Other URLs use normal fetch
    if (u.hostname !== "api.gutech.example") {
      return realFetch(url, options);
    }

    const path = u.pathname.replace(/\/$/, "");

    // Simulate a server error
    if (path === "/broken") {
      return wait(300).then(() =>
        reply(500, {
          error: "Server error"
        })
      );
    }

    // Return bakery products
    if (path === "/products") {
      const search = u.searchParams
        .get("search")
        ?.toLowerCase()
        .trim() || "";

      return wait(300)
        .then(() => productsData)
        .then((products) => {
          const filteredProducts = products.filter((product) =>
            product.name.toLowerCase().includes(search)
          );

          return reply(200, filteredProducts);
        })
        .catch(() =>
          reply(500, {
            error: "Products data could not be loaded"
          })
        );
    }

    // Return an empty list for testing
    if (path === "/empty") {
      return wait(300).then(() =>
        reply(200, [])
      );
    }

    // Unknown address
    return wait(300).then(() =>
      reply(404, {
        error: "Not found"
      })
    );
  };
})();
