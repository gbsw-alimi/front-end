import InputLogin from "./inputLogin";

function Login() {
  return (
    <>
      <p>경소고 통합알리미</p>
      <InputLogin label="아이디" placeholder="stu학반번호" />
      <InputLogin label="비밀번호" placeholder="비밀번호 입력" />
    </>
  );
}

export default Login;
