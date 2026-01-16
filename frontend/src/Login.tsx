import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const Login = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    useEffect(() => {
        // 1. URLパラメータから token を取得
        const token = searchParams.get("token");

        if (token) {
            // 2. LocalStorage (または Cookie) に保存
            localStorage.setItem("access_token", token);

            console.log("Login Success! Token:", token);

            // 3. ダッシュボード等へ遷移
            navigate("/");
        } else {
            console.error("Token not found");
            navigate("/");
        }
    }, [searchParams, navigate]);

    return <div>認証処理中...</div>;
}
export default Login;