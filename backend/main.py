from click import command
from tinydb import TinyDB, Query
from fastapi_sso.sso.base import OpenID
from fastapi.security import OAuth2PasswordBearer
from fastapi import HTTPException, Request, Depends, status
from fastapi_sso import DiscordSSO
from fastapi.responses import FileResponse, JSONResponse, RedirectResponse
from http.client import HTTPResponse
from operator import sub
from fastapi.applications import FastAPI
from commandexec import CommandExec
from command import Command
import os
import sys
import datetime
import fastapi
from appsettings import *
from jose import JWTError, jwt
from ExtendedDiscordSSO import ExtendedDiscordSSO, ExtenedOpenID


script_dir = os.path.dirname(os.path.abspath(__file__))
os.chdir(script_dir)
#COMMAND = Command("systemctl status minecraft" )  # 実行したいコマンド
#CommandExec(HOST, USER).run_remote_command(COMMAND)
if DEV_MODE:
    import subprocess
    subprocess.call(["bash","../build.sh"])
db = TinyDB('db.json')
db_user = db.table("users")
db_reboot_history = db.table("reboot_history")
UserQuery = Query()
app = FastAPI()
cooldown = datetime.datetime.now()-datetime.timedelta(10)
server_command = CommandExec(HOST, USER)
@app.post("/api/getCooldown")
async def getCooldown():
    if (delta:=cooldown - datetime.datetime.now() )< datetime.timedelta(0):
        delta =datetime.timedelta(0)
    return JSONResponse({
        "cooldown":delta.seconds,
        "cooldownduration":COOLDOWNDURATION.seconds,
        })

sso = ExtendedDiscordSSO(
    client_id=CLIENT_ID,
    client_secret=CLIENT_SECRET,
    redirect_uri=f"{FRONTEND_URL}/auth/callback",
    scope=["identify", "email", "guilds"]
)

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.datetime.now() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, CLIENT_SECRET, algorithm=ALGORITHM)
    return encoded_jwt

@app.get("/login/discord")
async def login():
    return await sso.get_login_redirect()

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

async def get_current_user(token: str = Depends(oauth2_scheme)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, CLIENT_SECRET, algorithms=[ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise credentials_exception
        # ここで本来は payload の情報をもとに User オブジェクトを作成して返す
        return {"user_id": user_id, "email": payload.get("email")}
    except JWTError:
        raise credentials_exception

@app.get("/auth/callback")
async def callback(request: Request):
    """Step 2: Discordから戻ってきたら、ユーザー情報を抜き出して独自JWTを発行"""
    
    # fastapi-sso が code交換 -> user取得 までやってくれる
    try:
        async with sso:
            user:ExtendedDiscordSSO|None = await sso.verify_and_process(request)
        if not isinstance(user, OpenID):
            raise TypeError(type(user))
    except Exception as e:
        print(e)
        raise HTTPException(status_code=400, detail=str(e))
    if len({"1312688294097588258","1363341339424723025"} & {guild["id"] for guild in user.guilds})>0:
        raise HTTPException(status_code=401)
    user_data = {
        "discord_id": user.id,
        "email": user.email,
        "name": user.display_name,
        "avatar": user.picture,
        "last_login": datetime.datetime.now().isoformat() # 本来は datetime.now() を文字列化
    }
    db_user.upsert(user_data, UserQuery.discord_id == user.id)
    # 独自JWTの発行 (payloadにはアプリで必要な情報を入れる)
    access_token = create_access_token(data={"sub": user.id, "email": user.email})

    # Reactへリダイレクト (クエリパラメータにトークンを載せる)
    response = RedirectResponse(url=f"{FRONTEND_URL}/login?token={access_token}")
    return response
@app.post("/api/getUserinfo")
async def getUserinfo(current_user: dict = Depends(get_current_user)):
    user_info = db_user.get(UserQuery.discord_id == current_user["user_id"])
    if not user_info["email"] is None:
        user_info["email"] = ""
    if not user_info["last_login"] is None:
        user_info["last_login"] = ""
    print(user_info)
    return user_info

@app.post("/api/getUserinfoByDiscordId")
async def getUserinfoByDiscordId(discord_id:str):
    user_info = db_user.get(UserQuery.discord_id == discord_id)
    if not user_info["email"] is None:
        user_info["email"] = ""
    if not user_info["last_login"] is None:
        user_info["last_login"] = ""
    return user_info

@app.get("/api/getRebootHistory")
async def reboot(days:int=7,max_items:int=10):
    all_history = db_reboot_history.all()
    sorted_data = sorted(
        filter(
            lambda x: datetime.datetime.fromisoformat( x['timestamp']) > datetime.datetime.now() - datetime.timedelta(days=days),all_history
        ), 
        key=lambda x: x['timestamp'], reverse=True
    )
    sorted_data = sorted_data[:max_items]
    result = {}
    for i,item in enumerate(sorted_data):
        user_info = db_user.get(UserQuery.discord_id == item["user_id"])
        result[i] = {"id":i,"userName":user_info["name"],"timestamp":sorted_data[i]["timestamp"],"avater_url":user_info["avatar"],"discord_id":user_info["discord_id"]}
    return result

@app.post("/api/reboot")
async def reboot(current_user: dict = Depends(get_current_user)):
    global cooldown
    if cooldown > datetime.datetime.now():
        return HTTPException(status_code=429, detail="Too Many Requests")
    cooldown = datetime.datetime.now() + COOLDOWNDURATION
    db_reboot_history.insert({
        "user_id": current_user["user_id"],
        "timestamp": datetime.datetime.now().isoformat()
    })
    COMMAND = Command("systemctl reboot")
    #server_command.run_remote_command(COMMAND)

@app.get("/{path:path}")
async def root(path: str):
    if path in ["","login"]:
        path = "index.html"
    if not os.path.exists(f"{BUILDLOCATION}/{path}"):
        return HTTPException(status_code=404, detail="Not Found")
    return FileResponse(path=f"{BUILDLOCATION}/{path}")
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8011,
                ssl_keyfile="./keys/ssl_rsa_key.pem",
                ssl_certfile="./keys/ssl_rsa_cert.pem")