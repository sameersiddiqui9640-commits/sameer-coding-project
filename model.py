from sqlalchemy import Column, Integer, String, Text, DateTime
import datetime

class Assignment(Base):
    __tablename__ = "assignments"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    subject = Column(String)
    question = Column(Text)
    solution = Column(Text)
    status = Column(String, default="Pending")
    deadline = Column(String)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class Note(Base):
    __tablename__ = "notes"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    subject = Column(String)
    content = Column(Text)
    semester = Column(String)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class Quiz(Base):
    __tablename__ = "quizzes"
    id = Column(Integer, primary_key=True, index=True)
    subject = Column(String)
    score = Column(String)
    total_questions = Column(Integer)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class StudyTask(Base):
    __tablename__ = "study_tasks"
    id = Column(Integer, primary_key=True, index=True)
    task_name = Column(String)
    due_date = Column(String)
    status = Column(String, default="Pending")

class Activity(Base):
    __tablename__ = "activities"
    id = Column(Integer, primary_key=True, index=True)
    description = Column(String)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
