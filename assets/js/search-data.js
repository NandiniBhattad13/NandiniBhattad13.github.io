// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-completed-a-summer-internship-at-deutsche-bank-india",
          title: 'Completed a summer internship at Deutsche Bank, India.',
          description: "",
          section: "News",},{id: "news-graduated-with-distinction-from-the-indian-institute-of-technology-kanpur-with-a-bachelor-of-science-in-statistics-and-data-science-and-a-minor-in-machine-learning",
          title: 'Graduated with Distinction from the Indian Institute of Technology, Kanpur with a Bachelor...',
          description: "",
          section: "News",},{id: "news-joined-the-national-university-of-singapore-as-a-phd-student-in-statistics-and-data-science-advised-by-prof-yan-shuo-tan-and-prof-bibhas-chakraborty",
          title: 'Joined the National University of Singapore as a PhD student in Statistics and...',
          description: "",
          section: "News",},{id: "news-new-preprint-privacy-without-regret-differentially-private-inference-time-alignment-with-sayak-ray-chowdhury-and-ishi-jain-under-review-at-iclr-2027",
          title: 'New preprint: Privacy Without Regret: Differentially Private Inference-Time Alignment, with Sayak Ray Chowdhury...',
          description: "",
          section: "News",},{id: "projects-approximate-thompson-sampling-for-contextual-bandits",
          title: 'Approximate Thompson Sampling for Contextual Bandits',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-bayesian-inference-based-on-expected-evaluation",
          title: 'Bayesian Inference Based on Expected Evaluation',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-personalized-recommendation-in-transport-itinerary",
          title: 'Personalized Recommendation in Transport Itinerary',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-probabilistic-assignment-rules-with-restricted-fractional-endowments",
          title: 'Probabilistic Assignment Rules with Restricted Fractional Endowments',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-study-of-non-parametric-regression",
          title: 'Study of Non-Parametric Regression',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-abstractive-text-summarization",
          title: 'Abstractive Text Summarization',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-sentiment-analysis",
          title: 'Sentiment Analysis',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-the-illusion-of-thinking-evaluating-large-reasoning-models",
          title: 'The Illusion of Thinking: Evaluating Large Reasoning Models',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6E%61%6E%64%69%6E%69_%62%68%61%74%74%61%64@%75.%6E%75%73.%65%64%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/NandiniBhattad13", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/nandini-bhattad-523824225", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
