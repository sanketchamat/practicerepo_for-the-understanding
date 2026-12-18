"use strict";

const curatedBooks = [
  { id: "garden-small-beginnings", title: "The Garden of Small Beginnings", author: "Abbi Waxman", category: "Fiction", price: 18.5, tag: "Staff pick", image: "photo-1474932430478-367dbb6832c1", description: "A warm, witty story about starting over, finding your people, and learning that even the smallest beginnings can bloom into something lovely.", pages: 320 },
  { id: "field-guide-lost", title: "A Field Guide to Getting Lost", author: "Rebecca Solnit", category: "Non-fiction", price: 16, tag: "Bestseller", image: "photo-1470252649378-9c29740c9fa8", description: "An evocative collection of essays about uncertainty, wonder, and the unexpected discoveries waiting just beyond the familiar.", pages: 224 },
  { id: "book-delights", title: "The Book of Delights", author: "Ross Gay", category: "Poetry", price: 14.5, tag: "Reader favorite", image: "photo-1470770841072-f978cf4d019e", description: "A year of short, generous essays that notice the small joys hiding in plain sight and invite us all to pay closer attention.", pages: 288 },
  { id: "tomorrow-tomorrow", title: "Tomorrow, and Tomorrow, and Tomorrow", author: "Gabrielle Zevin", category: "Fiction", price: 19, tag: "Bestseller", image: "photo-1519682337058-a94d519337bc", description: "A beautifully observed novel about friendship, creativity, and the games we play in life and in love.", pages: 416 },
  { id: "braiding-sweetgrass", title: "Braiding Sweetgrass", author: "Robin Wall Kimmerer", category: "Non-fiction", price: 17, tag: "Staff pick", image: "photo-1441974231531-c6227db76b6e", description: "A botanist and member of the Citizen Potawatomi Nation explores the reciprocal relationship between people and the living world.", pages: 408 },
  { id: "devotions", title: "Devotions", author: "Mary Oliver", category: "Poetry", price: 15, tag: "Beloved", image: "photo-1470252649378-9c29740c9fa8", description: "A generous gathering from a lifetime of poems by one of the most beloved observers of the natural world.", pages: 480 },
  { id: "midnight-library", title: "The Midnight Library", author: "Matt Haig", category: "Fiction", price: 16.5, tag: "Bestseller", image: "photo-1518837695005-2083093ee35b", description: "Between life and death there is a library, and within that library every book offers a chance to try another life.", pages: 304 },
  { id: "how-to-do-nothing", title: "How to Do Nothing", author: "Jenny Odell", category: "Non-fiction", price: 18, tag: "Staff pick", image: "photo-1448375240586-882707db888b", description: "A timely invitation to reclaim our attention from the attention economy and reconnect with the people and places around us.", pages: 256 }
];
if (!Array.isArray(window.FOLIO_BOOK_CATALOG) || window.FOLIO_BOOK_CATALOG.length !== 1000) {
  throw new Error("The 1,000-title book catalog failed to load.");
}
const books = curatedBooks.concat(window.FOLIO_BOOK_CATALOG);
const BOOKS_PER_PAGE = 24;
let visibleBooksLimit = BOOKS_PER_PAGE;
const pages = [
  { title: "Our story", url: "about.html", keywords: "about us independent bookshop history booksellers" },
  { title: "Bookshop & services", url: "services.html", keywords: "services shop books fiction poetry gifts book club recommendations" },
  { title: "The Folio & Fern feeling", url: "features.html", keywords: "features curation thoughtful packaging planet reader details" },
  { title: "Gallery", url: "gallery.html", keywords: "gallery photographs pictures bookshop reading" },
  { title: "Contact the booksellers", url: "contact.html", keywords: "contact email message help recommendation" },
  { title: "Reading list", url: "wishlist.html", keywords: "wishlist favorites saved books reading list" }
];
const photos = [
  { id: "quiet-corners", title: "Quiet corners", label: "Our happy place", image: "photo-1507842217343-583bb7270b66", alt: "A wall of books in a quiet independent bookshop", text: "There’s always a quiet corner waiting here. Take a breath, pick a book, and let the rest of the day slow down." },
  { id: "slow-mornings", title: "Slow mornings", label: "A reader's ritual", image: "photo-1512820790803-83ca734da794", alt: "A book and a warm drink for a slow morning", text: "The best mornings make room for a warm cup, a favorite chair, and just one more chapter." },
  { id: "one-more-chapter", title: "One more chapter", label: "Lost in a story", image: "photo-1519682337058-a94d519337bc", alt: "A favorite book open to a quiet chapter", text: "You know the feeling: you promise yourself one more page, and suddenly the evening has disappeared." },
  { id: "green-escapes", title: "Green escapes", label: "Out in the world", image: "photo-1448375240586-882707db888b", alt: "A peaceful green woodland reading escape", text: "Sometimes the perfect reading spot is a little further from home, under a canopy of green." },
  { id: "pages-and-pens", title: "Pages & pens", label: "Little inspirations", image: "photo-1455390582262-044cdead277a", alt: "A well-used notebook and pen beside a book", text: "A margin note, a favorite line, a thought to come back to. Reading is its own kind of conversation." }
];
const services = {
  "reader-recommendations": { title: "Reader recommendations", kicker: "For your next read", icon: "✦", image: "photo-1456513080510-7bf3a84b82f8", intro: "Not sure what to read next? Tell us what has stayed with you, and a real bookseller will find a few thoughtful matches.", body: "Share a favorite author, the mood you’re after, or even a book you didn’t enjoy. We’ll take it from there. No algorithm, no pressure — just a personal note from one reader to another.", cta: "Ask for a recommendation", subject: "Book recommendation" },
  "thoughtful-gifting": { title: "Thoughtful gifting", kicker: "For someone special", icon: "✿", image: "photo-1512909006721-3d6018887383", intro: "A book can say what a card can’t. We’ll help you find the right story and make the whole gift feel personal.", body: "Tell us a little about who you’re shopping for and what they love. Add our recyclable gift wrap and a handwritten note, and we’ll send your surprise on its way.", cta: "Plan a thoughtful gift", subject: "Thoughtful gifting" },
  "book-club-picks": { title: "Book club picks", kicker: "For reading together", icon: "♡", image: "photo-1519682337058-a94d519337bc", intro: "A great book club read gives everyone something to talk about. Let our booksellers help you find the one for your group.", body: "Tell us how many readers are in your club, what genres you enjoy, and what you’ve read recently. We’ll suggest engaging picks with plenty to discuss.", cta: "Find a book club pick", subject: "Book club picks" }
};
const pageMap = { home: "index.html", about: "about.html", services: "services.html", features: "features.html", gallery: "gallery.html", contact: "contact.html" };
const imageUrl = (id, width = 700) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;
const bookImageUrl = (book, width = 700) => book.coverId ? `https://covers.openlibrary.org/b/id/${book.coverId}-M.jpg?default=false` : imageUrl(book.image, width);
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const money = value => "$" + value.toFixed(2);
const normalizeSearchText = value => String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const storage = {
  get(key) {
    try { return JSON.parse(localStorage.getItem(key) || "null"); } catch (error) { console.warn(`Could not read ${key} from local storage.`, error); return null; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (error) { console.warn(`Could not save ${key} to local storage.`, error); }
  }
};
let motionObserver = null;
const revealSelector = [
  "main .page-hero-content",
  "main .trust-inner",
  "main .section-heading",
  "main .story-grid",
  "main .service-promo-grid",
  "main .values-grid > *",
  "main .service-card",
  "main .feature-card",
  "main .gallery-card",
  "main .contact-aside",
  "main .contact-form",
  "main .detail-layout > *",
  "main .detail-gallery > *",
  "main .book-card",
  "footer .footer-main > *",
  "footer .footer-bottom"
].join(",");

function registerRevealElements(root = document) {
  if (!motionObserver) return;
  root.querySelectorAll(revealSelector).forEach((element, index) => {
    if (element.classList.contains("motion-reveal")) return;
    element.classList.add("motion-reveal");
    element.style.setProperty("--motion-delay", `${(index % 4) * 65}ms`);
    motionObserver.observe(element);
  });
}

function initPageLoader() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const loader = document.createElement("div");
  loader.className = "page-loader";
  loader.setAttribute("aria-hidden", "true");
  loader.innerHTML = '<span class="loader-mark">f.</span><span class="loader-caption">Turning to a new page</span><span class="loader-track"><span></span></span>';
  document.body.append(loader);
  window.setTimeout(() => loader.classList.add("is-done"), 500);
  window.setTimeout(() => loader.remove(), 850);
}

function initMotion() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if ("IntersectionObserver" in window) {
    motionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        motionObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
    registerRevealElements();
  }

  const hero = document.querySelector(".hero");
  if (hero) {
    hero.classList.add("hero-motion");
    hero.querySelectorAll(".hero-copy > *").forEach((element, index) => {
      element.style.setProperty("--hero-order", String(index));
    });
  }

  document.addEventListener("pointerdown", event => {
    const target = event.target.closest(".button, .add-button, .wish-button, .filter-chip");
    if (!target || target.disabled) return;
    const bounds = target.getBoundingClientRect();
    const size = Math.max(bounds.width, bounds.height) * 1.5;
    const ripple = document.createElement("span");
    ripple.className = "interaction-ripple";
    ripple.setAttribute("aria-hidden", "true");
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - bounds.left - size / 2}px`;
    ripple.style.top = `${event.clientY - bounds.top - size / 2}px`;
    target.classList.add("ripple-surface");
    target.append(ripple);
    ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
  });
}

function showToast(message) {
  const toast = document.querySelector(".toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2500);
}

function getCart() {
  const cart = storage.get("folioCart");
  return cart && typeof cart === "object" ? cart : {};
}

function updateCartBadge() {
  const cart = getCart();
  const count = Object.values(cart).reduce((sum, quantity) => sum + (Number(quantity) || 0), 0);
  document.querySelectorAll(".cart-count").forEach(element => { element.textContent = String(count); });
  document.querySelectorAll(".bag-link").forEach(element => {
    element.setAttribute("aria-label", `Shopping bag, ${count} ${count === 1 ? "item" : "items"}`);
  });
}

function getWishlist() {
  const wishlist = storage.get("folioWishlist");
  return Array.isArray(wishlist) ? wishlist : [];
}

function updateWishlistBadge() {
  const count = getWishlist().length;
  document.querySelectorAll(".wishlist-count").forEach(element => { element.textContent = String(count); });
  document.querySelectorAll(".wishlist-link").forEach(element => {
    element.setAttribute("aria-label", `Reading list, ${count} ${count === 1 ? "saved book" : "saved books"}`);
  });
}

function addToCart(book) {
  const cart = getCart();
  cart[book.id] = (Number(cart[book.id]) || 0) + 1;
  storage.set("folioCart", cart);
  updateCartBadge();
  renderCart();
  showToast(`${book.title} added to your bag.`);
}

function renderCart() {
  const itemsRoot = document.getElementById("cart-items");
  const summaryRoot = document.getElementById("cart-summary");
  if (!itemsRoot || !summaryRoot) return;
  const cart = getCart();
  const items = Object.entries(cart)
    .map(([id, quantity]) => ({ book: books.find(item => item.id === id), quantity: Number(quantity) || 0 }))
    .filter(item => item.book && item.quantity > 0);
  if (!items.length) {
    itemsRoot.innerHTML = '<div class="cart-empty"><span class="note-icon">✦</span><h2>Your bag is taking a little break.</h2><p>There are so many good stories waiting on our shelves.</p><a class="button" href="services.html#collection">Find a book <span>→</span></a></div>';
    summaryRoot.innerHTML = "";
    return;
  }
  const subtotal = items.reduce((sum, item) => sum + item.book.price * item.quantity, 0);
  const shipping = subtotal >= 40 ? 0 : 4.95;
  itemsRoot.innerHTML = `<div class="cart-list">${items.map(({ book, quantity }) => `
    <article class="cart-item">
      <a class="cart-item-image" href="book.html?book=${encodeURIComponent(book.id)}"><img src="${bookImageUrl(book, 300)}" data-fallback="${imageUrl(book.image, 300)}" alt="${escapeHtml(book.title)}" loading="lazy"></a>
      <div class="cart-item-info"><span class="book-category">${escapeHtml(book.category)}</span><h2><a href="book.html?book=${encodeURIComponent(book.id)}">${escapeHtml(book.title)}</a></h2><p>by ${escapeHtml(book.author)}</p><button class="cart-remove" type="button" data-cart-remove="${book.id}">Remove</button></div>
      <div class="cart-item-end"><strong>${money(book.price * quantity)}</strong><div class="quantity-control" aria-label="Quantity for ${escapeHtml(book.title)}"><button type="button" data-cart-decrease="${book.id}" aria-label="Decrease quantity">−</button><span>${quantity}</span><button type="button" data-cart-increase="${book.id}" aria-label="Increase quantity">+</button></div></div>
    </article>`).join("")}</div>`;
  summaryRoot.innerHTML = `<h2>Order summary</h2><div class="summary-row"><span>Subtotal</span><strong>${money(subtotal)}</strong></div><div class="summary-row"><span>Shipping</span><strong>${shipping ? money(shipping) : "Free"}</strong></div><p class="shipping-note">${shipping ? `Add ${money(40 - subtotal)} more for free shipping.` : "Your order ships free — enjoy!"}</p><div class="summary-total"><span>Total</span><strong>${money(subtotal + shipping)}</strong></div><a class="button cart-checkout" href="contact.html?subject=Order%20question">Ask about placing an order <span>→</span></a><p class="form-privacy">We’ll help with the next steps personally. Checkout is not enabled on this demo.</p>`;
  itemsRoot.querySelector(".cart-list").addEventListener("click", event => {
    const control = event.target.closest("[data-cart-increase],[data-cart-decrease],[data-cart-remove]");
    if (!control) return;
    const id = control.dataset.cartIncrease || control.dataset.cartDecrease || control.dataset.cartRemove;
    const updatedCart = getCart();
    if (control.hasAttribute("data-cart-remove")) delete updatedCart[id];
    else if (control.hasAttribute("data-cart-increase")) updatedCart[id] = (Number(updatedCart[id]) || 0) + 1;
    else if ((Number(updatedCart[id]) || 0) > 1) updatedCart[id] -= 1;
    else delete updatedCart[id];
    storage.set("folioCart", updatedCart);
    updateCartBadge();
    renderCart();
  });
}

function renderBooks() {
  const grid = document.getElementById("book-grid");
  if (!grid) return;
  const query = normalizeSearchText(document.getElementById("book-search")?.value || "");
  const active = document.querySelector(".filter-chip.active")?.dataset.filter || "all";
  const filtered = books.filter(book => {
    const categoryMatches = active === "all" || (active === "Bestseller" ? book.tag === "Bestseller" : book.category === active);
    return categoryMatches && normalizeSearchText(`${book.title} ${book.author} ${book.category}`).includes(query);
  });
  const sort = document.getElementById("book-sort")?.value || "featured";
  if (sort === "title") filtered.sort((a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: "base" }));
  if (sort === "price-low") filtered.sort((a, b) => a.price - b.price || a.title.localeCompare(b.title));
  if (sort === "price-high") filtered.sort((a, b) => b.price - a.price || a.title.localeCompare(b.title));
  if (sort === "newest") filtered.sort((a, b) => (b.year || 0) - (a.year || 0) || a.title.localeCompare(b.title));
  const count = document.getElementById("catalog-count");
  const loadMore = document.getElementById("load-more");
  const visible = filtered.slice(0, visibleBooksLimit);
  if (count) count.textContent = filtered.length
    ? `Showing ${Math.min(filtered.length, visibleBooksLimit).toLocaleString()} of ${filtered.length.toLocaleString()} books`
    : "No books found";
  if (loadMore) loadMore.hidden = filtered.length <= visible.length;
  if (!filtered.length) {
    grid.innerHTML = '<div class="empty-state">No books found just yet. Try another title, author, or category.</div>';
    return;
  }
  grid.innerHTML = visible.map(book => {
    const liked = getWishlist().includes(book.id);
    return `<article class="book-card">
      <div class="book-cover">
        <a class="book-detail-link" href="book.html?book=${encodeURIComponent(book.id)}" aria-label="View ${escapeHtml(book.title)} details"><img src="${bookImageUrl(book, 650)}" data-fallback="${imageUrl(book.image, 650)}" alt="${escapeHtml(book.title)} — ${escapeHtml(book.author)}" loading="lazy"><span class="book-tag">${escapeHtml(book.tag)}</span><span class="cover-title">${escapeHtml(book.title)}<span class="cover-author">${escapeHtml(book.author)}</span></span></a>
        <button class="wish-button${liked ? " liked" : ""}" data-wish="${book.id}" aria-label="${liked ? "Remove" : "Add"} ${escapeHtml(book.title)} ${liked ? "from" : "to"} wishlist" aria-pressed="${liked}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.7c0 5.2-8.8 10.1-8.8 10.1S3.2 13.9 3.2 8.7A4.7 4.7 0 0 1 12 6.3a4.7 4.7 0 0 1 8.8 2.4Z"/></svg></button>
      </div>
      <div class="book-info"><span class="book-category">${escapeHtml(book.category)}</span><h3><a href="book.html?book=${encodeURIComponent(book.id)}">${escapeHtml(book.title)}</a></h3><div class="book-author">by ${escapeHtml(book.author)}</div><div class="book-bottom"><span class="price">${money(book.price)}</span><button class="add-button" data-add="${book.id}">Add to bag +</button></div></div>
    </article>`;
  }).join("");
  registerRevealElements(grid);
}

function initCatalog() {
  const search = document.getElementById("book-search");
  if (!search) return;
  const tools = search.closest(".shop-tools");
  const sortLabel = document.createElement("label");
  sortLabel.className = "catalog-sort";
  sortLabel.innerHTML = '<span>Sort by</span><select id="book-sort" aria-label="Sort books"><option value="featured">Featured</option><option value="title">Title, A–Z</option><option value="price-low">Price, low to high</option><option value="price-high">Price, high to low</option><option value="newest">Newest first</option></select>';
  tools.append(sortLabel);
  sortLabel.querySelector("select").addEventListener("change", () => {
    visibleBooksLimit = BOOKS_PER_PAGE;
    renderBooks();
  });
  const pagination = document.createElement("div");
  pagination.className = "catalog-pagination";
  pagination.innerHTML = '<p class="catalog-count" id="catalog-count" role="status"></p><button class="button button-outline" id="load-more" type="button" hidden>Load more books <span aria-hidden="true">↓</span></button><small class="catalog-credit">Additional book metadata by <a href="https://openlibrary.org/" target="_blank" rel="noreferrer">Open Library</a>.</small>';
  document.getElementById("book-grid").after(pagination);
  search.addEventListener("input", () => {
    visibleBooksLimit = BOOKS_PER_PAGE;
    renderBooks();
  });
  document.querySelectorAll(".filter-chip").forEach(button => button.addEventListener("click", () => {
    document.querySelector(".filter-chip.active")?.classList.remove("active");
    button.classList.add("active");
    visibleBooksLimit = BOOKS_PER_PAGE;
    renderBooks();
  }));
  const grid = document.getElementById("book-grid");
  grid.addEventListener("click", event => {
    const addButton = event.target.closest("[data-add]");
    if (addButton) {
      const book = books.find(item => item.id === addButton.dataset.add);
      if (book) addToCart(book);
      return;
    }
    const wishButton = event.target.closest("[data-wish]");
    if (wishButton) {
      const wishlist = getWishlist();
      const id = wishButton.dataset.wish;
      const index = wishlist.indexOf(id);
      if (index >= 0) wishlist.splice(index, 1); else wishlist.push(id);
      storage.set("folioWishlist", wishlist);
      updateWishlistBadge();
      const book = books.find(item => item.id === id);
      renderBooks();
      renderWishlist();
      showToast(index >= 0 ? "Removed from your wishlist." : `${book?.title || "Book"} saved to your wishlist.`);
    }
  });
  document.getElementById("load-more")?.addEventListener("click", () => {
    visibleBooksLimit += BOOKS_PER_PAGE;
    renderBooks();
  });
  renderBooks();
}

function renderWishlist() {
  const grid = document.getElementById("wishlist-grid");
  if (!grid) return;
  const savedIds = new Set(getWishlist());
  const savedBooks = books.filter(book => savedIds.has(book.id));
  if (!savedBooks.length) {
    grid.innerHTML = '<div class="empty-state"><h2>Your reading list is waiting for a story.</h2><p>Save books with the heart button and they’ll be kept here.</p><a class="button" href="services.html#collection">Explore the bookshop <span>→</span></a></div>';
    return;
  }
  grid.innerHTML = savedBooks.map(book => `<article class="book-card">
    <div class="book-cover">
      <a class="book-detail-link" href="book.html?book=${encodeURIComponent(book.id)}" aria-label="View ${escapeHtml(book.title)} details"><img src="${bookImageUrl(book, 650)}" data-fallback="${imageUrl(book.image, 650)}" alt="${escapeHtml(book.title)} — ${escapeHtml(book.author)}" loading="lazy"><span class="book-tag">Saved</span><span class="cover-title">${escapeHtml(book.title)}<span class="cover-author">${escapeHtml(book.author)}</span></span></a>
      <button class="wish-button liked" data-remove-wish="${escapeHtml(book.id)}" aria-label="Remove ${escapeHtml(book.title)} from your reading list" aria-pressed="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.7c0 5.2-8.8 10.1-8.8 10.1S3.2 13.9 3.2 8.7A4.7 4.7 0 0 1 12 6.3a4.7 4.7 0 0 1 8.8 2.4Z"/></svg></button>
    </div>
    <div class="book-info"><span class="book-category">${escapeHtml(book.category)}</span><h3><a href="book.html?book=${encodeURIComponent(book.id)}">${escapeHtml(book.title)}</a></h3><div class="book-author">by ${escapeHtml(book.author)}</div><div class="book-bottom"><span class="price">${money(book.price)}</span><button class="add-button" data-wishlist-add="${escapeHtml(book.id)}">Add to bag +</button></div></div>
  </article>`).join("");
  registerRevealElements(grid);
}

function initWishlist() {
  const grid = document.getElementById("wishlist-grid");
  if (!grid) return;
  grid.addEventListener("click", event => {
    const removeButton = event.target.closest("[data-remove-wish]");
    if (removeButton) {
      const id = removeButton.dataset.removeWish;
      storage.set("folioWishlist", getWishlist().filter(savedId => savedId !== id));
      updateWishlistBadge();
      renderWishlist();
      showToast("Removed from your reading list.");
      return;
    }
    const addButton = event.target.closest("[data-wishlist-add]");
    if (addButton) {
      const book = books.find(item => item.id === addButton.dataset.wishlistAdd);
      if (book) addToCart(book);
    }
  });
  renderWishlist();
}

function initGlobalSearch() {
  document.querySelectorAll(".site-search").forEach(form => {
    const input = form.querySelector(".site-search-input");
    const results = form.querySelector(".search-results");
    if (!input || !results) return;
    const render = () => {
      const query = normalizeSearchText(input.value.trim());
      if (!query) { results.classList.remove("open"); results.innerHTML = ""; return; }
      const bookResults = books.filter(book => normalizeSearchText(`${book.title} ${book.author} ${book.category} ${book.tag}`).includes(query)).slice(0, 4)
        .map(book => `<a class="search-result" role="option" href="book.html?book=${encodeURIComponent(book.id)}">${escapeHtml(book.title)}<small>${escapeHtml(book.author)} · ${money(book.price)}</small></a>`);
      const pageResults = pages.filter(page => normalizeSearchText(`${page.title} ${page.keywords}`).includes(query)).slice(0, 2)
        .map(page => `<a class="search-result" role="option" href="${page.url}">${escapeHtml(page.title)}<small>Folio &amp; Fern</small></a>`);
      const matches = bookResults.concat(pageResults);
      results.innerHTML = matches.length ? matches.join("") : '<div class="search-empty">No matches yet. Try an author, genre, or page.</div>';
      results.classList.add("open");
    };
    input.addEventListener("input", render);
    input.addEventListener("focus", () => { if (input.value.trim()) render(); });
    form.addEventListener("submit", event => {
      event.preventDefault();
      render();
      const firstResult = results.querySelector("a");
      if (firstResult) window.location.href = firstResult.href;
    });
    document.addEventListener("click", event => {
      if (!form.contains(event.target)) results.classList.remove("open");
    });
    input.addEventListener("keydown", event => {
      if (event.key === "Escape") results.classList.remove("open");
      if (event.key === "ArrowDown" && results.querySelector("a")) {
        event.preventDefault();
        results.querySelector("a").focus();
      }
    });
  });
}

function initNavigation() {
  const tools = document.querySelector(".nav-tools");
  if (tools && !tools.querySelector(".wishlist-link")) {
    const wishlistLink = document.createElement("a");
    wishlistLink.className = "wishlist-link";
    wishlistLink.href = "wishlist.html";
    wishlistLink.setAttribute("aria-label", "Reading list, 0 saved books");
    if (window.location.pathname.endsWith("/wishlist.html")) wishlistLink.setAttribute("aria-current", "page");
    wishlistLink.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.7c0 5.2-8.8 10.1-8.8 10.1S3.2 13.9 3.2 8.7A4.7 4.7 0 0 1 12 6.3a4.7 4.7 0 0 1 8.8 2.4Z"/></svg><span class="wishlist-count">0</span>';
    const bagLink = tools.querySelector(".bag-link");
    if (bagLink) tools.insertBefore(wishlistLink, bagLink);
    else tools.append(wishlistLink);
  }
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    nav.addEventListener("click", event => {
      if (event.target.closest("a")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation");
      }
    });
  }
  document.querySelectorAll(".site-search").forEach(form => {
    const input = form.querySelector(".site-search-input");
    input?.addEventListener("focus", () => form.classList.add("open"));
    input?.addEventListener("blur", () => {
      window.setTimeout(() => form.classList.remove("open"), 150);
    });
  });
  document.querySelectorAll('a[href$=".html"],a[href*=".html?"]').forEach(link => {
    const destination = new URL(link.href, window.location.href);
    if (destination.origin !== window.location.origin || destination.pathname === window.location.pathname) return;
    link.addEventListener("click", event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      event.preventDefault();
      document.body.classList.add("page-leaving");
      window.setTimeout(() => { window.location.href = link.href; }, 120);
    });
  });
}

function renderBookDetail() {
  const root = document.getElementById("book-detail");
  if (!root) return;
  const id = new URLSearchParams(window.location.search).get("book");
  const book = books.find(item => item.id === id);
  if (!book) {
    root.innerHTML = '<div class="not-found"><span class="eyebrow">A little mix-up</span><h1>We can’t find that story.</h1><p>It may have wandered to another shelf.</p><a class="button" href="services.html#collection">Back to the bookshop <span>→</span></a></div>';
    return;
  }
  document.title = `${book.title} — Folio & Fern`;
  const pageInfo = book.pages ? `<span>${book.coverId ? "About " : ""}${book.pages} pages</span>` : "";
  const yearInfo = book.year ? `<span>First published ${book.year}</span>` : "";
  const readOptionsUrl = `https://openlibrary.org/search?title=${encodeURIComponent(book.title)}&author=${encodeURIComponent(book.author)}`;
  root.innerHTML = `<div class="detail-layout page-enter"><img class="detail-image" src="${bookImageUrl(book, 950)}" data-fallback="${imageUrl(book.image, 950)}" alt="${escapeHtml(book.title)} by ${escapeHtml(book.author)}" fetchpriority="high"><div class="detail-copy"><div class="breadcrumb"><a href="index.html">Home</a><span>/</span><a href="services.html#collection">Bookshop</a><span>/</span><span>${escapeHtml(book.title)}</span></div><span class="eyebrow">${escapeHtml(book.tag)} · ${escapeHtml(book.category)}</span><h1>${escapeHtml(book.title)}</h1><p class="detail-byline">by ${escapeHtml(book.author)}</p><p>${escapeHtml(book.description)}</p><a class="read-option" href="${readOptionsUrl}" target="_blank" rel="noopener noreferrer">Read options <span>↗</span><small>Check Open Library for available previews or borrowable editions.</small></a><div class="detail-meta">${pageInfo}${yearInfo}<span>Ships with care</span></div><div class="detail-price">${money(book.price)}</div><div class="detail-actions"><button class="button" data-detail-add="${book.id}">Add to bag <span>→</span></button><a class="text-link" href="contact.html?subject=Book%20recommendation">Ask us about this book ↗</a></div><p class="detail-secondary">Free shipping on orders over $40. Thoughtfully packed for the journey.</p></div></div>`;
  root.querySelector("[data-detail-add]")?.addEventListener("click", () => addToCart(book));
}

function initBookImageFallbacks() {
  document.addEventListener("error", event => {
    const image = event.target.closest("img[data-fallback]");
    if (!image) return;
    const fallback = image.dataset.fallback;
    delete image.dataset.fallback;
    image.src = fallback;
  }, true);
}

function renderServiceDetail() {
  const root = document.getElementById("service-detail");
  if (!root) return;
  const id = new URLSearchParams(window.location.search).get("service");
  const service = services[id];
  if (!service) {
    root.innerHTML = '<div class="not-found"><span class="eyebrow">A little mix-up</span><h1>We can’t find that service.</h1><p>Pick another way we can help you find a good read.</p><a class="button" href="services.html">Explore our services <span>→</span></a></div>';
    return;
  }
  document.title = `${service.title} — Folio & Fern`;
  root.innerHTML = `<div class="detail-layout page-enter"><img class="detail-image" src="${imageUrl(service.image, 950)}" alt="${escapeHtml(service.title)}" fetchpriority="high"><div class="detail-copy"><div class="breadcrumb"><a href="index.html">Home</a><span>/</span><a href="services.html">Services</a><span>/</span><span>${escapeHtml(service.title)}</span></div><span class="eyebrow">${escapeHtml(service.kicker)}</span><h1>${escapeHtml(service.title)}</h1><p>${escapeHtml(service.intro)}</p><p>${escapeHtml(service.body)}</p><div class="detail-actions"><a class="button" href="contact.html?subject=${encodeURIComponent(service.subject)}">${escapeHtml(service.cta)} <span>→</span></a><a class="text-link" href="services.html">Back to services ↗</a></div></div></div>`;
}

function renderGalleryDetail() {
  const root = document.getElementById("gallery-detail");
  if (!root) return;
  const id = new URLSearchParams(window.location.search).get("photo");
  const photo = photos.find(item => item.id === id);
  if (!photo) {
    root.innerHTML = '<div class="not-found"><span class="eyebrow">A little mix-up</span><h1>That moment got away.</h1><p>Find another favorite in our gallery.</p><a class="button" href="gallery.html">Back to the gallery <span>→</span></a></div>';
    return;
  }
  document.title = `${photo.title} — Folio & Fern Gallery`;
  root.innerHTML = `<div class="detail-gallery page-enter"><img class="detail-image" src="${imageUrl(photo.image, 1100)}" alt="${escapeHtml(photo.alt)}" fetchpriority="high"><div><div class="breadcrumb"><a href="index.html">Home</a><span>/</span><a href="gallery.html">Gallery</a><span>/</span><span>${escapeHtml(photo.title)}</span></div><span class="eyebrow">${escapeHtml(photo.label)}</span><h1>${escapeHtml(photo.title)}</h1><div class="gallery-detail-note">${escapeHtml(photo.text)}</div><a class="button" href="gallery.html">Back to little moments <span>→</span></a></div></div>`;
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const params = new URLSearchParams(window.location.search);
  const subject = params.get("subject");
  const subjectField = form.elements.subject;
  const message = form.elements.message;
  if (subject && subjectField) {
    const option = Array.from(subjectField.options).find(item => item.text.toLowerCase() === subject.toLowerCase());
    if (option) subjectField.value = option.value;
    else if (message) message.value = `Hello, I'm interested in ${subject.toLowerCase()}. `;
  } else if (subject && message) {
    message.value = `Hello, I'm interested in ${subject.toLowerCase()}. `;
  }
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const firstName = form.elements.name.value.trim().split(/\s+/)[0];
    const status = form.querySelector(".form-message");
    const submitButton = form.querySelector('button[type="submit"]');
    status.classList.remove("error");
    status.textContent = "Sending your note…";
    form.setAttribute("aria-busy", "true");
    submitButton.disabled = true;
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.elements.name.value,
          email: form.elements.email.value,
          subject: form.elements.subject.value,
          message: form.elements.message.value
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Your note could not be saved.");
      status.textContent = `Thanks, ${firstName}! Your note reached our booksellers.`;
      form.reset();
    } catch (error) {
      status.classList.add("error");
      status.textContent = error instanceof TypeError
        ? "Could not reach the bookshop server. Start it with “py server.py” and open http://127.0.0.1:8000."
        : error.message;
    } finally {
      form.removeAttribute("aria-busy");
      submitButton.disabled = false;
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-year]").forEach(element => { element.textContent = String(new Date().getFullYear()); });
  document.body.classList.add("page-enter");
  initPageLoader();
  initMotion();
  initNavigation();
  initBookImageFallbacks();
  initGlobalSearch();
  updateCartBadge();
  updateWishlistBadge();
  initCatalog();
  initWishlist();
  renderBookDetail();
  renderServiceDetail();
  renderGalleryDetail();
  renderCart();
  initContactForm();
});
