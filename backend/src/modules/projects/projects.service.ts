import { Injectable } from "@nestjs/common";

@Injectable()
export class ProjectsService {
  findAll() {
    return [
      {
        id: "pathfinding",
        title: "Path Finding Algorithms Visualizer",
        description:
          "Interactive visualization tool for shortest path algorithms",
        problem:
          "Understanding complex pathfinding algorithms can be challenging without visual representation. This project makes Dijkstra's and DFS algorithms intuitive and educational.",
        technologies: [
          "JavaScript",
          "HTML5",
          "CSS3",
          "Algorithms",
          "Data Structures",
        ],
        features: [
          "Real-time visualization of Dijkstra's algorithm",
          "Depth-First Search (DFS) implementation",
          "Interactive grid for creating obstacles",
          "Step-by-step algorithm execution",
          "Performance metrics and comparison",
        ],
        link: "https://krisara4727.github.io/pathfinding-dijkstra-and-dfs-/",
        github: "https://github.com/krisara4727/pathfinding-dijkstra-and-dfs-",
        date: "2020-08",
      },
      {
        id: "ecommerce",
        title: "E-Commerce Platform",
        description:
          "Full-stack MERN application with authentication and cart functionality",
        problem:
          "Built a complete e-commerce solution demonstrating full-stack development skills with modern web technologies and best practices.",
        technologies: [
          "MongoDB",
          "Express",
          "React",
          "Node.js",
          "JWT",
          "Redux",
        ],
        features: [
          "User authentication with JWT",
          "Product catalog with search and filters",
          "Shopping cart functionality",
          "Order management system",
          "Responsive design for all devices",
          "RESTful API architecture",
        ],
        github: "https://github.com/krisara4727",
        date: "2020-09",
      },
    ];
  }
}
