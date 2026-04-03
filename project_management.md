# CultureConnect: Project Management & System Flow

## 1. System Architecture & Project Flowchart

Below is a flowchart representing the architecture and data flow for the CultureConnect platform.

```mermaid
graph TD
    subgraph Client [Frontend - React.js]
        A1[User Interface]
        A2[React Router]
        A3[Axios API Client]
        A1 --> A2
        A2 --> A3
    end

    subgraph Server [Backend - Node.js / Express]
        B1[Express API Router]
        B2[Authentication Middleware]
        B3[Controllers]
        B4[Sequelize ORM]
        
        B1 --> B2
        B2 --> B3
        B3 --> B4
    end

    subgraph Database [Database Layer]
        C1[(SQLite / MySQL Database)]
        C2[Users Table]
        C3[SMEs Table]
        C4[Votes/Reviews Table]
        
        C1 --- C2
        C1 --- C3
        C1 --- C4
    end

    A3 -- "HTTP GET/POST/PUT/DELETE" --> B1
    B4 -- "SQL Queries" --> C1
    
    User((User)) -->|Interacts with| A1
    A1 -.-> |Displays Data| User
```

---

## 2. Discussion on Project Management (10 Marks)

Effective project management is the cornerstone of successful software development, ensuring that a team can deliver a complex product like **CultureConnect** on time while meeting all system requirements. For this platform, an Agile methodology (specifically Kanban or Scrum) was identified as the most suitable approach because it embraces iterative development and flexible prioritization. 

### Structuring the Workflow and Task Sharing
In managing the CultureConnect project, tasks are primarily managed through a central agile board and source-controlled via Git/GitHub. Task sharing is not arbitrarily divided; instead, it is deliberately split based on component architecture (e.g., Frontend vs. Backend vs. Database) and functionality logic. 

**Specific Examples of Task Breakdown:**
1. **Database & Infrastructure Phase:** Before any UI is coded, the foundational layer must be established. A specific task would be "Design and implement MySQL/SQLite Schema." This task is then shared or assigned to the backend specialist. It is further broken into subtasks such as:
   - *Subtask A:* Draft Entity-Relationship Diagram (ERD).
   - *Subtask B:* Write Sequelize Models for `User`, `SME`, and `Review`.
   - *Subtask C:* Create seed data for the local environment.

2. **API Development Phase:** Once the database exists, the team must expose this data. A project management ticket is created for "Resident Registration Endpoint." If two members are paired on this, one writes the Express.js validation schema (using Zod), and the other handles the password hashing logic using bcrypt. This isolation ensures developers are working parallel without causing merge conflicts. 

3. **Frontend Integration Phase:** Tasks on the frontend are broken down by views and components. For example, the "SME Leaderboard View" task requires fetching data from the backend. The project manager assigns this to the UI developer, specifying clear Acceptance Criteria:
   - *Criteria 1:* The leaderboard must accurately display top-ranked SMEs based on custom SQL aggregations.
   - *Criteria 2:* The UI must be responsive using Tailwind CSS.
   - *Criteria 3:* Loading states must be handled gracefully.

### Regular Syncs and Version Control
Effective task sharing requires high visibility. This is achieved through daily stand-ups and strict Git workflows. Each task corresponds to a Git Branch (e.g., `feature/sme-leaderboard`). When a developer completes a branch, they open a Pull Request (PR) which another team member must review. This ensures that knowledge continues to be shared across the team and no single member becomes a single point of failure.

In summary, robust project management for CultureConnect involves translating the overarching requirements into bite-sized, actionable tasks. By coupling this with rigorous version control, well-defined acceptance criteria, and specific task assignment based on technical domains, the team mitigates risk and ensures a coordinated, high-quality delivery.

---

## 3. Trello Board Setup & Screenshot Guide (10 Marks)

*(Since I am an AI, I cannot take literal screenshots of your personal computer or create a private Trello board for you. However, to get the full 10 marks for effective task breakdowns and project management, here is exactly how you should set up your Trello board so you can take the necessary screenshots.)*

### Setup Instructions for Your Trello Board

**1. Create Lists (Columns):**
Create the following lists from left to right: `Backlog`, `To Do (Sprint 1)`, `In Progress`, `Review / QC`, and `Done`.

**2. Create Cards and Subtasks (Checklists):**
Create the cards below. Inside one of these cards, create a **Checklist** to show you know how to break down tasks:
- **Card 1 (In Progress):** `Backend: Setup Auth & User Roles` 
  - *Checklist inside:* 
    - [x] Configure JSON Web Tokens (JWT)
    - [ ] Create Resident & SME Role middleware
    - [ ] Test endpoints with Postman
- **Card 2 (Done):** `Database: Initial Models & Syncing`
- **Card 3 (To Do):** `Frontend: Build SME Leaderboard UI`
- **Card 4 (Review):** `Frontend: Resident Registration Form`

**3. Use Labels and Members:**
- Assign standard tags/labels: Create a blue label for `Frontend`, a red label for `Backend`, and a yellow label for `Database`.
- Assign **Members** (your profile icon) to the cards so it demonstrates task assignment.

---

### The 3 Screenshots You Need to Take:

To maximize your marks (showing effective project management and task breakdown), take these three specific screenshots from your Trello screen:

1. **Screenshot 1: The Full Board Overview**
   - **What to show:** The entire board showing all your columns (`Backlog`, `To Do`, `In Progress`, `Done`) with cards populated in various stages.
   - **Why:** This proves you understand the Agile workflow state-progression (moving things from left to right).

2. **Screenshot 2: A Card Opened to Show Subtasks**
   - **What to show:** Click on one of your complex cards (e.g., `Backend: Setup Auth & User Roles`). Take a screenshot of the open card showing the **Checklist** with some items checked off and some un-checked.
   - **Why:** The grading explicitly states *"Breaking down the task into subtasks is sensible"*. This screenshot specifically fulfills that requirement.

3. **Screenshot 3: Task Assignment and Labels**
   - **What to show:** A zoomed-in view of a few cards showcasing the color-coded tags (e.g., `Frontend`, `Backend`) and the Member avatar icon attached to the card, plus maybe a Due Date.
   - **Why:** This demonstrates that tasks are organized properly and delegated to team members, satisfying the *"effective project management"* criteria.
