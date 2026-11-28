
from flask import Flask, render_template, request, redirect
import mysql.connector
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__)

app.secret_key = os.getenv("SECRET_KEY")


def connect_db():
    return mysql.connector.connect(
        host=os.getenv("DB_HOST"),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
        database=os.getenv("DB_NAME")
    )


@app.route('/')
def home():
    con = connect_db()
    cur = con.cursor()

    cur.execute("SELECT * FROM tasks")
    tasks = cur.fetchall()

    cur.close()
    con.close()

    return render_template('index.html', tasks=tasks)


@app.route('/add_task', methods=['POST'])
def add_task():
    con = connect_db()
    cur = con.cursor()

    name = request.form['task_name']
    description = request.form['description']

    cur.execute(
        "INSERT INTO tasks (user_id, title, description) VALUES (%s, %s, %s)",
        (1, name, description)
    )

    con.commit()
    cur.close()
    con.close()

    return redirect('/')


@app.route('/edit_task/<int:id>', methods=['GET', 'POST'])
def edit_task(id):
    con = connect_db()
    cur = con.cursor()

    if request.method == 'POST':
        name = request.form['task_name']
        description = request.form['description']

        cur.execute(
            "UPDATE tasks SET title=%s, description=%s WHERE id=%s",
            (name, description, id)
        )

        con.commit()
        cur.close()
        con.close()

        return redirect('/')

    cur.execute("SELECT * FROM tasks WHERE id=%s", (id,))
    task = cur.fetchone()

    cur.close()
    con.close()

    return render_template('edit.html', task=task)


@app.route('/delete_task/<int:id>')
def delete_task(id):
    con = connect_db()
    cur = con.cursor()

    cur.execute("DELETE FROM tasks WHERE id=%s", (id,))

    con.commit()
    cur.close()
    con.close()

    return redirect('/')


@app.route('/complete_task/<int:id>')
def complete_task(id):
    con = connect_db()
    cur = con.cursor()

    cur.execute(
        "UPDATE tasks SET status='Completed' WHERE id=%s",
        (id,)
    )

    con.commit()
    cur.close()
    con.close()

    return redirect('/')


if __name__ == '__main__':
    app.run(debug=True)
