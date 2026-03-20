from fastapi import FastAPI
from supabase import create_client
import os
from dotenv import load_dotenv


load_dotenv(dotenv_path="../.env.local")

url = os.getenv("NEXT_PUBLIC_SUPABASE_URL")
key = os.getenv("NEXT_PUBLIC_SUPABASE_ANON_KEY")


supabase = create_client(url, key)


app = FastAPI()

@app.get("/")
def read_root():
    return {"durum": "Backend Çalışıyor!"}

@app.get("/get-prompts")
def get_prompts():
    
    response = supabase.table("prompts").select("*").execute()
    return response.data