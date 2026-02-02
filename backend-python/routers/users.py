"""
[사용자 및 포인트 라우터]
사용자 정보 및 포인트 관련 기능을 담당합니다.
"""
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import models, schemas, database

router = APIRouter(
    prefix="/user",
    tags=["user"]
)

@router.get("/points", response_model=schemas.PointResponse)
def get_points(db: Session = Depends(database.get_db)):
    """
    [내 포인트 조회]
    """
    user = db.query(models.UserDB).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return {"currentPoints": user.points}

@router.post("/points/claim", response_model=schemas.PointResponse)
def claim_points(dto: schemas.PointClaimDto, db: Session = Depends(database.get_db)):
    """
    [포인트 획득]
    """
    user = db.query(models.UserDB).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    user.points += dto.amount
    db.commit()
    db.refresh(user)

    return {"currentPoints": user.points}
