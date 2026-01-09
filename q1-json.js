// PRACTICAL TEST

// Q-1: JSON Manipulation

// TEST.json

const data = {
  "company": "ABC Corporation",
  "departments": [
    {
      "name": "Engineering",
      "location": "Building 1",
      "teams": [
        {
          "name": "Software Development",
          "lead": {
            "name": "John Doe",
            "experience_years": 8,
            "is_manager": true
          },
          "projects": [
            {
              "name": "Project A",
              "start_date": "2024-01-01",
              "budget": 100000.50,
              "completed": false,
              "team_members": [
                "Alice",
                "Bob",
                "Charlie"
              ]
            },
            {
              "name": "Project B",
              "start_date": "2024-03-15",
              "budget": 75000.25,
              "completed": true,
              "team_members": [
                "David",
                "Eve",
                "Frank"
              ]
            }
          ]
        },
        {
          "name": "Hardware Development",
          "lead": {
            "name": "Jane Smith",
            "experience_years": 10,
            "is_manager": true
          },
          "projects": [
            {
              "name": "Project X",
              "start_date": "2024-02-10",
              "budget": 125000.75,
              "completed": false,
              "team_members": [
                "David",
                "Frank",
                "Eve"
              ]
            },
            {
              "name": "Project Y",
              "start_date": "2024-04-20",
              "budget": 85000,
              "completed": false,
              "team_members": [
                "Jack",
                "Karen",
                "Liam"
              ]
            }
          ]
        }
      ]
    },
    {
      "name": "Marketing",
      "location": "Marketing Office",
      "teams": [
        {
          "name": "Digital Marketing",
          "lead": {
            "name": "Emily Brown",
            "experience_years": 6,
            "is_manager": true
          },
          "campaigns": [
            {
              "name": "Campaign 1",
              "start_date": "2024-02-01",
              "budget": 50000,
              "active": true
            },
            {
              "name": "Campaign 2",
              "start_date": "2024-04-10",
              "budget": 75000,
              "active": false
            }
          ]
        },
        {
          "name": "Product Marketing",
          "lead": {
            "name": "Michael Johnson",
            "experience_years": 7,
            "is_manager": true
          },
          "campaigns": [
            {
              "name": "Launch Event",
              "start_date": "2024-03-20",
              "budget": 100000,
              "active": true
            }
          ]
        }
      ]
    }
  ]
};

// 1. Get average budget of all active campaigns from Marketing department
let totalBudget = 0;
let count = 0;

for (let dept of data.departments) {
  if (dept.name === "Marketing") {
    for (let team of dept.teams) {
      if (team.campaigns) {
        for (let campaign of team.campaigns) {
          if (campaign.active) {
            totalBudget += campaign.budget;
            count++;
          }
        }
      }
    }
  }
}

const avgBudget = count > 0 ? totalBudget / count : 0;
console.log("Average budget of active Marketing campaigns:", avgBudget);

// 2. Get completed projects from Engineering department
const completedProjects = [];

for (let dept of data.departments) {
  if (dept.name === "Engineering") {
    for (let team of dept.teams) {
      for (let project of team.projects) {
        if (project.completed) {
          completedProjects.push(project.name);
        }
      }
    }
  }
}

console.log("Completed Engineering projects:", completedProjects);

// 3. Get single manager who has more running projects or campaigns with high budget
const managerData = {};

for (let dept of data.departments) {
  for (let team of dept.teams) {
    const manager = team.lead.name;
    if (!managerData[manager]) {
      managerData[manager] = { count: 0, budget: 0 };
    }
    if (dept.name === "Engineering") {
      for (let project of team.projects) {
        if (!project.completed) {
          managerData[manager].count++;
          managerData[manager].budget += project.budget;
        }
      }
    } else if (dept.name === "Marketing") {
      for (let campaign of team.campaigns) {
        if (campaign.active) {
          managerData[manager].count++;
          managerData[manager].budget += campaign.budget;
        }
      }
    }
  }
}

let selectedManager = "";
let maxCount = 0;
let maxBudget = 0;

for (let name in managerData) {
  const { count, budget } = managerData[name];
  if (count > maxCount || (count === maxCount && budget > maxBudget)) {
    selectedManager = name;
    maxCount = count;
    maxBudget = budget;
  }
}

console.log("Manager with most running high-budget work:", selectedManager);

// 4. Return project names whose team members are the same
const teamMap = {};
const sameTeamProjects = [];

for (let dept of data.departments) {
  if (dept.name === "Engineering") {
    for (let team of dept.teams) {
      for (let project of team.projects) {
        const membersKey = project.team_members.slice().sort().join(",");
        if (teamMap[membersKey]) {
          sameTeamProjects.push(teamMap[membersKey]);
          sameTeamProjects.push(project.name);
        } else {
          teamMap[membersKey] = project.name;
        }
      }
    }
  }
}

console.log("Projects with same team members:", sameTeamProjects);