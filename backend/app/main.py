from collections.abc import AsyncIterator
from contextlib import asynccontextmanager

from fastapi import Depends, FastAPI, HTTPException, status
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app import models, schemas
from app.database import Base, engine, get_db


@asynccontextmanager
async def lifespan(_: FastAPI) -> AsyncIterator[None]:
    # Minimal setup: create tables on startup. Replace with migrations (e.g. Alembic) later.
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(title="Fitnessapp API", lifespan=lifespan)


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/api/exercises", response_model=list[schemas.ExerciseRead])
def list_exercises(db: Session = Depends(get_db)) -> list[models.Exercise]:
    return list(db.scalars(select(models.Exercise).order_by(models.Exercise.id)))


@app.post(
    "/api/exercises",
    response_model=schemas.ExerciseRead,
    status_code=status.HTTP_201_CREATED,
)
def create_exercise(
    payload: schemas.ExerciseCreate, db: Session = Depends(get_db)
) -> models.Exercise:
    exercise = models.Exercise(**payload.model_dump())
    db.add(exercise)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"Exercise '{payload.name}' already exists",
        )
    db.refresh(exercise)
    return exercise
