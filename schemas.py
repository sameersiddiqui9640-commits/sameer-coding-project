
from pydantic import BaseModel

class AssignmentCreate(BaseModel):
    title: str
    subject: str
    question: str
    deadline: str

class NoteCreate(BaseModel):
    title: str
    subject: str
    semester: str

class QuizSubmit(BaseModel):
    subject: str
    score: str
    total_questions: int

class TaskCreate(BaseModel):
    task_name: str
    due_date: str
