from datetime import date
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Horoscope API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
#ghjklghjkghjkl


class BirthdateRequest(BaseModel):
    birthdate: date


class HoroscopeResponse(BaseModel):
    sign: str
    horoscope: str


def get_zodiac_sign(birthdate: date) -> str:
    # Western zodiac ranges (month, day)
    m, d = birthdate.month, birthdate.day
    if (m == 3 and d >= 21) or (m == 4 and d <= 19):
        return "Aries"
    if (m == 4 and d >= 20) or (m == 5 and d <= 20):
        return "Taurus"
    if (m == 5 and d >= 21) or (m == 6 and d <= 20):
        return "Gemini"
    if (m == 6 and d >= 21) or (m == 7 and d <= 22):
        return "Cancer"
    if (m == 7 and d >= 23) or (m == 8 and d <= 22):
        return "Leo"
    if (m == 8 and d >= 23) or (m == 9 and d <= 22):
        return "Virgo"
    if (m == 9 and d >= 23) or (m == 10 and d <= 22):
        return "Libra"
    if (m == 10 and d >= 23) or (m == 11 and d <= 21):
        return "Scorpio"
    if (m == 11 and d >= 22) or (m == 12 and d <= 21):
        return "Sagittarius"
    if (m == 12 and d >= 22) or (m == 1 and d <= 19):
        return "Capricorn"
    if (m == 1 and d >= 20) or (m == 2 and d <= 18):
        return "Aquarius"
    return "Pisces"


HOROSCOPE_TEXT = {
    "Aries": "Today is a great day to start something new. Trust your instincts and take the lead.",
    "Taurus": "Stability and comfort are your allies today. Take time to enjoy the simple things.",
    "Gemini": "Conversations bring clarity. Stay curious and open to new ideas.",
    "Cancer": "Focus on home and loved ones. Emotional connections are extra meaningful today.",
    "Leo": "Your natural charisma shines. This is a good time to express yourself boldly.",
    "Virgo": "Details matter now. Organizing your space or schedule will pay off.",
    "Libra": "Seek balance in relationships and decisions. Harmony is within reach.",
    "Scorpio": "Deep insights come more easily today. Dont be afraid to look beneath the surface.",
    "Sagittarius": "Adventure calls, even in small ways. Explore a new perspective or place.",
    "Capricorn": "Long-term goals move forward. A bit of discipline will go a long way.",
    "Aquarius": "Innovation is your friend. Share your unique ideas with others.",
    "Pisces": "Your intuition is strong. Creative or spiritual pursuits feel especially rewarding.",
}


@app.post("/horoscope", response_model=HoroscopeResponse)
async def get_horoscope(payload: BirthdateRequest) -> HoroscopeResponse:
    if payload.birthdate > date.today():
        raise HTTPException(status_code=400, detail="Birthdate cannot be in the future.")

    sign = get_zodiac_sign(payload.birthdate)
    horoscope_text = HOROSCOPE_TEXT.get(sign, "Today is a day full of potential. Stay open to what unfolds.")

    return HoroscopeResponse(sign=sign, horoscope=horoscope_text)
