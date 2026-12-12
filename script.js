const scenes = [
  {
    category: "POLICY & DESIGN",
    kicker: "01 — POLICY & DESIGN",
    title: "How does tagging enable or constrain user agency, within the context of replies and feed customization?",
    image:
      "./assets/Policy & Design textposts.png",
    alt: "IMAGE DESC",
    credit: "ganondoodle.tumblr.com, @Ren________Idk on Twitter/X, werewolftits.tumblr.com, lierdumoa.tumblr.com",
    notes: [
      { position: "tag-your-shit", text: "In this post, a user points out Tumblr’s “mostly” acceptable ability to curate one’s own experience, in comparison to other platforms. In the tags of this post, which I did not include because of their length, the user compares Tumblr to Bluesky and YouTube, and wishes that some of the features that Tumblr has would also be present on Bluesky and YouTube."
 },
      { position: "misinformation", text: "This post comments on the culture that has formed within Tumblr of believing the platform to be better than others of the like (TikTok, Twitter/X, Reddit), and how it is hypocritical to criticise other apps for things that also occur on Tumblr. Another user (in the tags, which the OP (Original Poster) deemed worthy of being added onto the post as a reblog) references cartoonist Tom Gauld’s 2015 comic “Our Blessed Homeland”. Another user reblogs and comments on how the dynamic of misinformation is different on Tumblr than it is on TikTok, saying that they are not being fed misinformation by the platform of Tumblr, but are feeding themself misinformation as a result of their own customization; perhaps unknowingly confirming the phenomenon that was referenced beforehand." },
      { position: "block-by-block", text: "Notably, this post is not from Tumblr, but from Twitter/X. However, it has still been chosen for this analysis because it is proof that the attitudes expressed within the post exist during our time. In this post, a user reveals the extent of their “customization” with the sheer number of accounts they have blocked or muted. It suggests that the user has manually gone to great lengths to create a feed that they approve of. This shows that some users value feed customization enough to go to such an extreme." },
    ],
  },
  {
    category: "BUSINESS PRESSURES",
    kicker: "02 — BUSINESS PRESSURES",
    title: "How do recommendation and advertising systems assign value to user activity and tagging practices?",
    image:
      "./assets/Business Pressures textposts.png",
    alt: "IMAGE DESC",
    credit: "tearlessrain.tumblr.com, spartanlocke.tumblr.com, raesoldblogg.tumblr.com, aconstantstateofbladerunner.tumblr.com, nat-20s.tumblr.com",
    notes: [
      { position: "lab-rat", text: "This post points out a dynamic between Tumblr, its users, and advertisers/corporations. There is a genre of post that exists where users take pictures of the bizarre ads they are served. The OP (Original Poster) finds humor in how Tumblr is used as a “testing ground”, which explains the bizarre ads, and how they find the situation humorous. Two other users express a kind of pride in Tumblr and its features which they perceive to be better than those on other platforms. One user attaches an example of an ad they were served, which further correlates to the connection the OP was pointing out." },
      { position: "become-unmarketable", text: "This post observes how things trend on Tumblr differently than they do on other platforms, and how users seem to be more interested in old media that have little to no current marketability. The OP (Original Poster) relates this to defying authority, and being “unmarketable”. This displays another attitude within Tumblr culture, which is the (perceived) rejection of authority present in advertisers/corporations." 

      },
    ],
  },
  {
    category: "CULTURAL NORMS",
    kicker: "03 — CULTURAL NORMS",
    title: "How do users develop and maintain informal etiquette around tags, and how does that etiquette reflect their expectations of the platform?",
    image:
      "./assets/Cultural Norms texposts.png",
    alt: "IMAGE DESC",
    credit: "mamatater.tumblr.com, eugeniedanglars.tumblr.com, likeadevils.tumblr.com, theprideful.tumblr.com, maxz-b.tumblr.com",
    notes: [
      { position: "invisible-ink", text: "In this post, the OP (Original Poster) muses how Tumblr users do not use the tags of posts to do what the platform intended the tags to be used for. According to Tumblr as a platform, tags are meant for categorizing posts, for finding other posts in the same category, and for the platform to use to recommend you other content. While there are tags that are employed in this way, a great many other tags are used for somewhat private commentary and replies for only certain users to see. This is an example of an etiquette formed on Tumblr that was not directly encouraged by the platform itself." },
      { position: "fandom-etiquette", text: "In this post, the OP (Original Poster) references a nonspecific post they saw that claimed “fandom etiquette isn’t real.” In this context, a “fandom” is an online community of fans dedicated to a person, place, or thing. They point out that other forms of etiquette are also not “real” in the sense that they are all socially manufactured. The OP then reasons that because of the state of the world, it is a good thing to have a community where kind and polite behavior is socially expected, especially in fandom, which is something people engage in for fun." },
      { position: "wall-of-bullshit", text: " In this post, a user’s spouse, who is presumably not a Tumblr user, asks them about Tumblr. The spouse is asking about Tumblr’s blogging etiquette, and what kind of posts are socially acceptable. Another user, in the tags, comments on how “back in their day” others would celebrate someone for posting the kinds of posts that are not acceptable now. This shows that there is an etiquette that exists, and that what is socially acceptable within etiquette has changed over the years." },
      { position: "etiquette", text: " This post is a user’s attempt to communicate how certain features are used according to the etiquette that has developed among Tumblr users while blogging. The OP (Original Poster) covers reblogs with text, replies, and the tags." },
      { position: "the-dude-nobody-invited", text: "This post points out two of the potential social outcomes from replying to a post (in the replies). One image is of “The School of Athens” by Raphael which online has become shorthand for deep, respectable philosophical discussions, implying that the reply would be well received and spark discussion. The other image is of someone with text overlaid labeling them as “the dude nobody invited”, implying that the reply would be an unwanted addition. This displays another aspect of Tumblr etiquette that has surrounded the platform’s features." },
    ],
  },
];

const image = document.querySelector("#scene-image");
const stage = document.querySelector("#photo-stage");
const trigger = document.querySelector("#image-trigger");
const annotations = document.querySelector("#annotations");
const dots = document.querySelector("#slide-dots");
const previousButton = document.querySelector("#previous-button");
const nextButton = document.querySelector("#next-button");
let activeIndex = 0;

function renderAnnotations(scene) {
  annotations.replaceChildren(
    ...scene.notes.map((note, index) => {
      const card = document.createElement("article");
      card.className = "note-card";
      card.dataset.position = note.position;
      card.style.transitionDelay = `${index * 70}ms`;

      const number = document.createElement("span");
      number.className = "note-number";
      number.textContent = `DETAIL 0${index + 1}`;

      const text = document.createElement("p");
      text.className = "note-text";
      text.textContent = note.text;

      card.append(number, text);
      return card;
    }),
  );
}

function renderDots() {
  dots.replaceChildren(
    ...scenes.map((scene, index) => {
      const button = document.createElement("button");
      button.className = "dot-button";
      button.type = "button";
      button.setAttribute("aria-label", `Show image ${index + 1}: ${scene.title}`);
      button.setAttribute("aria-current", index === activeIndex ? "true" : "false");
      button.addEventListener("click", () => showScene(index));
      return button;
    }),
  );
}

function showScene(index) {
  activeIndex = (index + scenes.length) % scenes.length;
  const scene = scenes[activeIndex];

  stage.classList.remove("has-notes");
  stage.classList.add("is-changing");
  trigger.setAttribute("aria-expanded", "false");
  trigger.setAttribute("aria-label", "Reveal notes about this image");

  document.querySelector("#scene-index").textContent = `0${activeIndex + 1}`;
  document.querySelector("#scene-count").innerHTML =
    `0${activeIndex + 1} <span>/</span> 0${scenes.length}`;
  document.querySelector("#scene-category").textContent = scene.category;
  document.querySelector("#caption-kicker").textContent = scene.kicker;
  document.querySelector("#scene-title").textContent = scene.title;
  document.querySelector("#scene-description").textContent = scene.description;
  document.querySelector("#image-credit").textContent = scene.credit;

  renderAnnotations(scene);
  renderDots();
  image.addEventListener(
    "load",
    () => stage.classList.remove("is-changing"),
    { once: true },
  );
  image.addEventListener(
    "error",
    () => {
      stage.classList.remove("is-changing");
      console.error(`Unable to load gallery image: ${scene.image}`);
    },
    { once: true },
  );
  image.src = scene.image;
  image.alt = scene.alt;
  if (image.complete) stage.classList.remove("is-changing");
}

trigger.addEventListener("click", () => {
  const isExpanded = stage.classList.toggle("has-notes");
  trigger.setAttribute("aria-expanded", String(isExpanded));
  trigger.setAttribute(
    "aria-label",
    isExpanded ? "Hide notes about this image" : "Reveal notes about this image",
  );
});

previousButton.addEventListener("click", () => showScene(activeIndex - 1));
nextButton.addEventListener("click", () => showScene(activeIndex + 1));

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "ArrowLeft") showScene(activeIndex - 1);
  if (event.key === "ArrowRight") showScene(activeIndex + 1);
});

showScene(activeIndex);
