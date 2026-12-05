export const technicalEventsList = [
  {
    key: "paper",
    name: "PAPER PRESENTATION",
    image: "assets/paper.jpg",
    alt: "Paper Presentation",
  },
  {
    key: "project",
    name: "PROJECT PRESENTATION",
    image: "assets/project.jpg",
    alt: "Project Presentation",
  },
  {
    key: "prompt",
    name: "PROMPT ENGINEERING",
    image: "assets/prompt.jpg",
    alt: "Prompt Engineering",
  },
  {
    key: "reverse",
    name: "REVERSE ENGINEERING",
    image: "assets/reverse.jpg",
    alt: "Reverse Engineering",
  },
  {
    key: "line",
    name: "LINE FOLLOWER",
    image: "assets/line.jpg",
    alt: "Line Follower",
  },
  {
    key: "electro",
    name: "ELECTRO BITS",
    image: "assets/electro.jpg",
    alt: "Electro Bits",
  },
  {
    key: "relay",
    name: "CODE RELAY",
    image: "assets/relay.jpg",
    alt: "Code Relay",
    imageClassName: "relay-image",
  },
];

export const TECHNICAL_REGISTER_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSe-bqbcroFWs0uCc3RqGL1KCsQQOwCKo3ONGNfdWePq_psJWw/viewform?usp=header";

export const HACKATHON_REGISTER_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdRo6MTzDPkHYjkBat4YoTWQ8gNjggwIwwHfToPV97GSx2_aA/viewform?usp=header";

export const eventData = {
  paper: {
    title: "PAPER PRESENTATION",
    coordinator: "Bavadharani",
    phone: "95009 36034",
    sections: [
      [
        "EVENT DESCRIPTION",
        [
          "Paper Presentation provides a platform for students to showcase their technical knowledge, research, innovative ideas and understanding of emerging technologies.",
          "Participants must select an engineering, science or emerging-technology topic and prepare a technical paper along with a PowerPoint presentation.",
          "Participants will present their topic before the judges within the time limit announced by the organizers.",
          "The presentation should cover the introduction, key concepts, working principles, applications, advantages, challenges and future scope.",
          "A Question and Answer session will follow the presentation to evaluate technical knowledge and communication skills.",
        ],
      ],
      [
        "RULES AND EVALUATION",
        [
          "Participants must register for the event before taking part.",
          "The topic must be related to engineering, science or emerging technologies.",
          "The presentation must be prepared by the participating team.",
          "Participants must complete their presentation within the allotted time.",
          "Judges will evaluate technical content, originality, clarity, time management and Q&A performance.",
        ],
      ],
    ],
  },

  project: {
    title: "PROJECT PRESENTATION",
    coordinator: "Jayanivash",
    phone: "94422 49452",
    sections: [
      [
        "EVENT WORKFLOW",
        [
          "Idea Screening: Teams submit their project ideas. The best ideas are selected.",
          "Project Presentation: Teams explain their projects using PowerPoint presentations and prototypes.",
          "Pitch Round: Teams explain why their project is useful, what makes it special and how it can solve real-world problems.",
          "Technical Challenge: Judges ask unexpected questions to test the students' technical knowledge.",
        ],
      ],
      [
        "RULES AND GUIDELINES",
        [
          "Teams may present software or hardware-based projects.",
          "Teams must explain their project clearly to the judges.",
          "Participants should be prepared to demonstrate their prototype, if available.",
          "All team members should understand the project and its working.",
          "Judges' decisions will be final.",
        ],
      ],
    ],
  },

  prompt: {
    title: "PROMPT MASTERS – PROMPT ENGINEERING",
    coordinator: "Gokul",
    phone: "96290 04931",
    sections: [
      [
        "EVENT DESCRIPTION",
        [
          "Prompt Masters is a creative AI-based event that challenges participants to use creativity, logical thinking and prompt engineering skills to develop solutions for real-world problems.",
        ],
      ],
      [
        "ROUND 1 – CREATIVE POSTER DESIGN",
        [
          "A problem statement will be provided to participants.",
          "Participants must create a creative and attractive poster using AI tools.",
          "The poster should clearly communicate the problem and its proposed solution.",
        ],
      ],
      [
        "ROUND 2 – WEBSITE DEVELOPMENT",
        [
          "A different problem statement will be provided.",
          "Participants must develop an attractive and user-friendly website using AI tools.",
          "The website should demonstrate an effective and innovative solution.",
        ],
      ],
      ["TIME LIMIT", ["Each round will have a time limit of 15 minutes."]],
      [
        "SELECTION CRITERIA AND REQUIREMENTS",
        [
          "Creativity and innovation.",
          "Logical thinking and problem-solving skills.",
          "Effective use of AI tools and prompt engineering.",
          "Quality and attractiveness of the final output.",
          "How effectively the solution addresses the problem statement.",
          "Participants must bring their own laptop.",
        ],
      ],
    ],
  },

  reverse: {
    title: "REVERSE ENGINEERING",
    coordinator: "Kalpitha Sree",
    phone: "70100 41651",
    sections: [
      [
        "EVENT DESCRIPTION",
        [
          "Reverse Engineering is a multidisciplinary, hands-on ECE event. Participants are given a predefined output, circuit response or working demonstration.",
          "Their task is to analyse the result and work backwards to identify possible input signals, electronic components, circuit configurations and operating principles.",
        ],
      ],
      [
        "DOMAINS COVERED",
        [
          "Digital Electronics: Identify possible logic gates and input combinations from a given output.",
          "Analog Electronics: Identify possible transistor or op-amp configurations from an amplifier response.",
          "Basic Electronics: Identify suitable components and connections from an LED, buzzer or load response.",
          "Sensors and IoT: Identify the possible sensor, controller and input conditions from an automatic system response.",
        ],
      ],
      [
        "EVENT PROCEDURE",
        [
          "Participants will be shown an output, circuit response or working demonstration.",
          "Analyse the result and identify possible input signals, components and circuit blocks.",
          "Explain how the proposed components and inputs can produce the given output.",
          "Depending on the task, participants may draw a circuit diagram, block diagram, truth table or explain the operating principle.",
          "Some rounds may require circuit assembly or simulation, if the setup permits.",
        ],
      ],
      [
        "LEVELS OF DIFFICULTY",
        [
          "Level 1 – Basic: Identify likely components or inputs from a simple output.",
          "Level 2 – Intermediate: Determine a feasible circuit configuration and explain its operation.",
          "Level 3 – Advanced: Reconstruct a possible complete circuit or system from a complex output.",
        ],
      ],
      [
        "RULES AND EVALUATION",
        [
          "Work within the time limit announced for each task.",
          "Work backwards from the given output and provide a technically valid solution.",
          "More than one solution may be accepted if technically correct.",
          "Do not change the required output or operating conditions.",
          "Evaluation is based on component identification, technical reasoning, circuit design, output matching and time management.",
          "Judges' decisions will be final.",
        ],
      ],
      [
        "EXAMPLE CHALLENGE",
        [
          "Given output: An LED turns ON automatically when the surrounding light level becomes low.",
          "A possible solution includes an LDR, a voltage-divider network, a transistor or comparator and an LED with a current-limiting resistor.",
          "Participants must explain how the change in light level controls the LED.",
        ],
      ],
    ],
  },

  line: {
    title: "LINE FOLLOWER",
    coordinator: "Lakshitha",
    phone: "98945 27965",
    sections: [
      [
        "EVENT DESCRIPTION",
        [
          "Line Follower is a robotics challenge in which participants design and operate an autonomous robot that follows a predefined track.",
          "The robot must detect the track using sensors and move along the path without manual control.",
        ],
      ],
      [
        "EVENT PROCEDURE",
        [
          "Each team will be given an opportunity to run its robot on the track.",
          "The robot must follow the marked line from the starting point to the finishing point.",
          "The robot should complete the track as accurately and quickly as possible.",
          "The time taken and successful completion of the track will be considered.",
        ],
      ],
      [
        "RULES AND REGULATIONS",
        [
          "The robot must operate autonomously after it is started.",
          "Manual control of the robot during the run is not permitted.",
          "Participants must use their own robot and permitted components.",
          "Participants must not damage or modify the track.",
          "If the robot leaves the track, the coordinator may allow a restart according to the event rules.",
          "Only the attempts and time recorded by the event coordinators will be considered.",
          "The judges' decision will be final.",
        ],
      ],
      [
        "WINNING CRITERIA",
        [
          "Successful completion of the track.",
          "Accuracy in following the marked path.",
          "Minimum completion time.",
          "Consistent robot performance.",
        ],
      ],
    ],
  },

  electro: {
    title: "ELECTRO BITS – SEQUENTIAL CIRCUIT CHALLENGE",
    coordinator: "Selvakumari",
    phone: "95009 18663",
    sections: [
      [
        "EVENT DESCRIPTION",
        [
          "ELECTRO BITS is a hands-on electronics challenge in which participants build and progressively upgrade a digital circuit.",
          "Each team starts with a basic circuit. After completing and demonstrating it successfully, they receive the next task, which adds components or functionality to the same circuit system.",
        ],
      ],
      [
        "EVENT PROCEDURE",
        [
          "Each participant or team will receive an initial basic circuit task.",
          "After completing the circuit, the team must demonstrate its correct operation to the coordinator or judge.",
          "Once verified, the team will receive the next circuit task.",
          "Each new stage will extend the previously completed circuit.",
          "Depending on the available time, 3 or 4 sequential stages will be conducted.",
          "Participants must complete all stages in order and within the allotted time.",
        ],
      ],
      [
        "WINNING CRITERIA",
        [
          "The first team to complete all stages correctly will be awarded first place.",
          "The next fastest teams to complete all stages correctly will be considered for second and third places.",
          "A circuit must function correctly to qualify as completed. Speed alone will not determine the result.",
        ],
      ],
      [
        "RULES AND REGULATIONS",
        [
          "All stages must be completed sequentially. Skipping a stage is not permitted.",
          "Participants must build on or modify the same circuit system throughout the challenge.",
          "Each stage must be verified before the next task is issued.",
          "Participants are responsible for checking connections and correcting faults before requesting verification.",
          "Only components and resources permitted by the coordinators may be used.",
          "Judges' decisions regarding circuit functionality and final rankings will be final.",
        ],
      ],
      [
        "EVALUATION PARAMETERS",
        [
          "Circuit Accuracy: Correct component connections and expected output.",
          "Functionality: The circuit operates as required at each stage.",
          "Completion Time: Time taken to complete all assigned stages.",
          "Sequential Progression: Successful completion and verification of every stage in order.",
        ],
      ],
      [
        "EVENT OBJECTIVE",
        [
          "To assess practical electronics knowledge, circuit-building skills, troubleshooting ability, logical thinking and time management through progressively challenging circuit tasks.",
        ],
      ],
    ],
  },

  relay: {
    title: "CODE RELAY – THINK, CODE & CONQUER",
    coordinator: "Jerish",
    phone: "63853 04648",
    sections: [
      [
        "EVENT DESCRIPTION",
        [
          "Code Relay is an exciting team-based programming competition designed to test programming knowledge, logical thinking, debugging abilities and problem-solving skills.",
          "The event consists of two challenging rounds.",
        ],
      ],
      [
        "ROUND 1 – PRELIMINARY ROUND",
        [
          "Participants will answer multiple-choice questions based on programming fundamentals.",
          "Questions will include output prediction and logical reasoning.",
          "Participants who qualify will advance to the coding round.",
        ],
      ],
      [
        "ROUND 2 – CODING ROUND",
        [
          "Shortlisted participants will solve a series of programming challenges.",
          "The round consists of four easy-level problems and two medium-level problems.",
          "All problems must be solved within the time limit announced by the organizers.",
        ],
      ],
      [
        "RULES AND EVALUATION",
        [
          "Teams must follow the instructions provided by the event coordinators.",
          "Participants must complete the challenges within the allotted time.",
          "Solutions will be evaluated based on correctness, coding efficiency, accuracy and problem-solving ability.",
          "Teamwork and quick thinking are encouraged.",
        ],
      ],
    ],
  },
};

export const hackathonPhases = [
  {
    step: 1,
    side: "left",
    image: "assets/hack_1.jpg",
    imageAlt: "Phase 1",
    phase: "PHASE 1",
    title: "Registration & Abstract Submission",
    date: "📅 December 5 – December 25, 2026",
    paragraphs: [
      "Register your team and submit an abstract and ppt based on your own problem statement.",
      "Registration and abstract submission are completely free!",
    ],
    registerUrl: HACKATHON_REGISTER_URL,
  },
  {
    step: 2,
    side: "right",
    image: "assets/hack_2.jpg",
    imageAlt: "Phase 2",
    phase: "PHASE 2",
    title: "Review & Shortlisting",
    date: "📅 December 26 – January 5, 2026",
    paragraphs: [
      "Abstracts will be evaluated by industry experts and senior professors of Kongu Engineering College.",
      "The best teams will be shortlisted.",
    ],
  },
  {
    step: 3,
    side: "left",
    image: "assets/hack_3.jpg",
    imageAlt: "Phase 3",
    phase: "PHASE 3",
    title: "Shortlisted Teams Announcement",
    date: "📅 January 5, 2026",
    paragraphs: ["Official announcement of shortlisted teams."],
  },
  {
    step: 4,
    side: "right",
    image: "assets/hack_4.jpg",
    imageAlt: "Phase 4",
    phase: "PHASE 4",
    title: "Final Registration (Paid)",
    date: "📅 January 5 – January 15, 2026",
    paragraphs: [
      "Shortlisted teams must complete their registration by paying the prescribed fee.",
    ],
  },
];

export const flagshipEvents = [
  {
    title: "IMPULZI 2024",
    date: "October 23, 2024",
    image: "assets/FE_1.jpg",
    alt: "IMPULZI 2024 poster",
    completed: true,
  },
  {
    title: "PRATHIYOGITHA SOFTWARE HACKATHON",
    date: "April 11 & 12, 2025",
    image: "assets/FE_2.png",
    alt: "PRATHIYOGITHA Software Hackathon poster",
    completed: true,
  },
  {
    title: "PRATHIYOGITHA 2K25",
    date: "April 11 & 12, 2025",
    image: "assets/FE_3.png",
    alt: "PRATHIYOGITHA 2K25 poster",
    completed: true,
  },
  {
    title: "IMPULZI'25",
    date: "September 29, 2025",
    image: "assets/FE_4.jpeg",
    alt: "IMPULZI 2025 poster",
    completed: true,
  },
  {
    title: "PRATHIYOGITHA VOL - II",
    date: "January 23 & 24, 2026",
    image: "assets/FE_5.jpg",
    alt: "PRATHIYOGITHA Volume II poster",
    completed: true,
  },
  {
    title: "IMPULZI'26",
    date: "September 21, 2026",
    image: "assets/FE_6.png",
    alt: "IMPULZI 2026 poster",
    completed: true,
  },
  {
    title: "PRATHIYOGITHA VOL - III",
    date: "January 29 & 30, 2027",
    image: "assets/FE_7.jpg",
    alt: "PRATHIYOGITHA Volume III poster",
    completed: false,
  },
];
