import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

const root = document.getElementById("root");

root.render (
    <main class="container">
        <div class="header">
            <h1>Kanban Board</h1>
            <div class="input-section">
                <div class="input-row">
                    <input type="text" id="taskInput" placeholder="Add a new task..." maxlength="200">
                    <select id="tagSelect">
                        <option value="work">Work</option>
                        <option value="personal">Personal</option>
                        <option value="urgent">Urgent</option>
                        <option value="learning">Learning</option>
                        <option value="health">Health</option>
                    </select>
                    <select id="statusSelect">
                        <option value="todo">Todo</option>
                        <option value="doing">Doing</option>
                        <option value="review">Review</option>
                        <option value="done">Done</option>
                    </select>
                    <button id="addBtn">Add</button>
                </div>
            </div>
            <div class="stats">
                <div class="stat">
                    <span class="stat-number" id="todoCount">0</span>
                    <span class="stat-label">Todo</span>
                </div>
                <div class="stat">
                    <span class="stat-number" id="doingCount">0</span>
                    <span class="stat-label">Doing</span>
                </div>
                <div class="stat">
                    <span class="stat-number" id="reviewCount">0</span>
                    <span class="stat-label">Review</span>
                </div>
                <div class="stat">
                    <span class="stat-number" id="doneCount">0</span>
                    <span class="stat-label">Done</span>
                </div>
            </div>
        </div>

        <div class="board">
            <div class="column">
                <div class="column-header">Todo</div>
                <div id="todoColumn" class="column-content">
                    <div class="empty-column">No tasks</div>
                </div>
            </div>

            <div class="column">
                <div class="column-header">Doing</div>
                <div id="doingColumn" class="column-content">
                    <div class="empty-column">No tasks</div>
                </div>
            </div>

            <div class="column">
                <div class="column-header">Review</div>
                <div id="reviewColumn" class="column-content">
                    <div class="empty-column">No tasks</div>
                </div>
            </div>

            <div class="column">
                <div class="column-header">Done</div>
                <div id="doneColumn" class="column-content">
                    <div class="empty-column">No tasks</div>
                </div>
            </div>
        </div>
    </main>
);