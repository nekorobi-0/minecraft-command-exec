import os
from fabric import Connection
from invoke.exceptions import UnexpectedExit
from paramiko.ssh_exception import AuthenticationException, SSHException
from command import Command

class CommandExec:
    def run_remote_command(self, command:Command):
        execcommand = command.command

        """
        公開鍵認証を使用してリモートサーバーでコマンドを実行する関数
        """
        # 秘密鍵の存在確認
        if not os.path.exists(self.key_path):
            print(f"エラー: 秘密鍵ファイルが見つかりません: {self.key_path}")
            return

        connect_kwargs = {
            "key_filename": self.key_path,
            # 必要であればパスフレーズなどもここで指定可能
            # "passphrase": "your_passphrase"
        }

        print(f"{self.user}@{self.host} に接続中...")

        try:
            # Connectionコンテキストマネージャーを使用
            with Connection(host=self.host, user=self.user, connect_kwargs=connect_kwargs) as c:
                print(f"コマンド実行: {execcommand}")
                
                # warn=True: 終了コードが0以外でも例外を投げずにResultオブジェクトを返す
                # hide=True: 標準出力をコンソールに直接表示しない（result.stdoutで取得）
                result = c.run(execcommand, warn=True, hide=True)
                
                if result.ok:
                    print("=== 実行成功 ===")
                    print(f"STDOUT:\n{result.stdout.strip()}")
                else:
                    print("=== 実行失敗 ===")
                    print(f"STDERR:\n{result.stderr.strip()}")
                    print(f"Return Code: {result.exited}")

        except AuthenticationException:
            print("エラー: 認証に失敗しました。ユーザー名と秘密鍵を確認してください。")
        except SSHException as e:
            print(f"エラー: SSH接続エラーが発生しました: {e}")
        except UnexpectedExit as e:
            # warn=Falseの場合に発生する可能性がありますが、今回はwarn=Trueにしているため
            # 基本的には通りませんが、念のためハンドリング
            print(f"エラー: コマンドが予期せぬ終了コードを返しました: {e}")
        except Exception as e:
            print(f"エラー: 予期せぬエラーが発生しました: {e}")

    def __init__(self,host:str, user:str):
        self.user = user
        self.host = host

        # 設定値 (実際の環境に合わせて変更してください)

        # 鍵ファイルのパス設定
        # このファイルのディレクトリを基準にパスを解決
        self.base_dir = os.path.dirname(os.path.abspath(__file__))
        self.key_path = os.path.join(self.base_dir, "keys", "id_rsa")

        # ダミーファイル作成時の注意書き
        if os.path.getsize(self.key_path) == 0:
            print("警告: backend/keys/id_rsa は空です。有効な秘密鍵の内容を記述してください。")
