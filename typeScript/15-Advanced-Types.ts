// 1. Basic Types
type Learner = { id: string; quizzesCompleted: number };
type Instructor = { id: string; coursesTaught: number };
type Admin = { id: string; accessLevel: "basic" | "super" };

// 2. UNION TYPE
type InstructorOrAdmin = Instructor | Admin;

// usage
let user1: InstructorOrAdmin = { id: "1", coursesTaught: 5 };
let user2: InstructorOrAdmin = { id: "2", accessLevel: "super" };


// 3. READONLY TYPE
type Assignment = {
    title: string;
    dueDate: Date;
    points: number;
};

type ReadonlyAssignment = Readonly<Assignment>;

// usage
let task: ReadonlyAssignment = {
    title: "Math",
    dueDate: new Date(),
    points: 100
};

// task.title = "Science"; error (readonly)


// 4. MAPPED TYPE
type LearnerStats = {
    quizzes: number;
    videos: number;
    assignments: number;
};

type StatsAsStrings = {
    [K in keyof LearnerStats]: string;
};

// usage
let stats: StatsAsStrings = {
    quizzes: "10",
    videos: "5",
    assignments: "3"
};