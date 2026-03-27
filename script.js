document.addEventListener("DOMContentLoaded", () => {
    const chatBox = document.getElementById("chat-box");
    const userInput = document.getElementById("user-input");
    const sendBtn = document.getElementById("send-btn");

    // Scroll to bottom helper
    const scrollToBottom = () => {
        chatBox.scrollTop = chatBox.scrollHeight;
    };

    // Format current time
    const getCurrentTime = () => {
        const now = new Date();
        return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    // Add a message to the UI
    const addMessage = (text, sender) => {
        const msgDiv = document.createElement("div");
        msgDiv.className = `message ${sender}-message`;
        
        const contentDiv = document.createElement("div");
        contentDiv.className = "message-content";
        contentDiv.innerHTML = text; // allow basic HTML rendering

        const timeDiv = document.createElement("div");
        timeDiv.className = "message-time";
        timeDiv.innerText = getCurrentTime();

        msgDiv.appendChild(contentDiv);
        msgDiv.appendChild(timeDiv);
        chatBox.appendChild(msgDiv);
        scrollToBottom();
    };

    // Show typing indicator
    const showTypingIndicator = () => {
        const typingDiv = document.createElement("div");
        typingDiv.className = "message bot-message typing-container";
        typingDiv.id = "typing-indicator";
        
        typingDiv.innerHTML = `
            <div class="typing-indicator">
                <div class="dot"></div>
                <div class="dot"></div>
                <div class="dot"></div>
            </div>
        `;
        chatBox.appendChild(typingDiv);
        scrollToBottom();
    };

    // Remove typing indicator
    const removeTypingIndicator = () => {
        const indicator = document.getElementById("typing-indicator");
        if (indicator) {
            indicator.remove();
        }
    };

    // =============== LOCAL KNOWLEDGE BASE ===============
    // This allows the chatbot to function entirely offline and securely!
    const knowledgeBase = [
        {
            keywords: ["machine learning", " ml "],
            response: "<strong>Machine Learning (ML)</strong> is the core of AI! It's how computers learn patterns from data without being explicitly programmed.<br><br>Types of ML:<br><ul><li><strong>Supervised:</strong> Learning from labeled data (e.g. predicting house prices).</li><li><strong>Unsupervised:</strong> Finding hidden structures in unlabeled data (e.g. grouping customers).</li></ul>"
        },
        {
            keywords: ["python", "pandas", "numpy", "code"],
            response: "Python is the undisputed heartbeat of Data Science! 🐍<br><br>Here is a quick example of loading data using Pandas:<br><br><pre style='background:#161b22; padding:10px; border-radius:5px; margin-top:5px; border: 1px solid #30363d; overflow-x: auto;'><code>import pandas as pd\n\n# Load data\ndf = pd.read_csv('dataset.csv')\n\n# Print first 5 rows\nprint(df.head())</code></pre><br>Pandas handles data manipulation, NumPy does the complex math, and Scikit-Learn trains the models!"
        },
        {
            keywords: ["exam", "notes", "10 mark", "20 mark", "10-mark", "20-mark"],
            response: "📚 <strong>Exam Prep Mode Activated!</strong> Here is a concise, exam-ready answer.<br><br><strong>Q: What is a Confusion Matrix? (10 marks)</strong><br>A Confusion Matrix is an N x N table used for evaluating the performance of a classification model. It contains 4 key metrics:<br><ul><li><strong>True Positives (TP):</strong> Predicted positive, actually positive ✅</li><li><strong>True Negatives (TN):</strong> Predicted negative, actually negative ✅</li><li><strong>False Positives (FP):</strong> Predicted positive, actually negative ❌ (Type I Error)</li><li><strong>False Negatives (FN):</strong> Predicted negative, actually positive ❌ (Type II Error)</li></ul>"
        },
        {
            keywords: ["deep learning", "dl", "neural network"],
            response: "<strong>Deep Learning (DL)</strong> is a specialized subset of Machine Learning inspired by the human brain. It uses <strong>Artificial Neural Networks</strong> with multiple layers (hence 'deep') to discover incredibly complex patterns.<br><br>It is the magic behind image recognition, ChatGPT, and self-driving cars! 🚗🧠"
        },
        {
            keywords: ["statistics", "probability", "mean", "p-value", "median"],
            response: "📊 <strong>Statistics & Probability</strong> are the mathematics of Data Science!<br><br>Before building complex AI, we must understand the data. For example, the <strong>P-value</strong> helps us determine if our findings are statistically significant, or just a coincidence. A p-value < 0.05 generally means we can confidently reject the null hypothesis!"
        },
        {
            keywords: ["preprocessing", "cleaning", "missing data", "null"],
            response: "🧹 <strong>Data Preprocessing & Cleaning</strong> takes up about 80% of a Data Scientist's time!<br><br>If you feed bad data into an algorithm, you get bad results (Garbage In, Garbage Out). Key steps include:<br>1. Handling missing values (filling with mean/median or dropping).<br>2. Removing duplicates.<br>3. Scaling numerical data.<br>4. Encoding categorical data (like turning 'Red/Blue' into 0/1)."
        },
        {
            keywords: ["sql", "database", "query"],
            response: "🗄️ <strong>SQL (Structured Query Language)</strong> is essential for Data Science because before you can analyze data, you have to extract it from a database!<br><br>Here is a standard SQL query used to find average salaries by department:<br><pre style='background:#161b22; padding:10px; border-radius:5px; margin-top:5px; border: 1px solid #30363d; overflow-x: auto;'><code>SELECT Department, AVG(Salary) as Avg_Salary\nFROM Employees\nGROUP BY Department\nORDER BY Avg_Salary DESC;</code></pre>"
        },
        {
            keywords: ["project", "ideas", "dataset"],
            response: "💡 <strong>Need Project Ideas? Here are 3 practical ones:</strong><br><br>1. <strong>Customer Churn Prediction:</strong> Predict if a customer is going to cancel their subscription. (Uses Random Forest or Logistic Regression; Metrics: F1-score).<br>2. <strong>House Price Estimator:</strong> A classic regression challenge. Predict the price of a house based on bedrooms and square footage.<br>3. <strong>Fake News Classifier:</strong> Use Natural Language Processing (NLP) to detect fake articles."
        },
        {
            keywords: ["evaluation", "metric", "accuracy", "precision", "recall", "f1", "confusion matrix"],
            response: "🎯 <strong>Model Evaluation Metrics:</strong><br><br><ul><li><strong>Accuracy:</strong> Overall correct predictions / Total predictions. (Bad for imbalanced data!)</li><li><strong>Precision:</strong> When it predicts YES, how often is it right? (TP / (TP + FP))</li><li><strong>Recall (Sensitivity):</strong> Out of all actual YES cases, how many did it find? (TP / (TP + FN))</li><li><strong>F1-Score:</strong> The harmonic mean of Precision and Recall. Use this when you have class imbalance!</li></ul>"
        },
        {
            keywords: ["hello", "hi", "hey", "start", "help", "who are you"],
            response: "Hello there! 👋 I am your built-in Data Science Assistant!<br>Thanks to my newly installed <strong>Local Knowledge Base</strong>, I don't need any API strings or internet access to answer you.<br><br>Try asking me about <strong>Machine Learning</strong>, <strong>Python code</strong>, <strong>SQL</strong>, <strong>Deep Learning</strong>, or ask for <strong>Exam Notes</strong> and <strong>Project Ideas</strong>!"
        }
    ];

    // Simple search algorithm
    function searchKnowledgeBase(input) {
        let lowerInput = input.toLowerCase();
        
        // Loop through all data topics
        for (const item of knowledgeBase) {
            if (item.keywords.some(kw => lowerInput.includes(kw.toLowerCase()))) {
                return item.response;
            }
        }
        
        // Fallback response if no keywords hit
        return "That's a great question! However, it seems my local offline knowledge base doesn't have a specific answer for that yet. Could you try asking about <strong>Machine Learning</strong>, <strong>Preprocessing</strong>, <strong>Statistics</strong>, <strong>SQL</strong>, or ask for <strong>Project Ideas</strong>?";
    }
    // ============================================

    // Handle Bot Response by searching the Local Knowledge Base embedded above
    const handleBotResponse = (userMessage) => {
        showTypingIndicator();
        
        // Simulate thinking time so it feels like a real chat interaction
        setTimeout(() => {
            removeTypingIndicator();
            const replyText = searchKnowledgeBase(userMessage);
            addMessage(replyText, "bot");
        }, 800 + Math.random() * 500);
    };

    // Handle User Submission
    const handleSend = () => {
        const text = userInput.value.trim();
        if (text === "") return;

        addMessage(text, "user");
        userInput.value = "";
        
        handleBotResponse(text);
    };

    sendBtn.addEventListener("click", handleSend);
    userInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            handleSend();
        }
    });

    userInput.focus();
});
