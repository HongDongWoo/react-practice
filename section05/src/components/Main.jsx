import "./Main.css";
export default function Main() {
  const user = {
    name: "홍동우",
    isLogin: true,
  };
  return (
    <>
      {user.isLogin ? (
        <div className="logout">로그아웃</div>
      ) : (
        <div>로그인</div>
      )}
    </>
  );
}
