
import React, { useState } from 'react';
import bot from './botKnowlwdge.js';
import './Bot.css';

export default function Bot() {

    const [question, setQuestion] = useState("");
    const [answer, setAnswer] = useState("");

    function findAnswer(e) {
        e.preventDefault();

        const userQuestion = question.trim().toLowerCase();

        if (!userQuestion) {
            setAnswer("Please enter a question first!");
            return;
        }

        const result = bot.find((item) => {
            return item.keywords.some((word) =>
                userQuestion.includes(word.toLowerCase())
            );
        });

        if (result) {
            setAnswer(result.answer);
        } else {
            setAnswer(
                "Sorry! I don't know this answer. Try another question."
            );
        }
    }

    function reset() {
        setQuestion("");
        setAnswer("");
    }

    return (
        <div className="bot-container">

            {/* Chatbot Header */}
            <div className="bot-header">

                <div className="bot-avatar">
                    🤖
                </div>

                <div className="bot-heading">
                    <h2>Frontend Buddy</h2>
                    <p>Ask anything about coding</p>
                </div>

                <span className="bot-status">
                    <span className="online-dot"></span>
                    Online
                </span>

            </div>

            {/* Welcome Message */}
            <div className="welcome-message">

                <h3>Hello, Coder! 👋</h3>

                <p>
                    Welcome to Frontend Buddy.
                    Ask me anything and let's learn together!
                </p>

            </div>

            {/* Answer Section */}
            <div className="answer-section">

                {answer ? (

                    <div className="bot-message">

                        <div className="message-avatar">
                            🤖
                        </div>

                        <div className="message-content">

                            <span>Frontend Buddy</span>

                            <p>{answer}</p>

                        </div>

                    </div>

                ) : (

                    <div className="empty-message">

                        <div className="empty-icon">
                            💬
                        </div>

                        <p>Your answer will appear here...</p>

                    </div>

                )}

            </div>

            {/* Input and Send Button */}
            <form
                className="chat-input"
                onSubmit={findAnswer}
            >

                <input
                    type="text"
                    className="ques"
                    placeholder="Type your question here..."
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                />

                <button
                    type="submit"
                    className="findanswer"
                    aria-label="Send question"
                >

                    <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGwhr3v0zf1_W9rHu8YQOUbT3BgCwnWI9qFyCom5d1Xw&s=10"
                        alt=""
                        width="22"
                        height="22"
                        className="send-icon"
                    />

                </button>

            </form>

            {/* Reset Button */}
            <div className="reset-section">

                <button
                    type="button"
                    className="reset"
                    onClick={reset}
                >
                    ↻ Reset Chat
                </button>

            </div>

        </div>
    );
}
