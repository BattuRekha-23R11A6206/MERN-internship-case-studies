// ------------------ ABSTRACT CLASS ------------------

abstract class Content {
    public readonly title: string;
    public readonly author: string;
    private published: boolean = false;

    constructor(title: string, author: string) {
        this.title = title;
        this.author = author;
    }

    public publish(): void {
        this.published = true;
    }

    protected isPublished(): boolean {
        return this.published;
    }

    abstract getType(): string;
}

// ------------------ QUIZ CLASS ------------------

class Quiz extends Content {
    private questions: string[] = [];

    constructor(title: string, author: string) {
        super(title, author);
    }

    public addQuestion(q: string, isInstructor: boolean): void {
        if (!this.isPublished() && isInstructor) {
            this.questions.push(q);
        } else {
            console.log("Cannot add question");
        }
    }

    public getQuestions(): string[] {
        return this.questions;
    }

    getType(): string {
        return "Quiz";
    }
}

// ------------------ LESSON CLASS ------------------

class Lesson extends Content {
    private content: string;

    constructor(title: string, author: string, content: string) {
        super(title, author);
        this.content = content;
    }

    public editContent(newContent: string, isInstructor: boolean): void {
        if (!this.isPublished() && isInstructor) {
            this.content = newContent;
        } else {
            console.log("Cannot edit content");
        }
    }

    public getContent(): string {
        return this.content;
    }

    getType(): string {
        return "Lesson";
    }
}

// ------------------ ASSIGNMENT CLASS (REQUIRED) ------------------

class Assignment extends Content {
    private dueDate: Date;

    constructor(title: string, author: string, dueDate: Date) {
        super(title, author);
        this.dueDate = dueDate;
    }

    public setDueDate(date: Date, isInstructor: boolean): void {
        if (!this.isPublished() && isInstructor) {
            this.dueDate = date;
        } else {
            console.log("Cannot update due date");
        }
    }

    public getDueDate(): Date {
        return this.dueDate;
    }

    getType(): string {
        return "Assignment";
    }
}

// ------------------ USAGE ------------------

let quiz = new Quiz("TS Quiz", "Battu");
quiz.addQuestion("What is TS?", true);
console.log(quiz.getQuestions());

let lesson = new Lesson("Intro", "Rekha", "Basics");
lesson.editContent("Advanced Basics", true);
console.log(lesson.getContent());

let assignment = new Assignment("HW", "Sir", new Date());
assignment.setDueDate(new Date("2026-04-01"), true);
console.log(assignment.getDueDate());