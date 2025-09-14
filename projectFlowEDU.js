//This application is for K - 12 educators who utilize 
// project based learning, genius hour, 20% time, capstones, 
// and all other inquiry driven projects.  
// This app will be not only used by the educators, 
// but also the students, student families, administration 
// and the community as a whole. 

//ProjectFlowEDU is a simple hub to plan, run, and showcase 
// student projects using basic Agile practices that have been 
// adapted for the classroom. Teachers will define driving 
// questions, success criteria, and constraints. Students will 
// plan their work in short “sprints”, track their progress, 
// participate in ongoing reflection, and share drafts of the 
// work with authentic audiences. The app will help centralize 
// all of these items as well as check-ins, feedback and 
// evidence of learning so projects stay visible and manageable. 

//The app would feature: 
//Clear areas for driving questions, criteria, and constraints
//Linked resources
//Backlog and sprint planners
//Kanban boards with WIP limits 
//Daily check-ins with 60 second prompts
//Feedback looks for peer to peer assistance or mentor assistance
//Reflections and retrospectives
//Portfolio area to show learning
//Proposal approval
//Goal tracker
//Summaries and snapshots of student work that can be sent to families or administration

//The following code snippet is demonstrating the skill of using
//best practices in naming conventions to ensure readability and maintainability
// of the code. 
//The best practices are:
    //Be descriptive - avoid short or vague names - be descriptive, providing context about the data that will be contained and how it will be used
    //Follow camelCase - variable names consist of names or phrases that:
        //Are joined together to omit spaces
        //Start with a lowercase letter
        //Capitalize each internal word
            //EXAMPLE - areaOfCircle
    //Use consistent style

    let projectTitle = "ProjectFlowEDU";
    let drivingQuestion = "How can we create an app to help K-12 educators manage project-based learning?";
    let successCriteria = ["Clear areas for driving questions, criteria, and constraints", "Linked resources", "Backlog and sprint planners"];
    let constraints = ["User-friendly interface", "Accessible on multiple devices", "Secure data handling"];
    let sprintDurationInDays = 7;
    let WorkInProgressLimit = 3;
    let dailyCheckInPrompt = "What did you accomplish yesterday, what will you do today, and are there any blockers?";
    let feedbackTypes = ["Peer to peer assistance", "Mentor assistance"];
    let reflectionQuestions = ["What went well?", "What could be improved?", "What did I learn?"];
    let portfolioSection = "Showcase of student work and learning journey";
    let proposalApprovalStatus = false;
    let goalTracker = { totalGoals: 5, completedGoals: 0 };
    let summarySnapshot = "A brief overview of student progress and achievements";

    //The following code snippet is demonstrating the skill of using the string .length property
    //This will be used to determine if the students met the required criteria for the length of their
    //project reflection questions.  The student will have three questions to answer and each question must
    //be answered in complete sentences with a minimum of at least 250 characters per answer. 
    //The students questions will be stored in an array and then the string .length property will be used to determine
    //if the student met the minimum character requirement.

    document.getElementById("submitReflectionOne").value.trim().length;
    document.getElementById("submitReflectionTwo").value.trim().length;
    document.getElementById("submitReflectionThree").value.trim().length;

    //The following code snippet is demonstrating the skill of debugging.  
    //The debugging workflow is as follows:
        //Reproduce the error - run the program and identify when and where the error occurs
         //Read the error message - understand what the error is telling you
         //Use console.log() to check values and execution flow
         //Fix the problem - apply the appropriate solution
        //Test again - verify that the fix worked and didnt introduce new issues

//I am commenting this code because it will produce a syntax error which is what I want to demonstrate.
//A syntax error will not show up in the console log, but will show up in the browser console.
        //document.getElementById("submitReflectionOne".value.trim().length;
//The above line of code is missing the closing parenthesis after "submitReflectionOne".
//This would produce a syntax error, preventing the code from running.
//The error will be indicated in the browser console with a message indicating a syntax error. 
//To fix the error, I would add the missing parenthesis as shown below:
        //document.getElementById("submitReflectionOne").value.trim().length;

//The following code snippet is demonstrating the skill of setting up a 2 dimensional array.
//This 2D array will be used to store the names of students working on a particular project.
//Each different project will be represented by a row in the array, and each student working on that project
//will be represented by a column in that row.

    let windMillTeams = [
        ["Alicia", "Jack", "Charlie"], // First Hour team members
        ["David", "Emily", "Hank"],   // Second Hour team members
        ["Grace", "Heidi", "Evan"]   // Third Hour team members
    ];

    //The following code snippet is demonstrating the skill of using .length property with a 2D array.
    //This will be used to determine how many students are working on each project team.
    //The outer array represents the different project teams, and the inner arrays represent the students on each team.
    //By using the .length property, we can find out how many students are in each team.
    
    let firstHourTeamSize = windMillTeams[0].length;
    let secondHourTeamSize = windMillTeams[1].length;
    let thirdHourTeamSize = windMillTeams[2].length;
    console.log("First Hour team size: " + firstHourTeamSize); // Outputs: 3

    //The following code snippet is demonstrating the skill of creating objects.
    //This object will be used to store information about a project.
    //The object will contain properties such as the project title, driving question, success criteria, constraints, and team members.
    //This structure allows for easy access and management of project-related data.

    let project = {
        title: "Windmill Project",
        drivingQuestion: "How can we design and build a functional windmill?",
        successCriteria: ["Functionality", "Aesthetics", "Efficiency"],
        constraints: ["Budget", "Time", "Materials"],
        teamMembers: ["Alicia", "Jack", "Charlie"]
    };

    //The following code snippet is demonstrating the skill of accessing object properties.
    //This will be used to retrieve specific information about the project stored in the object.
    //By using dot notation, we can easily access and display the values of the object's properties.
    
    console.log("Project Title: " + project.title);
    console.log("Driving Question: " + project.drivingQuestion);
    console.log("Success Criteria: " + project.successCriteria.join(", "));
    console.log("Constraints: " + project.constraints.join(", "));
    console.log("Team Members: " + project.teamMembers.join(", "));
     