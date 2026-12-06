# Healthcare Provider Management System

## Project Overview
A personal full-stack healthcare application designed to manage healthcare provider registration, profile information and administrative operations.

## Technology Stack
- Frontend: React.js, JavaScript, HTML5, CSS3
- Backend: Java 21, Spring Boot, Spring MVC
- Database: MySQL
- ORM: Spring Data JPA, Hibernate
- Integration: RESTful APIs
- Build Tools: Maven, npm
- CI: GitHub Actions
- Version Control: Git and GitHub
- Planned API Testing: Postman

## Implemented Features
- Healthcare provider registration interface
- Provider information management
- Backend CRUD operations
- REST API endpoints
- Layered backend architecture
- Basic exception handling
- MySQL database configuration
- Automated frontend and backend builds

## REST API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/providers | Retrieve all providers |
| GET | /api/providers/{id} | Retrieve a provider |
| POST | /api/providers | Register a provider |
| PUT | /api/providers/{id} | Update a provider |
| DELETE | /api/providers/{id} | Delete a provider |

## Application Architecture

React.js Frontend
        |
RESTful APIs
        |
Spring Boot Controller
        |
Service Layer
        |
Repository Layer
        |
MySQL Database

## Database Fields
- Provider ID
- Name
- Specialization
- Email
- Phone
- Status

## Continuous Integration
GitHub Actions automatically builds the Java Spring Boot backend and React.js frontend whenever changes are pushed to the main branch.

## Build Status
- Backend Build: Successful
- Frontend Build: Successful
- GitHub Actions Workflow: Successful

## Upcoming Enhancements
- Role-based access control
- Authentication and authorization
- Advanced data validation
- Provider search and filtering
- MySQL connectivity verification
- End-to-end integration testing
- Application deployment

## Project Status
In Development - Backend and frontend builds completed successfully. Runtime and integration testing are pending.