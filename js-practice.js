
// Sample Job Data

const jobs = [
  { id: 1, title: "Frontend Developer", salary: 45000, experience: 1, applicants: 120 },
  { id: 2, title: "Backend Developer", salary: 60000, experience: 3, applicants: 90 },
  { id: 3, title: "Full Stack Developer", salary: 75000, experience: 4, applicants: 150 },
  { id: 4, title: "UI Designer", salary: 40000, experience: 2, applicants: 60 },
  { id: 5, title: "React Developer", salary: 70000, experience: 3, applicants: 180 },
];


// 1. Filter job list by salary

const highSalaryJobs = jobs.filter(job => job.salary > 60000);
console.log("High Salary Jobs:", highSalaryJobs);

// 2. Count total applicants

const totalApplicants = jobs.reduce((sum, job) => sum + job.applicants, 0);
console.log("Total Applicants:", totalApplicants);


// 3. Sort jobs by experience

const sortedByExperience = [...jobs].sort((a, b) => a.experience - b.experience);
console.log("Sorted by Experience:", sortedByExperience);


// 4. Map job titles

const jobTitles = jobs.map(job => job.title);
console.log("Job Titles:", jobTitles);


// 5. Reduce salary totals

const totalSalary = jobs.reduce((sum, job) => sum + job.salary, 0);
console.log("Total Salary:", totalSalary);


// Destructuring & Spread Demo

const [firstJob, ...restJobs] = jobs;
console.log("First Job:", firstJob);
console.log("Rest Jobs:", restJobs);
