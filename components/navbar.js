class Navbar extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <nav class="navbar">
        <div class="nav-container">
         <div class="logo">Meow for headpats</div>  	

	   <ul class="nav-links">
            <li><a href="./index.html">Home</a></li>
            <li><a href="./about.html">About Us</a></li>
            <li><a href="./projects.html">Projects</a></li>
            <li><a href="./contact.html">Contact</a></li>
	          <li><a href="./credits.html">Credits</a></li>
            <li><a href="https://status.catgirlboobs.gay/status/sadie" target="_blank" rel="noopener noreferrer">Status</a></li>
          </ul>
        </div>
      </nav>
    `;
  }
}

customElements.define('site-navbar', Navbar);
