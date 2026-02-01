const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Job = require('./models/Job');
const connectDB = require('./config/db');

dotenv.config();

const jobs = [
    {
        title: 'Software Engineer',
        description: 'Design, develop, and maintain efficient, reusable, and reliable code. Builds applications, systems, and software solutions for high-scale environments.',
        location: 'San Francisco, CA',
        company: 'Tech Giant Corp',
        salary: 140000,
        jobType: 'Full-time',
        category: 'Development',
        skillsRequired: ['Java', 'C++', 'System Design', 'Algorithms'],
        requirements: ['BS in Computer Science', '3+ years experience', 'Strong problem solving skills'],
        experienceLevel: 'Mid-Level (3-5 Years)',
        educationLevel: "Bachelor's Degree",
        benefits: ['Health Insurance', '401k Matching', 'Free Lunch']
    },
    {
        title: 'Full Stack Developer',
        description: 'Work on both frontend (UI) and backend (server & database) to build complete web applications. You will be responsible for the entire development lifecycle.',
        location: 'Remote',
        company: 'StartupHub',
        salary: 130000,
        jobType: 'Full-time',
        category: 'Development',
        skillsRequired: ['React', 'Node.js', 'MongoDB', 'Express'],
        requirements: ['Experience with MERN Stack', 'Knowledge of REST APIs', 'Git proficient'],
        experienceLevel: 'Senior (5+ Years)',
        educationLevel: "Bachelor's Degree",
        benefits: ['Remote Work', 'Stock Options', 'Flexible Hours']
    },
    {
        title: 'Frontend Developer',
        description: 'Create pixel-perfect user interfaces using React, Angular, or Vue. Focus on user experience and responsive design.',
        location: 'New York, NY',
        company: 'Creative Studio',
        salary: 115000,
        jobType: 'Full-time',
        category: 'Frontend',
        skillsRequired: ['React', 'CSS3', 'HTML5', 'TypeScript'],
        requirements: ['Portfolio of web projects', 'Understanding of UI/UX principles'],
        experienceLevel: 'Entry Level (1-3 Years)',
        educationLevel: "Bachelor's Degree",
        benefits: ['Health Insurance', 'Gym Membership', 'Learning Budget']
    },
    {
        title: 'Backend Developer',
        description: 'Handle server logic, APIs, and databases. Optimize server performance and ensure security.',
        location: 'Austin, TX',
        company: 'ServerWorks',
        salary: 125000,
        jobType: 'Full-time',
        category: 'Backend',
        skillsRequired: ['Node.js', 'Python', 'SQL', 'Redis'],
        requirements: ['Experience with Microservices', 'Database optimization skills'],
        experienceLevel: 'Mid-Level (3-5 Years)',
        educationLevel: "Bachelor's Degree",
        benefits: ['Health Insurance', 'Dental', 'Bonus Scheme']
    },
    {
        title: 'Data Scientist',
        description: 'Analyze large datasets using ML, AI, and statistics to gain actionable insights for business growth.',
        location: 'Boston, MA',
        company: 'DataDrivers',
        salary: 150000,
        jobType: 'Full-time',
        category: 'Data Science',
        skillsRequired: ['Python', 'Pandas', 'TensorFlow', 'SQL'],
        requirements: ['Master’s or PhD in Statistics/CS', 'Experience with Data Visualization'],
        experienceLevel: 'Senior (5+ Years)',
        educationLevel: "Master's Degree",
        benefits: ['Competitive Salary', 'Conference Budget', 'Health Insurance']
    },
    {
        title: 'Data Analyst',
        description: 'Interpret data, build comprehensive reports, and create dashboards to assist stakeholders in decision making.',
        location: 'Chicago, IL',
        company: 'FinTech Solutions',
        salary: 95000,
        jobType: 'Full-time',
        category: 'Data',
        skillsRequired: ['Excel', 'Tableau', 'SQL', 'PowerBI'],
        requirements: ['Strong analytical mind', 'Ability to present data clearly'],
        experienceLevel: 'Entry Level (0-2 Years)',
        educationLevel: "Bachelor's Degree",
        benefits: ['Health Insurance', 'Performance Bonus']
    },
    {
        title: 'DevOps Engineer',
        description: 'Manage deployment, CI/CD pipelines, and cloud infrastructure to ensure 99.9% uptime.',
        location: 'Seattle, WA',
        company: 'CloudSystems',
        salary: 145000,
        jobType: 'Full-time',
        category: 'DevOps',
        skillsRequired: ['Docker', 'Kubernetes', 'AWS', 'Jenkins'],
        requirements: ['Experience with Linux administration', 'Scripting in Bash/Python'],
        experienceLevel: 'Mid-Level (3-5 Years)',
        educationLevel: "Bachelor's Degree",
        benefits: ['Remote Options', 'Health Insurance', 'Stock Options']
    },
    {
        title: 'Cloud Engineer',
        description: 'Architect and manage cloud solutions on AWS, Azure, or Google Cloud services.',
        location: 'Denver, CO',
        company: 'SkyHigh Tech',
        salary: 135000,
        jobType: 'Contract',
        category: 'Cloud',
        skillsRequired: ['AWS', 'Azure', 'Terraform', 'Networking'],
        requirements: ['Cloud Certification (AWS/Azure)', 'Infrastructure as Code experience'],
        experienceLevel: 'Senior (5+ Years)',
        educationLevel: "Bachelor's Degree",
        benefits: ['High Daily Rate', 'Flexible Schedule']
    },
    {
        title: 'Cybersecurity Analyst',
        description: 'Protect systems and networks from cyber threats. Monitor security audits and implement defense strategies.',
        location: 'Washington, D.C.',
        company: 'SecureNet',
        salary: 130000,
        jobType: 'Full-time',
        category: 'Security',
        skillsRequired: ['Network Security', 'Ethical Hacking', 'Firewalls', 'SIEM'],
        requirements: ['CISSP or equivalent certification', 'Knowledge of security protocols'],
        experienceLevel: 'Mid-Level (3-5 Years)',
        educationLevel: "Bachelor's Degree",
        benefits: ['Government Clearance Support', 'Health Insurance']
    },
    {
        title: 'AI / Machine Learning Engineer',
        description: 'Build intelligent models, automation pipelines, and prediction systems for next-gen products.',
        location: 'Palo Alto, CA',
        company: 'FutureAI',
        salary: 160000,
        jobType: 'Full-time',
        category: 'AI/ML',
        skillsRequired: ['PyTorch', 'Computer Vision', 'NLP', 'Python'],
        requirements: ['Strong math background', 'Experience deploying ML models'],
        experienceLevel: 'Senior (4+ Years)',
        educationLevel: "Master's Degree",
        benefits: ['Equity', 'Free Food', 'Health Insurance']
    },
    {
        title: 'Mobile App Developer',
        description: 'Develop high-performance Android (Kotlin/Java) & iOS (Swift) apps for millions of users.',
        location: 'Los Angeles, CA',
        company: 'Appify',
        salary: 120000,
        jobType: 'Full-time',
        category: 'Mobile',
        skillsRequired: ['Swift', 'Kotlin', 'React Native', 'Mobile UI'],
        requirements: ['Published apps on Store', 'Understanding of mobile lifecycle'],
        experienceLevel: 'Mid-Level (3-Years)',
        educationLevel: "Bachelor's Degree",
        benefits: ['Relocation Support', 'Health Insurance']
    },
    {
        title: 'UI/UX Designer',
        description: 'Design user-friendly interfaces and experiences. Conduct user research and create wireframes.',
        location: 'Portland, OR',
        company: 'DesignWorks',
        salary: 105000,
        jobType: 'Full-time',
        category: 'Design',
        skillsRequired: ['Figma', 'Adobe XD', 'Sketch', 'Prototyping'],
        requirements: ['Strong Design Portfolio', 'Empathy for users'],
        experienceLevel: 'Mid-Level (3-5 Years)',
        educationLevel: "Bachelor's Degree / Bootcamp",
        benefits: ['Creative Environment', 'Remote Work']
    },
    {
        title: 'Database Administrator (DBA)',
        description: 'Manage databases, ensure performance optimization, handle backups, and implement security measures.',
        location: 'Atlanta, GA',
        company: 'DataVault',
        salary: 115000,
        jobType: 'Full-time',
        category: 'Database',
        skillsRequired: ['Oracle', 'PostgreSQL', 'SQL Server', 'Backup Recovery'],
        requirements: ['Experience with high availability', 'Strong SQL skills'],
        experienceLevel: 'Senior (5+ Years)',
        educationLevel: "Bachelor's Degree",
        benefits: ['Stable Company', 'Health Insurance']
    },
    {
        title: 'System Administrator',
        description: 'Maintain servers, networks, and IT infrastructure. Troubleshoot hardware and software issues.',
        location: 'Dallas, TX',
        company: 'Enterprise IT',
        salary: 90000,
        jobType: 'Full-time',
        category: 'IT',
        skillsRequired: ['Linux', 'Windows Server', 'Networking', 'Virtualization'],
        requirements: ['Experience with Active Directory', 'Network troubleshooting'],
        experienceLevel: 'Mid-Level (3-5 Years)',
        educationLevel: "Associate's Degree",
        benefits: ['On-call Pay', 'Health Insurance']
    },
    {
        title: 'QA / Software Testing Engineer',
        description: 'Test software features, reproduce bugs, and ensure quality bug-free releases through manual and automated testing.',
        location: 'Salt Lake City, UT',
        company: 'QualityFirst',
        salary: 95000,
        jobType: 'Full-time',
        category: 'QA',
        skillsRequired: ['Selenium', 'JIRA', 'Test Automation', 'Manual Testing'],
        requirements: ['Attention to detail', 'Experience writing test cases'],
        experienceLevel: 'Mid-Level (2-4 Years)',
        educationLevel: "Bachelor's Degree",
        benefits: ['Work Life Balance', 'Health Insurance']
    }
];

const seedData = async () => {
    try {
        await connectDB();

        // 1. Find or Create Recruiter
        let recruiter = await User.findOne({ role: 'recruiter' });

        if (!recruiter) {
            console.log('No recruiter found. Creating one...');
            recruiter = await User.create({
                name: 'Seed Recruiter',
                email: 'seed_recruiter@example.com',
                password: 'password123',
                role: 'recruiter',
                company: {
                    name: 'Seed Tech Inc.',
                    description: 'A holding company for seed jobs.',
                    location: 'Global'
                }
            });
            console.log('Recruiter created: seed_recruiter@example.com / password123');
        } else {
            console.log(`Using existing recruiter: ${recruiter.email}`);
        }

        // 2. Clear existing jobs (Optional - let's keep them and just append, or clear to be clean? 
        // User asked to "add this job", usually implies appending. But to avoid cluttering if run multiple times, maybe check uniqueness?
        // Let's just create them.

        console.log('Seeding jobs...');

        const jobsWithRecruiter = jobs.map(job => ({
            ...job,
            recruiter: recruiter._id,
            company: job.company || recruiter.company.name, // Use specific company or fallback
        }));

        await Job.insertMany(jobsWithRecruiter);

        console.log('Data Imported Successfully!');
        process.exit();
    } catch (error) {
        console.error('Error with data import:', error);
        process.exit(1);
    }
};

seedData();
