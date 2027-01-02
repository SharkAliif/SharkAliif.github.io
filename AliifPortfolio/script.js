
/*
   PROJECT DATA

   Each project is stored as an object inside this array.

   id       - Unique ID used in the URL.
   cat      - "personal" or "school".
   title    - Project name.
   desc     - Short description on the project card.
   tags     - Programming languages and tools used.
   about    - Full project description.
   learned  - What I learned from the project.
   image    - Path to the project cover image.
   images [] - Path to each indivdual Image (If you have multiple) to be put inside the card page
   video    - Optional gameplay video or YouTube link.
   demo     - Optional playable demo or website.
   code     - Optional GitHub link.
   document - Optional PDF report.
*/

const projects = [
  // {
  //   id: "turn-based-rpg",
  //   cat: "personal",
  //   title: "Turn-Based RPG Game",
  //   desc: "A 2D Unity RPG with dialogue and turn-based combat.",
  //   tags: ["C#", "Unity"],
  //   about: "A 2D RPG featuring dialogue and turn-based combat.",
  //   learned: "Describe the challenges you faced and what you learned.",
  //   code: "https://github.com/SharkAliif",
  //   image: ""
  // },
  {
    id: "flappy-bird-2p",
    cat: "personal",
    title: "Sabotage Birds",
    desc: "A competitive take on Flappy Bird where you grab power ups to curse your rival, made with C++ and SFML.",
    tags: ["C++", "SFML", "Game Development"],
    about: "A split-screen Flappy Bird-inspired game with two player and vs CPU modes. Both birds fly the same course, and collecting power ups flips your rival's gravity, makes their bird giant or speeds up their pipes. It also has lives, scoring, a survival timer, pause and settings menus, sound and visual effects.",
    learned: "This project is helping me understand how games are made in SFML. The game loop, delta time, collision detection and game states are the main things I am learning, and I am also making a simple AI. The hardest part is setting up SFML audio and graphics, because compiler errors, linker errors and missing DLLs are confusing at first. Testing after each change is important.",
    image: "Images/252292L_AliifSabotageBirds.png",
    video: "https://youtu.be/5n3h_Yk3rxg",
    featured: true
  },
  {
    id: "platformer",
    cat: "school",
    title: "Ashen Blade",
    desc: "A 2D action platformer built in Unity featuring diverse combat mechanics, enemy AI, collectibles, and a multi-state final boss.",
    tags: ["C#", "Unity"],
    about: "Developed independently in Unity using C#. Ashen Blade features three combat styles: melee attacks, dash attacks, and ranged attacks. Players can collect items stored in an inventory system while facing multiple enemies powered by A* pathfinding and finite state machines. The game also includes a final boss with multiple combat states, alongside UI, sound, and particle effects. I was responsible for all aspects of development, including gameplay systems and cross-scene data persistence.",
    learned: "One of my biggest challenges was maintaining consistent data and UI across different scenes. I initially struggled to understand how to preserve objects and their state during scene transitions. Through research and experimentation, I learned to use the Singleton pattern with Unity's DontDestroyOnLoad() to persist objects across scenes. This experience strengthened my understanding of scene management, object persistence, and game architecture.",
    image: "Images/AshenBlade.png",
    video: "https://youtu.be/hKVdWnTXAy8",
    featured: true
  },
  {
    id: "cosmic-crush-2",
    cat: "school",
    title: "Cosmic Crush 2",
    desc: "A 2D top down Bullet hell game made in Unity",
    tags: ["Unity", "2D", "C#", "Gameplay", "Enemy AI"],
    about: "A 2D top down Bullet hell game made in Unity",
    learned: "Developing Cosmic Crush 2 gave me more experience building a top-down bullet hell game in Unity using C#. I practised implementing gameplay systems and enemy AI, and learned how enemy behaviour and bullet patterns affect the game's difficulty. Testing also helped me understand the importance of keeping the action challenging while still giving players room to react and dodge.",
    image: "Images/CosmicCrush2.png",
    demo: "https://play.unity.com/en/games/50b89f11-9928-4817-a6b0-88e283c2096c/cosmic-crush-2",
    code: "",
    video: "https://youtu.be/oS0siSHV1AI",
    featured: true

  },
  {
    id: "tomb-rush",
    cat: "school",
    title: "Tomb Rush",
    desc: "A 2D ninja survival game where players defeat enemies and aim for the highest score.",
    tags: ["Game Programming", "AI", "Pathfinding", "2D"],
    about: "Tomb Rush is a 2D survival game where players control a ninja trapped inside a tomb. The objective is to survive for as long as possible, defeat enemies, and achieve the highest score. Players can move in four directions and shoot shurikens at enemies.",
    learned: "I gained experience implementing enemy AI, pathfinding, combat behaviours, and survival gameplay systems. The game features three enemy types with different behaviours:\n\n• Flying Guardian — Chases the player, attacks from range, and retreats when the player gets too close.\n\n• Mummy — Patrols randomly, pursues nearby players using pathfinding, alerts nearby mummies to the player's location, and attacks at close range.\n\n• Tomb Guardian — Constantly pursues the player, attacks at close range, and searches for an available health pack when its health drops below 50%. After recovering, it resumes the chase.",
    video: "https://youtu.be/JNbsRVIoedQ",
    code: "",
    image: "Images/252292L_DX1227_ASSIGNMENT_2.png"
  },
  {
    id: "artillery-tank-combat",
    cat: "school",
    title: "2D Artillery Tank Combat",
    desc: "A two-player tank game featuring projectile physics, wind, and black hole gravity.",
    tags: ["C++", "Physics", "Collision Detection"],
    about: "A turn-based artillery game set in a space arena. Players fire cannonballs while accounting for gravity, wind, black hole forces, bouncing projectiles, and environmental hazards. The game also features power-ups, sudden death, particle effects, and match statistics.",
    learned: "I learned about projectile physics, collision detection, gravitational forces, particle effects, and turn-based game systems.",
    video: "https://youtu.be/W8Tl-sBSP-w",
    image: "Images/2DArtilleryTankCombat.png"
  },
  {
    id: "combat-shapes",
    cat: "school",
    title: "Combat Shapes",
    desc: "A 2D bullet hell shooter with geometric enemies, boss fights, and power-ups.",
    tags: ["C++", "Collision Detection", "Game Physics"],
    about: "A top-down arena shooter featuring Endless and Wave modes, multiple enemy shapes, unique bosses, and five power-ups.",
    learned: "I learned to implement collision detection between circles, oriented bounding boxes, polygons, and lines, alongside enemy behaviours, wave progression, and power-up systems.",
    video: "https://www.youtube.com/watch?v=TOWv951HKCU",
    image: "Images/FormopA2.png"
  },
  {
    id: "carnival-bowling",
    cat: "school",
    title: "Carnival Bowling Simulator",
    desc: "A 3D bowling simulation developed in C++ and OpenGL for a carnival-themed group project.",
    tags: ["C++", "OpenGL", "3D Gameplay", "Game Systems"],
    about: "A 3D bowling simulation created during a two-week, intensive end-of-semester group project themed around carnivals. Players can bowl, earn points, and spend in-game money at a vending machine. A follow camera tracks the bowling ball as it travels down the lane.",
    learned: "I gained experience implementing 3D gameplay mechanics, camera behaviour, scoring, and in-game currency systems. The project used a framework provided by our lecturer, allowing us to focus on developing the game itself. Working in a group under a tight deadline also strengthened my collaboration and time management skills.",
    image: "Images/SceneBowling.png",
    video: "https://youtu.be/JWhE2RugQTU"
  },
  {
    id: "2d-level-design",
    cat: "school",
    title: "2D Level Design",
    desc: "A 2D level design assignment created using PICO-8.",
    tags: ["PICO-8", "Level Design", "2D"],
    about: "A 2D level design project created using PICO-8. The project involved planning and building a level, with a focus on its layout and player experience.",
    learned: "This project gave me experience translating a level concept into a playable layout and considering how players navigate through a 2D environment.",
    image: "Images/252292L_Aliif_LevelLayoutPlan.jpg",
    video: "https://youtu.be/gBnx4XWNsfQ"
  },
  {
    id: "3d-level-design",
    cat: "school",
    title: "3D FPS Level Design",
    desc: "A first-person shooter level designed in Unreal Engine, set in the engine room of a damaged spaceship.",
    tags: ["Unreal Engine", "3D Level Design", "Level Design", "Playtesting"],
    about: "A group FPS game project where I designed Level 3, the second-last level aboard a damaged spaceship. The level takes players through five areas: a maintenance hallway, main engine bay, maze, rest area, and final combat room. It combines traversal, escalating combat, optional exploration, resource collection, and a final challenging encounter.",
    learned: "I explored how level layout, lighting, enemy placement, cover, and optional rewards guide player behaviour. I used colour-coded lighting to distinguish safe areas, dangerous routes, and the intended path. Playtesting revealed problems with combat difficulty and navigation, leading me to add cover, adjust enemy positions, redistribute resources, and improve visual guidance. I also redesigned the final room to create a stronger climax and considered how traversal mechanics affected pacing.",
    image: "Images/LevelDesignA2.png",
    video: "https://youtu.be/GosvrCm8OA0",
    document: "PDFs/Level Design Report.pdf"
  },
  {
    id: "hobbies-website",
    cat: "school",
    title: "Hobbies Website",
    desc: "A personal website showcasing my hobbies and interests.",
    tags: ["HTML", "CSS", "JavaScript", "Web Development"],
    about: "A website built to showcase my hobbies and personal interests, using a structured layout and styling to present the content.",
    learned: "I practised structuring web pages with HTML, styling layouts with CSS, and adding interactive features with JavaScript.",
    image: "Images/WebdevA1.png",
    demo: "https://sharkaliif.github.io/webdev_A1_02_Aliif",
    code: "https://github.com/SharkAliif/SharkAliif.github.io"
  },
  {
    id: "string-instruments-website",
    cat: "school",
    title: "String Instruments Educational Website",
    desc: "An educational website introducing string instruments and their characteristics.",
    tags: ["HTML", "CSS", "JavaScript", "Education"],
    about: "An educational website designed to introduce string instruments and provide information about them in an accessible format.",
    learned: "I practised organising educational content, designing readable page layouts, and using HTML, CSS, and JavaScript to build a website.",
    image: "Images/252292L_Aliif_WEBDEVA2.png",
    demo: "https://sharkaliif.github.io/webdevA2/",
    code: "https://github.com/SharkAliif/SharkAliif.github.io"
  },
  {
    id: "3d-shooter-Unity-Demo",
    cat: "school",
    title: "3D Shooter Unity Demo",
    desc: "A 3D shooter demo made in unity",
    tags: ["Unity", "C#"],
    about: "A 3D shooter demo, consisting of 5 guns, Assult Rifle, Burst Pistol, Shotgun, Rocket Launcher, Grenade Launcher. Also has wall running and destructables.",
    learned: "I learnt more about raycasting, how to implement effects like Bullet holes/decals, particle effects, wall running and other movement options",
    image: "Images/252292L_Aliif_3DGEngApp.png",
    video: "https://youtu.be/begIz51F5Pw",
  },
  
  {
    id: "perfect-cadence",
    cat: "personal",
    title: "Perfect Cadence (In Progress)",
    desc: "A music theory quiz website with selectable grades, topics and timers.",
    tags: ["HTML", "CSS", "JavaScript", "Music Theory"],
    about: "Perfect Cadence is a web-based quiz for practising music theory. Users can select a grade (ABRSM) from 1 to 8, filter by topic, choose the number of questions and set a time limit or turn the timer off. Questions are shuffled, each answer is followed by an explanation, and the final score is shown at the end. The project is still in development.",
    learned: "I am learning to build an interactive interface by creating and updating page elements with JavaScript. I have practised handling user events, filtering and shuffling question data, managing quiz state and using timers to limit each question.",
    image: "Images/PerfectCadence.png",
    images: [
      "Images/PerfectCadence.png",
      "Images/PerfectCadence2.png"
    ]
  },

  {
    id: "game-tracker-app",
    cat: "school",
    title: "Game Tracker App",
    desc: "An Android application that allows users to browse games from a mock JSON API and manage their personal game library.",
    tags: ["Kotlin", "Android Studio", "Jetpack Compose"],
    about: "A game tracking application developed using Kotlin and Jetpack Compose. Users can browse games retrieved from a mock JSON API, view game details, and add games to their personal library. They can also manage their game status, track playtime, and remove games from their library. Library data is stored locally on the device.",
    learned: "I workalongside another person to create a gametacker app. I made page 2 and 3 which are the Discover and My library page. I gained experience working with Kotlin and Jetpack Compose, integrating mock APIs, parsing JSON data, and managing application state. I also learned how to handle Android navigation, back-button behaviour, and different screen orientations.",
    image: "Images/252292L_Aliif_MGP (1).jpg",
    images: [
    "Images/252292L_Aliif_MGP.jpg",
    "Images/252292L_Aliif_MGP (2).jpg",
    "Images/252292L_Aliif_MGP (3).jpg",
    "Images/252292L_Aliif_MGP (4).jpg",
    "Images/252292L_Aliif_MGP (5).jpg",
    "Images/252292L_Aliif_MGP (6).jpg",
    "Images/252292L_Aliif_MGP (7).jpg",
    "Images/252292L_Aliif_MGP (8).jpg",
    "Images/252292L_Aliif_MGP (9).jpg",
    "Images/252292L_Aliif_MGP (10).jpg"
    ]
  },

  {
    id: "multiplex-chat-room",
    cat: "school",
    title: "TCP Multiplayer Chat Server",
    desc: "A C++ client-server application that allows multiple users to communicate simultaneously through TCP networking.",
    tags: ["C++", "Winsock", "TCP", "Multithreading", "Networking"],
    about: "An individual project where I developed a multiplayer chat application using C++ and Winsock. The application supports multiple simultaneous client connections through multithreading. Users can communicate through public chat rooms, send private messages, create password-protected rooms, and manage friends through a friend request system.",
    learned: "I gained practical experience with TCP/IP networking, socket programming, client-server architecture, multithreading, packet management, and thread synchronisation. I also learned how to handle unexpected user inputs, validate commands, and manage connection errors to make the application more reliable. I tested the application by running a server alongside multiple client instances on the same computer.",
    image: "Images/252292L_Aliif_MULTIPPROGRAMA1.png",
    video: "https://youtu.be/olK0cyJvBS0",
    code: "https://github.com/SharkAliif/Multiplayer_Programming_Lab02_252292L_A1"
  },
  {
    id: "unity-custom-shader",
    cat: "school",
    title: "Unity Custom Shader Project",
    desc: "An individual Unity project exploring custom shaders and real-time rendering effects using ShaderLab and handwritten HLSL.",
    tags: ["Unity", "HLSL", "ShaderLab", "Graphics Programming", "Lighting"],
    about: "An individual shader programming project developed in Unity using ShaderLab and HLSL, without using Shader Graph. I created a custom lighting shader supporting Directional, Point, and Spot lights, including multiple simultaneous lights, specular lighting, and custom shadow mapping with Percentage Closer Filtering (PCF) for softer shadows. I also implemented texture blending, alpha blending, and normal mapping, alongside several visual effects such as Recursive Mosaic, Scanlines, Fresnel Rim Lighting, Glitch, and Hologram effects.",
    learned: "I developed a better understanding of HLSL, shader functions, and the mathematics behind real-time rendering. This included learning how lighting calculations, surface normals, vectors, texture sampling, and shadow calculations work together to produce visual effects. I also gained experience writing and debugging custom shader code instead of relying on visual shader tools.",
    image: "Images/252292L_Aliif_ShaderAppA1.png",
    video: "https://youtu.be/jYaTxlndxF0",
    featured: true
  },
{
  id: "orchestra-pdf-sorter",
  cat: "personal",
  title: "Orchestra PDF Sorter",
  desc: "A Python desktop application that automatically identifies and organises orchestra sheet music PDFs into instrument folders.",
  tags: ["Python", "Automation", "File Management", "Tkinter"],
  about: "As someone who frequently arranges music for the Nanyang Polytechnic Symphony Orchestra, I often work with large collections of sheet music PDFs for different pieces and instruments. Organising these files manually can become tedious, especially when a single piece can have more than 20 individual parts, often with multiple versions of the same instrument's sheet music.\n\nI decided to build this application to simplify the process and save time. Developed using Python, it scans a selected folder, identifies piece names and instrument names from PDF filenames, and automatically categorises them into their respective instrument families. It then creates a structured folder hierarchy for each piece, keeping all the individual instrument parts organised.\n\nI also implemented an organisation preview so users can review the proposed folder structure before proceeding with the file copying. This project allowed me to turn a repetitive task I personally experienced into an automated solution.",
  learned: "I gained experience working with Python file handling, directory management, string processing, and GUI development using Tkinter. I learned how to automate repetitive file organisation tasks, process filenames to identify relevant information, and dynamically create nested folder structures. I also gained experience separating application logic into functions, handling user inputs, and testing individual features throughout development.",
  image: "Images/OrchestraPDFSorter.png",
  images: [
    "Images/OrchestraPDFSorter.png",
    "Images/OrchestraPDFSorterIcon.png"
  ],
  code: "https://github.com/SharkAliif/OrchestraPDFSorter",
  featured: true
}

];


// These are the elements from our HTML that JavaScript needs..

const projectGrid = document.getElementById("project-grid");
const projectDetail = document.getElementById("project-detail");
const featuredGrid = document.getElementById("featured-grid");
const tabs = document.querySelectorAll(".tabs button");
const pages = document.querySelectorAll(".page");
const navLinks = document.querySelectorAll("nav a");

// Makes the list of tags.
function buildTags(tags) {
  let html = "<ul class='chips'>";

  for (let i = 0; i < tags.length; i++) {
    html += "<li>" + tags[i] + "</li>";
  }

  html += "</ul>";
  return html;
}

// Makes one project card.
function buildCard(project) {
  let cover = "<div class='no-image'>Project Preview</div>";

  if (project.image) {
    cover = `<img src="${project.image}" alt="${project.title} cover">`;
  }

  return `
    <article class="card">
      <a class="project-cover" href="#project/${project.id}">${cover}</a>
      <h3>${project.title}</h3>
      <p>${project.desc}</p>
      ${buildTags(project.tags)}
      <a href="#project/${project.id}">View project →</a>
    </article>`;
}

// Shows the cards for "personal" or "school".
function showProjects(category) {
  let html = "";

  for (let i = 0; i < projects.length; i++) {
    if (projects[i].cat === category) {
      html += buildCard(projects[i]);
    }
  }

  if (html === "") {
    html = "<p class='empty'>No projects here yet.</p>";
  }

  projectGrid.innerHTML = html;
  projectGrid.setAttribute("aria-labelledby", "tab-" + category);
}

function showFeaturedProjects() {
  let html = "";

  for (let i = 0; i < projects.length; i++) {
    if (projects[i].featured) {
      html += buildCard(projects[i]);
    }
  }

  featuredGrid.innerHTML = html;
}

// Makes the gameplay video, if there is one.
function buildVideo(project) {
  if (!project.video) {
    return "";
  }

  let player = `<video src="${project.video}" controls preload="metadata"></video>`;

  // Finds the 11-character video ID in any common YouTube link.
  const match = project.video.match(/(?:youtu\.be\/|watch\?v=|shorts\/|embed\/)([\w-]{11})/);

  if (match) {
    player = `<iframe src="https://www.youtube.com/embed/${match[1]}" title="${project.title} gameplay demo" allow="fullscreen; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>`;
  }

  return `<h3>Gameplay Demo</h3><div class="video-container">${player}</div>`;
}

// Makes one button.
function buildButton(link, text, style) {
  if (!link) {
    return "";
  }

  return `<a class="btn ${style}" href="${link}" target="_blank" rel="noopener">${text}</a>`;
}

// Shows the details of one project.
function showDetail(id) {
  let project = null;

  for (let i = 0; i < projects.length; i++) {
    if (projects[i].id === id) {
      project = projects[i];
    }
  }

  const back = "<a class='back' href='#projects'>← Back to projects</a>";

  if (project === null) {
    projectDetail.innerHTML = back + "<p>Project not found.</p>";
    return;
  }

  let screenshots = "";

  if (project.images) {
    for (let i = 0; i < project.images.length; i++) {
      screenshots += `<img class="shot" src="${project.images[i]}" alt="${project.title} screenshot ${i + 1}">`;
    }
  }
  else if (project.image) {
    screenshots = `<img class="shot" src="${project.image}" alt="${project.title} screenshot">`;
  }

  projectDetail.innerHTML = `
    ${back}
    <h2>${project.title}</h2>
    ${buildTags(project.tags)}
    ${screenshots}
    ${buildVideo(project)}
    <h3>About</h3>
    <p>${project.about}</p>
    <h3>What I Learned</h3>
    <p>${project.learned}</p>
    <div class="btns">
      ${buildButton(project.demo, "Demo", "primary")}
      ${buildButton(project.code, "View Code", "ghost")}
      ${buildButton(project.document, "Read Report", "ghost")}
    </div>`;
}

// Shows the correct page based on the URL.
function updatePage() {
  let pageId = location.hash.replace("#", "");
  let navId = pageId;

  if (pageId.startsWith("project/")) {
    showDetail(pageId.replace("project/", ""));
    pageId = "project-detail";
    navId = "projects";
  } else if (pageId !== "featured" && pageId !== "education" && pageId !== "projects") {
    pageId = "home";
    navId = "home";
  }

  for (let i = 0; i < pages.length; i++) {
    pages[i].classList.remove("active");

    if (pages[i].id === pageId) {
      pages[i].classList.add("active");
    }
  }

  for (let i = 0; i < navLinks.length; i++) {
    navLinks[i].removeAttribute("aria-current");

    if (navLinks[i].getAttribute("href") === "#" + navId) {
      navLinks[i].setAttribute("aria-current", "page");
    }
  }

  window.scrollTo(0, 0);
}

// Makes the category tabs clickable.
for (let i = 0; i < tabs.length; i++) {
  tabs[i].addEventListener("click", function () {
    for (let j = 0; j < tabs.length; j++) {
      tabs[j].setAttribute("aria-selected", "false");
    }

    tabs[i].setAttribute("aria-selected", "true");
    showProjects(tabs[i].dataset.cat);
  });
}

window.addEventListener("hashchange", updatePage);
document.getElementById("year").textContent = new Date().getFullYear();

updatePage();
showProjects("personal");
showFeaturedProjects();
