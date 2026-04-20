// 1. Generic Class
class FeedbackBox<T> {
    private feedbacks: T[] = [];

    addFeedback(feedback: T): void {
        this.feedbacks.push(feedback);
    }

    getAllFeedback(): T[] {
        return this.feedbacks;
    }
}

// Usage - string
let quizBox = new FeedbackBox<string>();
quizBox.addFeedback("Good");
quizBox.addFeedback("Bad");

console.log(quizBox.getAllFeedback());

// Usage - object
type LessonFeedback = {
    rating: number;
    comment: string;
};

let lessonBox = new FeedbackBox<LessonFeedback>();
lessonBox.addFeedback({ rating: 5, comment: "Excellent" });

console.log(lessonBox.getAllFeedback());


// 2. Generic Function
function getFirstItem<T>(items: T[]): T | undefined {
    return items[0];
}

// Usage
console.log(getFirstItem([10, 20, 30]));
console.log(getFirstItem(["a", "b", "c"]));