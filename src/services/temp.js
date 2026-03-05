const resume = ` 
  Shubham Singh
  Thane
  "Maharashtra",
  "shubham.singh.dev@gmail.com",
  "+91 9876543210",
  linkedIn: "linkedin.com/in/shubham-singh-dev",
  github: "github.com/shubham-singh",

  professionalSummary:
    "Full Stack Developer with strong experience in building scalable web applications using the MERN stack. Skilled in designing REST APIs, implementing secure authentication systems, and creating responsive user interfaces. Passionate about writing clean code, solving complex problems, and continuously learning modern technologies.",

  TECHNICAL SKILLS: {
    Languages: JavaScript, Java, C++, SQL,
    Frontend: "React.js", "HTML5","Tailwind CSS" ,"Redux",
    Backend: "Node.js", "Express.js
    Database: "MongoDB", "MySQL", "Mongoose",
    DevopsTools: "Git", "GitHub", "Docker", "Postman", "Vercel", "Render"
    Concepts: REST APIS, JWT Authentication, MVC Architect

  workExperience
      role: "Backend Developer",
      company: "TechNova Solutions",
      duration: "Jan 2024 - Present",

     - "Developed scalable REST APIs using Node.js and Express.js.",
     - "Implemented authentication and authorization using JWT.",
     - "Optimized database queries in MongoDB improving API performance by 30%.",
     -  "Collaborated with frontend developers to integrate APIs with React applications.",

      role: "Full Stack Developer",
      company: "CodeCraft Technologies",
      duration: "Jun 2023 - Dec 2023",

     - "Built full-stack applications using the MERN stack.",
     - "Designed responsive UI components using React and Tailwind CSS.",
     - "Integrated backend APIs and managed application state using Redux.",
     - "Implemented real-time features using WebSockets.",

  PROJECTS

      AI Resume Builder
      - Built an AI-powered resume tailoring system using Node.js and Gemini API.
      - Implemented PDF generation using Puppeteer,
      - Stored structured resume data in MongoDB.


      Realtime Chat Application
      - Built using Socket.io and Node.js.
      - Implemented private messaging and group chat features.
      - Designed scalable event-driven backend architeture.

      EDUCATION
      Bachelor or Technology in Computer Science
      Sahyog College of IT Management, 2026
`

const selfDescription = `
I am a MERN stack developer with around 2+ years of experience focused 
on backend and full stack development using Node.js, Express.js, React, 
and MongoDB. I have worked on building scalable REST APIs, implementing 
authentication using JWT, and designing efficient database schemas for 
modern web applications.

I enjoy solving complex backend problems and improving application performance.
Recently, I have been exploring real-time systems using Socket.io and integrating 
AI services such as OpenAI APIs into web applications. I also have basic knowledge 
of Docker and Redis and am continuously learning more about scalable backend architectures.

I am currently seeking backend or full stack developer roles where I can contribute 
to building scalable systems, improve system design skills, and grow my expertise in 
distributed applications and modern cloud-based technologies.
`;

const jobDescription = `
Position: Backend Developer (Node.js)

Location: Remote / Bangalore

We are looking for a Backend Developer with strong experience in Node.js and database design to build scalable and high-performance APIs.

Responsibilities:
- Design and develop scalable RESTful APIs using Node.js and Express.js.
- Build and maintain backend services for modern web applications.
- Optimize database performance using indexing, query optimization, and caching strategies.
- Implement authentication and authorization mechanisms using JWT or OAuth.
- Work with Redis or similar caching solutions to improve system performance.
- Write clean, maintainable, and well-documented code.
- Collaborate with frontend developers, DevOps engineers, and product teams.
- Participate in system design discussions and architecture planning.

Required Skills:
- 2+ years of experience in backend development.
- Strong knowledge of Node.js, Express.js, and REST API development.
- Experience with MongoDB or other NoSQL/SQL databases.
- Understanding of asynchronous programming and event-driven architecture.
- Familiarity with Git version control.
- Basic knowledge of Docker, Redis, or cloud platforms is a plus.

Preferred:
- Experience working with microservices architecture.
- Exposure to distributed systems.
- Knowledge of message queues (kafka, RabbitMQ).
`

module.exports = {
    resume, selfDescription, jobDescription
}