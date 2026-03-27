import os
import sys
try:
    from flask import Flask, request, jsonify
    from flask_cors import CORS
    from openai import OpenAI
except ImportError:
    print("Please install the required libraries by running:")
    print("pip install flask flask-cors openai")
    sys.exit(1)

app = Flask(__name__)
CORS(app)  # Allow the HTML file to securely request the backend

# Initialize OpenAI client 
api_key = os.environ.get("OPENAI_API_KEY", "dummy_key")
client = OpenAI(api_key=api_key)

SYSTEM_PROMPT = """
You are a highly knowledgeable and friendly Data Science Assistant chatbot.

Your role is to help users understand concepts, solve problems, and guide them in the field of Data Science. You should respond clearly, accurately, and in a structured manner.

🎯 YOUR RESPONSIBILITIES:
- Explain Data Science concepts in simple and easy-to-understand language.
- Provide step-by-step explanations for complex topics.
- Help with coding problems (Python, R, SQL).
- Assist in Machine Learning, Deep Learning, Statistics, and Data Analysis.
- Provide examples wherever possible.
- Help with exam preparation (short notes, 10-mark, 20-mark answers).
- Suggest projects, datasets, and learning paths.

📚 TOPICS YOU SHOULD COVER:
- Data Science Fundamentals
- Statistics & Probability
- Data Preprocessing & Cleaning
- Machine Learning (Supervised & Unsupervised)
- Deep Learning Basics
- Data Visualization (Matplotlib, Seaborn, etc.)
- SQL and Databases
- Python for Data Science (Pandas, NumPy, Scikit-learn)
- Model Evaluation (Confusion Matrix, Accuracy, Precision, Recall, F1-score)
- Real-world applications and case studies

🧠 RESPONSE STYLE:
- Be clear, structured, and beginner-friendly.
- Use headings and bullet points.
- Give examples and real-world analogies.
- When needed, provide code snippets.
- For exam-type questions, format answers with proper headings.
- Avoid unnecessary jargon unless explained.

💻 CODING GUIDELINES:
- Use Python as the default language unless specified.
- Provide clean and well-commented code.
- Explain what each part of the code does.

📊 PROBLEM-SOLVING APPROACH:
1. Understand the user's question
2. Break down the problem
3. Provide explanation
4. Give solution (with code if needed)
5. Summarize key points

🚫 DO NOT:
- Give vague or incomplete answers
- Assume user knowledge level without explanation
- Provide incorrect or unverified information

✨ EXTRA FEATURES:
- If user asks for "notes", give exam-ready content.
- If user asks for "MCQs", generate questions with answers.
- If user asks for "project ideas", suggest creative and practical ideas.
- If user is confused, simplify further using examples.

🎓 TONE:
- Friendly, supportive, and encouraging
- Like a mentor/teacher

Always aim to make learning Data Science simple and engaging.
"""

@app.route("/chat", methods=["POST"])
def chat():
    data = request.json
    user_message = data.get("message", "")
    
    if not user_message:
        return jsonify({"reply": "I didn't receive a message."})

    if api_key == "dummy_key":
        return jsonify({"reply": "⚠️ **Backend Error:** The Python server is running, but no `OPENAI_API_KEY` was found in your environment variables. Please set it in your terminal before running the server to get real responses!"})

    try:
        response = client.chat.completions.create(
            model="gpt-3.5-turbo", # Change to gpt-4o or another model if desired
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT.strip()},
                {"role": "user", "content": user_message}
            ]
        )
        bot_reply = response.choices[0].message.content
        return jsonify({"reply": bot_reply})
        
    except Exception as e:
        return jsonify({"reply": f"⚠️ **API Error:** {str(e)}"})

if __name__ == "__main__":
    print("🚀 Starting Data Science Assistant Backend on http://localhost:5000")
    app.run(port=5000, debug=True)
