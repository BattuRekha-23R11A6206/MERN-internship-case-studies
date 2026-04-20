// Interface
interface NewsSource {
    fetchArticles(): string[];
}

// Implementation 1
class RSSFeedSource implements NewsSource {
    fetchArticles(): string[] {
        return ["RSS: Article 1", "RSS: Article 2"];
    }
}

// Implementation 2
class APISource implements NewsSource {
    fetchArticles(): string[] {
        return ["API: Article A", "API: Article B"];
    }
}

// Aggregator (Dependency Injection style)
class NewsAggregator {
    constructor(private source: NewsSource) {}

    getArticles(): void {
        const articles = this.source.fetchArticles();
        for (let a of articles) {
            console.log(a);
        }
    }
}

// ------------------ USAGE ------------------

// Using RSS
let agg1 = new NewsAggregator(new RSSFeedSource());
agg1.getArticles();

// Switching to API (no change in class)
let agg2 = new NewsAggregator(new APISource());
agg2.getArticles();