from contextlib import asynccontextmanager

from fastapi import FastAPI

from backend.db.session import AsyncSessionLocal, Base, engine
from backend.db.user import seed_admin_user
from backend.models import user as _user_model  # noqa: F401 (registers User table)
from backend.routes.user import router as auth_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    async with AsyncSessionLocal() as session:
        await seed_admin_user(session)
    yield
    await engine.dispose()


app = FastAPI(title="EHR Insight API", lifespan=lifespan)

app.include_router(auth_router)


@app.get("/health")
async def health_check():
    return {"status": "ok"}