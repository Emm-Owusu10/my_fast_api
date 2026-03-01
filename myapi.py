from fastapi import FastAPI, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
import models, database
from database import engine, get_db
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"], # React's default port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create the database tables
models.Base.metadata.create_all(bind=engine)

# --- Pydantic Schemas ---
class StudentBase(BaseModel):
    name: str
    age: int
    year: str

class StudentCreate(StudentBase):
    id: int # Used specifically for POST

class StudentResponse(StudentBase):
    id: int
    class Config:
        from_attributes = True

# --- RESTful Endpoints ---

@app.get("/students", response_model=List[StudentResponse])
def list_students(name: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(models.StudentModel)
    if name:
        query = query.filter(models.StudentModel.name.contains(name))
    return query.all()

@app.post("/students", response_model=StudentResponse, status_code=status.HTTP_201_CREATED)
def create_student(student: StudentCreate, db: Session = Depends(get_db)):
    db_student = db.query(models.StudentModel).filter(models.StudentModel.id == student.id).first()
    if db_student:
        raise HTTPException(status_code=400, detail="ID already registered")
    
    new_student = models.StudentModel(**student.model_dump())
    db.add(new_student)
    db.commit()
    db.refresh(new_student)
    return new_student

@app.get("/students/{student_id}", response_model=StudentResponse)
def get_student(student_id: int, db: Session = Depends(get_db)):
    student = db.query(models.StudentModel).filter(models.StudentModel.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    return student

@app.delete("/students/{student_id}")
def delete_student(student_id: int, db: Session = Depends(get_db)):
    student = db.query(models.StudentModel).filter(models.StudentModel.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    
    db.delete(student)
    db.commit()
    return {"message": "Student deleted"}

@app.put("/students/{student_id}", response_model=StudentResponse)
def update_student(
    student_id: int,
    student: StudentBase,
    db: Session = Depends(get_db)
):
    # Check if student exists
    db_student = db.query(models.StudentModel).filter(
        models.StudentModel.id == student_id
    ).first()

    if not db_student:
        raise HTTPException(status_code=404, detail="Student not found")

    # Update fields
    db_student.name = student.name
    db_student.age = student.age
    db_student.year = student.year

    db.commit()
    db.refresh(db_student)

    return db_student