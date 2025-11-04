const headerNav = document.getElementById("headerNavbar");
localStorage.setItem("isAuthenticated", false);

function renderNavbar() {
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";

  headerNav.innerHTML = `
  <nav class="navbar">
    <div class="logo">
      <h2>Astro<span>ship</span></h2>
    </div>
    <div class="pages">
      <ul>
        <li class="dropdown">
          <a href="#Features" class="navLink" id="dropdown">Features</a>
          <ul class="dropdown-content">
            <li><a href="#Action" class="navLink">Action</a></li>
            <li><a href="#anotherAction" class="navLink">Another Action</a></li>
            <li><a href="#DD" class="navLink">Dropdown Submenu</a></li>
            <li><a href="#4thAction" class="navLink">404 Page</a></li>
          </ul>
        </li>
        <li><a href="#Pricing" class="navLink">Pricing</a></li>
        <li><a href="#About" class="navLink">About</a></li>
        <li><a href="#Blog" class="navLink">Blog</a></li>
        <li><a href="#Contact" class="navLink">Contact</a></li>
        <li>
          <a href="#" class="navLink">Pro Version <span class="newBtn">new</span></a>
        </li>
      </ul>
    </div>
    <div class="loginSignup">
    ${
      isAuthenticated
        ? `<span><button data-auth-type= "signout" class="signout">Sign out</button></span>
    `
        : `      <span><button data-auth-type= "login" class="login">Log in</button></span>
      <span><button data-auth-type= "signup" class="signup">Sign up</button></span>`
    }
    </div>
  </nav>`;

  const footer = document.getElementById("footer");
  footer.innerHTML = `
  <div class="footer">
  <p> Copyright © 2025 Astroship. All rights reserved.</p>
  <p> Made by Web3Templates</p>
  </div>
  `;

  const authButtons = document.querySelectorAll("[data-auth-type]");
  authButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      const authType = e.target.getAttribute("data-auth-type");
      if (authType === "login") {
        isLogin = true;
        renderAuthForm();
      } else if (authType === "signup") {
        isLogin = false;
        renderAuthForm();
      } else if (authType === "signout") {
        const confirmSignout = confirm("Are you sure you want to sign out?");
        if (confirmSignout) {
          localStorage.setItem("isAuthenticated", false);

          location.reload();
        } else {
          return;
        }
      }
      return isLogin;
    });
  });

  return isLogin;
}

function validation(authType, e) {
  e.preventDefault();
  const formData = new FormData(e.target);
  let authenticated = false;
  const demoUser = {
    username: "salima",
    password: "salima123",
  };
  const username = formData.get("username");
  const password = formData.get("password");

  if (authType === "login") {
    isLogin = true;
  }
  if (username === demoUser.username && password === demoUser.password) {
    authenticated = true;
    localStorage.setItem("isAuthenticated", authenticated);
    renderNavbar();
    alert("Login successful!");

    const mainContent = document.getElementById("content");
    mainContent.style.display = "block";
    authFormContainer.innerHTML = "";
  } else {
    alert("Login unsuccessful!");
    authenticated = false;
    localStorage.setItem("isAuthenticated", authenticated);

    mainContentDisplay();
  }
}

// === Navigation and Dropdown Functionality ===
function setupDropdown() {
  const dropdown = document.getElementById("dropdown");
  const dropdownContent = document.querySelector(".dropdown-content");

  dropdown.addEventListener("click", (e) => {
    e.preventDefault();
    dropdownContent.classList.toggle("show");
  });

  // close dropdown when clicked outside
  window.addEventListener("click", (e) => {
    if (!e.target.matches("#dropdown")) {
      dropdownContent.classList.remove("show");
    }
  });
}

function navigate() {
  const hash = window.location.hash;
  const content = document.getElementById("content");
  const navlinks = document.querySelectorAll(".navLink");

  navlinks.forEach((link) => {
    if (link.getAttribute("href") === hash) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  switch (hash) {
    case "#Pricing":
      content.innerHTML = `
      <div class='Head'>
      <h1>Pricing</h1>
      <p>Simple & Predictable pricing. No Surprises.</p>
      </div>

      <div class='pricingCards'>
      ${PricingCard.map(
        (card) => 
        `
        <div class='pricing-card'>
        <div class='card-head'><p>${card.title}</p><h1>${card.price}</h1></div>
        <div class='ulDiv'><ul>
        ${card.features.map( feature =>  `
          <li><span class="material-icons">check_box</span> ${feature}</li>
          `
        ).join('')}
        </ul></div>
        <div><button class='PButton'>${card.buttonText}</button></div>
        </div>
        `).join('')}
      
      </div>
      
      
      
      `;
      break;
    case "#About":
      content.innerHTML = `
      <div class='Head'>
      <h1>About</h1>
      <p>We are a small passionate team.</p>
      </div>
      <div class='HeadP'>
      <h1 >Empowering the world with Astro.</h1>
      <p >We're a multi-cultural team from around the world! We come from diverse backgrounds, bringing different personalities, experiences and skills to the job. This is what makes our team so special.</p>
      </div>
      
      <div id='Developers'>
      ${developers
        .map(
          (dev) => `
        <div class="developer-card">
        <div class="Unit-card">
          <img src="${dev.img}" alt="${dev.name}" />
          <h3>${dev.title}</h3>
          <p>${dev.description}</p> 
        </div>
        </div>
       
          
          `
        )
        .join("")}
      </div>


      
      `;
      break;
    case "#Contact":
      content.innerHTML = `
      <div class='Head'>
      <h1>Contact</h1>
      <p>We are a here to help.</p>
      </div>
      <div class= 'contactSectionContainer'>
      <div class='contactSection'>
      <h2>Contact Astroship</h2>
      <p>Have something to say? We are here to help. Fill up the form or send email or call phone.</p>
      <div class='contactDetails'> 
      <div><p>1734 Sanfransico, CA 93063</p></div>
      <div><p></p>hello@astroshipstarter.com</div>
      <div><p>tel:+1 (987) 4587 899</p></div>
      </div>
      </div>
      <div class='contactForm'>
      <form id="contactForm">
      <input type="text" id="name" name="name" placeholder="Full Name" required />
      <input type="email" id="email" name="email" placeholder="Email Addresss" required />
      <textarea id="message" name="message" placeholder="Your Message" required></textarea>
      <button type="submit">Send Message</button>
    </form>
    </div>
      
      </div>

      
    
      `;
      break;
    case "#Blog":
      content.innerHTML = `
      <div class='Head'>
      <h1>Blog</h1>
      <p>We write about building startups and thoughts going on our mind.</p>
      </div>
      
      

      <div class='courses'>
      ${courses
        .map(
          (course) => `
        <div class="course-card">
        

          <img src="${course.img}" alt="${course.title}" />
          <div class='typo'>
          <a href='${course.link}'>${course.linkText}</a>
          <h3>${course.title}</h3>
          <p>${course.description}</p>  
          </div>
          
      
      </div>
        `
        )
        .join("")}
      `;
      break;
    default:
      content.innerHTML = `
        <div class="mainContent">
        
        <div class="content">
       
      <div class="heroText"> 
        <h1>Marketing website done with Astro</h1>
        <p>
          Astroship is a starter template for startups, marketing websites &
          landing pages. Built with Astro.build and TailwindCSS. You can quickly
          create any website with this starter.
        </p>
        <div class="heroButtons">
          <button>Github repo</button>
          <button>Download for Free</button>
        </div>
      </div>
      <div class="heroImage"> 
        <img src="images/hero.png" alt="astronaut image" />
      </div>
      </div>

      <div class="featureSection">
      <h1>
      Everything you need to start a website
      </h1>
      <p>
      Astro comes batteries included. It takes the best parts of state-of-the-art tools and adds its own innovations.      
      </p>
      </div>
      

      <div id="features">
  <div class="features-grid">
    <div class="feature-card">...</div>
    <div class="feature-card">...</div>
    <div class="feature-card">...</div>
  </div>
  </div>

  <div class="middle">
  <p>Works with your technologies</p>
  </div>
  <div id="bottomArray">

  </div>
  
  <div class="bottomBox">
  <h1>Build faster websites.</h1>
  <p> Pull content from anywhere and serve it fast with Astro's next-gen island architecture. </p>
  <button>Get Started</button>
  </div>

  
</div>
`;
  }

  function mainContentDisplay() {
    const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";
    const content = document.getElementById("content");
    const featuresContainer = document.getElementById("features");
    featuresContainer.innerHTML = `
  <div class="features-grid">
    ${arrayItems
      .map(
        (feature) => `
      <div class="feature-card">
        <div class="icon"><i class="fa-solid ${feature.icon}"></i></div>
        <div>
        <h3>${feature.title}</h3>
        <p>${feature.description}</p>
        </div>
      </div>
    `
      )
      .join("")}
  </div>
`;

    const bottomArrayContainer = document.getElementById("bottomArray");
    bottomArrayContainer.innerHTML = `
  <div class="tech-grid">
  ${technologies
    .map(
      (tech) => `
    <div class="tech-item">
      <img src="${tech.img}" alt="${tech.name} logo" />
    </div>
  `
    )
    .join("")}
</div>
`;
  }

  mainContentDisplay();
}

// === Auth Form Rendering and Switching ===
let isLogin = false;

const authFormContainer = document.getElementById("loginSignupContent");

function renderAuthForm() {
  const isLogin = renderNavbar();

  if (isLogin) {
    authFormContainer.innerHTML = `
        <form id="loginForm">
        <div id="logincontainer">
        <h2>LOG IN</h2>
        <input type="text" name="username" id="inputUsername" placeholder="Username" />    
        <input type="password" name="password" id="inputPassword" placeholder="Password" />
        <button type="submit" id="loginButton"> Log In </button>
        <div class="checkboxDiv">
          <input type="checkbox" id="rememberMe" />
          <span>Remember me</span>
        </div>
        <div class="forgotP"><a href="#">Forgot Password?</a></div>
        <p>Don't have an account? <a href="#" id="switchToSignup">Sign Up</a></p>
      </div> 
      </form>
        `;
    const loginForm = document.getElementById("loginForm");
    loginForm.addEventListener("submit", (e) => validation("login", e));
  } else {
    authFormContainer.innerHTML = `
        <form id="signupForm">name="username"
        <div id="signupcontainer">
        <h2>SIGN UP</h2>
        <input  type="text"  id= "signupUsername" placeholder="Username" />
        <input type="text" id="email" placeholder="Email" />
        <input type="password" id= "signupPassword" placeholder="Password" />
        <button type="submit" id="signupButton">Sign Up</button>
        <p>By signing up, you agree to our <a href="#">Terms & Conditions</a></p>
        <p>Already have an account? <a href="#" id="switchToLogin">Log In</a></p>
      </div>
      </form>`;
  }
}

const arrayItems = [
  {
    title: "Bring Your Own Framework",
    description:
      "Build your site using React, Svelte, Vue, Preact, web components, or just plain ol' HTML + JavaScript.",
    icon: "fa-briefcase",
  },
  {
    title: "100% Static HTML, No JS",
    description:
      "Astro renders your entire page to static HTML, removing all JavaScript from your final build by default.",
    icon: "fa-layer-group",
  },
  {
    title: "On-Demand Components",
    description:
      "Need some JS? Astro can automatically hydrate interactive components when they become visible on the page.",
    icon: "fa-plug",
  },
  {
    title: "Broad Integration",
    description:
      "Astro supports TypeScript, Scoped CSS, CSS Modules, Sass, Tailwind, Markdown, MDX, and any other npm packages.",
    icon: "fa-network-wired",
  },
  {
    title: "SEO Enabled",
    description:
      "Automatic sitemaps, RSS feeds, pagination and collections take the pain out of SEO and syndication. It just works!",
    icon: "fa-chart-line",
  },
  {
    title: "Community",
    description:
      "Astro is an open source project powered by hundreds of contributors making thousands of individual contributions.",
    icon: "fa-user-group",
  },
];

const technologies = [
  { img: "images/react.svg", name: "React" },
  { img: "images/svelte.svg", name: "Svelte" },
  { img: "images/astro.svg", name: "Astro" },
  { img: "images/tailwindcss.svg", name: "Tailwind CSS" },

  { img: "images/vuedotjs.svg", name: "Vue" },
  { img: "images/vercel.svg", name: "Vercel" },
];

const developers = [
  {
    img: "images/woman1.jpeg",
    name: "Salima",
    title: "Janette Lynch",
    description: "Senior Director",
  },
  {
    img: "images/man1.jpeg",
    name: "Khan",
    title: "Marcell Ziemann",
    description: "Senior Director",
  },
  {
    img: "images/man2.jpeg",
    name: "Sama Khan",
    title: "Robert Palmer",
    description: "Senior Director",
  },
];

const courses = [
  {
    img: "images/course1.jpeg",
    title: "Introduction To The Essential Data Structures And Algorithm",
    description: "Marcell Ziemann . Wed Nov 09 2022",
    link: "#",
    linkText: "Courses",
  },
  {
    img: "images/course2.jpeg",
    title: "The Complete Guide To Full Stack Web Development ",
    description: "Janet Lynch . Tue Nov 08 2022",
    link: "#",
    linkText: "Tutorials",
  },
  {
    img: "images/course3.jpeg",
    title: "How To Become A Front End Master",
    description: "Cornor Lopez . Mon Nov 07 2022",
    link: "#",
    linkText: "Tutorials",
  },
  {
    img: "images/course4.jpeg",
    title: "Typography Example Post",
    description: "Charles North . Sat Nov 05 2022",
    link: "#",
    linkText: "Technology",
  },
];

const PricingCard = [{ title: "Personal", price: "Free", features: ["Lifetime free",
      "Up to 3 users",
      "Unlimited Pages",
      "Astro Sub domain",
      "Basic Integrations",
      "Community Support"
    ],
    buttonText: "Get Started"
  },{ title: "Startup", price: "$19", features: [
    "All Free Features",
    "Up to 20 users",
    "20 Custom domains",
    "Unlimited Collaborators",
    "Advanced Integrations",
    "Priority Support"
    ],
    buttonText: "Get Started"
  },{ title: "Enterprise", price: "Custom", features: ["Unlimited Custom domains",
      "All Pro Features",
      "99.99% Uptime SLA",
      "SAML & SSO Integration",
      "Dedicated Account Manager",
      "24/7 Phone Support"
    ],
    buttonText: "Contact Us"
  }];

window.addEventListener("DOMContentLoaded", () => {
  renderNavbar();
  setupDropdown();

  navigate();
  // const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";
  // const mainContent = document.getElementById("content");

  // if (!isAuthenticated) {
  //   mainContent.style.display = "none";
  // } else {
  //   mainContent.style.display = "block";
  // }
  window.addEventListener("hashchange", navigate);
});
