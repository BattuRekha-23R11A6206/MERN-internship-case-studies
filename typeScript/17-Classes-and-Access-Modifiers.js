"use strict";
// ------------------ ABSTRACT CLASS ------------------
class Content {
    title;
    author;
    published = false;
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }
    publish() {
        this.published = true;
    }
    isPublished() {
        return this.published;
    }
}
// ------------------ QUIZ CLASS ------------------
class Quiz extends Content {
    questions = [];
    constructor(title, author) {
        super(title, author);
    }
    addQuestion(q, isInstructor) {
        if (!this.isPublished() && isInstructor) {
            this.questions.push(q);
        }
        else {
            console.log("Cannot add question");
        }
    }
    getQuestions() {
        return this.questions;
    }
    getType() {
        return "Quiz";
    }
}
// ------------------ LESSON CLASS ------------------
class Lesson extends Content {
    content;
    constructor(title, author, content) {
        super(title, author);
        this.content = content;
    }
    editContent(newContent, isInstructor) {
        if (!this.isPublished() && isInstructor) {
            this.content = newContent;
        }
        else {
            console.log("Cannot edit content");
        }
    }
    getContent() {
        return this.content;
    }
    getType() {
        return "Lesson";
    }
}
// ------------------ ASSIGNMENT CLASS (REQUIRED) ------------------
class Assignment extends Content {
    dueDate;
    constructor(title, author, dueDate) {
        super(title, author);
        this.dueDate = dueDate;
    }
    setDueDate(date, isInstructor) {
        if (!this.isPublished() && isInstructor) {
            this.dueDate = date;
        }
        else {
            console.log("Cannot update due date");
        }
    }
    getDueDate() {
        return this.dueDate;
    }
    getType() {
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
