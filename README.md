# Instructions

### Part 1 API Goals Canvas

Who | What | How | Input | Output | Status Codes
-|-|-|-|-|-
User | Manage Projects | Search for Projects | Nothing or Project Name | List of Matching Projects | TBD
-|-| Add new Projects | Project Info | New Project Info | TBD
-|-| Update Projects | Project Info | New Project Info | TBD
-|-| Delete Projects | Project ID | Nothing | TBD
Admin | Manage Courses | Search for Courses | Nothing or Course Name | List of Matching Courses | TBD
-|-| Add new Courses | Course Info | New Course Info | TBD 
-|-| Update Courses | Course Info | New Course Info | TBD
-|-| Delete Courses | Course ID | Nothing | TBD

### Part 2 Endpoint List

What | How | Endpoint | Parameters | Method | Description | Status Codes
-|-|-|-|-|-|-
Manage Projects |Search for projects | /projects | None for now | GET | Lists all projects in the DB | 200 on Success, 500 on Error
-|Create new project | /projects | Project info in request body as JSON | POST | Inserts the given project to the db | 200 on Success, 500 on Error
-| Update a project | /projects/:_id | _id: project id to be updated, project object in request body | PUT | Updates a given project | 200 on Success, 500 on Error  
-| Delete a Project | /projects/:_id | _id: project id to be deleted | DELETE | Deletes the project with the specified id value | 200 on Success, 500 on Error
