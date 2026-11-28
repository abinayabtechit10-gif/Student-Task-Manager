import mysql.connector

con = mysql.connector.connect(
    host="localhost",
    user="root",
    password="Abinayakps#2008",
    database="student_db"
)

if con.is_connected():
    print("MySQL Connected Successfully!")