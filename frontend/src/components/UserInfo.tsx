import { useEffect, useState } from "react"
interface UserData {
    discord_id: string;
    name: string;
    email: string;
    avatar_url: string;
}
const UserInfo = () => {
    const [userData, setUserData] = useState<UserData | null>(null)
    useEffect(() => {
        const fetchProfile = async () => {
            const token = localStorage.getItem("access_token");
            try {
                const response = await fetch("/api/getUserinfo", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        // ★ ここで Authorization ヘッダーを付与
                        "Authorization": `Bearer ${token}`
                    }
                });

                if (response.ok) {
                    const data = await response.json();
                    setUserData(data);
                } else {
                    console.error("認証エラー: ログインし直してください");
                }
            } catch (error) {
                console.error("通信エラー", error);
            }
        };

        fetchProfile();
    }, []);
    if (!userData) return <div>Loading...</div>;

    return (
        <p className="text-cyber-primary/60 font-mono text-sm tracking-wider">
            :: SYSTEM STATUS: ONLINE
            <br />
            :: ACCESS LEVEL: USER
            <br />
            :: USER NAME:{userData.name}
            <br />
            :: USER ID: {userData.discord_id}
        </p>
    );
}
export default UserInfo