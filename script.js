// Shared site navigation and content toggles.

class SiteHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <header>
        <nav class="navbar navbar-expand-lg py-0" aria-label="Primary navigation">
          <a href="./" class="navbar-brand" aria-label="Aditya — home">
            <h3 class="mb-0">ADITYA</h3>
          </a>

          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mobile-navigation"
            aria-controls="mobile-navigation"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon"></span>
          </button>

          <div class="collapse navbar-collapse" id="mobile-navigation">
            <ul class="navbar-nav ms-auto">
              <li class="nav-item mx-3"><a class="nav-link text-black link-underline" href="art.html">Art</a></li>
              <li class="nav-item mx-3"><a class="nav-link text-black link-underline" href="photos.html">Photos</a></li>
              <li class="nav-item mx-3"><a class="nav-link text-black link-underline" href="stories.html">Stories</a></li>
              <li class="nav-item mx-3"><a class="nav-link text-black link-underline" href="poems.html">Poems</a></li>
              <li class="nav-item mx-3"><a class="nav-link text-black link-underline" href="blog.html">Blog</a></li>
            </ul>
          </div>
        </nav>
        <hr class="mt-0 mb-2">
      </header>
    `;
  }
}

class SiteFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="container-lg text-center mb-3">
        <hr>
        <nav aria-label="Footer navigation">
          <ul class="list-inline mb-2">
            <li class="list-inline-item link-underline"><a class="text-black" href="art.html">Art</a></li>
            <li class="list-inline-item link-underline"><a class="text-black" href="photos.html">Photos</a></li>
            <li class="list-inline-item link-underline"><a class="text-black" href="stories.html">Stories</a></li>
            <li class="list-inline-item link-underline"><a class="text-black" href="poems.html">Poems</a></li>
            <li class="list-inline-item link-underline"><a class="text-black" href="blog.html">Blog</a></li>
          </ul>
        </nav>
      </div>
    `;
  }
}

customElements.define("site-header", SiteHeader);
customElements.define("site-footer", SiteFooter);

// Match each article's initial visibility to its button state.
document.querySelectorAll(".article-toggle").forEach((button) => {
  const target = document.getElementById(button.getAttribute("aria-controls"));
  if (target) target.hidden = button.getAttribute("aria-expanded") !== "true";
});