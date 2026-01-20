import { Injectable } from "@nestjs/common";

@Injectable()
export class ExperienceService {
  findAll() {
    return [
      {
        id: "storable",
        company: "Storable",
        position: "Software Engineer II",
        location: "Hyderabad, India",
        startDate: "2024-10",
        endDate: null,
        current: true,
        achievements: [
          "Designed ER diagrams and implemented BFF architecture for a new auction platform, migrating from the old system and gradually replacing the legacy backend with a new backend and frontend",
          "Developed Node.js wrapper for PHP Yii API in an auction app, integrating Cognito for authentication",
          "Migrated users from the legacy platform to the new system and implemented Grafana for monitoring",
          "Transitioned to Marketplace team, optimizing SEO to boost search rankings",
        ],
      },
      {
        id: "geekyants",
        company: "Geekyants / ABB",
        position: "Software Engineer III",
        location: "Bangalore, India",
        startDate: "2021-12",
        endDate: "2024-09",
        current: false,
        achievements: [
          "Built custom Appsmith widgets and implemented secure authentication with SignalR",
          "Developed scalable applications with reusable UI components and performance optimizations (e.g., code splitting)",
          "Enhanced real-time communication using DevExpress and cross-frame integrations",
        ],
      },
      {
        id: "kreditbee",
        company: "Kreditbee",
        position: "Software Engineer",
        location: "Bangalore, India",
        startDate: "2021-03",
        endDate: "2021-10",
        current: false,
        achievements: [
          "Created reusable React components and improved performance with code splitting",
          "Conducted unit/integration tests to ensure maintainability",
        ],
      },
    ];
  }
}
