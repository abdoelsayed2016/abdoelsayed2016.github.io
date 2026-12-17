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
          title: "cv",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "post-a-post-with-plotly-js",
        
          title: "a post with plotly.js",
        
        description: "this is what included plotly.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/plotly/";
          
        },
      },{id: "post-a-post-with-image-galleries",
        
          title: "a post with image galleries",
        
        description: "this is what included image galleries could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/photo-gallery/";
          
        },
      },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-a-post-with-tabs",
        
          title: "a post with tabs",
        
        description: "this is what included tabs in a post could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/tabs/";
          
        },
      },{id: "post-a-post-with-typograms",
        
          title: "a post with typograms",
        
        description: "this is what included typograms code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/typograms/";
          
        },
      },{id: "post-a-post-that-can-be-cited",
        
          title: "a post that can be cited",
        
        description: "this is what a post that can be cited looks like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/post-citation/";
          
        },
      },{id: "post-a-post-with-pseudo-code",
        
          title: "a post with pseudo code",
        
        description: "this is what included pseudo code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/pseudocode/";
          
        },
      },{id: "post-a-post-with-code-diff",
        
          title: "a post with code diff",
        
        description: "this is how you can display code diffs",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/code-diff/";
          
        },
      },{id: "post-a-post-with-advanced-image-components",
        
          title: "a post with advanced image components",
        
        description: "this is what advanced image components could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/advanced-images/";
          
        },
      },{id: "post-a-post-with-vega-lite",
        
          title: "a post with vega lite",
        
        description: "this is what included vega lite code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/vega-lite/";
          
        },
      },{id: "post-a-post-with-geojson",
        
          title: "a post with geojson",
        
        description: "this is what included geojson code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/geojson-map/";
          
        },
      },{id: "post-a-post-with-echarts",
        
          title: "a post with echarts",
        
        description: "this is what included echarts code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/echarts/";
          
        },
      },{id: "post-a-post-with-chart-js",
        
          title: "a post with chart.js",
        
        description: "this is what included chart.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/chartjs/";
          
        },
      },{id: "post-a-post-with-tikzjax",
        
          title: "a post with TikZJax",
        
        description: "this is what included TikZ code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tikzjax/";
          
        },
      },{id: "post-a-post-with-bibliography",
        
          title: "a post with bibliography",
        
        description: "an example of a blog post with bibliography",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/post-bibliography/";
          
        },
      },{id: "post-a-post-with-jupyter-notebook",
        
          title: "a post with jupyter notebook",
        
        description: "an example of a blog post with jupyter notebook",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/jupyter-notebook/";
          
        },
      },{id: "post-a-post-with-custom-blockquotes",
        
          title: "a post with custom blockquotes",
        
        description: "an example of a blog post with custom blockquotes",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/custom-blockquotes/";
          
        },
      },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
        
          title: "a post with table of contents on a sidebar",
        
        description: "an example of a blog post with table of contents on a sidebar",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/sidebar-table-of-contents/";
          
        },
      },{id: "post-a-post-with-audios",
        
          title: "a post with audios",
        
        description: "this is what included audios could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/audios/";
          
        },
      },{id: "post-a-post-with-videos",
        
          title: "a post with videos",
        
        description: "this is what included videos could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/videos/";
          
        },
      },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
        
          title: "displaying beautiful tables with Bootstrap Tables",
        
        description: "an example of how to use Bootstrap Tables",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tables/";
          
        },
      },{id: "post-a-post-with-table-of-contents",
        
          title: "a post with table of contents",
        
        description: "an example of a blog post with table of contents",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/table-of-contents/";
          
        },
      },{id: "post-a-post-with-giscus-comments",
        
          title: "a post with giscus comments",
        
        description: "an example of a blog post with giscus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/giscus-comments/";
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "post-a-post-with-redirect",
        
          title: "a post with redirect",
        
        description: "you can also redirect to assets like pdf",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/example_pdf.pdf";
          
        },
      },{id: "post-a-post-with-diagrams",
        
          title: "a post with diagrams",
        
        description: "an example of a blog post with diagrams",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/diagrams/";
          
        },
      },{id: "post-a-distill-style-blog-post",
        
          title: "a distill-style blog post",
        
        description: "an example of a distill-style blog post and main elements",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/distill/";
          
        },
      },{id: "post-a-post-with-twitter",
        
          title: "a post with twitter",
        
        description: "an example of a blog post with twitter",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/twitter/";
          
        },
      },{id: "post-a-post-with-disqus-comments",
        
          title: "a post with disqus comments",
        
        description: "an example of a blog post with disqus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/disqus-comments/";
          
        },
      },{id: "post-a-post-with-math",
        
          title: "a post with math",
        
        description: "an example of a blog post with some math",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/math/";
          
        },
      },{id: "post-a-post-with-code",
        
          title: "a post with code",
        
        description: "an example of a blog post with some code",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/code/";
          
        },
      },{id: "post-a-post-with-images",
        
          title: "a post with images",
        
        description: "this is what included images could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/images/";
          
        },
      },{id: "post-a-post-with-formatting-and-links",
        
          title: "a post with formatting and links",
        
        description: "march &amp; april, looking forward to summer",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/formatting-and-links/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-️-march-2024-one-paper-accepted-at-sigir-2024",
          title: '🗓️ March 2024 – One paper accepted at SIGIR 2024.',
          description: "",
          section: "News",},{id: "news-️-april-2024-our-survey-paper-accepted-at-acm-computing-surveys",
          title: '🗓️ April 2024 – Our survey paper accepted at ACM Computing Surveys.',
          description: "",
          section: "News",},{id: "news-️-september-2024-two-papers-accepted-at-emnlp-2024-findings-first-paper-and-second-paper",
          title: '🗓️ September 2024 – Two papers accepted at EMNLP 2024 Findings: First paper...',
          description: "",
          section: "News",},{id: "news-️-october-2024-one-paper-accepted-at-miccai-2024",
          title: '🗓️ October 2024 – One paper accepted at MICCAI 2024.',
          description: "",
          section: "News",},{id: "news-️-december-2024-one-paper-accepted-at-coling-2025",
          title: '🗓️ December 2024 – One paper accepted at COLING 2025.',
          description: "",
          section: "News",},{id: "news-️-january-2025-one-paper-accepted-at-naacl-2025",
          title: '🗓️ January 2025 – One paper accepted at NAACL 2025.',
          description: "",
          section: "News",},{id: "news-️-january-2025-one-paper-accepted-at-isbi-2025",
          title: '🗓️ January 2025 – One paper accepted at ISBI 2025.',
          description: "",
          section: "News",},{id: "news-️-february-2025-we-released-rankify-a-python-toolkit-for-retrieval-re-ranking-and-rag",
          title: '🗓️ February 2025 – We released Rankify, a Python toolkit for retrieval, re-ranking,...',
          description: "",
          section: "News",},{id: "news-️-april-2025-one-paper-accepted-at-sigir-2025",
          title: '🗓️ April 2025 – One paper accepted at SIGIR 2025.',
          description: "",
          section: "News",},{id: "news-️-may-2025-one-paper-accepted-at-acl-findings-2025",
          title: '🗓️ May 2025 – One paper accepted at ACL Findings 2025.',
          description: "",
          section: "News",},{id: "news-️-august-2025-three-papers-accepted-at-emnlp-2025-first-paper-main-second-paper-findings-and-third-paper-findings",
          title: '🗓️ August 2025 – Three papers accepted at EMNLP 2025: First paper (Main),...',
          description: "",
          section: "News",},{id: "news-️-august-2025-two-papers-accepted-at-cikm-2025-first-paper-demo-and-second-paper-full-research",
          title: '🗓️ August 2025 – Two papers accepted at CIKM 2025: First paper (Demo)...',
          description: "",
          section: "News",},{id: "news-️-october-2025-one-paper-accepted-at-wsdm-2026-acceptance-rate-16",
          title: '🗓️ October 2025 – One paper accepted at WSDM 2026. Acceptance rate: ~16%....',
          description: "",
          section: "News",},{id: "news-️-january-2026-our-negative-sampling-survey-paper-accepted-at-eacl-2026-acceptance-rate-20",
          title: '🗓️ January 2026 – Our Negative Sampling Survey paper accepted at EACL 2026....',
          description: "",
          section: "News",},{id: "news-️-april-2026-our-paper-are-llm-based-retrievers-worth-their-cost-accepted-at-sigir-2026-core-a",
          title: '🗓️ April 2026 – Our Paper “Are LLM-Based Retrievers Worth Their Cost?” accepted...',
          description: "",
          section: "News",},{id: "news-️-april-2026-three-papers-accepted-at-acl-2026-first-paper-main-second-paper-main-and-third-paper-findings",
          title: '🗓️ April 2026 – Three papers accepted at ACL 2026: First paper (Main),...',
          description: "",
          section: "News",},{id: "news-may-2026-two-papers-accepted-mm-bright-at-kdd-2026-and-rankify-at-acl-2026-demo",
          title: 'May 2026 - Two papers accepted: MM-BRIGHT at KDD 2026 and Rankify at...',
          description: "",
          section: "News",},{id: "news-august-2026-one-short-paper-accepted-at-cikm-2026-difficulty-gated-fusion-of-reasoning-views-for-temporal-retrieval",
          title: 'August 2026 - One short paper accepted at CIKM 2026: “Difficulty-Gated Fusion of...',
          description: "",
          section: "News",},{id: "news-august-2026-our-shared-task-reteco-reasoning-oriented-retrieval-was-accepted-for-semeval-2027-github",
          title: 'August 2026 - Our shared task RETECO: Reasoning-Oriented Retrieval was accepted for SemEval-2027...',
          description: "",
          section: "News",},{id: "news-️-august-2026-hinteval-an-open-source-toolkit-for-hint-generation-and-evaluation-accepted-at-emnlp-2026-demo-paper-code",
          title: '💡🛠️ August 2026 - HintEval, an open-source toolkit for hint generation and evaluation,...',
          description: "",
          section: "News",},{id: "news-august-2026-10-papers-accepted-at-emnlp-2026-9-main-conference-papers-obliq-ir-memora-sustainableqa-tempo-argus-retriever-popular-options-smallreason-colbert-moca-agent-and-magnitude-mirage-and-1-findings-paper-regreact",
          title: '🎉📚 August 2026 - 10 papers accepted at EMNLP 2026: 9 Main Conference...',
          description: "",
          section: "News",},{id: "news-september-2026-graduated-with-a-ph-d-in-computer-science-from-the-university-of-innsbruck-with-honors-receiving-sehr-gut-1-the-highest-grade-in-the-austrian-grading-system",
          title: '🎓 September 2026 - Graduated with a Ph.D. in Computer Science from the...',
          description: "",
          section: "News",},{id: "news-️-october-2026-serving-as-an-area-chair-for-the-october-2026-cycle-of-acl-rolling-review-arr",
          title: '📝🏛️ October 2026 - Serving as an Area Chair for the October 2026...',
          description: "",
          section: "News",},{id: "news-november-2026-excise-query-side-exclusion-for-late-interaction-retrieval-accepted-at-the-eacl-2027-main-conference",
          title: '🎉📄 November 2026 - EXCISE: Query-Side Exclusion for Late-Interaction Retrieval accepted at the...',
          description: "",
          section: "News",},{id: "news-december-2026-when-longer-queries-degrade-late-interaction-retrieval-accepted-at-ecir-2027",
          title: '🎉📄 December 2026 - When Longer Queries Degrade Late-Interaction Retrieval accepted at ECIR...',
          description: "",
          section: "News",},{id: "news-december-2026-recurrent-reading-for-single-vector-retrieval-accepted-at-iclr-2027",
          title: '🎉📄 December 2026 - Recurrent Reading for Single-Vector Retrieval accepted at ICLR 2027....',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%61%62%64%65%6C%72%61%68%6D%61%6E.%61%62%64%61%6C%6C%61%68@%75%69%62%6B.%61%63.%61%74", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/abdoelsayed2016", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/abdelrahman-abdallah-b61030122", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=uoXhF1QAAAAJ", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/perdactor", "_blank");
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
