import styled from "./css/inputLogin.module.css";

function InputLogin(props) {
  return (
    <div className={styled.root}>
      <p className={styled.label}>{props.label}</p>
      <input type="text" placeholder={props.placeholder} />
    </div>
  );
}

export default InputLogin;
