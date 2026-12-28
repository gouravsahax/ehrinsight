from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession

from backend.core.config import settings
from backend.core.security import hash_password
from backend.models.user import User
from typing import Literal


def normalize_email(email: str) -> str:
    return email.strip().lower()


async def get_user_by_id(db: AsyncSession, user_id: str) -> User | None:
    result = await db.execute(select(User).where(User.id == user_id))
    return result.scalar_one_or_none()


async def get_user_by_email(db: AsyncSession, email: str) -> User | None:
    result = await db.execute(
        select(User).where(User.email == normalize_email(email))
    )
    return result.scalar_one_or_none()


async def create_user(
    db: AsyncSession,
    email: str,
    password: str,
    role: Literal["user", "admin"] = "user",
) -> User:
    user = User(
        email=normalize_email(email),
        hashed_password=hash_password(password),
        role=role,
        is_active=True,
    )
    db.add(user)
    try:
        await db.commit()
    except IntegrityError as exc:
        await db.rollback()
        raise ValueError("Email already registered") from exc
    await db.refresh(user)
    return user


async def seed_admin_user(db: AsyncSession) -> None:
    existing = await get_user_by_email(db, settings.admin_email)
    if existing is None:
        await create_user(
            db,
            email=settings.admin_email,
            password=settings.admin_password,
            role="admin",
        )