"use strict";
// 1. Generic Class
class FeedbackBox {
    feedbacks = [];
    addFeedback(feedback) {
        this.feedbacks.push(feedback);
    }
    getAllFeedback() {
        return this.feedbacks;
    }
}
// Usage - string
let quizBox = new FeedbackBox();
quizBox.addFeedback("Good");
quizBox.addFeedback("Bad");
console.log(quizBox.getAllFeedback());
let lessonBox = new FeedbackBox();
lessonBox.addFeedback({ rating: 5, comment: "Excellent" });
console.log(lessonBox.getAllFeedback());
// 2. Generic Function
function getFirstItem(items) {
    return items[0];
}
// Usage
console.log(getFirstItem([10, 20, 30]));
console.log(getFirstItem(["a", "b", "c"]));
