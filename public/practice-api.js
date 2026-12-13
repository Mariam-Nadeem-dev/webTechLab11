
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

  // Course data for Task 6
  const coursesData = [
    { id: 1, title: "HTML Basics", category: "Web", price: 0, hours: 6 },
    { id: 2, title: "CSS Layouts", category: "Web", price: 1500, hours: 8 },
    { id: 3, title: "JavaScript Starter", category: "Web", price: 2500, hours: 10 },
    { id: 4, title: "Python for Beginners", category: "Programming", price: 2000, hours: 12 },
    { id: 5, title: "Data Analysis", category: "Data", price: 3500, hours: 14 },
    { id: 6, title: "UI Design Basics", category: "Design", price: 1800, hours: 7 }
  ];

  // Campus events data for Task 7
  const eventsData = [
    {
      id: 1,
      title: "Tech Innovation Expo",
      date: "2026-12-20",
      location: "Main Campus",
      description: "Explore new technology projects and student innovations."
    },
    {
      id: 2,
      title: "Programming Workshop",
      date: "2026-12-22",
      location: "Computer Lab",
      description: "A beginner-friendly programming learning session."
    },
    {
      id: 3,
      title: "Sports Day",
      date: "2026-12-25",
      location: "University Ground",
      description: "A fun day of sports and student activities."
    },
    {
      id: 4,
      title: "Career Guidance Seminar",
      date: "2026-12-28",
      location: "Auditorium",
      description: "Learn about career opportunities and professional skills."
    }
  ];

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

    // Return courses
    if (path === "/courses") {
      const category = u.searchParams.get("category");

      const filteredCourses = category
        ? coursesData.filter((course) => course.category === category)
        : coursesData;

      return wait(300).then(() =>
        reply(200, filteredCourses)
      );
    }

    // Return campus events
    if (path === "/events") {
      return wait(500).then(() =>
        reply(200, {
          results: eventsData
        })
      );
    }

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
