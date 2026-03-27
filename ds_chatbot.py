"""
Data Science Assistant - Python Backend Template
------------------------------------------------
This is a starter script to hook up your Data Science Assistant persona 
with an actual LLM (e.g., OpenAI or Google Gemini API).

To use this:
1. pip install openai
2. Set your OPENAI_API_KEY as an environment variable
3. Run the script!
"""

import os
import sys

try:
    from openai import OpenAI
except ImportError:
    print("Please install the OpenAI library: pip install openai")
    sys.exit(1)

# Initialize OpenAI client 
# (Will throw an authentication error down the line if the API key is not valid, but allows setup!)
client = OpenAI(
    api_key=os.environ.get("OPENAI_API_KEY", "YOUR_API_KEY_HERE")
)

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

def chat():
    print("=" * 60)
    print("🤖 Data Science Assistant Terminal Bot Initialized!")
    print("Type 'exit' or 'quit' to close the assistant.")
    print("Note: To get live responses, provide a valid OPENAI_API_KEY")
    print("=" * 60 + "\n")
    
    # Store conversation history
    messages = [
        {"role": "system", "content": SYSTEM_PROMPT.strip()}
    ]

    while True:
        try:
            user_input = input("\nYou: ").strip()
            if user_input.lower() in ['exit', 'quit']:
                print("Bot: Happy coding! Goodbye! 👋")
                break
            if not user_input:
                continue
            
            messages.append({"role": "user", "content": user_input})
            
            print("Bot: Thinking...")
            
            # Request to LLM
            # NOTE: The below block is commented out until you provide a true API key
            """
            response = client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=messages
            )
            bot_reply = response.choices[0].message.content
            
            messages.append({"role": "assistant", "content": bot_reply})
            print(f"Bot: {bot_reply}")
            """
            
            # Dummy response for demonstration.
            print("Bot: [This is a placeholder string. To get a real response, replace 'YOUR_API_KEY_HERE' in the script with your real API key and uncomment the API call block in the code.]")
            
        except KeyboardInterrupt:
            print("\nBot: Goodbye!")
            break
        except Exception as e:
            print(f"\nBot: [Error encountered: {e}]")

if __name__ == "__main__":
    chat()
