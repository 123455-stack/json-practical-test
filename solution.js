//PRATICAL TEST

//Q-1: JSON Manipulation

//TEST.json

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
// Create a totalBudget to store toal Budget 
var totalBudget = 0;
// Create count to count how many active campaings found 
var count = 0;
// Loop over all departments
for (var i = 0; i < data.departments.length; i++) {
  //If department is Marketing then Loop over all teams in marketing and get campaigns of that team. 
  if (data.departments[i].name === "Marketing") {
    for (var j = 0; j < data.departments[i].teams.length; j++) {
      var campaigns = data.departments[i].teams[j].campaigns;

      // If a team doesn't have campaigns skip that team
      if (!campaigns) continue;
      // Loop over each campaign and of campaign.active == true then add its budget to total and increment count 
      for (var k = 0; k < campaigns.length; k++) {
        if (campaigns[k].active === true) {
          totalBudget = totalBudget + campaigns[k].budget;
          count = count + 1;
        }
      }
    }
  }
}
// After Loop, if count >0 , avg = totalbudget / count
if (count > 0) {
  var avgBudget = totalBudget / count;
  console.log("Average budget of active Marketing campaigns:", avgBudget);
} else {
  console.log("No active Marketing campaigns found.");
}


// 2. Get completed project from Engineering department
// Created empty array completeProject
var completeProjects = [];
//Loop over departments and if department is Engineering Loop over it
for (var i = 0; i < data.departments.length; i++) {
  if (data.departments[i].name === "Engineering") {
    for (var j = 0; j < data.departments[i].teams.length; j++) {2
      // get projects list 
      var projects = data.departments[i].teams[j].projects;
    // loop over it 
      for (var k = 0; k < projects.length; k++) {
        if (projects[k].complete === true) {
          completeProjects.push(projects[k].name);
        }
      }
    }
  }
}

console.log("Completed Engineering projects:", completeProjects);

// 3. Get single manager who has more running projects or campaigns with high budget
//projects
              //Create empty object  managerData{}
var managerData = {};
  // loop over every department
for (var i = 0; i < data.departments.length; i++) {
  var department = data.departments[i];
   // loop over every team inside the department
  for (var j = 0; j < department.teams.length; j++) {
    var team = department.teams[j];
    // get manager name: team.lead.name
    var manager = team.lead.name;
  // if manager isn't in managerData, initial count = 0
    if (!managerData[manager]) {
      managerData[manager] = { count: 0, budget: 0 };
    }
  // if department is Engineering then loop projects
    if (department.name === "Engineering") {
   // for loop for active campaign ; incremet count add budget  
      for (var k = 0; k < team.projects.length; k++) {
        if (team.projects[k].completed === false) {
          managerData[manager].count++;
          managerData[manager].budget += team.projects[k].budget;
        }
      }
    }

    if (department.name === "Marketing") {
      for (var k = 0; k < team.campaigns.length; k++) {
        if (team.campaigns[k].active === true) {
          managerData[manager].count++;
          managerData[manager].budget += team.campaigns[k].budget;
        }
      }
    }
  }
}

var selectedManager = "";
var maxCount = 0;
var maxBudget = 0;
// loop over sll managers and pick th ebest one  using the maxcount
for (var name in managerData) {
  if (
    managerData[name].count > maxCount ||
    (managerData[name].count === maxCount &&
      managerData[name].budget > maxBudget)
  ) {
    selectedManager = name;
    maxCount = managerData[name].count;
    maxBudget = managerData[name].budget;
  }
}

console.log(" Manager with most running high-budget work:", selectedManager);

// 4. Return project name whose team member are same.
    // create empty samteamproject
var teamMap = {};
   // create empty array 
var sameTeamProjects = [];
   // loop the department 
for (var i = 0; i < data.departments.length; i++) {
  if (data.departments[i].name === "Engineering") {
    // loop 
    for (var j = 0; j < data.departments[i].teams.length; j++) {
      var projects = data.departments[i].teams[j].projects;
 
      for (var k = 0; k < projects.length; k++) {
        var members = projects[k].team_members.slice().sort().join(",");

        if (teamMap[members]) {
          sameTeamProjects.push(teamMap[members]);
          sameTeamProjects.push(projects[k].name);
        } else {
          teamMap[members] = projects[k].name;
        }
      }
    }
  }
}

console.log(" Projects with same team members:", sameTeamProjects);