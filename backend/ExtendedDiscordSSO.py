from typing import overload
from fastapi_sso import DiscordSSO, OpenID
import httpx

class ExtenedOpenID(OpenID):
    guilds:list[dict]



class ExtendedDiscordSSO(DiscordSSO):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
    
    async def openid_from_response(self, response: dict, session:httpx.AsyncClient|None = None) -> OpenID:
        if not session is None:
            respo = await session.get("https://discord.com/api/v10/users/@me/guilds")
        print(type(respo.json()))
        user_id = response.get("id")
        avatar = response.get("avatar")
        picture = None
        if user_id and avatar:
            picture = f"https://cdn.discordapp.com/avatars/{user_id}/{avatar}.png"
        return ExtenedOpenID(
            email=response.get("email"),
            display_name=response.get("global_name"),
            provider=self.provider,
            id=user_id,
            first_name=response.get("username"),
            picture=picture,
            guilds=respo.json()
        
        )